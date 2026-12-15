// ForexMasterProFX — owner admin configuration (Phase 4).
//
// ================================================================
// FOUNDER INPUT REQUIRED
// ================================================================
// Set OWNER_EMAIL to the exact email address Neal signs into the
// site with (the same account used on the /journal page), e.g.:
//
//   export const OWNER_EMAIL: string | null = 'you@example.com';
//
// It MUST match the email put in the select policy in
// supabase/phase4-commercial.sql — the SQL policy is the real
// protection (it decides who can read affiliate clicks); this
// constant only decides whether the /admin page shows its contents
// or an honest "not switched on / owner only" message.
//
// While this is null, /admin shows no data to anyone.
// ================================================================

export const OWNER_EMAIL: string | null = 'nealmcevoy@hotmail.com';

/**
 * True only when OWNER_EMAIL has been set and the given email matches
 * it (case-insensitively, ignoring surrounding spaces). Always false
 * while OWNER_EMAIL is null, and for null/undefined/empty emails.
 */
export function isOwnerEmail(email: string | null | undefined): boolean {
  if (!OWNER_EMAIL || !email) return false;
  return email.trim().toLowerCase() === OWNER_EMAIL.trim().toLowerCase();
}
