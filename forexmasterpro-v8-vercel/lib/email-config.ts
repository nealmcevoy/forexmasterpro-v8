// ============================================================================
// FOUNDER INPUT REQUIRED — EMAIL CAPTURE IS NOT LIVE YET
// ============================================================================
//
// Mailchimp is NOT connected to this site yet (sign-in was blocked and the
// DKIM records still need adding — see docs/email-sequence/README.md for the
// full activation checklist).
//
// Until Neal/Bert fill in the two values below with the REAL codes from
// Mailchimp, email capture stays hidden: components/EmailCapture.tsx shows
// an honest "create a free account" panel instead of an email form, and the
// site never claims a weekly email is being sent.
//
// DO NOT invent these values. Do not guess a form action URL, and do not
// make up u/id parameters or an embed code. A guessed value would silently
// send people's email addresses nowhere — or to the wrong audience.
//
// WHERE TO GET THE REAL VALUES (once Mailchimp sign-in works):
//   1. Sign in to Mailchimp and open the "forexmasterpro" audience.
//   2. Go to Audience → Signup forms → Embedded form.
//   3. Mailchimp shows an HTML snippet. From that snippet copy:
//        a. The form's `action="…"` URL  →  MAILCHIMP_FORM_ACTION below.
//           (It will look like https://…list-manage.com/subscribe/post?… —
//           copy it exactly, including every query parameter.)
//        b. The hidden honeypot field's `name="…"` value (the off-screen
//           text input Mailchimp includes to catch bots; its name starts
//           with "b_")  →  MAILCHIMP_HONEYPOT_FIELD below.
//   4. Paste both values in as strings, replacing the nulls, then rebuild
//      and redeploy. EMAIL_CAPTURE_ENABLED flips to true automatically and
//      the real signup form appears wherever <EmailCapture /> is placed.
//   5. Test with your own email address first and confirm the address
//      actually arrives in the Mailchimp audience before announcing it.
//
// Nothing else needs changing: the form markup, field name (EMAIL) and
// honeypot handling already live in components/EmailCapture.tsx.
// ============================================================================

/**
 * Mailchimp embedded-form action URL, copied exactly from
 * Mailchimp → Audience → Signup forms → Embedded form.
 * Null until Neal/Bert supply the real value — see the note above.
 */
export const MAILCHIMP_FORM_ACTION: string | null = null;

/**
 * Name of Mailchimp's hidden honeypot field (starts with "b_"), copied
 * exactly from the same embedded-form snippet.
 * Null until Neal/Bert supply the real value — see the note above.
 */
export const MAILCHIMP_HONEYPOT_FIELD: string | null = null;

/**
 * True only once a real Mailchimp form action has been filled in above.
 * While false, EmailCapture renders the free-account alternative panel
 * and no email form is shown anywhere on the site.
 */
export const EMAIL_CAPTURE_ENABLED = MAILCHIMP_FORM_ACTION !== null;
