import { NextRequest, NextResponse } from "next/server";
import {
  analyzeContent,
  analyzeReelHook,
  classifyFunnelStage,
  generateAuditReport,
} from "@/lib/claude";
import { extractFrames } from "@/lib/video";
import {
  scoreEngagementRate,
  scoreFunnelBalance,
  scorePostingFrequency,
  scoreSaveRate,
  calculateOverallScore,
  calculatePostingActivity,
  getIndustryBenchmark,
} from "@/lib/scoring";
import {
  IGMedia,
  AnalyzedPost,
  FunnelDistribution,
  ProcessedAuditData,
  Recommendation,
  AuditResult,
} from "@/lib/types";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export const maxDuration = 300; // 5 minutes for full audit

interface AuditRequestBody {
  handle: string;
  niche: string;
  userId?: string;
  accessToken?: string;
  media?: IGMedia[];
  profileData?: {
    id: string;
    username: string;
    name: string;
    biography: string;
    followers_count: number;
    follows_count: number;
    media_count: number;
    profile_picture_url: string;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AuditRequestBody;
    const { handle, niche, media: manualMedia, profileData } = body;

    if (!handle || !niche) {
      return NextResponse.json(
        { error: "handle and niche are required" },
        { status: 400 }
      );
    }

    // Use manual data if provided (fallback mode), otherwise use Instagram API
    let media: IGMedia[] = manualMedia || [];
    const profile = profileData || {
      id: "",
      username: handle,
      name: handle,
      biography: "",
      followers_count: 0,
      follows_count: 0,
      media_count: 0,
      profile_picture_url: "",
    };

    if (!media.length && body.userId && body.accessToken) {
      // Fetch from Instagram API
      const { InstagramClient } = await import("@/lib/instagram");
      const igClient = new InstagramClient(body.accessToken);
      const auditData = await igClient.getAllDataForAudit(body.userId);
      media = auditData.media;
      Object.assign(profile, auditData.profile);
    }

    if (!media.length) {
      return NextResponse.json(
        {
          error:
            "No media data available. Provide media data or Instagram credentials.",
        },
        { status: 400 }
      );
    }

    // Analyze each post with concurrency control
    const analyzedPosts: AnalyzedPost[] = [];
    const batchSize = 3;

    for (let i = 0; i < media.length; i += batchSize) {
      const batch = media.slice(i, i + batchSize);
      const batchResults = await Promise.allSettled(
        batch.map(async (post) => {
          const analyzed: AnalyzedPost = { media: post };

          // Content analysis
          const [contentResult, funnelResult] = await Promise.allSettled([
            analyzeContent(post, niche),
            classifyFunnelStage(post, niche),
          ]);

          if (contentResult.status === "fulfilled") {
            analyzed.contentAnalysis = contentResult.value;
          }
          if (funnelResult.status === "fulfilled") {
            analyzed.funnelClassification = funnelResult.value;
          }

          // Hook analysis for videos
          if (post.media_type === "VIDEO" && post.media_url) {
            try {
              const frames = await extractFrames(post.media_url);
              if (frames.length > 0) {
                const hookResult = await analyzeReelHook(
                  frames,
                  post.caption || "",
                  niche
                );
                analyzed.hookAnalysis = hookResult;
              }
            } catch {
              // Frame extraction failed — skip hook analysis
            }
          }

          return analyzed;
        })
      );

      for (const result of batchResults) {
        if (result.status === "fulfilled") {
          analyzedPosts.push(result.value);
        }
      }
    }

    // Calculate metrics
    const totalLikes = media.reduce((sum, m) => sum + m.like_count, 0);
    const totalComments = media.reduce(
      (sum, m) => sum + m.comments_count,
      0
    );
    const engagementRate =
      profile.followers_count > 0
        ? ((totalLikes + totalComments) /
            media.length /
            profile.followers_count) *
          100
        : 0;

    // Funnel distribution
    const funnelDistribution: FunnelDistribution = { TOFU: 0, MOFU: 0, BOFU: 0 };
    for (const post of analyzedPosts) {
      const stage = post.funnelClassification?.stage || "TOFU";
      funnelDistribution[stage]++;
    }

    // Average scores
    const contentScores = analyzedPosts
      .map((p) => p.contentAnalysis?.nicheRelevance)
      .filter((s): s is number => s !== undefined);
    const hookScores = analyzedPosts
      .map((p) => p.hookAnalysis?.hookScore)
      .filter((s): s is number => s !== undefined);
    const qualityScores = analyzedPosts
      .map((p) => p.contentAnalysis?.qualityScore)
      .filter((s): s is number => s !== undefined);

    const avg = (arr: number[]) =>
      arr.length > 0 ? arr.reduce((a, b) => a + b, 0) / arr.length : 50;

    const averageNicheRelevance = avg(contentScores);
    const averageHookScore = avg(hookScores);
    const averageQualityScore = avg(qualityScores);

    const postingActivity = calculatePostingActivity(media);
    const postsPerWeek =
      postingActivity.last30Days.total > 0
        ? (postingActivity.last30Days.total / 30) * 7
        : 0;

    // Save rate
    const totalSaves = 0; // Would come from insights if available
    const saveRate =
      totalLikes > 0 ? (totalSaves / totalLikes) * 100 : 0;

    const engagementScore = scoreEngagementRate(
      engagementRate,
      profile.followers_count
    );
    const funnelScore = scoreFunnelBalance(funnelDistribution);
    const frequencyScore = scorePostingFrequency(postsPerWeek);
    const saveRateScore = scoreSaveRate(totalSaves, totalLikes);

    const overallScore = calculateOverallScore({
      engagementScore,
      funnelScore,
      nicheRelevanceAvg: averageNicheRelevance,
      hookScoreAvg: averageHookScore,
      frequencyScore,
      saveRateScore,
    });

    const industryBenchmark = getIndustryBenchmark(niche);

    // Build processed data for report generation
    const processedData: ProcessedAuditData = {
      handle,
      niche,
      profile,
      analyzedPosts,
      overallScore,
      engagementRate,
      funnelDistribution,
      postingActivity,
      industryBenchmark,
      averageNicheRelevance,
      averageHookScore,
      averageQualityScore,
      saveRate,
      postsPerWeek,
    };

    // Generate audit report
    const auditReport = await generateAuditReport(processedData);

    // Generate recommendations
    const recommendations = generateRecommendations(processedData);

    // Build result
    const result: AuditResult = {
      handle,
      niche,
      profile,
      overallScore,
      engagementRate,
      funnelDistribution,
      postingActivity,
      industryBenchmark,
      analyzedPosts,
      recommendations,
      auditReport,
      createdAt: new Date().toISOString(),
    };

    // Persist to Supabase if configured
    if (isSupabaseConfigured()) {
      try {
        const { data: auditRow } = await getSupabaseAdmin()
          .from("audits")
          .insert({
            ig_handle: handle,
            ig_user_id: profile.id || null,
            niche,
            profile_data: profile,
            overall_score: overallScore,
            engagement_rate: engagementRate,
            funnel_distribution: funnelDistribution,
            posting_activity: postingActivity,
            audit_report: auditReport,
          })
          .select("id")
          .single();

        if (auditRow) {
          result.id = auditRow.id;

          // Save analyzed posts
          const postRows = analyzedPosts.map((p) => ({
            audit_id: auditRow.id,
            ig_media_id: p.media.id,
            media_type: p.media.media_type,
            caption: p.media.caption || "",
            funnel_stage: p.funnelClassification?.stage || null,
            niche_relevance:
              p.contentAnalysis?.nicheRelevance ?? null,
            hook_score: p.hookAnalysis?.hookScore ?? null,
            quality_score:
              p.contentAnalysis?.qualityScore ?? null,
            content_category:
              p.contentAnalysis?.category || null,
            likes: p.media.like_count,
            comments: p.media.comments_count,
            saves: p.insights?.saved ?? 0,
            shares: p.insights?.shares ?? 0,
            views: p.insights?.video_views ?? 0,
            analysis: {
              content: p.contentAnalysis,
              hook: p.hookAnalysis,
              funnel: p.funnelClassification,
            },
          }));

          await getSupabaseAdmin().from("audit_posts").insert(postRows);

          // Save recommendations
          const recRows = recommendations.map((r) => ({
            audit_id: auditRow.id,
            severity: r.severity,
            title: r.title,
            detail: r.detail,
            sort_order: r.sortOrder,
          }));

          await getSupabaseAdmin()
            .from("audit_recommendations")
            .insert(recRows);
        }
      } catch (dbError) {
        console.error("Failed to persist audit to Supabase:", dbError);
        // Continue — the audit result is still returned to the user
      }
    }

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Audit report generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// ─── Recommendation Generator ────────────────────────────────────────

function generateRecommendations(
  data: ProcessedAuditData
): Recommendation[] {
  const recs: Recommendation[] = [];
  let order = 0;

  // Engagement rate check
  if (data.engagementRate < data.industryBenchmark.engagementRate) {
    recs.push({
      id: `rec-${++order}`,
      severity: "high",
      title: "Engagement Rate Below Industry Average",
      detail: `Your engagement rate of ${data.engagementRate.toFixed(2)}% is below the ${data.industryBenchmark.industry} industry average of ${data.industryBenchmark.engagementRate}%. Focus on creating more interactive content — polls, questions, carousel posts — to boost engagement. (Source: ${data.industryBenchmark.source})`,
      sortOrder: order,
    });
  }

  // Funnel balance check
  const total =
    data.funnelDistribution.TOFU +
    data.funnelDistribution.MOFU +
    data.funnelDistribution.BOFU || 1;
  const tofuPct = (data.funnelDistribution.TOFU / total) * 100;
  const mofuPct = (data.funnelDistribution.MOFU / total) * 100;
  const bofuPct = (data.funnelDistribution.BOFU / total) * 100;

  if (tofuPct > 70) {
    recs.push({
      id: `rec-${++order}`,
      severity: "high",
      title: "Content Funnel Heavily Skewed to TOFU",
      detail: `${tofuPct.toFixed(0)}% of your content is top-of-funnel awareness content. You're attracting eyeballs but not converting. Add more MOFU (case studies, how-tos) and BOFU (testimonials, CTAs) content. Ideal split: 50% TOFU / 30% MOFU / 20% BOFU.`,
      sortOrder: order,
    });
  } else if (bofuPct > 40) {
    recs.push({
      id: `rec-${++order}`,
      severity: "medium",
      title: "Too Much Sales-Focused Content",
      detail: `${bofuPct.toFixed(0)}% of your content is bottom-of-funnel conversion content. This can feel overly salesy. Balance with more educational and trust-building content.`,
      sortOrder: order,
    });
  } else if (mofuPct < 15) {
    recs.push({
      id: `rec-${++order}`,
      severity: "medium",
      title: "Missing Middle-of-Funnel Content",
      detail: `Only ${mofuPct.toFixed(0)}% of your content is MOFU (consideration stage). Add more case studies, process reveals, and detailed how-tos to build trust and move followers toward conversion.`,
      sortOrder: order,
    });
  }

  // Posting frequency check
  if (data.postsPerWeek < 3) {
    recs.push({
      id: `rec-${++order}`,
      severity: "high",
      title: "Low Posting Frequency",
      detail: `You're posting about ${data.postsPerWeek.toFixed(1)} times per week. The recommended frequency is 5-7 posts/week. Increasing consistency will improve algorithmic visibility and audience growth.`,
      sortOrder: order,
    });
  } else if (data.postsPerWeek < 5) {
    recs.push({
      id: `rec-${++order}`,
      severity: "medium",
      title: "Posting Frequency Could Be Higher",
      detail: `At ${data.postsPerWeek.toFixed(1)} posts/week, you're below the recommended 5-7 posts/week. Consider adding 1-2 more posts per week, especially Reels.`,
      sortOrder: order,
    });
  }

  // Hook score check
  if (data.averageHookScore < 60) {
    recs.push({
      id: `rec-${++order}`,
      severity: "medium",
      title: "Reel Hooks Need Improvement",
      detail: `Your average hook score is ${data.averageHookScore.toFixed(0)}/100. Strong hooks (70+) are critical for scroll-stopping. Try: text overlays in frame 1, face-to-camera opens, pattern interrupts, or curiosity-gap questions.`,
      sortOrder: order,
    });
  }

  // Niche relevance check
  if (data.averageNicheRelevance < 60) {
    recs.push({
      id: `rec-${++order}`,
      severity: "medium",
      title: "Content Not Strongly Aligned With Niche",
      detail: `Average niche relevance is ${data.averageNicheRelevance.toFixed(0)}/100. Your content may be too generic. Use more industry-specific terminology, case studies, and topics that resonate with your target audience in ${data.niche}.`,
      sortOrder: order,
    });
  }

  // Reel content check
  const reelCount = data.analyzedPosts.filter(
    (p) => p.media.media_type === "VIDEO"
  ).length;
  const reelPct = (reelCount / data.analyzedPosts.length) * 100;
  if (reelPct < 30) {
    recs.push({
      id: `rec-${++order}`,
      severity: "medium",
      title: "Increase Reel Content",
      detail: `Only ${reelPct.toFixed(0)}% of your recent content is Reels. Instagram's algorithm heavily favors Reels for reach and discovery. Aim for at least 40-50% Reels in your content mix.`,
      sortOrder: order,
    });
  }

  // Sort by severity (high first, then medium, then low)
  const severityOrder = { high: 0, medium: 1, low: 2 };
  recs.sort(
    (a, b) => severityOrder[a.severity] - severityOrder[b.severity]
  );

  return recs;
}
