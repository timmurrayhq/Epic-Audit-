"use client";

import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import { AuditResult } from "@/lib/types";

interface RecommendationsTabProps {
  audit: AuditResult;
}

export default function RecommendationsTab({
  audit,
}: RecommendationsTabProps) {
  const severityConfig = {
    high: {
      icon: AlertTriangle,
      bg: "bg-red-50 dark:bg-red-900/20",
      border: "border-red-200 dark:border-red-800",
      iconColor: "text-red-500",
      badge: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
    },
    medium: {
      icon: AlertCircle,
      bg: "bg-yellow-50 dark:bg-yellow-900/20",
      border: "border-yellow-200 dark:border-yellow-800",
      iconColor: "text-yellow-500",
      badge:
        "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400",
    },
    low: {
      icon: Info,
      bg: "bg-blue-50 dark:bg-blue-900/20",
      border: "border-blue-200 dark:border-blue-800",
      iconColor: "text-blue-500",
      badge:
        "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
    },
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        {(["high", "medium", "low"] as const).map((severity) => {
          const count = audit.recommendations.filter(
            (r) => r.severity === severity
          ).length;
          const config = severityConfig[severity];
          return (
            <div
              key={severity}
              className={`${config.bg} border ${config.border} rounded-lg p-3 text-center`}
            >
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {count}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                {severity} Priority
              </p>
            </div>
          );
        })}
      </div>

      {/* Recommendations List */}
      <div className="space-y-3">
        {audit.recommendations.map((rec) => {
          const config = severityConfig[rec.severity];
          const Icon = config.icon;

          return (
            <div
              key={rec.id}
              className={`${config.bg} border ${config.border} rounded-xl p-4`}
            >
              <div className="flex items-start gap-3">
                <Icon
                  className={`w-5 h-5 ${config.iconColor} flex-shrink-0 mt-0.5`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                      {rec.title}
                    </h4>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${config.badge}`}
                    >
                      {rec.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {rec.detail}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {audit.recommendations.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            No recommendations generated.
          </div>
        )}
      </div>

      {/* Full Audit Report */}
      {audit.auditReport && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Full Audit Report
          </h3>
          <div className="prose prose-sm dark:prose-invert max-w-none">
            {audit.auditReport.split("\n").map((line, i) => {
              if (line.startsWith("# ")) {
                return (
                  <h1
                    key={i}
                    className="text-xl font-bold mt-4 mb-2 text-gray-900 dark:text-white"
                  >
                    {line.slice(2)}
                  </h1>
                );
              }
              if (line.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="text-lg font-semibold mt-4 mb-2 text-gray-800 dark:text-gray-100"
                  >
                    {line.slice(3)}
                  </h2>
                );
              }
              if (line.startsWith("**") && line.endsWith("**")) {
                return (
                  <p
                    key={i}
                    className="font-semibold text-gray-800 dark:text-gray-100 mt-3 mb-1"
                  >
                    {line.slice(2, -2)}
                  </p>
                );
              }
              if (line.startsWith("- ")) {
                return (
                  <li
                    key={i}
                    className="text-gray-600 dark:text-gray-300 ml-4"
                  >
                    {line.slice(2)}
                  </li>
                );
              }
              if (line.trim() === "") {
                return <br key={i} />;
              }
              return (
                <p
                  key={i}
                  className="text-gray-600 dark:text-gray-300 mb-1"
                >
                  {line}
                </p>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
