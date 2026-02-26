"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { AuditResult } from "@/lib/types";
import FunnelBar from "./FunnelBar";

interface FunnelTabProps {
  audit: AuditResult;
}

export default function FunnelTab({ audit }: FunnelTabProps) {
  const total =
    audit.funnelDistribution.TOFU +
    audit.funnelDistribution.MOFU +
    audit.funnelDistribution.BOFU || 1;

  // Calculate engagement by funnel stage
  const stageEngagement = {
    TOFU: { likes: 0, comments: 0, count: 0 },
    MOFU: { likes: 0, comments: 0, count: 0 },
    BOFU: { likes: 0, comments: 0, count: 0 },
  };

  for (const post of audit.analyzedPosts) {
    const stage = post.funnelClassification?.stage || "TOFU";
    stageEngagement[stage].likes += post.media.like_count;
    stageEngagement[stage].comments += post.media.comments_count;
    stageEngagement[stage].count++;
  }

  const engagementData = [
    {
      stage: "TOFU",
      "Avg Likes":
        stageEngagement.TOFU.count > 0
          ? Math.round(
              stageEngagement.TOFU.likes / stageEngagement.TOFU.count
            )
          : 0,
      "Avg Comments":
        stageEngagement.TOFU.count > 0
          ? Math.round(
              stageEngagement.TOFU.comments / stageEngagement.TOFU.count
            )
          : 0,
    },
    {
      stage: "MOFU",
      "Avg Likes":
        stageEngagement.MOFU.count > 0
          ? Math.round(
              stageEngagement.MOFU.likes / stageEngagement.MOFU.count
            )
          : 0,
      "Avg Comments":
        stageEngagement.MOFU.count > 0
          ? Math.round(
              stageEngagement.MOFU.comments / stageEngagement.MOFU.count
            )
          : 0,
    },
    {
      stage: "BOFU",
      "Avg Likes":
        stageEngagement.BOFU.count > 0
          ? Math.round(
              stageEngagement.BOFU.likes / stageEngagement.BOFU.count
            )
          : 0,
      "Avg Comments":
        stageEngagement.BOFU.count > 0
          ? Math.round(
              stageEngagement.BOFU.comments / stageEngagement.BOFU.count
            )
          : 0,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Funnel Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
            Content Funnel Distribution
          </h3>
          <div className="space-y-4">
            <FunnelBar
              label="TOFU — Brand Awareness"
              value={audit.funnelDistribution.TOFU}
              maxValue={total}
              color="bg-blue-500"
              count={audit.funnelDistribution.TOFU}
            />
            <FunnelBar
              label="MOFU — Consideration"
              value={audit.funnelDistribution.MOFU}
              maxValue={total}
              color="bg-yellow-500"
              count={audit.funnelDistribution.MOFU}
            />
            <FunnelBar
              label="BOFU — Conversion"
              value={audit.funnelDistribution.BOFU}
              maxValue={total}
              color="bg-green-500"
              count={audit.funnelDistribution.BOFU}
            />
          </div>

          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              <span className="font-medium">Ideal distribution:</span> 50%
              TOFU / 30% MOFU / 20% BOFU
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span className="font-medium">Your distribution:</span>{" "}
              {((audit.funnelDistribution.TOFU / total) * 100).toFixed(0)}%
              TOFU /{" "}
              {((audit.funnelDistribution.MOFU / total) * 100).toFixed(0)}%
              MOFU /{" "}
              {((audit.funnelDistribution.BOFU / total) * 100).toFixed(0)}%
              BOFU
            </p>
          </div>
        </div>

        {/* Engagement by Stage */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
            Average Engagement by Funnel Stage
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="stage"
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="Avg Likes"
                  fill="#6366f1"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="Avg Comments"
                  fill="#a78bfa"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Content Category Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
          Content Categories by Funnel Stage
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(["TOFU", "MOFU", "BOFU"] as const).map((stage) => {
            const stagePosts = audit.analyzedPosts.filter(
              (p) => (p.funnelClassification?.stage || "TOFU") === stage
            );
            const categories: Record<string, number> = {};
            for (const p of stagePosts) {
              const cat = p.contentAnalysis?.category || "Unknown";
              categories[cat] = (categories[cat] || 0) + 1;
            }

            const stageColor = {
              TOFU: "border-blue-500",
              MOFU: "border-yellow-500",
              BOFU: "border-green-500",
            };

            return (
              <div
                key={stage}
                className={`border-l-4 ${stageColor[stage]} pl-3`}
              >
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {stage} ({stagePosts.length} posts)
                </h4>
                {Object.entries(categories).length > 0 ? (
                  <ul className="space-y-1">
                    {Object.entries(categories)
                      .sort(([, a], [, b]) => b - a)
                      .map(([cat, count]) => (
                        <li
                          key={cat}
                          className="text-xs text-gray-500 dark:text-gray-400 flex justify-between"
                        >
                          <span>{cat}</span>
                          <span className="font-medium">{count}</span>
                        </li>
                      ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-400">No posts</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
