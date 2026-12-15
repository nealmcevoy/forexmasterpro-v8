'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CalcFooter,
  CalcShell,
  ExampleBox,
  FormulaBox,
  ResultBox,
} from './shared';

type Item = {
  id: string;
  title: string;
  detail: string;
};

const ITEMS: Item[] = [
  {
    id: 'demo-record',
    title: 'I have a consistent demo record',
    detail:
      'Weeks or months of demo trades following one written plan — not a handful of lucky wins. A prop firm challenge is an exam; demo is where you revise for it.',
  },
  {
    id: 'journal',
    title: 'I keep a trading journal',
    detail:
      'Every trade (and no-trade day) logged honestly, so you know your real win rate and expectancy rather than your remembered ones.',
  },
  {
    id: 'drawdown-rules',
    title: 'I understand the drawdown rules of the firm I am considering',
    detail:
      'Daily loss limit, maximum overall drawdown, and whether the maximum trails your balance. These rules end more challenges than bad trades do — read the firm\'s own terms carefully.',
  },
  {
    id: 'position-sizing',
    title: 'I understand position sizing',
    detail:
      'You can work out your lot size from your planned risk and stop distance before entering, every time, without guessing.',
  },
  {
    id: 'afford-fee',
    title: 'I can afford to lose the challenge fee',
    detail:
      'The fee is money you can genuinely afford to lose, with no pressure to "win it back". Fees can be lost in full, and funding is not guaranteed.',
  },
  {
    id: 'no-revenge',
    title: 'I can stop after a loss — no revenge trading',
    detail:
      'When a trade loses, you can close the platform and wait for the next setup rather than immediately trading bigger to recover.',
  },
  {
    id: 'rules-detail',
    title: 'I have read the small print',
    detail:
      'News-trading restrictions, holding over weekends, minimum trading days, payout conditions and profit splits — the details that decide whether a "pass" actually pays.',
  },
  {
    id: 'time',
    title: 'I have calm time to trade the challenge properly',
    detail:
      'Challenges have their own pace and rules. If life is hectic right now, a challenge can wait — the fee will still be there when you are ready, and so will the market.',
  },
];

function summary(ticked: number, total: number): string {
  if (ticked === 0)
    return 'Nothing ticked yet — and that is fine. This list is a map of what to build first, ideally on a free demo account.';
  if (ticked <= 3)
    return 'Early days. The kindest thing you can do for your wallet is keep practising on demo and build these habits before any fee is involved.';
  if (ticked <= 5)
    return 'Getting somewhere. The unticked boxes are your homework — each one you close makes a future challenge less of a gamble and more of a test you have prepared for.';
  if (ticked < total)
    return 'Nearly there on paper. Close the remaining gaps first; they are usually the ones that matter most under pressure.';
  return 'You have covered the basics on paper. That still does not guarantee passing — markets are markets, rules are strict, and fees can be lost. It simply means you would be paying for a test you have genuinely prepared for, which is the only sensible way to pay for one.';
}

export default function PropFirmReadinessCalculator() {
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const count = ITEMS.filter((item) => ticked[item.id]).length;

  return (
    <CalcShell>
      <p>
        Prop firm challenges can look like a shortcut: pay a fee, pass an evaluation,
        trade a larger account. Sometimes they suit a prepared trader. Often, the fee
        is simply lost by someone who was not ready yet. This honest self-check helps
        you see which side of that line you are on today — tick only what is genuinely
        true, not what you intend to sort out later.
      </p>

      <section className="card" style={{ margin: '20px 0' }}>
        {ITEMS.map((item) => (
          <label key={item.id} className="check-row" htmlFor={`pf-${item.id}`}>
            <input
              id={`pf-${item.id}`}
              type="checkbox"
              checked={Boolean(ticked[item.id])}
              onChange={(e) =>
                setTicked((prev) => ({ ...prev, [item.id]: e.target.checked }))
              }
            />
            <span>
              <strong>{item.title}</strong>
              <br />
              <span className="muted small">{item.detail}</span>
            </span>
          </label>
        ))}
      </section>

      <ResultBox main={`${count} of ${ITEMS.length} ticked`}>
        <p>{summary(count, ITEMS.length)}</p>
        <p>
          Whatever your score, remember: challenge fees can be lost in full, funding
          is not guaranteed, and no checklist — including this one — can promise you
          will pass.
        </p>
      </ResultBox>

      <FormulaBox>
        <p>
          There is no formula here, deliberately. Readiness is not a score to game; it
          is a set of habits that protect you when a challenge gets uncomfortable —
          a losing streak inside a daily drawdown limit, with a fee already paid, is
          exactly when journal habits, position sizing and the ability to stop matter
          most.
        </p>
        <p>
          Two free lessons cover the ground properly:{' '}
          <Link href="/academy/prop-firms-and-their-risks">
            prop firms and their risks
          </Link>{' '}
          and{' '}
          <Link href="/academy/position-sizing-and-risk-management">
            position sizing and risk management
          </Link>
          . And if you want the wider picture first, our{' '}
          <Link href="/prop-firms">prop firms hub</Link> explains how these firms work
          before naming any of them.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          Imagine a trader who ticks five of the eight: solid demo record, journal,
          sizing understood, fee affordable, time available — but they have not read
          the drawdown rules or the small print, and they know they sometimes chase
          losses. The honest reading is &ldquo;not yet&rdquo;: the three gaps are
          precisely the ones most likely to end a challenge. A fortnight spent closing
          them on demo costs nothing; learning the same lessons inside a paid challenge
          costs the fee.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}
