export interface Platform {
  id: string;
  name: string;
  icon: string;
  minDailyBudget: number;
}

export interface FeeTier {
  minDaily: number;
  maxDaily: number;
  rate: number;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  rate: number;
  decimals?: number;
}

export interface DurationPreset {
  label: string;
  days: number;
}

export interface PlatformSelection {
  platformId: string;
  dailyBudget: number;
}

export interface CalculatorState {
  selectedPlatforms: PlatformSelection[];
  durationDays: number;
  useEpicAccount: boolean;
  currency: string;
}

export interface FeeBreakdown {
  platformId: string;
  platformName: string;
  dailyBudget: number;
  durationDays: number;
  grossTotal: number;
  managementFeeRate: number;
  managementFeeDaily: number;
  managementFeeTotal: number;
  transferFeeDaily: number;
  transferFeeTotal: number;
  netDailyAdSpend: number;
  netTotalAdSpend: number;
}

export interface EstimateResult {
  platforms: FeeBreakdown[];
  totalDailyBudget: number;
  totalGross: number;
  totalManagementFees: number;
  totalTransferFees: number;
  totalNetAdSpend: number;
  onboardingFee: number;
  grandTotal: number;
  durationDays: number;
  useEpicAccount: boolean;
}

export interface LeadFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  notes: string;
  estimate: EstimateResult | null;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type CalculatorAction =
  | { type: "TOGGLE_PLATFORM"; platformId: string }
  | { type: "SET_BUDGET"; platformId: string; amount: number }
  | { type: "SET_DURATION"; days: number }
  | { type: "SET_ACCOUNT_TYPE"; useEpic: boolean }
  | { type: "SET_CURRENCY"; code: string }
  | { type: "RESET" };
