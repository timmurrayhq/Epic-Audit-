"use client";

import { EstimateResult } from "@/lib/types";
import { formatCurrency } from "@/lib/currencies";

interface Props {
  estimate: EstimateResult;
  currency: string;
}

export default function PlatformBreakdown({ estimate, currency }: Props) {
  if (estimate.platforms.length === 0) return null;

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Per-Platform Breakdown</h3>
      <div className="overflow-x-auto -mx-4 px-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 pr-4 font-medium text-gray-500 whitespace-nowrap">Platform</th>
              <th className="text-right py-2 px-2 font-medium text-gray-500 whitespace-nowrap">Daily Budget</th>
              <th className="text-right py-2 px-2 font-medium text-gray-500 whitespace-nowrap">Mgmt Fee</th>
              {estimate.useEpicAccount && (
                <th className="text-right py-2 px-2 font-medium text-gray-500 whitespace-nowrap">Transfer Fee</th>
              )}
              <th className="text-right py-2 px-2 font-medium text-gray-500 whitespace-nowrap">Net Ad Spend/day</th>
              <th className="text-right py-2 pl-2 font-medium text-gray-500 whitespace-nowrap">Gross Total</th>
            </tr>
          </thead>
          <tbody>
            {estimate.platforms.map((p) => (
              <tr key={p.platformId} className="border-b border-gray-100">
                <td className="py-2.5 pr-4 font-medium text-gray-900 whitespace-nowrap">{p.platformName}</td>
                <td className="py-2.5 px-2 text-right text-gray-700 whitespace-nowrap">
                  {formatCurrency(p.dailyBudget, currency)}
                </td>
                <td className="py-2.5 px-2 text-right text-gray-700 whitespace-nowrap">
                  {(p.managementFeeRate * 100).toFixed(1)}% ({formatCurrency(p.managementFeeDaily, currency)}/d)
                </td>
                {estimate.useEpicAccount && (
                  <td className="py-2.5 px-2 text-right text-gray-700 whitespace-nowrap">
                    {formatCurrency(p.transferFeeDaily, currency)}/d
                  </td>
                )}
                <td className="py-2.5 px-2 text-right text-gray-700 whitespace-nowrap">
                  {formatCurrency(p.netDailyAdSpend, currency)}
                </td>
                <td className="py-2.5 pl-2 text-right font-medium text-gray-900 whitespace-nowrap">
                  {formatCurrency(p.grossTotal, currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
