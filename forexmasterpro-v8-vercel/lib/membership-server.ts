// Membership automation, server side (Phase 5 — Community and Membership
// Automation). SERVER-SIDE ONLY: never import this from a client component.
// It reads secrets from the environment (Stripe webhook secret, Supabase
// service-role key, Discord bot token via lib/discord.ts); none of those
// values may ever appear in code or in a NEXT_PUBLIC_* variable.
//
// Disabled-safe by design: no Stripe webhook secret, Discord bot token or
// Supabase service-role key exists yet. Until the environment variables
// below are set on the deployment, the webhook answers 501 and Premium
// membership stays manual (owner activates after checking Stripe).
// Nothing here claims automation is live before then.
//
// Required environment variables (deployment only, never committed):
//   STRIPE_WEBHOOK_SECRET      Signing secret (whsec_...) for the webhook
//                              endpoint created in Stripe Dashboard ->
//                              Developers -> Webhooks, pointing at
//                              https://forexmasterprofx.com/api/stripe/webhook
//                              (the older /api/stripe-webhook path delegates
//                              to the same handler).
//   SUPABASE_SERVICE_ROLE_KEY  Supabase service-role key. Bypasses RLS, so
//                              it must only ever be used here, server-side.
//   NEXT_PUBLIC_SUPABASE_URL   Already used by the site (public URL).
// Optional:
//   STRIPE_FOUNDING_PRICE_ID   Founding price id (price_...). If set, a
//                              checkout/subscription on this price counts as
//                              Founding even if a discount changes the total.
//   DISCORD_BOT_TOKEN / DISCORD_GUILD_ID / DISCORD_PREMIUM_ROLE_ID
//                              See lib/discord.ts. Without them the webhook
//                              still records membership; only the Discord
//                              role grant/revoke is skipped.
//
// Prerequisite: run supabase/phase5-membership.sql in the Supabase SQL
// Editor BEFORE setting the variables above. If the memberships table is
// missing the webhook returns 500 so Stripe retries while the owner fixes
// it; if only the stripe_events idempotency table is missing it proceeds
// anyway (see handleStripeWebhook) because the membership upserts are
// replay-safe.
//
// The pure functions (verifyStripeSignature, mapSubscriptionStatus,
// extractMembershipUpdate) have no Next.js imports and no side effects, so
// they can be unit-tested outside the app. The Supabase client and Discord
// helper are imported dynamically inside the handler: the service-role
// client is only ever created server-side, only when configured, and the
// pure logic stays importable on its own.

import { createHmac, timingSafeEqual } from 'node:crypto';
import type { SupabaseClient } from '@supabase/supabase-js';

export type MembershipStatus =
  | 'none'
  | 'active'
  | 'past_due'
  | 'cancelled'
  | 'expired';

export type DiscordAccess = 'active' | 'revoked';

/**
 * The membership change implied by one Stripe event. A null field means
 * "this event says nothing about it — leave the stored value alone".
 */
export interface MembershipUpdate {
  status: MembershipStatus | null;
  email: string | null;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  /** True = Founding (£9.99) price, false = a different known price. */
  founding: boolean | null;
  tier: string | null;
  priceGbp: number | null;
  /** ISO timestamp, or null if the event carries no period end. */
  currentPeriodEnd: string | null;
  /**
   * Discord entitlement implied by the status: 'active' when the member is
   * entitled to the Premium role, 'revoked' when they are not, null to
   * leave unchanged (past_due keeps access during Stripe's retry window).
   * This column records entitlement; whether the role call itself
   * succeeded is logged by the handler.
   */
  discordAccess: DiscordAccess | null;
}

export interface ExtractedEvent {
  /** False for event types we deliberately ignore. */
  handled: boolean;
  reason?: string;
  update: MembershipUpdate | null;
}

/** Founding Premium is £9.99/month for the first 100 members. */
export const FOUNDING_PRICE_PENCE = 999;

// ---------------------------------------------------------------------------
// Stripe signature verification (manual, no `stripe` package)
// ---------------------------------------------------------------------------

/**
 * Verify a Stripe-Signature header against the raw request body.
 * Stripe signs `${timestamp}.${rawBody}` with HMAC-SHA256 and sends
 * `t=<unix>,v1=<hex>` (v1 may repeat during secret rotation — any match
 * passes). Timestamps further than `toleranceSeconds` from `nowSeconds`
 * are rejected to block replay of captured payloads.
 */
