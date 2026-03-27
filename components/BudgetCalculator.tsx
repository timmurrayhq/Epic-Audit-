"use client";

import { useReducer, useMemo, useCallback } from "react";
import { CalculatorState, CalculatorAction, EstimateResult } from "@/lib/types";
import { PLATFORMS } from "@/lib/config";
import { calculateEstimate } from "@/lib/calculator";
import PlatformSelector from "./PlatformSelector";
import BudgetInput from "./BudgetInput";
import DurationSelector from "./DurationSelector";
import AccountOption from "./AccountOption";
import CurrencySelector from "./CurrencySelector";
import PlatformBreakdown from "./PlatformBreakdown";
import EstimateSummaryCard from "./EstimateSummary";

const DEFAULT_DAILY_BUDGET = 50;

const initialState: CalculatorState = {
  selectedPlatforms: [],
  durationDays: 30,
  useEpicAccount: false,
  currency: "USD",
};

function reducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
  switch (action.type) {
    case "TOGGLE_PLATFORM": {
      const exists = state.selectedPlatforms.find((p) => p.platformId === action.platformId);
      if (exists) {
        return {
          ...state,
          selectedPlatforms: state.selectedPlatforms.filter((p) => p.platformId !== action.platformId),
        };
      }
      const platform = PLATFORMS.find((p) => p.id === action.platformId);
      return {
        ...state,
        selectedPlatforms: [
          ...state.selectedPlatforms,
          { platformId: action.platformId, dailyBudget: platform?.minDailyBudget ?? DEFAULT_DAILY_BUDGET },
        ],
      };
    }
    case "SET_BUDGET":
      return {
        ...state,
        selectedPlatforms: state.selectedPlatforms.map((p) =>
          p.platformId === action.platformId ? { ...p, dailyBudget: action.amount } : p
        ),
      };
    case "SET_DURATION":
      return { ...state, durationDays: action.days };
    case "SET_ACCOUNT_TYPE":
      return { ...state, useEpicAccount: action.useEpic };
    case "SET_CURRENCY":
      return { ...state, currency: action.code };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

interface Props {
  onEstimateChange?: (estimate: EstimateResult | null) => void;
}

export default function BudgetCalculator({ onEstimateChange }: Props) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const estimate = useMemo(() => {
    if (state.selectedPlatforms.length === 0) return null;
    const result = calculateEstimate(state);
    return result;
  }, [state]);

  // Notify parent of estimate changes
  useMemo(() => {
    onEstimateChange?.(estimate);
  }, [estimate, onEstimateChange]);

  const handleToggle = useCallback((platformId: string) => {
    dispatch({ type: "TOGGLE_PLATFORM", platformId });
  }, []);

  const handleBudgetChange = useCallback((platformId: string, amount: number) => {
    dispatch({ type: "SET_BUDGET", platformId, amount });
  }, []);

  const handleBookCall = useCallback(() => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section id="calculator" className="py-16 sm:py-20 bg-white scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Budget Calculator</h2>
          <p className="mt-3 text-gray-600">
            Get an instant estimate for your managed ad campaigns.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-8 space-y-8">
          <PlatformSelector
            selectedPlatforms={state.selectedPlatforms}
            onToggle={handleToggle}
          />

          {state.selectedPlatforms.length > 0 && (
            <>
              <BudgetInput
                selectedPlatforms={state.selectedPlatforms}
                onBudgetChange={handleBudgetChange}
              />

              <DurationSelector
                value={state.durationDays}
                onChange={(days) => dispatch({ type: "SET_DURATION", days })}
              />

              <AccountOption
                useEpicAccount={state.useEpicAccount}
                onChange={(useEpic) => dispatch({ type: "SET_ACCOUNT_TYPE", useEpic })}
              />

              <CurrencySelector
                value={state.currency}
                onChange={(code) => dispatch({ type: "SET_CURRENCY", code })}
              />
            </>
          )}

          {estimate && (
            <div className="space-y-6 pt-4 border-t border-gray-200">
              <PlatformBreakdown estimate={estimate} currency={state.currency} />
              <EstimateSummaryCard
                estimate={estimate}
                currency={state.currency}
                onBookCall={handleBookCall}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
