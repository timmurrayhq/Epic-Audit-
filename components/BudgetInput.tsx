"use client";

import { Search, Monitor, Youtube, Facebook, Instagram, Users, Camera, Music, DollarSign } from "lucide-react";
import { PLATFORMS } from "@/lib/config";
import { PlatformSelection } from "@/lib/types";
import { getManagementFeeRate } from "@/lib/calculator";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Search, Monitor, Youtube, Facebook, Instagram, Users, Camera, Music,
};

interface Props {
  selectedPlatforms: PlatformSelection[];
  onBudgetChange: (platformId: string, amount: number) => void;
}

export default function BudgetInput({ selectedPlatforms, onBudgetChange }: Props) {
  if (selectedPlatforms.length === 0) return null;

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-900 mb-3">
        Daily Budget per Platform (USD)
      </label>
      <div className="space-y-3">
        {selectedPlatforms.map((selection) => {
          const platform = PLATFORMS.find((p) => p.id === selection.platformId);
          if (!platform) return null;
          const Icon = ICON_MAP[platform.icon] || Search;
          const feeRate = getManagementFeeRate(selection.dailyBudget);

          return (
            <div key={selection.platformId} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
              <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center border border-gray-200 shrink-0">
                <Icon className="w-4 h-4 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{platform.name}</p>
                <p className="text-xs text-gray-500">{(feeRate * 100).toFixed(1)}% mgmt fee</p>
              </div>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  min={platform.minDailyBudget}
                  value={selection.dailyBudget}
                  onChange={(e) =>
                    onBudgetChange(selection.platformId, Math.max(platform.minDailyBudget, Number(e.target.value) || platform.minDailyBudget))
                  }
                  className="w-28 pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
