import type { ComponentType } from 'react';
import PositionSizeCalculator from './PositionSizeCalculator';
import PipValueCalculator from './PipValueCalculator';
import RiskRewardCalculator from './RiskRewardCalculator';
import MarginCalculator from './MarginCalculator';
import ProfitLossCalculator from './ProfitLossCalculator';
import DrawdownRecoveryCalculator from './DrawdownRecoveryCalculator';
import LosingStreakCalculator from './LosingStreakCalculator';
import ExpectancyCalculator from './ExpectancyCalculator';
import AccountGrowthCalculator from './AccountGrowthCalculator';
import PropFirmReadinessCalculator from './PropFirmReadinessCalculator';

/** Slug → tool component, used by app/calculators/[slug]/page.tsx. */
export const CALCULATOR_COMPONENTS: Record<string, ComponentType> = {
  'position-size': PositionSizeCalculator,
  'pip-value': PipValueCalculator,
  'risk-to-reward': RiskRewardCalculator,
  margin: MarginCalculator,
  'profit-loss': ProfitLossCalculator,
  'drawdown-recovery': DrawdownRecoveryCalculator,
  'losing-streak': LosingStreakCalculator,
  expectancy: ExpectancyCalculator,
  'account-growth': AccountGrowthCalculator,
  'prop-firm-readiness': PropFirmReadinessCalculator,
};
