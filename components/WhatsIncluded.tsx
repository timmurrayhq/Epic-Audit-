"use client";

import { Check } from "lucide-react";
import { WHATS_INCLUDED } from "@/lib/config";

export default function WhatsIncluded() {
  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">What&apos;s Included</h3>
      <ul className="space-y-3">
        {WHATS_INCLUDED.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-green-600" />
            </div>
            <span className="text-sm text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
