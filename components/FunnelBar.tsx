"use client";

interface FunnelBarProps {
  label: string;
  value: number;
  maxValue: number;
  color: string;
  count?: number;
}

export default function FunnelBar({
  label,
  value,
  maxValue,
  color,
  count,
}: FunnelBarProps) {
  const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-gray-700 dark:text-gray-300">
          {label}
        </span>
        <span className="text-gray-500 dark:text-gray-400">
          {percentage.toFixed(0)}%{count !== undefined ? ` (${count})` : ""}
        </span>
      </div>
      <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}
