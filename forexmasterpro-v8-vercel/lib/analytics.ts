// ForexMasterProFX — consent-gated Google Analytics (Phase 4).
//
// Privacy rules, enforced here in one place:
// - NO GA script is loaded and NO event is sent before the visitor has
//   explicitly accepted analytics in the consent banner.
// - The choice is stored on this device only, in localStorage.
// - Declining (or resetting) also sets GA's own opt-out flag, so even
//   if the script was loaded earlier in the visit, nothing more is sent.
// - Events carry no personal data: no names, emails, account details,
//   IP addresses or free-text. Just event names and simple labels
//   (partner id, lesson slug, calculator slug, scores).

export const GA_MEASUREMENT_ID = 'G-4F9NX2VL9F';

const CONSENT_KEY = 'fmp-consent-v1';

/** Fired on window whenever the stored consent choice changes. */
export const CONSENT_CHANGE_EVENT = 'fmp-consent-change';

export type ConsentChoice = 'accepted' | 'declined';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gaLoaded = false;

/** The stored choice, or null if the visitor has not chosen yet. */
export function getConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === 'accepted' || value === 'declined' ? value : null;
  } catch {
    return null;
  }
}

/**
 * Record the visitor's choice. Accepting loads Google Analytics;
 * declining makes sure it stays off.
 */
export function setConsent(choice: ConsentChoice): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage blocked: the choice applies to this visit only.
  }
  if (choice === 'accepted') {
    loadGa();
  } else {
    setGaDisabled(true);
  }
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

/**
 * Forget the stored choice so the banner asks again (used by the
 * "change your choice" control on the privacy page). Analytics is
 * switched off until the visitor accepts again.
 */
export function resetConsent(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Nothing stored to remove.
  }
  setGaDisabled(true);
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

/**
 * Call once when the site loads (the consent banner does this).
 * Loads GA only if the visitor accepted on a previous visit.
 */
export function initAnalytics(): void {
  if (getConsent() === 'accepted') loadGa();
}

/**
 * Send an event to Google Analytics. A complete no-op unless the
 * visitor has accepted analytics and GA has loaded — safe to call
 * from anywhere, any time.
 */
export function trackEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return;
  if (getConsent() !== 'accepted') return;
  if (typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', name, params ?? {});
  } catch {
    // Analytics must never break the page.
  }
}

function setGaDisabled(disabled: boolean): void {
  if (typeof window === 'undefined') return;
  // GA's documented opt-out flag: window['ga-disable-<MEASUREMENT_ID>'].
  (window as unknown as Record<string, unknown>)[
    `ga-disable-${GA_MEASUREMENT_ID}`
  ] = disabled;
}

function loadGa(): void {
  if (typeof window === 'undefined' || gaLoaded) {
    setGaDisabled(false);
    return;
  }
  gaLoaded = true;
  setGaDisabled(false);

  window.dataLayer = window.dataLayer ?? [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer?.push(arguments);
    };
  }
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}
