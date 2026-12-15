import {
  handleStripeWebhook,
  handleStripeWebhookMethodNotAllowed,
} from '@/lib/membership-server';

// Older Stripe webhook path, kept working for backward compatibility: it
// delegates to exactly the same handler as the canonical
// /api/stripe/webhook endpoint. Register only ONE of the two URLs in
// Stripe (prefer /api/stripe/webhook); if both were ever registered, the
// stripe_events idempotency table makes the second delivery a no-op.
// Until STRIPE_WEBHOOK_SECRET and SUPABASE_SERVICE_ROLE_KEY are set in the
// deployment env vars, the handler answers 501 and Premium membership is
// activated manually by the owner — automation is NOT live yet.
// All logic lives in lib/membership-server.ts.

export const runtime = 'nodejs'; // node:crypto signature verification
export const dynamic = 'force-dynamic';

export async function POST(request: Request): Promise<Response> {
  return handleStripeWebhook(request);
}

export async function GET(): Promise<Response> {
  return handleStripeWebhookMethodNotAllowed();
}
