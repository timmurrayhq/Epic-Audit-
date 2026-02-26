"use client";

import { useState, useMemo } from "react";
import { Filter, ArrowUpDown } from "lucide-react";
import { AuditResult } from "@/lib/types";
import PostRow from "./PostRow";

interface ContentTabProps {
  audit: AuditResult;
}

type SortKey =
  | "quality"
  | "niche"
  | "hook"
  | "likes"
  | "comments"
  | "date";
type SortDir = "asc" | "desc";

export default function ContentTab({ audit }: ContentTabProps) {
  const [filterStage, setFilterStage] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("quality");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const categories = useMemo(() => {
    const cats = new Set<string>();
    audit.analyzedPosts.forEach((p) => {
      if (p.contentAnalysis?.category) cats.add(p.contentAnalysis.category);
    });
    return Array.from(cats).sort();
  }, [audit.analyzedPosts]);

  const filteredAndSorted = useMemo(() => {
    let posts = [...audit.analyzedPosts];

    // Filter by funnel stage
    if (filterStage !== "all") {
      posts = posts.filter(
        (p) => (p.funnelClassification?.stage || "TOFU") === filterStage
      );
    }

    // Filter by content category
    if (filterCategory !== "all") {
      posts = posts.filter(
        (p) => p.contentAnalysis?.category === filterCategory
      );
    }

    // Filter by media type
    if (filterType !== "all") {
      posts = posts.filter((p) => p.media.media_type === filterType);
    }

    // Sort
    posts.sort((a, b) => {
      let aVal = 0,
        bVal = 0;
      switch (sortKey) {
        case "quality":
          aVal = a.contentAnalysis?.qualityScore ?? 0;
          bVal = b.contentAnalysis?.qualityScore ?? 0;
          break;
        case "niche":
          aVal = a.contentAnalysis?.nicheRelevance ?? 0;
          bVal = b.contentAnalysis?.nicheRelevance ?? 0;
          break;
        case "hook":
          aVal = a.hookAnalysis?.hookScore ?? 0;
          bVal = b.hookAnalysis?.hookScore ?? 0;
          break;
        case "likes":
          aVal = a.media.like_count;
          bVal = b.media.like_count;
          break;
        case "comments":
          aVal = a.media.comments_count;
          bVal = b.media.comments_count;
          break;
        case "date":
          aVal = new Date(a.media.timestamp).getTime();
          bVal = new Date(b.media.timestamp).getTime();
          break;
      }
      return sortDir === "desc" ? bVal - aVal : aVal - bVal;
    });

    return posts;
  }, [
    audit.analyzedPosts,
    filterStage,
    filterCategory,
    filterType,
    sortKey,
    sortDir,
  ]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "desc" ? "asc" : "desc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Filter className="w-4 h-4 text-gray-400" />

          <select
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200"
          >
            <option value="all">All Stages</option>
            <option value="TOFU">TOFU</option>
            <option value="MOFU">MOFU</option>
            <option value="BOFU">BOFU</option>
          </select>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200"
          >
            <option value="all">All Types</option>
            <option value="IMAGE">Image</option>
            <option value="VIDEO">Video/Reel</option>
            <option value="CAROUSEL_ALBUM">Carousel</option>
          </select>

          <div className="flex-1" />

          <div className="flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
            {(
              [
                ["quality", "Quality"],
                ["niche", "Niche"],
                ["hook", "Hook"],
                ["likes", "Likes"],
                ["date", "Date"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => toggleSort(key)}
                className={`text-xs px-2 py-1 rounded transition ${
                  sortKey === key
                    ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 font-medium"
                    : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {label}
                {sortKey === key && (sortDir === "desc" ? " ↓" : " ↑")}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Post Count */}
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Showing {filteredAndSorted.length} of {audit.analyzedPosts.length}{" "}
        posts
      </p>

      {/* Post List */}
      <div className="space-y-2">
        {filteredAndSorted.map((post, index) => (
          <PostRow key={post.media.id} post={post} index={index} />
        ))}

        {filteredAndSorted.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            No posts match the selected filters.
          </div>
        )}
      </div>
    </div>
  );
}
