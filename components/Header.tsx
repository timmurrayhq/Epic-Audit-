"use client";

import { Megaphone } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Epic <span className="text-indigo-600">Ads</span>
            </span>
          </a>
          <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#platforms" className="hover:text-indigo-600 transition-colors">Platforms</a>
            <a href="#calculator" className="hover:text-indigo-600 transition-colors">Calculator</a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How It Works</a>
            <a href="#faq" className="hover:text-indigo-600 transition-colors">FAQ</a>
          </nav>
          <a
            href="#booking"
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
          >
            Book a Call
          </a>
        </div>
      </div>
    </header>
  );
}
