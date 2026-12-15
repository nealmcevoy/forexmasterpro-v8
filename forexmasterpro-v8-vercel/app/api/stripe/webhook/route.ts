import {
  handleStripeWebhook,
  handleStripeWebhookMethodNotAllowed,
} from '@/lib/membership-server';

// Stripe webhook endpoint (Phase 5). Canonical URL:
//   https://forexmasterprofx.com/api/stripe/webhook
// Register this URL in Stripe Dashboard -> Developers -> Webhooks,
// listening to: checkout.session.completed,
// customer.subscription.updated, customer.subscription.deleted and
// invoice.payment_failed. Then set STRIPE_WEBHOOK_SECRET and
// SUPABASE_SERVICE_ROLE_KEY in the deployment env vars (never in code).
// Until those exist the handler answers 501 and Premium membership is
// activated manually by the owner — automation is NOT live yet.
// All logic lives in lib/membership-server.ts, shared with the older
// /api/stripe-webhook path.

export const runtime = 'nodejs'; // node:crypto signature verification
export const dynamic = 'force-dynamic';

export async function POST(request: Request): Promise<Response> {
  return handleStripeWebhook(request);
}

export async function GET(): Promise<Response> {
  return handleStripeWebhookMethodNotAllowed();
}
