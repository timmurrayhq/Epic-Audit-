"use client";

const NICHES = [
  { value: "food-beverage", label: "Food & Beverage" },
  { value: "fashion", label: "Fashion" },
  { value: "beauty", label: "Beauty & Cosmetics" },
  { value: "real-estate", label: "Real Estate" },
  { value: "automotive", label: "Automotive" },
  { value: "education", label: "Education" },
  { value: "healthcare", label: "Healthcare" },
  { value: "tech", label: "Technology" },
  { value: "travel-hospitality", label: "Travel & Hospitality" },
  { value: "retail", label: "Retail" },
  { value: "financial-services", label: "Financial Services" },
  { value: "media", label: "Media & Entertainment" },
  { value: "non-profit", label: "Non-Profit" },
  { value: "sports", label: "Sports" },
  { value: "government", label: "Government" },
  { value: "general", label: "General / Other" },
];

interface NicheSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function NicheSelector({
  value,
  onChange,
}: NicheSelectorProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
    >
      <option value="">Select your industry...</option>
      {NICHES.map((niche) => (
        <option key={niche.value} value={niche.value}>
          {niche.label}
        </option>
      ))}
    </select>
  );
}

export { NICHES };
