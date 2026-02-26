"use client";

interface ScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  label?: string;
}

function getScoreColor(score: number): string {
  if (score >= 80) return "text-green-500";
  if (score >= 60) return "text-yellow-500";
  if (score >= 40) return "text-orange-500";
  return "text-red-500";
}

function getStrokeColor(score: number): string {
  if (score >= 80) return "stroke-green-500";
  if (score >= 60) return "stroke-yellow-500";
  if (score >= 40) return "stroke-orange-500";
  return "stroke-red-500";
}

const sizes = {
  sm: { width: 64, strokeWidth: 4, fontSize: "text-sm" },
  md: { width: 96, strokeWidth: 6, fontSize: "text-xl" },
  lg: { width: 128, strokeWidth: 8, fontSize: "text-3xl" },
};

export default function ScoreBadge({
  score,
  size = "md",
  label,
}: ScoreBadgeProps) {
  const { width, strokeWidth, fontSize } = sizes[size];
  const radius = (width - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width, height: width }}>
        <svg
          width={width}
          height={width}
          className="-rotate-90"
        >
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`transition-all duration-1000 ease-out ${getStrokeColor(score)}`}
          />
        </svg>
        <div
          className={`absolute inset-0 flex items-center justify-center font-bold ${fontSize} ${getScoreColor(score)}`}
        >
          {score}
        </div>
      </div>
      {label && (
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
          {label}
        </span>
      )}
    </div>
  );
}
