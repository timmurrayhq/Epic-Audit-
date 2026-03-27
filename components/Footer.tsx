"use client";

import { Megaphone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Megaphone className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white">
              Epic <span className="text-indigo-400">Ads</span>
            </span>
          </div>
          <p className="text-sm text-center sm:text-right">
            &copy; {new Date().getFullYear()} Epic Ads. All rights reserved. Estimates are indicative and subject to final confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