export function verifyStripeSignature(
  rawBody: string,
  signatureHeader: string | null | undefined,
  secret: string,
  nowSeconds: number = Math.floor(Date.now() / 1000),
  toleranceSeconds: number = 300,
): boolean {
  if (!secret || !signatureHeader) return false;

  let timestamp: number | null = null;
  const signatures: string[] = [];
  for (const part of signatureHeader.split(',')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    const value = part.slice(eq + 1).trim();
    if (key === 't') {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) timestamp = parsed;
    } else if (key === 'v1' && value) {
      signatures.push(value);
    }
  }
  if (timestamp === null || signatures.length === 0) return false;
  if (Math.abs(nowSeconds - timestamp) > toleranceSeconds) return false;

  const expected = createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');
  const expectedBuf = Buffer.from(expected, 'utf8');
  return signatures.some((candidate) => {
    const candidateBuf = Buffer.from(candidate, 'utf8');
    return (
      candidateBuf.length === expectedBuf.length &&
      timingSafeEqual(candidateBuf, expectedBuf)
    );
  });
}

// ---------------------------------------------------------------------------
// Status mapping + event extraction (pure)
// ---------------------------------------------------------------------------

/**
 * Map a Stripe subscription status onto our membership status.
 * Returns null for statuses that should not change the stored status:
 * 'incomplete' (first payment not yet confirmed — checkout.session.completed
 * is what activates), 'paused', and anything unrecognised.
 */
export function mapSubscriptionStatus(
  stripeStatus: string | null | undefined,
): MembershipStatus | null {
  switch (stripeStatus) {
    case 'active':
    case 'trialing':
      return 'active';
    case 'past_due':
      return 'past_due';
    case 'canceled':
      return 'cancelled';
    case 'unpaid':
    case 'incomplete_expired':
      return 'expired';
    default:
      return null;
  }
}

function discordAccessForStatus(
  status: MembershipStatus | null,
): DiscordAccess | null {
  if (status === 'active') return 'active';
  if (status === 'cancelled' || status === 'expired') return 'revoked';
  // past_due / none / unknown: leave entitlement as-is. A member whose
  // renewal payment fails keeps Discord access while Stripe retries;
  // customer.subscription.deleted is what finally revokes it.
  return null;
}

type AnyRecord = Record<string, unknown>;

function asRecord(value: unknown): AnyRecord | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as AnyRecord)
    : null;
}

