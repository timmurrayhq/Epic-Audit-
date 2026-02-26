"use client";

import { useEffect, useState } from "react";
import { BarChart3, ArrowLeft, Clock, ExternalLink } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { AuditRow } from "@/lib/types";
import ScoreBadge from "@/components/ScoreBadge";

export default function HistoryPage() {
  const [audits, setAudits] = useState<AuditRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const response = await fetch("/api/history");
        if (response.ok) {
          const data = await response.json();
          setAudits(data.audits || []);
        }
      } catch {
        // Supabase may not be configured
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  // Chart data — score over time
  const chartData = audits
    .slice()
    .reverse()
    .map((a) => ({
      date: new Date(a.created_at).toLocaleDateString(),
      score: a.overall_score,
      handle: a.ig_handle,
    }));

  return (
    <main className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <a
            href="/"
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </a>
          <div className="w-px h-5 bg-gray-300 dark:bg-gray-700" />
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            <span className="font-bold text-gray-900 dark:text-white">
              Audit History
            </span>
          </div>
        </div>
      </nav>

      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-xl" />
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-20 bg-gray-200 dark:bg-gray-800 rounded-xl"
              />
            ))}
          </div>
        ) : audits.length === 0 ? (
          <div className="text-center py-24">
            <Clock className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              No audits yet
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Run your first Instagram audit to see results here.
            </p>
            <a
              href="/"
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Start an Audit
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Score Trend */}
            {chartData.length > 1 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Audit Score Trend
                </h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#e5e7eb"
                      />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 11, fill: "#6b7280" }}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={{ fontSize: 11, fill: "#6b7280" }}
                      />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#6366f1"
                        strokeWidth={2}
                        dot={{ fill: "#6366f1" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Audit List */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Past Audits ({audits.length})
              </h3>
              {audits.map((audit) => (
                <a
                  key={audit.id}
                  href={`/audit/${encodeURIComponent(audit.ig_handle)}?niche=${encodeURIComponent(audit.niche)}`}
                  className="block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-indigo-300 dark:hover:border-indigo-600 transition"
                >
                  <div className="flex items-center gap-4">
                    <ScoreBadge
                      score={audit.overall_score}
                      size="sm"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 dark:text-white">
                        @{audit.ig_handle}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {audit.niche} |{" "}
                        {new Date(audit.created_at).toLocaleDateString()} |
                        Engagement: {Number(audit.engagement_rate).toFixed(2)}%
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
