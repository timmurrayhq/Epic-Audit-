"use client";

import { Search, Monitor, Youtube, Facebook, Instagram, Users, Camera, Music, Check } from "lucide-react";
import { PLATFORMS } from "@/lib/config";
import { PlatformSelection } from "@/lib/types";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Search, Monitor, Youtube, Facebook, Instagram, Users, Camera, Music,
};

interface Props {
  selectedPlatforms: PlatformSelection[];
  onToggle: (platformId: string) => void;
}

export default function PlatformSelector({ selectedPlatforms, onToggle }: Props) {
  const selectedIds = new Set(selectedPlatforms.map((p) => p.platformId));

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-900 mb-3">
        Select Ad Platforms
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {PLATFORMS.map((platform) => {
          const Icon = ICON_MAP[platform.icon] || Search;
          const isSelected = selectedIds.has(platform.id);
          return (
            <button
              key={platform.id}
              onClick={() => onToggle(platform.id)}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center ${
                isSelected
                  ? "border-indigo-600 bg-indigo-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
              <Icon className={`w-6 h-6 ${isSelected ? "text-indigo-600" : "text-gray-500"}`} />
              <span className={`text-xs font-medium ${isSelected ? "text-indigo-700" : "text-gray-600"}`}>
                {platform.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
