"use client";

import { MousePointerClick, Calculator, PhoneCall, Rocket } from "lucide-react";

const STEPS = [
  {
    icon: MousePointerClick,
    title: "Choose Platforms",
    description: "Select the ad platforms where you want to run campaigns.",
  },
  {
    icon: Calculator,
    title: "Set Your Budget",
    description: "Enter your daily budget per platform and campaign duration.",
  },
  {
    icon: PhoneCall,
    title: "Book a Call",
    description: "Review your estimate and book a free 15-minute discovery call.",
  },
  {
    icon: Rocket,
    title: "Launch Campaigns",
    description: "We build, launch, and optimize your campaigns within 5-7 days.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
          <p className="mt-3 text-gray-600">Four simple steps to get your ads running.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {i + 1}
                </span>
                <step.icon className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
