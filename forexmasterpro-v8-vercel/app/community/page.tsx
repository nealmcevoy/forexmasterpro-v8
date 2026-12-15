import Link from 'next/link';
import {
  Users,
  Crown,
  NotebookPen,
  MessageCircle,
  HeartHandshake,
  HelpCircle,
  Check,
  X,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import NextStep from '@/components/NextStep';
import { STRIPE_CHECKOUT_URL, PRICING_TIERS, RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Founding Member Community — ForexMasterProFX',
  description:
    'Learn for free, grow together. Join the ForexMasterProFX founding-member community at £9.99/month: daily diary and trade breakdowns, reviews, accountability and member Q&A.',
};

const INCLUDED = [
  {
    icon: NotebookPen,
    title: 'Daily trading diary and trade breakdowns',
    text: 'Every trading day I share my diary and break down the trade, win or lose, so you can see exactly what happened and why.',
  },
  {
    icon: MessageCircle,
    title: 'Winning and losing trade reviews',
    text: 'No hiding the losing days — that is the whole point. We look at what the rules said and whether they were followed.',
  },
  {
    icon: Users,
    title: 'Community trading discussions',
    text: 'Trade the same plan, with the same rules, alongside people who get it. Ask individual educational questions and get help with your setup.',
  },
  {
    icon: HeartHandshake,
    title: 'Accountability group',
    text: 'You show up, you log the trade, and someone notices. That is what keeps you honest when motivation dips.',
  },
  {
    icon: HelpCircle,
    title: 'Member Q&A',
    text: 'Bring your questions — about the strategy, your journal, your routine — and work through them together.',
  },
  {
    icon: Crown,
    title: 'Founding member status',
    text: 'Join at the beginning, help shape what this community becomes, and get new and updated strategies first.',
  },
];

export default function Community() {
  const laterTiers = PRICING_TIERS.slice(1)
    .map((tier) => `£${tier.price.toFixed(2)}/month`)
    .join(', then ');
  return (
    <>
      <SectionHeader
        icon={Users}
        eyebrow="Founding members · £9.99/month"
        title="Community"
        sub="Learn for free. Grow together."
      />

      <h2>Don&apos;t Trade Alone. Trade With a Purpose.</h2>
      <p>
        Trading is lonely. It&apos;s you, alone with the charts, second-guessing every
        decision — celebrating a win with nobody, and sitting with a loss on your own,
        wondering whether to chase it back.
      </p>
      <p>
        <strong>You don&apos;t have to figure everything out alone.</strong> The tools
        and the strategy are completely free, always. The community is for the part
        that&apos;s hardest to do by yourself: psychology, accountability and having
        somewhere to turn when it gets confusing.
      </p>
      <p>
        And I&apos;ll be honest with you about where we are: this community is being
        built from scratch, right now. There&apos;s no pretending otherwise — no
        inflated numbers, no staged activity. Founding members are the people who
        join at the beginning, learn alongside each other, ask their questions
        directly and help shape what ForexMasterProFX becomes. If that sounds like
        something you want to be part of from the start, this is your moment.
      </p>
      <p>
        I&apos;ll be in there with you — through the good days and the bad ones.
        Every trading day I share my diary and break down the trade, win or lose. One
        strategy. One trade a day. One community that keeps you honest.
      </p>

      <h2 style={{ marginTop: 32 }}>What founding members get</h2>
      <div className="grid">
        {INCLUDED.map((item) => (
          <div key={item.title} className="card">
            <span className="card-icon" aria-hidden="true">
              <item.icon size={24} strokeWidth={2} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 16 }}>
        Our private Discord community is exclusive to Premium members. It is a place
        for discipline, accountability, education and shared progress — not a
        signal-selling service.{' '}
        <strong>There is no free Discord access and no public invite link.</strong>
      </p>

      <h2 style={{ marginTop: 32 }}>Who it&apos;s for — and who it isn&apos;t</h2>
      <div className="grid">
        <div className="card">
          <h3>
            <Check
              size={20}
              strokeWidth={2}
              aria-hidden="true"
              style={{ verticalAlign: '-3px', marginRight: 6 }}
            />
            It&apos;s for you if…
          </h3>
          <ul>
            <li>You want structure, accountability and people trading the same plan</li>
            <li>You&apos;re learning and want somewhere to ask educational questions</li>
            <li>You struggle with consistency, patience or sticking to your rules</li>
            <li>You like the idea of being part of something from the beginning</li>
          </ul>
        </div>
        <div className="card">
          <h3>
            <X
              size={20}
              strokeWidth={2}
              aria-hidden="true"
              style={{ verticalAlign: '-3px', marginRight: 6 }}
            />
            It isn&apos;t for you if…
          </h3>
          <ul>
            <li>You want signals or trade calls — we don&apos;t do those, ever</li>
            <li>You want personalised financial advice — this is education only</li>
            <li>You expect guaranteed one-to-one mentoring or guaranteed results</li>
            <li>You&apos;re looking for a get-rich-quick scheme — this is the opposite</li>
          </ul>
        </div>
      </div>

      <section className="card member-card" style={{ marginTop: 32 }}>
        <span className="card-icon" aria-hidden="true">
          <Crown size={24} strokeWidth={2} />
        </span>
        <h2>Founding Premium — £9.99/month</h2>
        <p>
          All of that for <strong>£9.99 a month</strong> — around 33p a day, less
          than a couple of coffees a month. The first 100 paying members lock in
          £9.99/month while continuously subscribed; as we grow, later stages are{' '}
          {laterTiers}. Founding members keep their original price while subscribed.
        </p>
        <p>
          Having the tools for free is great, but having the community is priceless.
          At the end of the day, that&apos;s entirely up to you.
        </p>
        <p>
          <Link className="btn" href={STRIPE_CHECKOUT_URL}>
            Become a Founding Member — £9.99/month
          </Link>
        </p>
        <p className="small muted">
          Billed monthly. No long-term contract, cancel anytime. Cancelled or expired
          subscriptions lose private community access.
        </p>
      </section>

      <h2 style={{ marginTop: 32 }}>How joining works — three simple steps</h2>
      <div className="grid">
        <div className="card">
          <p className="roadmap-stage">Step 1</p>
          <h3>Become a Founding Member</h3>
          <p>
            Join at <strong>£9.99/month</strong> — the founding price for the
            first 100 paying members, locked in while you stay continuously
            subscribed. Payment is handled securely by Stripe; billed monthly,
            no long-term contract, cancel anytime.
          </p>
          <p style={{ marginBottom: 0 }}>
            <Link className="btn" href={STRIPE_CHECKOUT_URL}>
              Become a Founding Member — £9.99/month
            </Link>
          </p>
        </div>
        <div className="card">
          <p className="roadmap-stage">Step 2</p>
          <h3>Create your free site account</h3>
          <p>
            Create (or sign in to) your free ForexMasterProFX account using{' '}
            <strong>the same email you paid with</strong> — that is how your
            membership is recognised. The account itself is free forever,
            member or not.
          </p>
          <p style={{ marginBottom: 0 }}>
            <Link href="/journal">Create your free account →</Link>
          </p>
        </div>
        <div className="card">
          <p className="roadmap-stage">Step 3</p>
          <h3>Link Discord, get your private invite</h3>
          <p>
            On your <Link href="/dashboard">dashboard</Link> or the{' '}
            <Link href="/welcome">welcome page</Link>, add your Discord user
            ID. Once your membership is verified, your invite to the private
            community is issued to you personally —{' '}
            <strong>there is no public invite link</strong>, so the community
            stays members-only.
          </p>
          <p style={{ marginBottom: 0 }}>
            <Link href="/welcome">See the welcome checklist →</Link>
          </p>
        </div>
      </div>
      <p className="muted small" style={{ marginTop: 12 }}>
        Until membership automation is fully switched on, Neal verifies new
        members manually, so step 3 can take a little while — you will not be
        charged twice for waiting, and if anything looks stuck, email{' '}
        <a href="mailto:support@forexmasterprofx.com">
          support@forexmasterprofx.com
        </a>
        .
      </p>

      <h2 style={{ marginTop: 32 }}>Questions people ask</h2>
      <h3>Do I need Premium to learn?</h3>
      <p>
        No. The Academy, the strategy, the backtesting results and the journal are
        free forever, and they stand on their own whether you ever join or not.
        Premium adds the community around them.
      </p>
      <h3>Is this a signals group?</h3>
      <p>
        No — never. Trades are shared after the fact as a diary, for education. You
        learn to follow your own plan, not copy someone else&apos;s.
      </p>
      <h3>How busy is the community?</h3>
      <p>
        Honestly? We&apos;re at the beginning, and founding members are building it
        with me. What you get from day one is the daily diary, the breakdowns, direct
        access to ask questions, and a say in how it grows.
      </p>
      <h3>How do I get into the Discord?</h3>
      <p>
        There is no public invite link — deliberately. After you join, create
        your free site account with the same email you paid with, then add
        your Discord user ID on your <Link href="/dashboard">dashboard</Link>{' '}
        or the <Link href="/welcome">welcome page</Link>. Once your membership
        is verified, your invite is issued to you privately. That keeps the
        community genuinely members-only, with no drive-by spam.
      </p>
      <h3>Can I cancel? What happens if I do?</h3>
      <p>
        Yes, anytime — there&apos;s no long-term contract. If you cancel, your
        Premium access (the private community and the member diary) runs until
        the end of the period you have paid for, then ends; a cancelled or
        expired subscription loses private community access. Everything free
        stays free either way. Just bear in mind the founding £9.99/month
        price is locked in only while you stay continuously subscribed — if
        you leave and come back later, you would rejoin at whatever the price
        is then.
      </p>
      <h3>What are the community rules?</h3>
      <p>
        Simple ones, firmly kept: education only — no signals, no trade calls,
        no pressure on anyone to take a trade, and no personalised financial
        advice. No harassment, no misleading profit claims, and no
        unauthorised promotions. Trades are shared after the fact as a diary
        so we can all learn from them, win or lose.
      </p>

      <h2 style={{ marginTop: 32 }}>Weekly rhythm</h2>
      <ul>
        <li>
          <strong>Monday:</strong> Weekly educational focus
        </li>
        <li>
          <strong>Every trading day:</strong> Completed trade review
        </li>
        <li>
          <strong>Wednesday:</strong> Historical chart challenge
        </li>
        <li>
          <strong>Friday:</strong> Weekly performance review
        </li>
        <li>
          <strong>Sunday:</strong> Educational Q&amp;A / community discussion
        </li>
        <li>
          <strong>Monthly:</strong> New advanced masterclass
        </li>
      </ul>
      <p className="muted">
        Community guidelines prohibit harassment, misleading profit claims,
        unauthorised promotions and pressure to take trades.
      </p>

      <div className="warn">{RISK_WARNING}</div>

      <NextStep
        title="Not ready to join? Start free."
        text="That's completely fine — the free roadmap, Academy, strategy and journal are yours either way. Start there, and the community will be here when you want company."
        href="/start-here"
        cta="Start Your Free Trading Journey"
      />
    </>
  );
}
