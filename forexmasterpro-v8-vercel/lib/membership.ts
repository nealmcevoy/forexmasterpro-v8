// Client-side membership read (Phase 5 — Community and Membership Automation).
//
// The source of truth is the `public.memberships` table, written only by the
// Stripe webhook (service role) and the `link_discord` RPC. The browser can
// only SELECT its own row (RLS: uid or email match) — it can never grant
// itself Premium, and this module never guesses: any error (table not there
// yet, RLS not switched on, network hiccup) is treated as "no record found"
// with an honest fallback, never as active membership.

import { supabase, supabaseConfigured } from './supabase';

export type MembershipStatus =
  | 'none'
  | 'active'
  | 'past_due'
  | 'cancelled'
  | 'expired';

export type DiscordAccess = 'active' | 'revoked';

export type Membership = {
  user_id: string | null;
  email: string | null;
  status: MembershipStatus;
  tier: string | null;
  price_gbp: number | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  discord_access: DiscordAccess | null;
  discord_user_id: string | null;
  discord_username: string | null;
  current_period_end: string | null;
  founding: boolean | null;
  created_at: string | null;
  updated_at: string | null;
};

/**
 * What the UI knows about the visitor's membership:
 * - `signed-out`  — no site account session.
 * - `unavailable` — accounts aren't configured on this deployment at all.
 * - `none`        — signed in, but no membership record was found. This is
 *                   also the fallback when the lookup itself failed
 *                   (`lookupFailed`), e.g. before the table/automation is
 *                   switched on. It means "Free account", never Premium.
 * - `record`      — a membership row exists; check `membership.status`.
 */
export type MembershipState =
  | { kind: 'signed-out' }
  | { kind: 'unavailable' }
  | { kind: 'none'; email: string | null; lookupFailed: boolean }
  | { kind: 'record'; email: string | null; membership: Membership };

const KNOWN_STATUSES: MembershipStatus[] = [
  'none',
  'active',
  'past_due',
  'cancelled',
  'expired',
];

/** Coerce an untrusted row into a Membership, defaulting status to 'none'. */
function normaliseMembership(row: Record<string, unknown>): Membership {
  const status = KNOWN_STATUSES.includes(row.status as MembershipStatus)
    ? (row.status as MembershipStatus)
    : 'none';
  const str = (v: unknown) => (typeof v === 'string' && v ? v : null);
  return {
    user_id: str(row.user_id),
    email: str(row.email),
    status,
    tier: str(row.tier),
    price_gbp: typeof row.price_gbp === 'number' ? row.price_gbp : null,
    stripe_customer_id: str(row.stripe_customer_id),
    stripe_subscription_id: str(row.stripe_subscription_id),
    discord_access:
      row.discord_access === 'active' || row.discord_access === 'revoked'
        ? row.discord_access
        : null,
    discord_user_id: str(row.discord_user_id),
    discord_username: str(row.discord_username),
    current_period_end: str(row.current_period_end),
    founding: typeof row.founding === 'boolean' ? row.founding : null,
    created_at: str(row.created_at),
    updated_at: str(row.updated_at),
  };
}

/**
 * Read the signed-in visitor's membership. Never throws and never invents a
 * Premium status: every failure path lands on `none`/`signed-out`.
 */
export async function fetchMembershipState(): Promise<MembershipState> {
  if (!supabaseConfigured) return { kind: 'unavailable' };
  try {
    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();
    const user = sessionData?.session?.user ?? null;
    if (sessionError || !user) return { kind: 'signed-out' };
    const email = user.email ?? null;

    const { data, error } = await supabase
      .from('memberships')
      .select('*')
      .maybeSingle();

    if (error) {
      // Table/RPC not live yet, or a transient failure. Honest fallback:
      // treat as no record; the UI explains manual verification.
      return { kind: 'none', email, lookupFailed: true };
    }
    if (!data) return { kind: 'none', email, lookupFailed: false };

    const membership = normaliseMembership(data as Record<string, unknown>);
    if (membership.status === 'none') {
      return { kind: 'none', email, lookupFailed: false };
    }
    return { kind: 'record', email, membership };
  } catch {
    // Even a thrown error must not crash the page or imply Premium. We may
    // not know whether they are signed in, so stay on the safe fallback.
    return { kind: 'none', email: null, lookupFailed: true };
  }
}

/** True only for a confirmed, currently-active membership record. */
export function isActiveMember(state: MembershipState): boolean {
  return state.kind === 'record' && state.membership.status === 'active';
}

/** Short human label for a membership status. */
export function membershipStatusLabel(status: MembershipStatus): string {
  switch (status) {
    case 'active':
      return 'Premium member';
    case 'past_due':
      return 'Payment issue';
    case 'cancelled':
      return 'Membership cancelled';
    case 'expired':
      return 'Membership ended';
    default:
      return 'Free account';
  }
}

/** Format an ISO date the British way, e.g. "15 January 2027". Null-safe. */
export function formatMembershipDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Discord user IDs are numeric snowflakes, currently 17–20 digits. */
export function isValidDiscordUserId(value: string): boolean {
  return /^\d{17,20}$/.test(value.trim());
}

export type LinkDiscordResult = { ok: true } | { ok: false; error: string };

/**
 * Save the member's Discord identity via the `link_discord` RPC
 * (authenticated only; the only client write membership allows).
 * This records who they are — it does not by itself grant a Discord role.
 */
export async function linkDiscord(
  discordUserId: string,
  discordUsername: string,
): Promise<LinkDiscordResult> {
  const id = discordUserId.trim();
  if (!isValidDiscordUserId(id)) {
    return {
      ok: false,
      error:
        'That does not look like a Discord user ID — it should be 17 to 20 digits, numbers only. Check the steps below and try again.',
    };
  }
  if (!supabaseConfigured) {
    return {
      ok: false,
      error:
        'Accounts are not switched on here yet, so we could not save that. Please try again later.',
    };
  }
  try {
    // Preferred path: the /api/discord/link route saves the link and, if
    // the membership is already active and automation is on, grants the
    // Discord role immediately. If the route is unavailable (501/404),
    // fall back to the RPC directly — the link still saves.
    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData?.session?.access_token;
    if (token) {
      try {
        const res = await fetch('/api/discord/link', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            discordUserId: id,
            discordUsername: discordUsername.trim() || null,
          }),
        });
        if (res.ok) return { ok: true };
        if (res.status !== 501 && res.status !== 404) {
          return {
            ok: false,
            error:
              'We could not save your Discord details just now. If you have only just joined, your membership may still be being verified — please try again shortly, or email support@forexmasterprofx.com and Neal will sort it out.',
          };
        }
      } catch {
        // Network hiccup reaching our own route — try the RPC below.
      }
    }
    const { error } = await supabase.rpc('link_discord', {
      p_discord_user_id: id,
      p_discord_username: discordUsername.trim() || null,
    });
    if (error) {
      return {
        ok: false,
        error:
          'We could not save your Discord details just now. If you have only just joined, your membership may still be being verified — please try again shortly, or email support@forexmasterprofx.com and Neal will sort it out.',
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'We could not save your Discord details just now. Please try again shortly, or email support@forexmasterprofx.com and Neal will sort it out.',
    };
  }
}
