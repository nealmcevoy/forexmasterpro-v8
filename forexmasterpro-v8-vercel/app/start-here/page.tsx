import { Suspense } from 'react';
import { Map } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import RoadmapClient from '@/components/start-here/RoadmapClient';
import { STAGES, TOTAL_LESSONS } from '@/lib/academy';

export const metadata = {
  title: 'Start Here — Your Personal Trading Roadmap | ForexMasterProFX',
  description:
    'A free seven-step roadmap from complete beginner to a practised, journalled routine: learn the fundamentals, set up TradingView, master the Sydney breakout strategy and choose your pathway. No account needed — progress is saved on your device.',
};

export default function StartHerePage() {
  return (
    <>
      <SectionHeader
        icon={Map}
        eyebrow="Start Here · Free · No account needed"
        title="Your Personal Trading Roadmap"
        sub="Seven steps, in order, at your own pace — from your very first lesson to a practised routine you can actually stick to."
      />
      <p>
        New to trading, or tired of bouncing from one idea to the next? This is
        the path Neal wishes someone had handed him years ago: learn the
        fundamentals, set your charts up properly, learn one simple mechanical
        strategy, practise it without risking money, and only then decide how —
        or whether — to trade it for real.
      </p>
      <p>
        The whole roadmap is <strong>free</strong>, and you do not need an
        account. Answer two quick questions so it can point you the right way,
        tick each step off as you finish it, and your progress is saved on this
        device for next time. Everything here is education only — no signals,
        no hype, and no pressure to spend anything.
      </p>
      <Suspense fallback={<p className="muted">Loading your roadmap…</p>}>
        <RoadmapClient
          totalLessons={TOTAL_LESSONS}
          stageOneLessons={STAGES[0].lessons.length}
        />
      </Suspense>
    </>
  );
}
