"use client";

import {
  Users,
  Heart,
  BarChart3,
  TrendingUp,
  Calendar,
  Target,
  Video,
  Image as ImageIcon,
} from "lucide-react";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { AuditResult } from "@/lib/types";
import ScoreBadge from "./ScoreBadge";
import StatCard from "./StatCard";

interface OverviewTabProps {
  audit: AuditResult;
}

export default function OverviewTab({ audit }: OverviewTabProps) {
  const radarData = [
    {
      subject: "Engagement",
      value: Math.round(
        (audit.engagementRate / (audit.industryBenchmark.topPerformerRate || 5)) *
          100
      ),
    },
    {
      subject: "Niche Fit",
      value: Math.round(
        audit.analyzedPosts.reduce(
          (sum, p) => sum + (p.contentAnalysis?.nicheRelevance || 50),
          0
        ) / (audit.analyzedPosts.length || 1)
      ),
    },
    {
      subject: "Hook Quality",
      value: Math.round(
        audit.analyzedPosts
          .filter((p) => p.hookAnalysis)
          .reduce((sum, p) => sum + (p.hookAnalysis?.hookScore || 0), 0) /
          (audit.analyzedPosts.filter((p) => p.hookAnalysis).length || 1)
      ),
    },
    {
      subject: "Content Quality",
      value: Math.round(
        audit.analyzedPosts.reduce(
          (sum, p) => sum + (p.contentAnalysis?.qualityScore || 50),
          0
        ) / (audit.analyzedPosts.length || 1)
      ),
    },
    {
      subject: "Funnel Balance",
      value: Math.round(
        (() => {
          const total =
            audit.funnelDistribution.TOFU +
            audit.funnelDistribution.MOFU +
            audit.funnelDistribution.BOFU || 1;
          const tDiff = Math.abs(
            (audit.funnelDistribution.TOFU / total) * 100 - 50
          );
          const mDiff = Math.abs(
            (audit.funnelDistribution.MOFU / total) * 100 - 30
          );
          const bDiff = Math.abs(
            (audit.funnelDistribution.BOFU / total) * 100 - 20
          );
          return Math.max(0, (1 - (tDiff + mDiff + bDiff) / 120) * 100);
        })()
      ),
    },
    {
      subject: "Consistency",
      value: Math.min(
        100,
        Math.round(
          ((audit.postingActivity.last30Days.total / 30) * 7 * 100) / 7
        )
      ),
    },
  ];

  const activityData = [
    {
      period: "7 Days",
      Posts: audit.postingActivity.last7Days.posts,
      Reels: audit.postingActivity.last7Days.reels,
    },
    {
      period: "30 Days",
      Posts: audit.postingActivity.last30Days.posts,
      Reels: audit.postingActivity.last30Days.reels,
    },
    {
      period: "90 Days",
      Posts: audit.postingActivity.last90Days.posts,
      Reels: audit.postingActivity.last90Days.reels,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Overall Score + Key Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 flex flex-col items-center justify-center">
          <ScoreBadge score={audit.overallScore} size="lg" />
          <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-300">
            Overall Score
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {audit.overallScore >= 80
              ? "Excellent"
              : audit.overallScore >= 60
                ? "Good"
                : audit.overallScore >= 40
                  ? "Needs Work"
                  : "Critical"}
          </p>
        </div>

        <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <StatCard
            label="Followers"
            value={formatNumber(audit.profile.followers_count)}
            icon={Users}
          />
          <StatCard
            label="Engagement Rate"
            value={`${audit.engagementRate.toFixed(2)}%`}
            icon={Heart}
            subtitle={`Industry avg: ${audit.industryBenchmark.engagementRate}%`}
          />
          <StatCard
            label="Posts Analyzed"
            value={audit.analyzedPosts.length}
            icon={BarChart3}
          />
          <StatCard
            label="Avg Quality"
            value={Math.round(
              audit.analyzedPosts.reduce(
                (s, p) => s + (p.contentAnalysis?.qualityScore || 0),
                0
              ) / (audit.analyzedPosts.length || 1)
            )}
            icon={Target}
            subtitle="out of 100"
          />
          <StatCard
            label="Posts/Week"
            value={((audit.postingActivity.last30Days.total / 30) * 7).toFixed(
              1
            )}
            icon={Calendar}
            subtitle="Ideal: 5-7/week"
          />
          <StatCard
            label="Reel Ratio"
            value={`${Math.round(
              (audit.analyzedPosts.filter(
                (p) => p.media.media_type === "VIDEO"
              ).length /
                (audit.analyzedPosts.length || 1)) *
                100
            )}%`}
            icon={TrendingUp}
            subtitle="Recommended: 40-50%"
          />
        </div>
      </div>

      {/* Radar Chart + Posting Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Performance Radar
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                />
                <Radar
                  name="Score"
                  dataKey="value"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Posting Activity
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="period"
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
                <Tooltip />
                <Bar dataKey="Posts" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Reels" fill="#a78bfa" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Activity Summary */}
          <div className="grid grid-cols-3 gap-2 mt-3 text-center">
            {(
              [
                { label: "7 Days", data: audit.postingActivity.last7Days },
                { label: "30 Days", data: audit.postingActivity.last30Days },
                { label: "90 Days", data: audit.postingActivity.last90Days },
              ] as const
            ).map(({ label, data }) => (
              <div
                key={label}
                className="bg-gray-50 dark:bg-gray-900 rounded-lg p-2"
              >
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {label}
                </p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {data.total}
                </p>
                <div className="flex justify-center gap-2 text-xs text-gray-400">
                  <span className="flex items-center gap-0.5">
                    <ImageIcon className="w-3 h-3" />
                    {data.posts}
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Video className="w-3 h-3" />
                    {data.reels}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Industry Benchmark Comparison */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Industry Benchmark Comparison — {audit.industryBenchmark.industry}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500 dark:text-gray-400 text-left border-b border-gray-200 dark:border-gray-700">
                <th className="pb-2 font-medium">Metric</th>
                <th className="pb-2 font-medium">Your Account</th>
                <th className="pb-2 font-medium">Industry Avg</th>
                <th className="pb-2 font-medium">Top Performers</th>
                <th className="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 dark:text-gray-300">
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <td className="py-2">Engagement Rate</td>
                <td className="py-2 font-medium">
                  {audit.engagementRate.toFixed(2)}%
                </td>
                <td className="py-2">
                  {audit.industryBenchmark.engagementRate}%
                </td>
                <td className="py-2">
                  {audit.industryBenchmark.topPerformerRate}%
                </td>
                <td className="py-2">
                  <StatusBadge
                    value={audit.engagementRate}
                    benchmark={audit.industryBenchmark.engagementRate}
                    topPerformer={audit.industryBenchmark.topPerformerRate}
                  />
                </td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <td className="py-2">Posts/Week</td>
                <td className="py-2 font-medium">
                  {(
                    (audit.postingActivity.last30Days.total / 30) *
                    7
                  ).toFixed(1)}
                </td>
                <td className="py-2">
                  {audit.industryBenchmark.avgPostingFrequency}
                </td>
                <td className="py-2">7+</td>
                <td className="py-2">
                  <StatusBadge
                    value={
                      (audit.postingActivity.last30Days.total / 30) * 7
                    }
                    benchmark={audit.industryBenchmark.avgPostingFrequency}
                    topPerformer={7}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Source: {audit.industryBenchmark.source}
        </p>
      </div>
    </div>
  );
}

function StatusBadge({
  value,
  benchmark,
  topPerformer,
}: {
  value: number;
  benchmark: number;
  topPerformer: number;
}) {
  if (value >= topPerformer) {
    return (
      <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 font-medium">
        Top Performer
      </span>
    );
  }
  if (value >= benchmark) {
    return (
      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 font-medium">
        Above Average
      </span>
    );
  }
  return (
    <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 font-medium">
      Below Average
    </span>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
