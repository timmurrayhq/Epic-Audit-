"use client";

import { useState, useCallback } from "react";
import { EstimateResult } from "@/lib/types";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SupportedPlatforms from "@/components/SupportedPlatforms";
import BudgetCalculator from "@/components/BudgetCalculator";
import HowItWorks from "@/components/HowItWorks";
import WhatsIncluded from "@/components/WhatsIncluded";
import WhatsNotIncluded from "@/components/WhatsNotIncluded";
import FAQ from "@/components/FAQ";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [estimate, setEstimate] = useState<EstimateResult | null>(null);

  const handleEstimateChange = useCallback((est: EstimateResult | null) => {
    setEstimate(est);
  }, []);

  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <SupportedPlatforms />
      <BudgetCalculator onEstimateChange={handleEstimateChange} />
      <HowItWorks />
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Scope of Service</h2>
            <p className="mt-3 text-gray-600">Clear expectations on what we deliver.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <WhatsIncluded />
            <WhatsNotIncluded />
          </div>
        </div>
      </section>
      <FAQ />
      <BookingSection estimate={estimate} />
      <Footer />
    </main>
  );
}
