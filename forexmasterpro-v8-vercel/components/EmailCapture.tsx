'use client';

import Link from 'next/link';
import { Mail } from 'lucide-react';
import {
  EMAIL_CAPTURE_ENABLED,
  MAILCHIMP_FORM_ACTION,
  MAILCHIMP_HONEYPOT_FIELD,
} from '@/lib/email-config';

type EmailCaptureVariant = 'homepage' | 'academy' | 'journal';

const COPY: Record<
  EmailCaptureVariant,
  { heading: string; body: string; accountCta: string }
> = {
  homepage: {
    heading: 'Get the free journal and weekly trade diary',
    body: 'One honest email a week from Neal: the trades from the diary — wins, losses and no-trade days — what the rules said, and what he learned. Plus your free trading journal to record your own trades the same way. No signals, no hype, no promises.',
    accountCta: 'Create your free account',
  },
  academy: {
    heading: 'Keep learning, one email a week',
    body: 'The Academy is free forever, and so is this: one email a week from Neal with the trade diary — wins, losses and no-trade days — plus a nudge on what to study next. Your free trading journal comes with it, so you can record your practice trades as you learn.',
    accountCta: 'Create your free account',
  },
  journal: {
    heading: 'Get the free journal and weekly trade diary',
    body: 'Your free journal is where you prove your progress to yourself, one trade at a time. Pair it with one email a week from Neal — his trade diary, wins, losses and no-trade days included — and you will always have an honest example to journal alongside.',
    accountCta: 'Open your free journal',
  },
};

/**
 * Weekly-email signup panel.
 *
 * While Mailchimp is not connected (see lib/email-config.ts), this renders
 * an honest alternative — the free journal via a free account — and never
 * a dead email form or any claim that emails are being sent. Once Neal/Bert
 * paste the real Mailchimp embedded-form values into lib/email-config.ts,
 * the real signup form below appears automatically.
 */
export default function EmailCapture({
  variant = 'homepage',
}: {
  variant?: EmailCaptureVariant;
}) {
  const copy = COPY[variant];
  const emailInputId = `email-capture-${variant}`;

  return (
    <section
      aria-label="Free journal and weekly email"
      style={{
        background: '#f3efe0',
        border: '1px solid #e8c96a',
        borderTop: '4px solid var(--gold)',
        borderRadius: 14,
        padding: 24,
        margin: '28px 0',
      }}
    >
      <span className="card-icon" aria-hidden="true">
        <Mail size={24} strokeWidth={2} />
      </span>
      <h2 style={{ margin: '0 0 8px', color: 'var(--navy)' }}>{copy.heading}</h2>
      <p style={{ margin: '0 0 16px', maxWidth: 640 }}>{copy.body}</p>

      {EMAIL_CAPTURE_ENABLED && MAILCHIMP_FORM_ACTION ? (
        <>
          <form
            action={MAILCHIMP_FORM_ACTION}
            method="post"
            target="_blank"
            rel="noopener"
            style={{ maxWidth: 640 }}
          >
            <label htmlFor={emailInputId}>Email address</label>
            <div
              style={{
                display: 'flex',
                gap: 10,
                flexWrap: 'wrap',
                alignItems: 'stretch',
                marginTop: 4,
              }}
            >
              <input
                id={emailInputId}
                type="email"
                name="EMAIL"
                required
                autoComplete="email"
                placeholder="you@example.com"
                style={{ flex: '1 1 260px', width: 'auto', margin: 0 }}
              />
              <button className="btn" type="submit">
                Send me the free journal + weekly email
              </button>
            </div>
            {MAILCHIMP_HONEYPOT_FIELD ? (
              <div
                aria-hidden="true"
                style={{ position: 'absolute', left: -5000 }}
              >
                <input
                  type="text"
                  name={MAILCHIMP_HONEYPOT_FIELD}
                  tabIndex={-1}
                  defaultValue=""
                  autoComplete="off"
                />
              </div>
            ) : null}
          </form>
          <p className="small muted" style={{ margin: '12px 0 0' }}>
            One email a week. Unsubscribe anytime — no spam, and your address is
            never sold. See our <Link href="/privacy">privacy policy</Link>.
          </p>
        </>
      ) : (
        <>
          <p style={{ margin: 0 }}>
            <Link className="btn" href="/journal">
              {copy.accountCta}
            </Link>
          </p>
          <p className="small muted" style={{ margin: '12px 0 0' }}>
            Free forever. Your journal is saved to your account, so your trades
            are there whenever you sign in.
          </p>
        </>
      )}
    </section>
  );
}
