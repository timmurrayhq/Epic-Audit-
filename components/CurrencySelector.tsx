"use client";

import { CURRENCIES } from "@/lib/config";

interface Props {
  value: string;
  onChange: (code: string) => void;
}

export default function CurrencySelector({ value, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-900 mb-2">
        Display Currency
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full sm:w-auto px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.symbol} {c.code} — {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}
