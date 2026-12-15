'use client';
// Membership status card + Discord linking form (Phase 5).
//
// Honest by design: it only ever shows what the memberships table actually
// says. No record, a failed lookup, or automation not switched on yet all
// land on the same plain-English fallback — Free account, and if you have
// paid, Neal verifies you manually. It never guesses Premium, never claims
// a Discord role was granted instantly, and never shows an invite link:
// invites are issued privately after verification.
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Crown, MessageCircle } from 'lucide-react';
import { supabase, supabaseConfigured } from '@/lib/supabase';
import { STRIPE_CHECKOUT_URL } from '@/lib/data';
import {
  fetchMembershipState,
  formatMembershipDate,
  isValidDiscordUserId,
  linkDiscord,
  membershipStatusLabel,
  type MembershipState,
} from '@/lib/membership';

type Props = {
  /** Show the Discord linking form to signed-in members. Default true. */
  showDiscordForm?: boolean;
  /** Extra class for the outer card (e.g. member-card). */
  className?: string;
};

export default function MembershipStatus({
  showDiscordForm = true,
  className,
}: Props) {
  const [state, setState] = useState<MembershipState | null>(null);

  const refresh = useCallback(async () => {
    setState(await fetchMembershipState());
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchMembershipState().then((next) => {
      if (!cancelled) setState(next);
    });
    if (!supabaseConfigured) return () => { cancelled = true; };
    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      fetchMembershipState().then((next) => {
        if (!cancelled) setState(next);
      });
    });
    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  return (
    <section
      className={className ? `card ${className}` : 'card'}
      aria-label="Your membership"
    >
      <span className="card-icon" aria-hidden="true">
        <Crown size={24} strokeWidth={2} />
      </span>
      <h3>Your membership</h3>
      {state === null ? (
        <p className="muted">Checking your membership…</p>
      ) : (
        <MembershipBody
          state={state}
          showDiscordForm={showDiscordForm}
          onLinked={refresh}
        />
      )}
    </section>
  );
}

function MembershipBody({
  state,
  showDiscordForm,
  onLinked,
}: {
  state: MembershipState;
  showDiscordForm: boolean;
  onLinked: () => Promise<void>;
}) {
  if (state.kind === 'unavailable') {
    return (
      <>
        <p>
          <span className="tag">Free</span>
        </p>
        <p className="muted">
          Everything free here — the Academy, strategy, journal and calculators
          — is yours without an account. Premium membership adds the private
          community for £9.99/month for the first 100 founding members.
        </p>
        <p style={{ marginBottom: 0 }}>
          <Link href="/community">See the community →</Link>
          {' · '}
          <Link href="/pricing">See Premium →</Link>
        </p>
      </>
    );
  }

  if (state.kind === 'signed-out') {
    return (
      <>
        <p>
          <span className="tag">No account yet</span>
        </p>
        <p className="muted">
          The Academy, strategy, journal, calculators and programme are free
          forever — that does not change. Premium adds the private community:
          daily trade diary and breakdowns, accountability and member Q&amp;A,
          for £9.99/month for the first 100 founding members.
        </p>
        <p style={{ marginBottom: 0 }}>
          <Link href="/journal">Sign in or create your free account →</Link>
          {' · '}
          <Link href="/community">See the community →</Link>
        </p>
      </>
    );
  }

  if (state.kind === 'none') {
    return (
      <>
        <p>
          <span className="tag">Free account</span>{' '}
          {state.email ? <span className="muted">{state.email}</span> : null}
        </p>
        <p className="muted">
          The Academy, strategy, journal, calculators and programme are free
          forever — that does not change. Premium adds the private community:
          daily trade diary and breakdowns, accountability and member Q&amp;A,
          for £9.99/month for the first 100 founding members.
        </p>
        <p className="muted small">
          Already joined and paid? Make sure you are signed in with the same
          email you paid with. Until membership automation is fully switched
          on, Neal verifies new members manually, so it can take a little
          while to show here — your access is never guessed at, and you will
          not be charged twice for waiting. If it still does not show, email{' '}
          <a href="mailto:support@forexmasterprofx.com">
            support@forexmasterprofx.com
          </a>
          .
        </p>
        <p>
          <Link className="btn" href={STRIPE_CHECKOUT_URL}>
            Become a Founding Member — £9.99/month
          </Link>
        </p>
        {showDiscordForm ? (
          <DiscordLinkForm
            linkedUserId={null}
            linkedUsername={null}
            intro="Already paid and waiting to be verified? You can still tell us your Discord details now, so Neal can add you to the private community as soon as your membership is confirmed. Your invite is issued privately after verification — there is no public invite link."
            onLinked={onLinked}
          />
        ) : null}
      </>
    );
  }

  const { membership } = state;
  const renewal = formatMembershipDate(membership.current_period_end);

  return (
    <>
      <p>
        <span className="tag">
          {membershipStatusLabel(membership.status)}
          {membership.founding ? ' · Founding member' : ''}
        </span>{' '}
        {state.email ? <span className="muted">{state.email}</span> : null}
      </p>

      {membership.status === 'active' ? (
        <>
          <p className="muted">
            Thank you — you are in. Your membership
            {membership.price_gbp
              ? ` is £${membership.price_gbp.toFixed(2)}/month`
              : ''}
            {membership.founding
              ? ', locked in at the founding price while you stay continuously subscribed'
              : ''}
            {renewal ? `, and renews on ${renewal}` : ''}. The daily diary,
            trade breakdowns and private community are yours — welcome aboard.
          </p>
          <p style={{ marginBottom: showDiscordForm ? undefined : 0 }}>
            <Link href="/hub">Premium Members&apos; Hub →</Link>
            {' · '}
            <Link href="/reviews">Daily diary &amp; breakdowns →</Link>
          </p>
        </>
      ) : null}

      {membership.status === 'past_due' ? (
        <p className="muted">
          There is a problem with your latest payment, so your membership
          needs attention. Please update your card via Stripe — look for the
          payment email from Stripe, or email{' '}
          <a href="mailto:support@forexmasterprofx.com">
            support@forexmasterprofx.com
          </a>{' '}
          and Neal will help you sort it. Once the payment goes through, your
          membership carries on as normal
          {membership.founding
            ? ' at your founding price'
            : ''}
          .
        </p>
      ) : null}

      {membership.status === 'cancelled' || membership.status === 'expired' ? (
        <>
          <p className="muted">
            Your Premium access has ended, so the private community and member
            diary are closed to this account for now. Everything free — the
            Academy, strategy, journal and calculators — is still yours,
            always. You would be very welcome back whenever you are ready;
            just bear in mind the founding £9.99/month price is only locked in
            while a membership stays continuously subscribed.
          </p>
          <p style={{ marginBottom: 0 }}>
            <Link className="btn" href={STRIPE_CHECKOUT_URL}>
              Rejoin the community — £9.99/month
            </Link>
          </p>
        </>
      ) : null}

      {showDiscordForm &&
      (membership.status === 'active' || membership.status === 'past_due') ? (
        <DiscordLinkForm
          linkedUserId={membership.discord_user_id}
          linkedUsername={membership.discord_username}
          intro={
            membership.discord_access === 'active'
              ? 'Your Discord access is marked active. If you ever change Discord accounts, update your details here so we can keep you in.'
              : 'Link your Discord account so we know who to let into the private community. Your invite is issued privately after verification — there is no public invite link.'
          }
          onLinked={onLinked}
        />
      ) : null}
    </>
  );
}

