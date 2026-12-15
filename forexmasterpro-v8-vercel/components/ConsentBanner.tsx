'use client';

// Analytics consent banner (Phase 4). Shown only until the visitor makes
// a choice; nothing is tracked before they accept (see lib/analytics.ts).
// Also exports ConsentSettingsButton, the small control the privacy page
// uses so people can change their mind later.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import {
  CONSENT_CHANGE_EVENT,
  getConsent,
  initAnalytics,
  resetConsent,
  setConsent,
  type ConsentChoice,
} from '@/lib/analytics';

export default function ConsentBanner() {
  // Start hidden so server and first client render match; decide once
  // mounted and we can read this device's stored choice.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    initAnalytics();
    const update = () => setVisible(getConsent() === null);
    update();
    window.addEventListener(CONSENT_CHANGE_EVENT, update);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, update);
  }, []);

  if (!visible) return null;

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Analytics consent"
      style={{
        position: 'fixed',
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 50,
        maxWidth: 720,
        margin: '0 auto',
        background: 'var(--navy)',
        color: '#fff',
        border: '1px solid var(--gold)',
        borderRadius: 14,
        padding: '18px 20px',
        boxShadow: '0 12px 32px rgba(11, 30, 58, 0.35)',
      }}
    >
      <button
        type="button"
        aria-label="Dismiss and decline analytics"
        onClick={() => choose('declined')}
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          background: 'none',
          border: 0,
          padding: 6,
          color: '#cdd8e8',
          cursor: 'pointer',
          lineHeight: 0,
        }}
      >
        <X size={18} aria-hidden="true" />
      </button>
      <p style={{ margin: '0 28px 6px 0', fontWeight: 800 }}>
        A quick word about analytics
      </p>
      <p style={{ margin: '0 0 14px', color: '#cdd8e8', fontSize: 15 }}>
        We&apos;d like to use Google Analytics to see which pages actually help
        people, so we can make more of those. Nothing is tracked unless you
        accept — no analytics cookies and no data sent until you say yes. You
        can change your mind at any time on our{' '}
        <Link href="/privacy" style={{ color: 'var(--gold2)' }}>
          privacy page
        </Link>
        .
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button type="button" className="btn" onClick={() => choose('accepted')}>
          Accept analytics
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => choose('declined')}
        >
          No thanks
        </button>
      </div>
    </div>
  );
}

/**
 * Privacy-page control: shows the current choice and lets the visitor
 * accept, decline, or be asked again. Resetting brings the banner back.
 */
export function ConsentSettingsButton() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const update = () => {
      setChoice(getConsent());
      setReady(true);
    };
    update();
    window.addEventListener(CONSENT_CHANGE_EVENT, update);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, update);
  }, []);

  if (!ready) return null;

  return (
    <div
      style={{
        background: '#f3efe0',
        border: '1px solid #e8c96a',
        borderRadius: 12,
        padding: '16px 18px',
        margin: '16px 0',
      }}
    >
      <p style={{ margin: '0 0 12px' }}>
        <strong>Your current choice:</strong>{' '}
        {choice === 'accepted'
          ? 'you have accepted Google Analytics.'
          : choice === 'declined'
            ? 'you have declined Google Analytics. Nothing is being tracked.'
            : 'you have not chosen yet, so nothing is being tracked.'}
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {choice !== 'accepted' && (
          <button
            type="button"
            className="btn"
            onClick={() => setConsent('accepted')}
          >
            Accept analytics
          </button>
        )}
        {choice !== 'declined' && (
          <button
            type="button"
            className="btn secondary"
            onClick={() => setConsent('declined')}
          >
            Decline analytics
          </button>
        )}
        {choice !== null && (
          <button
            type="button"
            className="btn secondary"
            onClick={() => resetConsent()}
          >
            Forget my choice and ask me again
          </button>
        )}
      </div>
    </div>
  );
}
