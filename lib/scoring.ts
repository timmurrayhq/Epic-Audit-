import {
  IGMedia,
  FunnelDistribution,
  IndustryBenchmark,
  PostingActivitySummary,
} from "./types";

// ─── Engagement Benchmarks by Follower Tier ──────────────────────────
// Source: Socialinsider & Rival IQ annual Instagram benchmark reports

export const ENGAGEMENT_BENCHMARKS = {
  micro: { range: [1000, 10000] as [number, number], good: 3.0, great: 5.0 },
  small: { range: [10000, 50000] as [number, number], good: 2.0, great: 3.5 },
  medium: {
    range: [50000, 200000] as [number, number],
    good: 1.5,
    great: 2.5,
  },
  large: {
    range: [200000, 1000000] as [number, number],
    good: 1.0,
    great: 1.8,
  },
} as const;

export type EngagementTier = keyof typeof ENGAGEMENT_BENCHMARKS;

// ─── Industry-Level Engagement Rate Benchmarks ───────────────────────
// Sources: Rival IQ 2024 Social Media Industry Benchmark Report,
//          Socialinsider 2024 Instagram Benchmarks,
//          Hootsuite Social Trends Report 2024
// Rates are median engagement rates (interactions / followers * 100)

export const INDUSTRY_BENCHMARKS: Record<string, IndustryBenchmark> = {
  "food-beverage": {
    industry: "Food & Beverage",
    engagementRate: 1.69,
    topPerformerRate: 4.6,
    avgPostingFrequency: 5.2,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  fashion: {
    industry: "Fashion",
    engagementRate: 0.68,
    topPerformerRate: 2.1,
    avgPostingFrequency: 4.8,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  beauty: {
    industry: "Beauty & Cosmetics",
    engagementRate: 0.81,
    topPerformerRate: 2.4,
    avgPostingFrequency: 4.5,
    source: "Socialinsider 2024 Instagram Benchmarks",
  },
  "real-estate": {
    industry: "Real Estate",
    engagementRate: 1.04,
    topPerformerRate: 3.2,
    avgPostingFrequency: 3.8,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  automotive: {
    industry: "Automotive",
    engagementRate: 0.82,
    topPerformerRate: 2.5,
    avgPostingFrequency: 4.0,
    source: "Socialinsider 2024 Instagram Benchmarks",
  },
  education: {
    industry: "Education",
    engagementRate: 2.34,
    topPerformerRate: 5.8,
    avgPostingFrequency: 3.5,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  healthcare: {
    industry: "Healthcare",
    engagementRate: 1.45,
    topPerformerRate: 4.1,
    avgPostingFrequency: 3.2,
    source: "Socialinsider 2024 Instagram Benchmarks",
  },
  tech: {
    industry: "Technology",
    engagementRate: 0.96,
    topPerformerRate: 2.8,
    avgPostingFrequency: 4.3,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  "travel-hospitality": {
    industry: "Travel & Hospitality",
    engagementRate: 1.41,
    topPerformerRate: 3.9,
    avgPostingFrequency: 4.6,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  retail: {
    industry: "Retail",
    engagementRate: 0.67,
    topPerformerRate: 2.0,
    avgPostingFrequency: 5.0,
    source: "Socialinsider 2024 Instagram Benchmarks",
  },
  "financial-services": {
    industry: "Financial Services",
    engagementRate: 1.01,
    topPerformerRate: 3.0,
    avgPostingFrequency: 3.4,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  media: {
    industry: "Media & Entertainment",
    engagementRate: 0.83,
    topPerformerRate: 2.3,
    avgPostingFrequency: 6.5,
    source: "Hootsuite Social Trends Report 2024",
  },
  "non-profit": {
    industry: "Non-Profit",
    engagementRate: 1.57,
    topPerformerRate: 4.2,
    avgPostingFrequency: 3.0,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  sports: {
    industry: "Sports",
    engagementRate: 1.49,
    topPerformerRate: 4.0,
    avgPostingFrequency: 5.8,
    source: "Socialinsider 2024 Instagram Benchmarks",
  },
  government: {
    industry: "Government",
    engagementRate: 1.56,
    topPerformerRate: 4.3,
    avgPostingFrequency: 2.8,
    source: "Rival IQ 2024 Social Media Industry Benchmark Report",
  },
  general: {
    industry: "General / Other",
    engagementRate: 1.16,
    topPerformerRate: 3.0,
    avgPostingFrequency: 4.2,
    source: "Socialinsider 2024 Instagram Benchmarks",
  },
};

// ─── Scoring Functions ───────────────────────────────────────────────

export function getEngagementTier(followers: number): EngagementTier {
  if (followers < 10000) return "micro";
  if (followers < 50000) return "small";
  if (followers < 200000) return "medium";
  return "large";
}

export function getIndustryBenchmark(niche: string): IndustryBenchmark {
  const key = niche.toLowerCase().replace(/[\s&]+/g, "-");
  return INDUSTRY_BENCHMARKS[key] || INDUSTRY_BENCHMARKS["general"];
}

/**
 * Score engagement rate vs tier benchmark (0-100).
 * 100 = at or above "great" threshold.
 * Linearly scaled between 0 and "great".
 */
export function scoreEngagementRate(
  rate: number,
  followers: number
): number {
  const tier = getEngagementTier(followers);
  const benchmark = ENGAGEMENT_BENCHMARKS[tier];
  if (rate >= benchmark.great) return 100;
  if (rate <= 0) return 0;
  return Math.round((rate / benchmark.great) * 100);
}

/**
 * Score funnel balance vs ideal 50/30/20 distribution.
 * Returns 0-100 where 100 = perfect match.
 */
export function scoreFunnelBalance(distribution: FunnelDistribution): number {
  const total =
    distribution.TOFU + distribution.MOFU + distribution.BOFU || 1;
  const tofuPct = (distribution.TOFU / total) * 100;
  const mofuPct = (distribution.MOFU / total) * 100;
  const bofuPct = (distribution.BOFU / total) * 100;

  // Ideal: 50/30/20
  const tofuDiff = Math.abs(tofuPct - 50);
  const mofuDiff = Math.abs(mofuPct - 30);
  const bofuDiff = Math.abs(bofuPct - 20);

  // Max possible deviation is 100 (all in one bucket)
  const totalDiff = tofuDiff + mofuDiff + bofuDiff;
  const maxDiff = 120; // worst case
  return Math.round(Math.max(0, (1 - totalDiff / maxDiff) * 100));
}

/**
 * Score posting frequency vs ideal 5-7 posts/week.
 */
export function scorePostingFrequency(postsPerWeek: number): number {
  if (postsPerWeek >= 5 && postsPerWeek <= 7) return 100;
  if (postsPerWeek > 7) {
    // Slight penalty for over-posting
    return Math.max(50, 100 - (postsPerWeek - 7) * 10);
  }
  // Under-posting
  return Math.round(Math.max(0, (postsPerWeek / 5) * 100));
}

/**
 * Score save rate (saves / likes ratio).
 * A save rate of 3%+ is excellent. 1% is average.
 */
export function scoreSaveRate(saves: number, likes: number): number {
  if (likes === 0) return 0;
  const rate = (saves / likes) * 100;
  if (rate >= 3) return 100;
  return Math.round((rate / 3) * 100);
}

/**
 * Calculate posting activity counts over time periods.
 */
export function calculatePostingActivity(
  media: IGMedia[]
): PostingActivitySummary {
  const now = new Date();
  const d7 = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const d30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const d90 = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

  const count = (since: Date) => {
    const filtered = media.filter(
      (m) => new Date(m.timestamp) >= since
    );
    const posts = filtered.filter((m) => m.media_type !== "VIDEO").length;
    const reels = filtered.filter((m) => m.media_type === "VIDEO").length;
    return { posts, reels, total: posts + reels };
  };

  return {
    last7Days: count(d7),
    last30Days: count(d30),
    last90Days: count(d90),
  };
}

/**
 * Calculate overall profile score as weighted average (0-100).
 *
 * Weights:
 *   Engagement rate vs benchmark: 25%
 *   Content funnel balance:       20%
 *   Average niche relevance:      20%
 *   Average hook score (Reels):   15%
 *   Posting frequency:            10%
 *   Save rate:                    10%
 */
export function calculateOverallScore(metrics: {
  engagementScore: number;
  funnelScore: number;
  nicheRelevanceAvg: number;
  hookScoreAvg: number;
  frequencyScore: number;
  saveRateScore: number;
}): number {
  const weighted =
    metrics.engagementScore * 0.25 +
    metrics.funnelScore * 0.2 +
    metrics.nicheRelevanceAvg * 0.2 +
    metrics.hookScoreAvg * 0.15 +
    metrics.frequencyScore * 0.1 +
    metrics.saveRateScore * 0.1;

  return Math.round(Math.min(100, Math.max(0, weighted)));
}
