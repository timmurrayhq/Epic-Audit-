"use client";

import { useState } from "react";
import { DURATION_PRESETS, MIN_CUSTOM_DURATION, MAX_CUSTOM_DURATION } from "@/lib/config";

interface Props {
  value: number;
  onChange: (days: number) => void;
}

export default function DurationSelector({ value, onChange }: Props) {
  const [isCustom, setIsCustom] = useState(
    !DURATION_PRESETS.some((p) => p.days === value)
  );

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-900 mb-3">
        Campaign Duration
      </label>
      <div className="flex flex-wrap gap-2">
        {DURATION_PRESETS.map((preset) => (
          <button
            key={preset.days}
            onClick={() => {
              setIsCustom(false);
              onChange(preset.days);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              !isCustom && value === preset.days
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {preset.label}
          </button>
        ))}
        <button
          onClick={() => {
            setIsCustom(true);
            if (DURATION_PRESETS.some((p) => p.days === value)) {
              onChange(value);
            }
          }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            isCustom
              ? "bg-indigo-600 text-white shadow-sm"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          Custom
        </button>
      </div>
      {isCustom && (
        <div className="mt-3 flex items-center gap-2">
          <input
            type="number"
            min={MIN_CUSTOM_DURATION}
            max={MAX_CUSTOM_DURATION}
            value={value}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v >= MIN_CUSTOM_DURATION && v <= MAX_CUSTOM_DURATION) {
                onChange(v);
              }
            }}
            className="w-24 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <span className="text-sm text-gray-500">days ({MIN_CUSTOM_DURATION}-{MAX_CUSTOM_DURATION})</span>
        </div>
      )}
    </div>
  );
}