function asString(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function asNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/** Stripe fields are either an id string or an expanded object with an id. */
function idOf(value: unknown): string | null {
  return asString(value) ?? asString(asRecord(value)?.id);
}

function normaliseEmail(value: unknown): string | null {
  const email = asString(value)?.toLowerCase() ?? null;
  return email && email.includes('@') ? email : null;
}

function unixToIso(value: unknown): string | null {
  const seconds = asNumber(value);
  if (seconds === null || seconds <= 0) return null;
  const date = new Date(seconds * 1000);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/**
 * Founding detection. Assumption, documented: the only £9.99/month GBP
 * price is Founding Premium (first 100, locked in while subscribed), so a
 * GBP amount of exactly 999p means Founding. If a future tier is ever
 * priced at £9.99 too, or the Founding price changes, set
 * STRIPE_FOUNDING_PRICE_ID so the price id decides instead. Returns null
 * when the amount/currency is unknown or not GBP.
 */
function foundingFromAmount(
  amountPence: number | null,
  currency: string | null,
): boolean | null {
  if (amountPence === null) return null;
  if (currency !== null && currency.toLowerCase() !== 'gbp') return null;
  return amountPence === FOUNDING_PRICE_PENCE;
}

function priceGbpFromAmount(
  amountPence: number | null,
  currency: string | null,
): number | null {
  if (amountPence === null) return null;
  if (currency !== null && currency.toLowerCase() !== 'gbp') return null;
  return amountPence / 100;
}

function emptyUpdate(): MembershipUpdate {
  return {
    status: null,
    email: null,
    stripeCustomerId: null,
    stripeSubscriptionId: null,
    founding: null,
    tier: null,
    priceGbp: null,
    currentPeriodEnd: null,
    discordAccess: null,
  };
}

/** First price object on a subscription (items API, with legacy plan fallback). */
function subscriptionPrice(subscription: AnyRecord): AnyRecord | null {
  const items = asRecord(subscription.items);
  const data = Array.isArray(items?.data) ? items.data : [];
  const firstItem = asRecord(data[0]);
  return asRecord(firstItem?.price) ?? asRecord(subscription.plan);
}

function subscriptionPeriodEnd(subscription: AnyRecord): string | null {
  // Older Stripe API versions put current_period_end on the subscription;
  // newer ones moved it onto each subscription item. Accept both.
  const direct = unixToIso(subscription.current_period_end);
  if (direct) return direct;
  const items = asRecord(subscription.items);
  const data = Array.isArray(items?.data) ? items.data : [];
  return unixToIso(asRecord(data[0])?.current_period_end);
}

function applyPrice(
  update: MembershipUpdate,
  price: AnyRecord | null,
  foundingPriceId: string | null,
): void {
  if (!price) return;
  const amount = asNumber(price.unit_amount) ?? asNumber(price.amount);
  const currency = asString(price.currency);
  update.priceGbp = priceGbpFromAmount(amount, currency);
  update.founding =
    foundingPriceId !== null && asString(price.id) === foundingPriceId
      ? true
      : foundingFromAmount(amount, currency);
  if (update.founding) update.tier = 'founding';
}

/**
 * Turn one Stripe event into the membership change it implies.
 * Handled types: checkout.session.completed,
 * customer.subscription.updated, customer.subscription.deleted,
 * invoice.payment_failed. Everything else is reported as not handled so
 * the webhook can acknowledge and ignore it.
 *
 * Note on identity: the webhook usually knows the payer's email before it
 * knows any site user_id (they may pay before creating an account, or use
 * a different email). user_id is therefore left null here; the RLS select
 * policy matches a signed-in member by email as well as by uid, and the
 * link_discord RPC backfills user_id when the member links Discord.
 */
export function extractMembershipUpdate(
  event: unknown,
  options?: { foundingPriceId?: string | null },
): ExtractedEvent {
  const foundingPriceId = options?.foundingPriceId?.trim() || null;
  const eventRecord = asRecord(event);
  const type = asString(eventRecord?.type);
  const object = asRecord(asRecord(eventRecord?.data)?.object);
  if (!type || !object) {
    return { handled: false, reason: 'Malformed event.', update: null };
  }

  const update = emptyUpdate();

  switch (type) {
    case 'checkout.session.completed': {
      const mode = asString(object.mode);
      if (mode !== null && mode !== 'subscription') {
        return {
          handled: false,
          reason: `Checkout mode "${mode}" is not a subscription.`,
          update: null,
        };
      }
      // 'unpaid' means an async payment method has not settled yet; do not
      // grant Premium until Stripe confirms payment (a later subscription
      // event will activate the membership).
      if (asString(object.payment_status) === 'unpaid') {
        return {
          handled: false,
          reason: 'Checkout completed but payment not yet confirmed.',
          update: null,
        };
      }
      update.status = 'active';
      update.email =
        normaliseEmail(asRecord(object.customer_details)?.email) ??
        normaliseEmail(object.customer_email);
      update.stripeCustomerId = idOf(object.customer);
      update.stripeSubscriptionId = idOf(object.subscription);
      // amount_subtotal is the recurring price before any discount/tax;
      // fall back to amount_total. See foundingFromAmount for the
      // £9.99-means-Founding assumption.
      const amount =
        asNumber(object.amount_subtotal) ?? asNumber(object.amount_total);
      const currency = asString(object.currency);
      update.priceGbp = priceGbpFromAmount(amount, currency);
      update.founding = foundingFromAmount(amount, currency);
      // Line items are only present if the endpoint expands them; when
      // they are, a matching Founding price id wins over the amount.
      const lineItems = asRecord(object.line_items);
      const lineData = Array.isArray(lineItems?.data) ? lineItems.data : [];
      for (const line of lineData) {
        const price = asRecord(asRecord(line)?.price);
        if (price) applyPrice(update, price, foundingPriceId);
      }
      if (update.founding) update.tier = 'founding';
      const subscription = asRecord(object.subscription);
      if (subscription) {
        update.currentPeriodEnd = subscriptionPeriodEnd(subscription);
      }
      break;
    }

    case 'customer.subscription.updated': {
      update.status = mapSubscriptionStatus(asString(object.status));
      update.stripeSubscriptionId = asString(object.id);
      update.stripeCustomerId = idOf(object.customer);
      update.currentPeriodEnd = subscriptionPeriodEnd(object);
      applyPrice(update, subscriptionPrice(object), foundingPriceId);
      // cancel_at_period_end with status 'active' deliberately keeps the
      // member active until the period ends; subscription.deleted then
      // revokes access.
      break;
    }

    case 'customer.subscription.deleted': {
      update.status = 'cancelled';
      update.stripeSubscriptionId = asString(object.id);
      update.stripeCustomerId = idOf(object.customer);
      update.currentPeriodEnd =
        subscriptionPeriodEnd(object) ?? unixToIso(object.ended_at);
      break;
    }

    case 'invoice.payment_failed': {
      update.status = 'past_due';
      update.email = normaliseEmail(object.customer_email);
      update.stripeCustomerId = idOf(object.customer);
      // Older API: invoice.subscription. Newer API:
      // invoice.parent.subscription_details.subscription.
      update.stripeSubscriptionId =
        idOf(object.subscription) ??
        idOf(
          asRecord(asRecord(object.parent)?.subscription_details)
            ?.subscription,
        );
      // Discord access is intentionally left unchanged during dunning.
      break;
    }

    default:
      return {
        handled: false,
        reason: `Event type "${type}" is not handled.`,
        update: null,
      };
  }

  update.discordAccess = discordAccessForStatus(update.status);

  if (
    !update.email &&
    !update.stripeCustomerId &&
    !update.stripeSubscriptionId
  ) {
    return {
      handled: false,
      reason: 'Event carries no email, customer or subscription id.',
      update: null,
    };
  }
  return { handled: true, update };
}

// ---------------------------------------------------------------------------
// Webhook handler (shared by /api/stripe/webhook and /api/stripe-webhook)
// ---------------------------------------------------------------------------

function jsonResponse(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

/** GET (and any non-POST) on the webhook paths. */
export function handleStripeWebhookMethodNotAllowed(): Response {
  return new Response(
    JSON.stringify({
      ok: false,
      error: 'Method not allowed. This endpoint accepts Stripe webhook POSTs only.',
    }),
    {
      status: 405,
      headers: { 'Content-Type': 'application/json', Allow: 'POST' },
    },
  );
}

interface MembershipRow {
  id: string;
  user_id: string | null;
  email: string | null;
  status: string;
  tier: string | null;
  founding: boolean | null;
  discord_user_id: string | null;
  [key: string]: unknown;
}

async function findMembership(
  db: SupabaseClient,
  update: MembershipUpdate,
): Promise<MembershipRow | null> {
  // Match most-specific first: subscription, then customer, then email.
  // Emails are stored lower-cased (webhook, RPC and SQL migration all
  // normalise), so a plain equality match is correct here — deliberately
  // not ilike, where "_" in an email would act as a wildcard.
  const attempts: Array<[string, string]> = [];
  if (update.stripeSubscriptionId) {
    attempts.push(['stripe_subscription_id', update.stripeSubscriptionId]);
  }
  if (update.stripeCustomerId) {
    attempts.push(['stripe_customer_id', update.stripeCustomerId]);
  }
  if (update.email) attempts.push(['email', update.email]);

  for (const [column, value] of attempts) {
    const { data, error } = await db
      .from('memberships')
      .select('*')
      .eq(column, value)
      .order('created_at', { ascending: true })
      .limit(1);
    if (error) throw new Error(`membership lookup failed: ${error.message}`);
    if (data && data.length > 0) return data[0] as MembershipRow;
  }
  return null;
}

async function applyMembershipUpdate(
  db: SupabaseClient,
  update: MembershipUpdate,
): Promise<MembershipRow> {
  const now = new Date().toISOString();
  const existing = await findMembership(db, update);

  if (!existing) {
    const insertRow: Record<string, unknown> = {
      // user_id stays null until the member links Discord or the owner
      // matches the row by hand; RLS email matching covers their reads.
      user_id: null,
      email: update.email,
      status: update.status ?? 'none',
      tier: update.tier,
      price_gbp: update.priceGbp,
      stripe_customer_id: update.stripeCustomerId,
      stripe_subscription_id: update.stripeSubscriptionId,
      discord_access: update.discordAccess ?? 'revoked',
      current_period_end: update.currentPeriodEnd,
      founding: update.founding ?? false,
      updated_at: now,
    };
    const { data, error } = await db
      .from('memberships')
      .insert(insertRow)
      .select('*')
      .single();
    if (!error && data) return data as MembershipRow;
    // A unique-index clash means a row for this email/subscription was
    // created concurrently (or with different casing before the SQL
    // normalisation ran). Re-find and fall through to the update path.
    if (error?.code === '23505') {
      const raced = await findMembership(db, update);
      if (raced) return updateMembershipRow(db, raced, update, now);
    }
    throw new Error(
      `membership insert failed: ${error?.message ?? 'no row returned'}`,
    );
  }

  return updateMembershipRow(db, existing, update, now);
}

async function updateMembershipRow(
  db: SupabaseClient,
  existing: MembershipRow,
  update: MembershipUpdate,
  now: string,
): Promise<MembershipRow> {
  const patch: Record<string, unknown> = { updated_at: now };
  if (update.status !== null) patch.status = update.status;
  if (update.email !== null && !existing.email) patch.email = update.email;
  if (update.stripeCustomerId !== null) {
    patch.stripe_customer_id = update.stripeCustomerId;
  }
  if (update.stripeSubscriptionId !== null) {
    patch.stripe_subscription_id = update.stripeSubscriptionId;
  }
  if (update.priceGbp !== null) patch.price_gbp = update.priceGbp;
  if (update.currentPeriodEnd !== null) {
    patch.current_period_end = update.currentPeriodEnd;
  }
  if (update.discordAccess !== null) {
    patch.discord_access = update.discordAccess;
  }
  // Founding status is locked in while subscribed: once true it is never
  // downgraded by a later price change.
  if (update.founding === true) {
    patch.founding = true;
    patch.tier = 'founding';
  } else if (update.founding === false && existing.founding !== true) {
    patch.founding = false;
    if (update.tier !== null && !existing.tier) patch.tier = update.tier;
  }

  const { data, error } = await db
    .from('memberships')
    .update(patch)
    .eq('id', existing.id)
    .select('*')
    .single();
  if (error || !data) {
    throw new Error(
      `membership update failed: ${error?.message ?? 'no row returned'}`,
    );
  }
  return data as MembershipRow;
}

/**
 * Best-effort Discord role sync after a membership change. Never throws
 * and never blocks the webhook response: a Discord outage must not make
 * Stripe retry (and eventually disable) the endpoint. Failures are logged
 * for the owner to fix by hand.
 *
 * Known gap: if a member links their Discord id AFTER paying, no Stripe
 * event fires at link time, so the role is granted at the next
 * subscription event (renewal/update) or by the owner manually. A future
 * authenticated /api/discord/link route could grant immediately after
 * link_discord; it needs a session check plus this same grant call.
 */
async function syncDiscordRole(row: MembershipRow): Promise<void> {
  const discordUserId =
    typeof row.discord_user_id === 'string' ? row.discord_user_id : null;
  if (!discordUserId) return;
  if (row.status !== 'active' && row.status !== 'cancelled' && row.status !== 'expired') {
    return;
  }
  try {
    const { grantPremiumRole, revokePremiumRole } = await import('./discord');
    const result =
      row.status === 'active'
        ? await grantPremiumRole(discordUserId)
        : await revokePremiumRole(discordUserId);
    if (!result.ok && !result.skipped) {
      console.error(
        `[stripe-webhook] Discord role sync failed for membership ${row.id} ` +
          `(status ${row.status}): ${result.error ?? 'unknown error'}`,
      );
    }
  } catch (err) {
    console.error(
      `[stripe-webhook] Discord role sync threw for membership ${row.id}:`,
      err instanceof Error ? err.message : err,
    );
  }
}

/**
 * POST handler shared by /api/stripe/webhook (canonical) and
 * /api/stripe-webhook (older path, kept working). Fails safe with 501
 * until the required env vars exist.
 */
export async function handleStripeWebhook(request: Request): Promise<Response> {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim() || '';
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || '';
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || '';

  if (!webhookSecret || !serviceRoleKey || !supabaseUrl) {
    const missing = [
      !webhookSecret && 'STRIPE_WEBHOOK_SECRET',
      !serviceRoleKey && 'SUPABASE_SERVICE_ROLE_KEY',
      !supabaseUrl && 'NEXT_PUBLIC_SUPABASE_URL',
    ].filter(Boolean);
    console.error(
      `[stripe-webhook] Not configured; missing env vars: ${missing.join(', ')}`,
    );
    return jsonResponse(501, {
      ok: false,
      error:
        'Stripe webhook not configured yet. Premium membership is ' +
        'activated manually by the owner until automation is switched on.',
    });
  }

  // Raw body first: the signature covers the exact bytes Stripe sent.
  const rawBody = await request.text();
  const signature = request.headers.get('stripe-signature');
  if (!verifyStripeSignature(rawBody, signature, webhookSecret)) {
    return jsonResponse(400, {
      ok: false,
      error: 'Invalid Stripe signature.',
    });
  }

  let event: unknown;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid JSON body.' });
  }
  const eventRecord = asRecord(event);
  const eventId = asString(eventRecord?.id);
  const eventType = asString(eventRecord?.type);
  if (!eventId || !eventType) {
    return jsonResponse(400, {
      ok: false,
      error: 'Event is missing its id or type.',
    });
  }

  let db: SupabaseClient;
  try {
    const { createClient } = await import('@supabase/supabase-js');
    db = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } catch (err) {
    console.error(
      '[stripe-webhook] Could not create Supabase client:',
      err instanceof Error ? err.message : err,
    );
    return jsonResponse(500, {
      ok: false,
      error: 'Server misconfigured; please retry.',
    });
  }

  // Idempotency: record the event id before processing. A duplicate
  // delivery (Stripe retries, or the same endpoint registered twice)
  // returns 200 without re-applying anything.
  let eventRecorded = false;
  const { error: eventError } = await db
    .from('stripe_events')
    .insert({ event_id: eventId, type: eventType });
  if (eventError) {
    if (eventError.code === '23505') {
      return jsonResponse(200, { received: true, duplicate: true });
    }
    const tableMissing =
      eventError.code === '42P01' ||
      eventError.code === 'PGRST205' ||
      /stripe_events/.test(eventError.message ?? '');
    if (tableMissing) {
      // Decision: proceed without the idempotency record rather than
      // dropping a real payment event. The membership upserts are keyed
      // by subscription/customer/email and the Discord role calls are
      // idempotent, so a replay is harmless. The owner should still run
      // supabase/phase5-membership.sql to create the table.
      console.warn(
        '[stripe-webhook] stripe_events table missing; processing ' +
          'without idempotency record. Run supabase/phase5-membership.sql.',
      );
    } else {
      console.error(
        `[stripe-webhook] Could not record event ${eventId}: ${eventError.message}`,
      );
      return jsonResponse(500, {
        ok: false,
        error: 'Could not record event; please retry.',
      });
    }
  } else {
    eventRecorded = true;
  }

  try {
    const extracted = extractMembershipUpdate(event, {
      foundingPriceId: process.env.STRIPE_FOUNDING_PRICE_ID ?? null,
    });
    if (!extracted.handled || !extracted.update) {
      return jsonResponse(200, { received: true, ignored: true });
    }

    const row = await applyMembershipUpdate(db, extracted.update);
    await syncDiscordRole(row);
    return jsonResponse(200, { received: true });
  } catch (err) {
    console.error(
      `[stripe-webhook] Failed processing ${eventType} (${eventId}):`,
      err instanceof Error ? err.message : err,
    );
    // Roll back the idempotency record so Stripe's retry is processed
    // rather than dismissed as a duplicate.
    if (eventRecorded) {
      try {
        await db.from('stripe_events').delete().eq('event_id', eventId);
      } catch {
        // Best effort only; the 500 below still invites a retry.
      }
    }
    return jsonResponse(500, {
      ok: false,
      error: 'Failed to process event; please retry.',
    });
  }
}
