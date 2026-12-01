import { NextResponse } from 'next/server';

// Stripe webhook — NOT LIVE YET.
// To activate:
// 1. In Stripe Dashboard → Developers → Webhooks, add an endpoint for this
//    deployment's /api/stripe-webhook URL, listening to
//    checkout.session.completed, customer.subscription.updated and
//    customer.subscription.deleted.
// 2. Set STRIPE_WEBHOOK_SECRET in Vercel env vars (never commit it).
// 3. Implement signature verification with the `stripe` package and write
//    the membership to Supabase `memberships` (see supabase/migrations).
// Until then, Premium is activated manually by the owner after checking
// Stripe — do NOT claim webhook automation is live.
export async function POST() {
  return NextResponse.json(
    { ok: false, error: 'Stripe webhook not configured yet. See README.md.' },
    { status: 501 },
  );
}
