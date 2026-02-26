"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Instagram, ArrowRight, BarChart3, Zap, Target } from "lucide-react";
import NicheSelector from "@/components/NicheSelector";

export default function Home() {
  const [handle, setHandle] = useState("");
  const [niche, setNiche] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handle.trim() || !niche) return;

    setLoading(true);
    const cleanHandle = handle.trim().replace(/^@/, "");
    router.push(
      `/audit/${encodeURIComponent(cleanHandle)}?niche=${encodeURIComponent(niche)}`
    );
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-600" />
            <span className="font-bold text-lg text-gray-900 dark:text-white">
              Epic Social Audit
            </span>
          </div>
          <a
            href="/history"
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 transition"
          >
            Audit History
          </a>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-2xl w-full text-center space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
              Instagram Account
              <span className="text-indigo-600"> Audit Tool</span>
            </h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
              AI-powered analysis of engagement KPIs, content funnel mapping,
              Reel hook effectiveness, and niche relevance scoring.
            </p>
          </div>

          {/* Audit Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8 space-y-4 text-left shadow-sm"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Instagram Handle
              </label>
              <div className="relative">
                <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@username"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Industry / Niche
              </label>
              <NicheSelector value={niche} onChange={setNiche} />
            </div>

            <button
              type="submit"
              disabled={!handle.trim() || !niche || loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium text-base"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Starting Audit...
                </>
              ) : (
                <>
                  Start Audit
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <Zap className="w-8 h-8 text-indigo-600 mb-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                AI-Powered Analysis
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Claude AI analyzes every post for content quality, niche
                relevance, and hook effectiveness.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <Target className="w-8 h-8 text-indigo-600 mb-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                Funnel Mapping
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Every post classified into TOFU, MOFU, or BOFU to reveal your
                content strategy gaps.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <BarChart3 className="w-8 h-8 text-indigo-600 mb-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                Industry Benchmarks
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Compare your performance against industry standards from
                Rival IQ, Socialinsider, and Hootsuite.
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            Built for marketing agencies in the GCC market. Powered by
            GOamplify.
          </p>
        </div>
      </div>
    </main>
  );
}