function DiscordLinkForm({
  linkedUserId,
  linkedUsername,
  intro,
  onLinked,
}: {
  linkedUserId: string | null;
  linkedUsername: string | null;
  intro: string;
  onLinked: () => Promise<void>;
}) {
  const [userId, setUserId] = useState(linkedUserId ?? '');
  const [username, setUsername] = useState(linkedUsername ?? '');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<
    { kind: 'ok' | 'error'; text: string } | null
  >(null);
  const [editing, setEditing] = useState(!linkedUserId);

  // Keep the fields in step if the record loads/changes underneath us.
  useEffect(() => {
    setUserId(linkedUserId ?? '');
    setUsername(linkedUsername ?? '');
    setEditing(!linkedUserId);
  }, [linkedUserId, linkedUsername]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!isValidDiscordUserId(userId)) {
      setMessage({
        kind: 'error',
        text: 'That does not look like a Discord user ID — it should be 17 to 20 digits, numbers only. Check the steps below and try again.',
      });
      return;
    }
    setBusy(true);
    setMessage(null);
    const result = await linkDiscord(userId, username);
    setBusy(false);
    if (result.ok) {
      setMessage({
        kind: 'ok',
        text: 'Saved — thank you. Your Discord role is applied once automation is switched on; until then, Neal will add you himself and send your private invite. There is no public invite link, so keep an eye on your email.',
      });
      setEditing(false);
      await onLinked();
    } else {
      setMessage({ kind: 'error', text: result.error });
    }
  }

  return (
    <div style={{ borderTop: '1px solid var(--line)', marginTop: 16, paddingTop: 16 }}>
      <h4 style={{ margin: '0 0 8px' }}>
        <MessageCircle
          size={18}
          strokeWidth={2}
          aria-hidden="true"
          style={{ verticalAlign: '-3px', marginRight: 6 }}
        />
        Your Discord access
      </h4>
      <p className="muted small">{intro}</p>

      {linkedUserId && !editing ? (
        <>
          <p className="small">
            <span className="tag">Discord linked</span>{' '}
            <span className="muted">
              {linkedUsername ? `${linkedUsername} · ` : ''}ID ending{' '}
              {linkedUserId.slice(-4)}
            </span>
          </p>
          <p style={{ marginBottom: 0 }}>
            <button
              type="button"
              className="btn secondary"
              onClick={() => setEditing(true)}
            >
              Update Discord details
            </button>
          </p>
        </>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="discord-user-id">Discord user ID</label>
          <input
            id="discord-user-id"
            name="discord-user-id"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="e.g. 123456789012345678"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            aria-describedby="discord-id-help"
          />
          <label htmlFor="discord-username">
            Discord username <span className="muted">(optional)</span>
          </label>
          <input
            id="discord-username"
            name="discord-username"
            type="text"
            autoComplete="off"
            placeholder="e.g. yourname"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <p id="discord-id-help" className="muted small">
            How to find your user ID: in Discord, open{' '}
            <strong>Settings → Advanced</strong> and switch on{' '}
            <strong>Developer Mode</strong>. Then right-click your own profile
            (or tap and hold on mobile) and choose{' '}
            <strong>Copy User ID</strong>. It is a long number — that is the
            one we need, not your username.
          </p>
          <p>
            <button type="submit" className="btn" disabled={busy}>
              {busy ? 'Saving…' : 'Save my Discord details'}
            </button>
          </p>
        </form>
      )}

      {message ? (
        <p
          role={message.kind === 'error' ? 'alert' : 'status'}
          className={message.kind === 'error' ? 'warn' : 'small'}
          style={message.kind === 'ok' ? { color: 'var(--green)', fontWeight: 600 } : undefined}
        >
          {message.text}
        </p>
      ) : null}
    </div>
  );
}
