"use client";

import { X } from "lucide-react";
import { WHATS_NOT_INCLUDED } from "@/lib/config";

export default function WhatsNotIncluded() {
  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">What&apos;s Not Included</h3>
      <ul className="space-y-3">
        {WHATS_NOT_INCLUDED.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <X className="w-3 h-3 text-gray-400" />
            </div>
            <span className="text-sm text-gray-500">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
