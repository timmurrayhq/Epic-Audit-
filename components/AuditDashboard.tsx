"use client";

import { useState } from "react";
import { BarChart3, GitBranch, FileText, Lightbulb } from "lucide-react";
import { AuditResult } from "@/lib/types";
import OverviewTab from "./OverviewTab";
import FunnelTab from "./FunnelTab";
import ContentTab from "./ContentTab";
import RecommendationsTab from "./RecommendationsTab";
import ExportButton from "./ExportButton";

interface AuditDashboardProps {
  audit: AuditResult;
}

const tabs = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "funnel", label: "Funnel", icon: GitBranch },
  { id: "content", label: "Content", icon: FileText },
  { id: "recommendations", label: "Recommendations", icon: Lightbulb },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function AuditDashboard({ audit }: AuditDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div id="audit-dashboard" className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            @{audit.handle}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {audit.niche} | Audit generated{" "}
            {new Date(audit.createdAt).toLocaleDateString()}
          </p>
        </div>
        <ExportButton
          targetId="audit-dashboard"
          filename={`audit-${audit.handle}`}
        />
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "overview" && <OverviewTab audit={audit} />}
        {activeTab === "funnel" && <FunnelTab audit={audit} />}
        {activeTab === "content" && <ContentTab audit={audit} />}
        {activeTab === "recommendations" && (
          <RecommendationsTab audit={audit} />
        )}
      </div>
    </div>
  );
}
