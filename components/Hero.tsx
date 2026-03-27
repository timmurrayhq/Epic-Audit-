"use client";

import { ArrowDown, TrendingUp, Target, BarChart3 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4" />
            Managed Advertising Campaigns
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight text-balance">
            Scale Your Business with{" "}
            <span className="text-indigo-600">Paid Ads</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto text-balance">
            Get transparent, upfront pricing for fully managed ad campaigns across
            Google, Meta, TikTok, Snapchat and more. No hidden fees.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#calculator"
              className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-3.5 rounded-xl text-base font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              Estimate Your Costs
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto flex items-center justify-center gap-2 text-gray-700 px-8 py-3.5 rounded-xl text-base font-semibold border border-gray-200 hover:border-gray-300 transition-colors"
            >
              How It Works
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { icon: Target, label: "Precision Targeting", desc: "Reach your ideal audience" },
            { icon: BarChart3, label: "Weekly Reports", desc: "Track every dollar spent" },
            { icon: TrendingUp, label: "Ongoing Optimization", desc: "Maximize your ROI" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                <p className="text-gray-500 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
