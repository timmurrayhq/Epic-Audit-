"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Heart,
  MessageCircle,
  Eye,
  Bookmark,
  Share2,
} from "lucide-react";
import { AnalyzedPost } from "@/lib/types";
import ScoreBadge from "./ScoreBadge";

interface PostRowProps {
  post: AnalyzedPost;
  index: number;
}

export default function PostRow({ post, index }: PostRowProps) {
  const [expanded, setExpanded] = useState(false);

  const { media, contentAnalysis, hookAnalysis, funnelClassification } = post;

  const stageColors = {
    TOFU: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    MOFU: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    BOFU: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  };

  const stage = funnelClassification?.stage || "TOFU";

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-750 transition text-left"
      >
        <span className="text-sm text-gray-400 w-6 flex-shrink-0">
          #{index + 1}
        </span>

        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-900 dark:text-white truncate">
            {media.caption?.slice(0, 80) || "(No caption)"}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {media.media_type}
            </span>
            <span className="text-xs text-gray-400">|</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${stageColors[stage]}`}
            >
              {stage}
            </span>
            {contentAnalysis?.category && (
              <>
                <span className="text-xs text-gray-400">|</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {contentAnalysis.category}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Heart className="w-3 h-3" /> {media.like_count}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3" /> {media.comments_count}
            </span>
          </div>

          {contentAnalysis && (
            <ScoreBadge
              score={contentAnalysis.qualityScore}
              size="sm"
            />
          )}

          {expanded ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 space-y-4">
          {/* Scores Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            {contentAnalysis && (
              <>
                <div className="text-center">
                  <ScoreBadge
                    score={contentAnalysis.nicheRelevance}
                    size="sm"
                    label="Niche Relevance"
                  />
                </div>
                <div className="text-center">
                  <ScoreBadge
                    score={contentAnalysis.qualityScore}
                    size="sm"
                    label="Quality"
                  />
                </div>
              </>
            )}
            {hookAnalysis && (
              <div className="text-center">
                <ScoreBadge
                  score={hookAnalysis.hookScore}
                  size="sm"
                  label="Hook Score"
                />
              </div>
            )}
            {contentAnalysis?.captionAnalysis && (
              <div className="text-center">
                <ScoreBadge
                  score={contentAnalysis.captionAnalysis.hookQuality}
                  size="sm"
                  label="Caption Hook"
                />
              </div>
            )}
          </div>

          {/* Engagement Metrics */}
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
              <Heart className="w-4 h-4 text-red-400" /> {media.like_count}{" "}
              likes
            </span>
            <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
              <MessageCircle className="w-4 h-4 text-blue-400" />{" "}
              {media.comments_count} comments
            </span>
            {post.insights && (
              <>
                <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                  <Eye className="w-4 h-4 text-purple-400" />{" "}
                  {post.insights.reach} reach
                </span>
                <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                  <Bookmark className="w-4 h-4 text-yellow-400" />{" "}
                  {post.insights.saved} saves
                </span>
                <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
                  <Share2 className="w-4 h-4 text-green-400" />{" "}
                  {post.insights.shares} shares
                </span>
              </>
            )}
          </div>

          {/* Caption Analysis */}
          {contentAnalysis?.captionAnalysis && (
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3 space-y-2">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Caption Analysis
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div>
                  <span className="text-gray-500 dark:text-gray-400">
                    Readability:
                  </span>{" "}
                  <span className="font-medium text-gray-700 dark:text-gray-200 capitalize">
                    {contentAnalysis.captionAnalysis.readability}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">
                    CTA:
                  </span>{" "}
                  <span className="font-medium text-gray-700 dark:text-gray-200 capitalize">
                    {contentAnalysis.captionAnalysis.ctaStrength}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">
                    Hashtags:
                  </span>{" "}
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    {contentAnalysis.captionAnalysis.hashtagRelevance}/100
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Hook Analysis */}
          {hookAnalysis && (
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3 space-y-2">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Reel Hook Analysis
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="text-gray-500 dark:text-gray-400">
                    Hook Type:
                  </span>{" "}
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    {hookAnalysis.hookType}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">
                    Retention:
                  </span>{" "}
                  <span className="font-medium text-gray-700 dark:text-gray-200 capitalize">
                    {hookAnalysis.retentionPrediction}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">
                    Face Present:
                  </span>{" "}
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    {hookAnalysis.facePresent ? "Yes" : "No"}
                  </span>
                </div>
              </div>
              {hookAnalysis.strengths.length > 0 && (
                <div className="text-xs">
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    Strengths:
                  </span>{" "}
                  {hookAnalysis.strengths.join(", ")}
                </div>
              )}
              {hookAnalysis.weaknesses.length > 0 && (
                <div className="text-xs">
                  <span className="text-red-500 font-medium">
                    Weaknesses:
                  </span>{" "}
                  {hookAnalysis.weaknesses.join(", ")}
                </div>
              )}
            </div>
          )}

          {/* Improvements */}
          {contentAnalysis?.improvements &&
            contentAnalysis.improvements.length > 0 && (
              <div className="space-y-1">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Suggestions
                </h4>
                <ul className="list-disc list-inside text-xs text-gray-600 dark:text-gray-400 space-y-0.5">
                  {contentAnalysis.improvements.map((imp, i) => (
                    <li key={i}>{imp}</li>
                  ))}
                </ul>
              </div>
            )}

          {/* Funnel Classification */}
          {funnelClassification && (
            <div className="text-xs text-gray-500 dark:text-gray-400">
              <span className="font-medium">Funnel reasoning:</span>{" "}
              {funnelClassification.reasoning}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
