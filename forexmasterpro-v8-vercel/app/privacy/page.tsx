import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { ConsentSettingsButton } from '@/components/ConsentBanner';
import { RISK_WARNING } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Privacy — ForexMasterProFX',
  description:
    'What ForexMasterProFX collects, what it never collects, and how to change your analytics choice. Plain English, no small-print tricks.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy — ForexMasterProFX',
    description:
      'What ForexMasterProFX collects, what it never collects, and how to change your analytics choice.',
    url: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <SectionHeader
        icon={ShieldCheck}
        eyebrow="Privacy"
        title="Your privacy, in plain English"
        sub="What we collect, what we never collect, and how to change your mind."
      />

      <p className="muted small">Last updated: 15 December 2026.</p>

      <p>
        ForexMasterProFX is run by Neal McEvoy. This page explains, honestly and
        without the usual legal fog, what happens to your information when you
        use this site. The short version: learn for free without an account if
        you like, nothing is tracked unless you agree to it, and we never sell
        your data to anyone.
      </p>

      <h2>If you create an account</h2>
      <p>
        You do not need an account to read the lessons or use the tools. If you
        choose to create one, we store your <strong>email address</strong> and
        the things you save with it — your trading journal entries and your
        learning progress — in our database, which is provided by Supabase.
        That is so your journal and progress are still there when you come back
        on another device. We use your email address to run your account; we do
        not add you to a mailing list behind your back.
      </p>
      <p>
        If you would like your account and everything saved with it deleted,
        email us (address below) and we will sort it out.
      </p>

      <h2>Progress saved on your own device</h2>
      <p>
        Whether or not you have an account, some things are saved in your
        browser on this device only — lesson ticks, quiz scores, roadmap
        answers and similar progress, plus your analytics choice below. This
        uses your browser&apos;s local storage, stays on your device, and you
        can clear it at any time through your browser settings.
      </p>

      <h2>Google Analytics — only if you say yes</h2>
      <p>
        We would like to use Google Analytics to see which pages actually help
        people, so we can make more of those and fix the ones that don&apos;t.
        It is <strong>off by default</strong>: no analytics script loads and no
        data is sent unless you press &ldquo;Accept analytics&rdquo; on the
        banner. If you decline, or never choose, nothing is tracked.
      </p>
      <p>
        If you do accept, Google Analytics records things like which pages were
        visited and which buttons were pressed (for example, completing a
        lesson or using a calculator), with IP addresses anonymised. We never
        send it your name, email address, journal entries or anything else
        personal.
      </p>
      <p>Changed your mind, either way? You can change your choice here:</p>
      <ConsentSettingsButton />

      <h2>Affiliate links</h2>
      <p>
        Some links on this site — to charting tools, brokers and prop firms —
        are affiliate links. If you sign up or buy through one, we may earn a
        commission at no extra cost to you. That helps keep the free education
        free. It never changes what we teach: the strategy, the lessons and the
        diary stand on their own, and you never need to buy anything to learn
        here.
      </p>
      <p>
        To know which recommendations people actually find useful, we count
        clicks on those links. The count stores only three things: which
        partner was clicked, which page the click came from, and the time. No
        name, no email address, no IP address, nothing that identifies you.
      </p>
      <p>
        Once you follow a link to another company&apos;s website, their privacy
        policy applies, so give it a read before handing over any details —
        especially before depositing money anywhere.
      </p>

      <h2>What we never do</h2>
      <ul>
        <li>We never sell your data. Not to anyone, not ever.</li>
        <li>We never track you without your agreement (see above).</li>
        <li>
          We never ask for your broker login, your bank details or your
          passwords for other sites. If anyone claiming to be us does, it
          isn&apos;t us.
        </li>
      </ul>

      <h2>Questions</h2>
      <p>
        Anything unclear, or want your account data deleted? Email{' '}
        <a href="mailto:support@forexmasterprofx.com">
          support@forexmasterprofx.com
        </a>{' '}
        and a human will reply.
      </p>

      <p className="warn">
        One last thing, because it matters more than privacy policies:{' '}
        {RISK_WARNING} Everything on this site is education to help you make
        your own decisions — never a signal, a tip or a promise.
      </p>
    </>
  );
}
