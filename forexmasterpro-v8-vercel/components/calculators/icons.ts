import {
  Calculator,
  ChartLine,
  ClipboardCheck,
  Coins,
  LifeBuoy,
  Percent,
  Scale,
  TrendingDown,
  TrendingUp,
  Trophy,
  type LucideIcon,
} from 'lucide-react';

/** Icon per calculator slug, shared by the hub and the tool pages. */
export const CALCULATOR_ICONS: Record<string, LucideIcon> = {
  'position-size': Scale,
  'pip-value': Coins,
  'risk-to-reward': Trophy,
  margin: Percent,
  'profit-loss': TrendingUp,
  'drawdown-recovery': LifeBuoy,
  'losing-streak': TrendingDown,
  expectancy: Calculator,
  'account-growth': ChartLine,
  'prop-firm-readiness': ClipboardCheck,
};
