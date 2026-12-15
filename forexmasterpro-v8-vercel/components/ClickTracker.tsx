'use client';

// Outbound click counting (Phase 4). Renders nothing.
//
// - Affiliate links (matched against lib/affiliates.ts, the single source
//   of truth): an anonymous count is stored in Supabase — partner id,
//   page path and time only, no personal data — and a GA event fires if
//   the visitor has accepted analytics.
// - Stripe payment links: a GA event only, again consent-gated.
//
// This listener never prevents or delays navigation: it only observes
// the click and fires off background work.
import { useEffect } from 'react';
import { PARTNERS } from '@/lib/affiliates';
import { trackEvent } from '@/lib/analytics';
import { supabase, supabaseConfigured } from '@/lib/supabase';

export default function ClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.href;
      if (!href) return;

      const partner = PARTNERS.find(
        (p) =>
          p.affiliateUrl !== null &&
          (href === p.affiliateUrl || href.startsWith(p.affiliateUrl)),
      );
      if (partner) {
        trackEvent('affiliate_click', { partner: partner.id });
        if (supabaseConfigured) {
          try {
            // Fire-and-forget: errors are silent and navigation is
            // never held up waiting for this.
            void supabase
              .from('affiliate_clicks')
              .insert({ partner: partner.id, page_path: window.location.pathname })
              .then(
                () => undefined,
                () => undefined,
              );
          } catch {
            // Counting a click must never break the click itself.
          }
        }
        return;
      }

      if (href.includes('buy.stripe.com')) {
        trackEvent('premium_click');
      }
    };

    document.addEventListener('click', onClick, { capture: true, passive: true });
    return () =>
      document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
