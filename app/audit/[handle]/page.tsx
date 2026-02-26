"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BarChart3, ArrowLeft, Loader2 } from "lucide-react";
import { AuditResult } from "@/lib/types";
import AuditDashboard from "@/components/AuditDashboard";

interface AuditPageProps {
  params: { handle: string };
}

export default function AuditPage({ params }: AuditPageProps) {
  const searchParams = useSearchParams();
  const handle = decodeURIComponent(params.handle);
  const niche = searchParams.get("niche") || "general";
  const [audit, setAudit] = useState<AuditResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState("Initializing audit...");

  useEffect(() => {
    async function runAudit() {
      try {
        setProgress("Analyzing Instagram content...");

        const response = await fetch("/api/analyze/audit-report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            handle,
            niche,
          }),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || `Audit failed (${response.status})`);
        }

        setProgress("Generating report...");
        const result: AuditResult = await response.json();
        setAudit(result);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred"
        );
      } finally {
        setLoading(false);
      }
    }

    runAudit();
  }, [handle, niche]);

  return (
    <main className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </a>
            <div className="w-px h-5 bg-gray-300 dark:bg-gray-700" />
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-600" />
              <span className="font-bold text-gray-900 dark:text-white">
                Epic Social Audit
              </span>
            </div>
          </div>
          <a
            href="/history"
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 transition"
          >
            History
          </a>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
            <div className="text-center">
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                Auditing @{handle}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {progress}
              </p>
            </div>

            {/* Loading Skeleton */}
            <div className="w-full max-w-3xl mt-8 space-y-4 animate-pulse">
              <div className="grid grid-cols-4 gap-3">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-24 bg-gray-200 dark:bg-gray-800 rounded-xl"
                  />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-xl" />
                <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-xl" />
              </div>
              <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-xl" />
            </div>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 max-w-md text-center">
              <p className="text-red-700 dark:text-red-400 font-medium mb-2">
                Audit Failed
              </p>
              <p className="text-sm text-red-600 dark:text-red-300">
                {error}
              </p>
              <a
                href="/"
                className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm"
              >
                Try Again
              </a>
            </div>
          </div>
        )}

        {audit && <AuditDashboard audit={audit} />}
      </div>
    </main>
  );
}
