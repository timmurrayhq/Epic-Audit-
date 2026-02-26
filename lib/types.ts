// ─── Instagram Data Types ────────────────────────────────────────────

export interface IGProfile {
  id: string;
  username: string;
  name: string;
  biography: string;
  followers_count: number;
  follows_count: number;
  media_count: number;
  profile_picture_url: string;
}

export interface IGMedia {
  id: string;
  caption: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url: string;
  thumbnail_url?: string;
  timestamp: string;
  like_count: number;
  comments_count: number;
  permalink: string;
}

export interface IGInsights {
  impressions: number;
  reach: number;
  saved: number;
  shares: number;
  video_views: number;
  plays: number;
}

export interface PostingActivityPeriod {
  posts: number;
  reels: number;
  total: number;
}

export interface PostingActivitySummary {
  last7Days: PostingActivityPeriod;
  last30Days: PostingActivityPeriod;
  last90Days: PostingActivityPeriod;
}

export interface AuditRawData {
  profile: IGProfile;
  media: IGMedia[];
  insights: Map<string, IGInsights>;
  postingActivity: PostingActivitySummary;
}

// ─── Claude Analysis Types ───────────────────────────────────────────

export interface CaptionAnalysis {
  hookQuality: number;
  readability: "easy" | "moderate" | "complex";
  ctaPresent: boolean;
  ctaStrength: "none" | "weak" | "moderate" | "strong";
  hashtagRelevance: number;
}

export interface ContentAnalysis {
  nicheRelevance: number;
  qualityScore: number;
  category: string;
  captionAnalysis: CaptionAnalysis;
  improvements: string[];
  summary: string;
}

export interface HookAnalysis {
  hookScore: number;
  retentionPrediction: "high" | "moderate" | "low";
  hookType: string;
  patternInterrupt: boolean;
  textOverlayPresent: boolean;
  facePresent: boolean;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  summary: string;
}

export interface FunnelClassification {
  stage: "TOFU" | "MOFU" | "BOFU";
  confidence: number;
  reasoning: string;
  conversionIntent: "none" | "soft" | "hard";
}

export interface FrameData {
  timestamp: number;
  base64: string;
}

// ─── Industry Benchmarks ─────────────────────────────────────────────

export interface IndustryBenchmark {
  industry: string;
  engagementRate: number;
  topPerformerRate: number;
  avgPostingFrequency: number;
  source: string;
}

// ─── Processed Audit Data ────────────────────────────────────────────

export interface AnalyzedPost {
  media: IGMedia;
  insights?: IGInsights;
  contentAnalysis?: ContentAnalysis;
  hookAnalysis?: HookAnalysis;
  funnelClassification?: FunnelClassification;
}

export interface FunnelDistribution {
  TOFU: number;
  MOFU: number;
  BOFU: number;
}

export interface ProcessedAuditData {
  handle: string;
  niche: string;
  profile: IGProfile;
  analyzedPosts: AnalyzedPost[];
  overallScore: number;
  engagementRate: number;
  funnelDistribution: FunnelDistribution;
  postingActivity: PostingActivitySummary;
  industryBenchmark: IndustryBenchmark;
  averageNicheRelevance: number;
  averageHookScore: number;
  averageQualityScore: number;
  saveRate: number;
  postsPerWeek: number;
}

export interface Recommendation {
  id: string;
  severity: "high" | "medium" | "low";
  title: string;
  detail: string;
  sortOrder: number;
}

export interface AuditResult {
  id?: string;
  handle: string;
  niche: string;
  profile: IGProfile;
  overallScore: number;
  engagementRate: number;
  funnelDistribution: FunnelDistribution;
  postingActivity: PostingActivitySummary;
  industryBenchmark: IndustryBenchmark;
  analyzedPosts: AnalyzedPost[];
  recommendations: Recommendation[];
  auditReport: string;
  createdAt: string;
}

// ─── Supabase Row Types ──────────────────────────────────────────────

export interface AuditRow {
  id: string;
  ig_handle: string;
  ig_user_id: string | null;
  niche: string;
  profile_data: IGProfile;
  overall_score: number;
  engagement_rate: number;
  funnel_distribution: FunnelDistribution;
  posting_activity: PostingActivitySummary;
  audit_report: string;
  created_at: string;
  user_id: string | null;
}

export interface AuditPostRow {
  id: string;
  audit_id: string;
  ig_media_id: string;
  media_type: string;
  caption: string;
  funnel_stage: string | null;
  niche_relevance: number | null;
  hook_score: number | null;
  quality_score: number | null;
  content_category: string | null;
  likes: number;
  comments: number;
  saves: number;
  shares: number;
  views: number;
  analysis: Record<string, unknown>;
  created_at: string;
}

export interface AuditRecommendationRow {
  id: string;
  audit_id: string;
  severity: "high" | "medium" | "low";
  title: string;
  detail: string;
  sort_order: number;
}
