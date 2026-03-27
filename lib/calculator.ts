import { FEE_TIERS, ONBOARDING, TRANSFER_FEE_RATE, PLATFORMS } from "./config";
import { CalculatorState, EstimateResult, FeeBreakdown } from "./types";

export function getManagementFeeRate(dailyBudget: number): number {
  for (const tier of FEE_TIERS) {
    if (dailyBudget >= tier.minDaily && dailyBudget <= tier.maxDaily) {
      return tier.rate;
    }
  }
  return FEE_TIERS[FEE_TIERS.length - 1].rate;
}

export function calculatePlatformFees(
  platformId: string,
  dailyBudget: number,
  durationDays: number,
  useEpicAccount: boolean
): FeeBreakdown {
  const platform = PLATFORMS.find((p) => p.id === platformId);
  const platformName = platform?.name ?? platformId;

  const managementFeeRate = getManagementFeeRate(dailyBudget);
  const managementFeeDaily = dailyBudget * managementFeeRate;
  const transferFeeDaily = useEpicAccount ? dailyBudget * TRANSFER_FEE_RATE : 0;
  const netDailyAdSpend = dailyBudget - managementFeeDaily - transferFeeDaily;

  const grossTotal = dailyBudget * durationDays;
  const managementFeeTotal = managementFeeDaily * durationDays;
  const transferFeeTotal = transferFeeDaily * durationDays;
  const netTotalAdSpend = netDailyAdSpend * durationDays;

  return {
    platformId,
    platformName,
    dailyBudget,
    durationDays,
    grossTotal,
    managementFeeRate,
    managementFeeDaily,
    managementFeeTotal,
    transferFeeDaily,
    transferFeeTotal,
    netDailyAdSpend,
    netTotalAdSpend,
  };
}

export function calculateOnboardingFee(platformCount: number): number {
  if (platformCount <= 0) return 0;
  return ONBOARDING.firstPlatform + ONBOARDING.additionalPlatform * (platformCount - 1);
}

export function calculateEstimate(state: CalculatorState): EstimateResult {
  const platforms = state.selectedPlatforms.map((p) =>
    calculatePlatformFees(p.platformId, p.dailyBudget, state.durationDays, state.useEpicAccount)
  );

  const totalDailyBudget = platforms.reduce((sum, p) => sum + p.dailyBudget, 0);
  const totalGross = platforms.reduce((sum, p) => sum + p.grossTotal, 0);
  const totalManagementFees = platforms.reduce((sum, p) => sum + p.managementFeeTotal, 0);
  const totalTransferFees = platforms.reduce((sum, p) => sum + p.transferFeeTotal, 0);
  const totalNetAdSpend = platforms.reduce((sum, p) => sum + p.netTotalAdSpend, 0);
  const onboardingFee = calculateOnboardingFee(platforms.length);
  const grandTotal = totalGross + onboardingFee;

  return {
    platforms,
    totalDailyBudget,
    totalGross,
    totalManagementFees,
    totalTransferFees,
    totalNetAdSpend,
    onboardingFee,
    grandTotal,
    durationDays: state.durationDays,
    useEpicAccount: state.useEpicAccount,
  };
}
