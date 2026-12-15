// Authenticated Discord linking (Phase 5).
//
// Why this route exists: the Stripe webhook grants the Premium Discord
// role when a membership activates — but only if the member has already
// linked their Discord ID. If they link *after* paying, no Stripe event
// fires, so this route closes the gap: it saves the link (via the same
// `link_discord` RPC, running as the signed-in user) and, when the
// membership is already active and the Discord bot is configured,
// grants the role straight away.
//
// Fail-safe by design: without Supabase env vars it returns 501 and the
// client falls back to calling the RPC directly. Without the service
// role / Discord env vars the link still saves; the role is then applied
// by the next webhook event or manually by the owner. It never grants a
// role to a non-active membership, and never trusts a user id or email
// from the request body — identity comes from the verified session token.

import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { grantPremiumRole, isValidDiscordUserId } from '@/lib/discord';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  if (!url || !anonKey) {
    return NextResponse.json(
      { ok: false, error: 'Accounts are not configured yet.' },
      { status: 501 },
    );
  }

  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!token) {
    return NextResponse.json(
      { ok: false, error: 'Please sign in first.' },
      { status: 401 },
    );
  }

  let body: { discordUserId?: unknown; discordUsername?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request.' },
      { status: 400 },
    );
  }

  const discordUserId =
    typeof body.discordUserId === 'string' ? body.discordUserId.trim() : '';
  const discordUsername =
    typeof body.discordUsername === 'string'
      ? body.discordUsername.trim().slice(0, 64) || null
      : null;

  if (!isValidDiscordUserId(discordUserId)) {
    return NextResponse.json(
      { ok: false, error: 'That does not look like a Discord user ID.' },
      { status: 400 },
    );
  }

  // Client acting as the signed-in user (anon key + their token), so RLS
  // and the RPC's own caller checks apply exactly as in the browser.
  const userClient = createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: userData, error: userError } =
    await userClient.auth.getUser(token);
  if (userError || !userData?.user) {
    return NextResponse.json(
      { ok: false, error: 'Please sign in first.' },
      { status: 401 },
    );
  }

  const { error: rpcError } = await userClient.rpc('link_discord', {
    p_discord_user_id: discordUserId,
    p_discord_username: discordUsername,
  });
  if (rpcError) {
    console.error('link_discord RPC failed:', rpcError.message);
    return NextResponse.json(
      { ok: false, error: 'Could not save your Discord details just now.' },
      { status: 502 },
    );
  }

  // Link saved. If automation is configured and the membership is active,
  // grant the role now; otherwise leave it to the webhook/owner. Any
  // failure here must not turn a successful save into an error.
  let roleGranted = false;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (serviceKey) {
    try {
      const admin = createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const email = (userData.user.email || '').toLowerCase();
      const { data: rows } = await admin
        .from('memberships')
        .select('status')
        .or(`user_id.eq.${userData.user.id},email.eq.${email}`)
        .limit(5);
      const isActive = (rows || []).some((r) => r.status === 'active');
      if (isActive) {
        const result = await grantPremiumRole(discordUserId);
        roleGranted = result.ok;
        if (!result.ok && !result.skipped) {
          console.error('Discord role grant after link failed:', result);
        }
      }
    } catch (err) {
      console.error('Discord role grant after link errored:', err);
    }
  }

  return NextResponse.json({ ok: true, roleGranted });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: 'Method not allowed.' },
    { status: 405, headers: { Allow: 'POST' } },
  );
}
