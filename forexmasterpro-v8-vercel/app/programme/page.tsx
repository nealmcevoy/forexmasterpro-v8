import type { Metadata } from 'next';
import { CalendarDays } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import ProgrammeClient from '@/components/programme/ProgrammeClient';
import AchievementsPanel from '@/components/achievements/AchievementsPanel';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { catalog } from '@/lib/academy';
import { RISK_WARNING } from '@/lib/data';

export const metadata: Metadata = {
  title: '30-Day Trader Development Programme | ForexMasterProFX',
  description:
    'A free, interactive 30-day programme: learn the foundations, master one mechanical EUR/USD strategy, practise on demo and journal every day. Progress is saved on your device. Education only — completing it does not guarantee profitability.',
};

export default function ProgrammePage() {
  const stageSlugs = catalog().stages.map((s) => s.lessons.map((l) => l.slug));

  return (
    <>
      <SectionHeader
        icon={CalendarDays}
        eyebrow="Free · Demo and practice only"
        title="30-Day Trader Development Programme"
        sub="One strategy. One trade a day at most. Thirty days of learning it properly, practising it on demo, and writing it all down."
      />

      <p>
        This programme is completely free, and it is built the way we believe
        trading should be learned: foundations first, then one simple,
        mechanical strategy, then disciplined demo practice with an honest
        journal. Each day has a goal, a task and a short reflection to write.
        Tick days off as you complete them — your progress and notes are saved
        on this device, so you can pick up exactly where you left off.
      </p>
      <p>
        A few honest things before you start. Everything here is demo and
        practice only — no real money, and no signals or trade calls.
        Completing the programme does not guarantee profitability, and it does
        not mean you are ready to trade real money; nobody can promise you
        that in 30 days, and you should be wary of anyone who does. There is
        no certificate at the end either — what you get instead is a month of
        journalled practice and a clear picture of your own discipline, which
        is worth far more.
      </p>
      <p>
        Go at your own pace. A missed calendar day breaks nothing, and a
        no-trade day followed properly counts as a success. One day at a time,
        same rules every time — that is the whole idea.
      </p>

      <ProgrammeClient />

      <AchievementsPanel stageSlugs={stageSlugs} />

      <CommunityInvite line="Working through the programme and want a second pair of eyes on your setup or your journal?" />

      <NextStep
        title="Not sure where to begin?"
        text="If Day 1 feels like a big step, start with the roadmap — it lays out the whole journey in order, free, with no account needed."
        href="/start-here"
        cta="Open the Start Here roadmap"
      />

      <p className="warn" role="note">
        {RISK_WARNING}
      </p>
    </>
  );
}
