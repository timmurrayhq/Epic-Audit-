"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { EstimateResult } from "@/lib/types";
import { formatCurrency } from "@/lib/currencies";

interface Props {
  estimate: EstimateResult | null;
}

export default function LeadCaptureForm({ estimate }: Props) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Store in localStorage for now (Supabase-ready structure)
    const lead = {
      ...form,
      estimate,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem("epic_ads_leads") || "[]");
      existing.push(lead);
      localStorage.setItem("epic_ads_leads", JSON.stringify(existing));
    } catch {
      // Silently handle storage errors
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 rounded-xl p-8 text-center border border-green-100">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send className="w-5 h-5 text-green-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Thank you!</h3>
        <p className="text-sm text-gray-600">
          We&apos;ve received your details. Our team will be in touch within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-bold text-gray-900 mb-2">Get in Touch</h3>
      <p className="text-sm text-gray-500 mb-4">
        Share your details and we&apos;ll reach out to discuss your campaign.
      </p>

      {estimate && estimate.platforms.length > 0 && (
        <div className="bg-indigo-50 rounded-lg p-3 mb-4">
          <p className="text-xs font-medium text-indigo-700 mb-1">Your Estimate</p>
          <p className="text-sm text-indigo-900">
            {estimate.platforms.length} platform{estimate.platforms.length > 1 ? "s" : ""} &middot;{" "}
            {estimate.durationDays} days &middot;{" "}
            <span className="font-bold">{formatCurrency(estimate.grandTotal, "USD")}</span>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          type="text"
          placeholder="Full name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <input
          type="text"
          placeholder="Company"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          type="email"
          placeholder="Email address *"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <input
          type="tel"
          placeholder="Phone / WhatsApp"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>
      <select
        value={form.country}
        onChange={(e) => setForm({ ...form, country: e.target.value })}
        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
      >
        <option value="">Select country</option>
        <option value="AE">United Arab Emirates</option>
        <option value="SA">Saudi Arabia</option>
        <option value="BH">Bahrain</option>
        <option value="KW">Kuwait</option>
        <option value="QA">Qatar</option>
        <option value="OM">Oman</option>
        <option value="US">United States</option>
        <option value="GB">United Kingdom</option>
        <option value="other">Other</option>
      </select>
      <textarea
        placeholder="Tell us about your goals (optional)"
        rows={3}
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
      />
      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
      >
        <Send className="w-4 h-4" />
        {submitting ? "Sending..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
