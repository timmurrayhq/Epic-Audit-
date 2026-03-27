"use client";

import { EstimateResult } from "@/lib/types";
import { formatCurrency } from "@/lib/currencies";
import { ArrowRight } from "lucide-react";

interface Props {
  estimate: EstimateResult;
  currency: string;
  onBookCall: () => void;
}

export default function EstimateSummary({ estimate, currency, onBookCall }: Props) {
  if (estimate.platforms.length === 0) return null;

  const rows = [
    { label: "Platforms selected", value: `${estimate.platforms.length}` },
    { label: `Total daily budget (${estimate.durationDays} days)`, value: formatCurrency(estimate.totalGross, currency) },
    { label: "Total management fees", value: formatCurrency(estimate.totalManagementFees, currency) },
  ];

  if (estimate.useEpicAccount) {
    rows.push({ label: "Total transfer fees (7%)", value: formatCurrency(estimate.totalTransferFees, currency) });
  }

  rows.push(
    { label: "Net ad spend (actual media budget)", value: formatCurrency(estimate.totalNetAdSpend, currency) },
    { label: "One-time onboarding fee", value: formatCurrency(estimate.onboardingFee, currency) },
  );

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-100">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Estimate Summary</h3>
      <div className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{row.label}</span>
            <span className="font-medium text-gray-900">{row.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-indigo-200">
        <div className="flex items-center justify-between">
          <span className="text-base font-bold text-gray-900">Total Estimated Cost</span>
          <span className="text-2xl font-bold text-indigo-600">
            {formatCurrency(estimate.grandTotal, currency)}
          </span>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Includes {formatCurrency(estimate.totalGross, currency)} campaign budget + {formatCurrency(estimate.onboardingFee, currency)} onboarding
        </p>
      </div>
      <button
        onClick={onBookCall}
        className="mt-5 w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
      >
        Book Your Discovery Call
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
