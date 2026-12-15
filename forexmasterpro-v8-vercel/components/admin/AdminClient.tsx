'use client';
// Owner admin (Phase 4) — affiliate click counts, partner link status
// and the outstanding commercial checklist, for the site owner only.
//
// Gating, honestly stated: the check in this file is a user-experience
// gate — it decides what this page shows. The real protection is row
// level security in Supabase (supabase/phase4-commercial.sql): only a
// sign-in whose email matches the select policy can read any clicks,
// whatever this page does. This page never queries or displays any
// member's trades, progress or other personal data.
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ClipboardList,
  Link2,
  MousePointerClick,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { OWNER_EMAIL, isOwnerEmail } from '@/lib/admin-config';
import { PARTNERS } from '@/lib/affiliates';
import { supabase, supabaseConfigured } from '@/lib/supabase';

type Click = {
  partner: string;
  page_path: string | null;
  created_at: string;
};

type ClicksState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ok'; clicks: Click[] };

const CHECKLIST: { title: string; detail: string; where: string }[] = [
  {
    title: 'Run the Phase 4 SQL (affiliate clicks table)',
    detail:
      'Replace OWNER_EMAIL_HERE in the file with your site sign-in email first, then paste the whole file in and press Run. Until this is done, clicks are not recorded and this page shows none.',
    where: 'Supabase dashboard → SQL Editor → New query. File: supabase/phase4-commercial.sql',
  },
  {
    title: 'Set OWNER_EMAIL on the site',
    detail:
      'Set it to the same email you put in the SQL, then redeploy. Until it is set, this page stays switched off for everyone, including you.',
    where: 'lib/admin-config.ts in the site code',
  },
  {
    title: 'IC Markets affiliate link',
    detail:
      'No affiliate link yet, so the site links to the official site only. Once approved, add the link in one place and every page updates.',
    where: 'Apply via IC Partners, then add the approved link in lib/affiliates.ts',
  },
  {
    title: 'Vantage affiliate link',
    detail:
      'No affiliate link yet, so the site links to the official site only. Once approved, add the link in one place and every page updates.',
    where: 'Apply via the Vantage partners programme, then add the approved link in lib/affiliates.ts',
  },
  {
    title: 'LuxAlgo exact settings and Sydney session times',
    detail:
      'The tutorial still needs your exact LuxAlgo Sessions settings and the Sydney session times you use, so members set their charts up exactly as you do. LuxAlgo also has no affiliate link yet.',
    where: 'Send the settings to be written into the LuxAlgo tutorial; link goes in lib/affiliates.ts if approved',
  },
  {
    title: 'Mailchimp DKIM records and sign-up form code',
    detail:
      'Email capture is not switched on: the DKIM records still need adding so mail is trusted, and the Mailchimp sign-up form code still needs adding to the site configuration.',
    where: 'DKIM records in Namecheap DNS; form code in the site email-capture configuration',
  },
  {
    title: 'Stripe webhook activation (Phase 5)',
    detail:
      'Premium membership is verified by hand for now. The webhook would let the site recognise a paid subscription automatically when Stripe confirms payment.',
    where: 'Phase 5 build, then Stripe dashboard → Developers → Webhooks',
  },
  {
    title: 'Discord role automation (Phase 5)',
    detail:
      'Premium Discord access is granted by hand for now. Automation would give and remove the Premium role as subscriptions start and end.',
    where: 'Phase 5 build, using the Discord server settings',
  },
  {
    title: 'GA4 consent check',
    detail:
      'Check the Google Analytics tag is installed and only runs with the right consent wording, so visitor numbers are measured honestly and lawfully.',
    where: 'Google Analytics (GA4) property settings and the site tag configuration',
  },
];

function CardHead({
  icon: Icon,
  title,
  count,
}: {
  icon: LucideIcon;
  title: string;
  count?: string;
}) {
  return (
    <div className="dash-card-head">
      <span className="card-icon" aria-hidden="true">
        <Icon size={24} strokeWidth={2} />
      </span>
      <h3>{title}</h3>
      {count ? <span className="dash-count">{count}</span> : null}
    </div>
  );
}

function partnerName(id: string): string {
  return PARTNERS.find((p) => p.id === id)?.name ?? id;
}

function formatWhen(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [clicksState, setClicksState] = useState<ClicksState>({ status: 'loading' });

  const isOwner = isOwnerEmail(email);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (supabaseConfigured) {
        try {
          const { data } = await supabase.auth.getSession();
          if (!cancelled) setEmail(data.session?.user?.email ?? null);
        } catch {
          // Signed-out view is the safe fallback.
        }
      }
      if (!cancelled) setAuthChecked(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!authChecked || !isOwner) return;
    let cancelled = false;
    setClicksState({ status: 'loading' });
    (async () => {
      if (!supabaseConfigured) {
        if (!cancelled) {
          setClicksState({
            status: 'error',
            message:
              'The site database connection is not configured, so clicks cannot be loaded.',
          });
        }
        return;
      }
      try {
        const { data, error } = await supabase
          .from('affiliate_clicks')
          .select('partner, page_path, created_at')
          .order('created_at', { ascending: false })
          .limit(1000);
        if (cancelled) return;
        if (error) {
          setClicksState({ status: 'error', message: error.message });
        } else {
          setClicksState({ status: 'ok', clicks: (data ?? []) as Click[] });
        }
      } catch (err) {
        if (!cancelled) {
          setClicksState({
            status: 'error',
            message: err instanceof Error ? err.message : 'Something went wrong loading clicks.',
          });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authChecked, isOwner]);

  const summary = useMemo(() => {
    if (clicksState.status !== 'ok') return null;
    const clicks = clicksState.clicks;
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;
    const within = (days: number) =>
      clicks.filter((c) => {
        const t = new Date(c.created_at).getTime();
        return !Number.isNaN(t) && now - t <= days * day;
      }).length;

    const byPartner = new Map<string, number>();
    PARTNERS.forEach((p) => byPartner.set(p.id, 0));
    const byPage = new Map<string, number>();
    clicks.forEach((c) => {
      byPartner.set(c.partner, (byPartner.get(c.partner) ?? 0) + 1);
      const page = c.page_path?.trim() ? c.page_path : '(page not recorded)';
      byPage.set(page, (byPage.get(page) ?? 0) + 1);
    });

    return {
      total: clicks.length,
      last7: within(7),
      last30: within(30),
      byPartner: Array.from(byPartner.entries())
        .map(([id, count]) => ({ id, name: partnerName(id), count }))
        .sort((a, b) => b.count - a.count),
      byPage: Array.from(byPage.entries())
        .map(([page, count]) => ({ page, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10),
      recent: clicks.slice(0, 25),
    };
  }, [clicksState]);

  // Admin not switched on yet: honest message, no data to anyone.
  if (OWNER_EMAIL === null) {
    return (
      <>
        <SectionHeader
          icon={ShieldCheck}
          eyebrow="Owner only"
          title="Owner Admin"
          sub="Affiliate click counts, partner link status and the outstanding commercial checklist."
        />
        <section className="card" aria-label="Admin not switched on">
          <CardHead icon={ShieldCheck} title="Admin is not switched on yet" />
          <p className="muted">
            Admin is not switched on yet — set <strong>OWNER_EMAIL</strong> in{' '}
            <strong>lib/admin-config.ts</strong> to the email address you sign into the site
            with, and make sure the same email is in the select policy in{' '}
            <strong>supabase/phase4-commercial.sql</strong> before running it in Supabase.
            Until then, this page shows no data to anyone.
          </p>
        </section>
      </>
    );
  }

  if (!authChecked) {
    return (
      <>
        <SectionHeader icon={ShieldCheck} eyebrow="Owner only" title="Owner Admin" />
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>
            Checking your sign-in…
          </p>
        </div>
      </>
    );
  }

  // Signed out, or signed in as someone else: no data shown.
  if (!isOwner) {
    return (
      <>
        <SectionHeader
          icon={ShieldCheck}
          eyebrow="Owner only"
          title="Owner Admin"
          sub="Affiliate click counts, partner link status and the outstanding commercial checklist."
        />
        <section className="card" aria-label="Owner only">
          <CardHead icon={ShieldCheck} title="This page is for the site owner" />
          <p className="muted">
            This page is for the site owner. If that is you, sign in with your owner account
            and come back here. Nothing is shown until then.
          </p>
          <p style={{ marginBottom: 0 }}>
            <Link className="btn" href="/journal">
              Sign in
            </Link>
          </p>
        </section>
      </>
    );
  }

  return (
    <>
      <SectionHeader
        icon={ShieldCheck}
        eyebrow="Owner only"
        title="Owner Admin"
        sub={`Signed in as ${email}. Affiliate clicks, partner link status and what is still outstanding — nothing here shows any member's personal data.`}
      />

      <h2 className="dash-section-title">
        <MousePointerClick size={20} aria-hidden="true" /> Affiliate clicks
      </h2>

      {clicksState.status === 'loading' ? (
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>
            Loading clicks…
          </p>
        </div>
      ) : clicksState.status === 'error' ? (
        <section className="card" aria-label="Clicks unavailable">
          <CardHead icon={MousePointerClick} title="Clicks could not be loaded" />
          <p className="muted">
            This usually means the affiliate clicks table has not been created yet, or the
            email in its read policy does not match the account you are signed in with. To
            fix it: open <strong>supabase/phase4-commercial.sql</strong>, replace{' '}
            <strong>OWNER_EMAIL_HERE</strong> with your sign-in email, then run the whole
            file in the Supabase dashboard under <strong>SQL Editor → New query → Run</strong>.
            It is safe to run again. Partner links on the site keep working either way.
          </p>
          <p className="muted small" style={{ marginBottom: 0 }}>
            Technical detail: {clicksState.message}
          </p>
        </section>
      ) : summary ? (
        <>
          <div className="grid">
            <section className="card" aria-label="Click totals">
              <CardHead icon={MousePointerClick} title="Click totals" count={String(summary.total)} />
              <div className="dash-status-row">
                <span>Last 7 days</span>
                <span className="dash-status-right">
                  <strong>{summary.last7}</strong>
                </span>
              </div>
              <div className="dash-status-row">
                <span>Last 30 days</span>
                <span className="dash-status-right">
                  <strong>{summary.last30}</strong>
                </span>
              </div>
              <div className="dash-status-row">
                <span>Most recent 1,000 clicks loaded</span>
                <span className="dash-status-right">
                  <strong>{summary.total}</strong>
                </span>
              </div>
              <p className="muted small" style={{ marginBottom: 0 }}>
                Counts below are worked out from the most recent 1,000 clicks. Only the
                partner, page and time are recorded — no personal data.
                {summary.total === 0
                  ? ' If you were expecting clicks, check the Phase 4 SQL has been run and the email in its read policy matches your sign-in — a mismatch shows zero clicks rather than an error.'
                  : ''}
              </p>
            </section>

            <section className="card" aria-label="Clicks by partner">
              <CardHead icon={MousePointerClick} title="Clicks by partner" />
              {summary.byPartner.map((row) => (
                <div className="dash-status-row" key={row.id}>
                  <span>{row.name}</span>
                  <span className="dash-status-right">
                    <strong>{row.count}</strong>
                  </span>
                </div>
              ))}
            </section>

            <section className="card" aria-label="Clicks by page">
              <CardHead icon={MousePointerClick} title="Top pages clicked from" />
              {summary.byPage.length === 0 ? (
                <p className="muted" style={{ marginBottom: 0 }}>
                  No clicks recorded yet. Once visitors start using partner links, the pages
                  they clicked from will appear here.
                </p>
              ) : (
                summary.byPage.map((row) => (
                  <div className="dash-status-row" key={row.page}>
                    <span style={{ wordBreak: 'break-all' }}>{row.page}</span>
                    <span className="dash-status-right">
                      <strong>{row.count}</strong>
                    </span>
                  </div>
                ))
              )}
            </section>
          </div>

          <section className="card" aria-label="Recent clicks" style={{ marginTop: 16 }}>
            <CardHead icon={MousePointerClick} title="Recent clicks" count={String(summary.recent.length)} />
            {summary.recent.length === 0 ? (
              <p className="muted" style={{ marginBottom: 0 }}>
                No clicks recorded yet.
              </p>
            ) : (
              summary.recent.map((click, i) => (
                <div className="dash-status-row" key={`${click.created_at}-${click.partner}-${i}`}>
                  <span>
                    <strong>{partnerName(click.partner)}</strong>{' '}
                    <span className="muted" style={{ wordBreak: 'break-all' }}>
                      from {click.page_path?.trim() ? click.page_path : '(page not recorded)'}
                    </span>
                  </span>
                  <span className="dash-status-right muted small">{formatWhen(click.created_at)}</span>
                </div>
              ))
            )}
          </section>
        </>
      ) : null}

      <h2 className="dash-section-title">
        <Link2 size={20} aria-hidden="true" /> Partner link status
      </h2>
      <section className="card" aria-label="Partner link status">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: 'left' }}>
                <th style={{ padding: '8px 10px 8px 0' }}>Partner</th>
                <th style={{ padding: '8px 10px' }}>Category</th>
                <th style={{ padding: '8px 10px' }}>Affiliate link</th>
                <th style={{ padding: '8px 0 8px 10px' }}>Last verified</th>
              </tr>
            </thead>
            <tbody>
              {PARTNERS.map((partner) => (
                <tr key={partner.id} style={{ borderTop: '1px solid var(--line)' }}>
                  <td style={{ padding: '8px 10px 8px 0' }}>
                    <strong>{partner.name}</strong>
                    {!partner.active ? <span className="muted small"> (inactive)</span> : null}
                  </td>
                  <td style={{ padding: '8px 10px' }}>{partner.category}</td>
                  <td style={{ padding: '8px 10px' }}>
                    {partner.affiliateUrl ? (
                      <span className="status-pass">Live</span>
                    ) : (
                      <span className="status-todo">Missing — official site only</span>
                    )}
                  </td>
                  <td style={{ padding: '8px 0 8px 10px' }}>{partner.lastVerified}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted small" style={{ marginBottom: 0 }}>
          Taken from lib/affiliates.ts, the single place partner links are kept. A missing
          link means the site links to the official site only, with no referral.
        </p>
      </section>

      <h2 className="dash-section-title">
        <ClipboardList size={20} aria-hidden="true" /> Outstanding commercial checklist
      </h2>
      <section className="card" aria-label="Outstanding commercial checklist">
        {CHECKLIST.map((item) => (
          <div
            key={item.title}
            style={{ padding: '12px 0', borderBottom: '1px solid var(--line)' }}
          >
            <p style={{ margin: '0 0 4px' }}>
              <strong>{item.title}</strong>
            </p>
            <p className="muted" style={{ margin: '0 0 4px' }}>
              {item.detail}
            </p>
            <p className="muted small" style={{ margin: 0 }}>
              Where: {item.where}
            </p>
          </div>
        ))}
        <p className="muted small" style={{ marginBottom: 0 }}>
          This list is a reminder only — ticking things off happens in the places named
          above, and this page updates itself where it can (partner links and click counts).
        </p>
      </section>
    </>
  );
}
