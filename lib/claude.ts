import Anthropic from "@anthropic-ai/sdk";
import { promises as fs } from "fs";
import path from "path";
import {
  IGMedia,
  ContentAnalysis,
  HookAnalysis,
  FunnelClassification,
  FrameData,
  ProcessedAuditData,
} from "./types";

const MODEL = "claude-sonnet-4-5-20250929";

let client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!client) {
    client = new Anthropic();
  }
  return client;
}

// ─── Prompt Loading ──────────────────────────────────────────────────

export async function loadPrompt(name: string): Promise<string> {
  const promptPath = path.join(process.cwd(), "prompts", `${name}.md`);
  return fs.readFile(promptPath, "utf-8");
}

// ─── Concurrency Limiter ─────────────────────────────────────────────

class ConcurrencyLimiter {
  private running = 0;
  private queue: (() => void)[] = [];

  constructor(private maxConcurrent: number) {}

  async acquire(): Promise<void> {
    if (this.running < this.maxConcurrent) {
      this.running++;
      return;
    }
    return new Promise<void>((resolve) => {
      this.queue.push(() => {
        this.running++;
        resolve();
      });
    });
  }

  release(): void {
    this.running--;
    const next = this.queue.shift();
    if (next) next();
  }
}

const limiter = new ConcurrencyLimiter(3);

// ─── Content Analysis ────────────────────────────────────────────────

export async function analyzeContent(
  post: IGMedia,
  niche: string
): Promise<ContentAnalysis> {
  await limiter.acquire();
  try {
    const systemPrompt = await loadPrompt("content-analysis");
    const prompt = systemPrompt.replace("{niche}", niche);

    const userContent: Anthropic.Messages.ContentBlockParam[] = [];

    // Add image if available
    if (post.media_url && post.media_type !== "VIDEO") {
      userContent.push({
        type: "image",
        source: { type: "url", url: post.media_url },
      });
    } else if (post.thumbnail_url) {
      userContent.push({
        type: "image",
        source: { type: "url", url: post.thumbnail_url },
      });
    }

    userContent.push({
      type: "text",
      text: `Caption: ${post.caption || "(no caption)"}\n\nMedia type: ${post.media_type}\nPosted: ${post.timestamp}`,
    });

    const response = await getClient().messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: prompt,
      messages: [{ role: "user", content: userContent }],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";
    return parseJSON<ContentAnalysis>(text);
  } catch (error) {
    console.error("Content analysis failed, using fallback:", error);
    return fallbackContentAnalysis(post);
  } finally {
    limiter.release();
  }
}

// ─── Reel Hook Analysis ─────────────────────────────────────────────

export async function analyzeReelHook(
  frames: FrameData[],
  caption: string,
  niche: string
): Promise<HookAnalysis> {
  await limiter.acquire();
  try {
    const systemPrompt = await loadPrompt("hook-analysis");
    const prompt = systemPrompt.replace("{niche}", niche);

    const userContent: Anthropic.Messages.ContentBlockParam[] = [];

    // Add each frame as an image
    for (const frame of frames) {
      userContent.push({
        type: "image",
        source: {
          type: "base64",
          media_type: "image/jpeg",
          data: frame.base64,
        },
      });
      userContent.push({
        type: "text",
        text: `Frame at ${frame.timestamp}s`,
      });
    }

    userContent.push({
      type: "text",
      text: `Caption: ${caption || "(no caption)"}\nNiche: ${niche}`,
    });

    const response = await getClient().messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: prompt,
      messages: [{ role: "user", content: userContent }],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";
    return parseJSON<HookAnalysis>(text);
  } catch (error) {
    console.error("Hook analysis failed, using fallback:", error);
    return fallbackHookAnalysis();
  } finally {
    limiter.release();
  }
}

// ─── Funnel Classification ───────────────────────────────────────────

export async function classifyFunnelStage(
  post: IGMedia,
  niche: string
): Promise<FunnelClassification> {
  await limiter.acquire();
  try {
    const systemPrompt = await loadPrompt("funnel-classification");

    const userContent: Anthropic.Messages.ContentBlockParam[] = [];

    if (post.media_url && post.media_type !== "VIDEO") {
      userContent.push({
        type: "image",
        source: { type: "url", url: post.media_url },
      });
    } else if (post.thumbnail_url) {
      userContent.push({
        type: "image",
        source: { type: "url", url: post.thumbnail_url },
      });
    }

    userContent.push({
      type: "text",
      text: `Caption: ${post.caption || "(no caption)"}\nMedia type: ${post.media_type}\nNiche: ${niche}`,
    });

    const response = await getClient().messages.create({
      model: MODEL,
      max_tokens: 512,
      system: systemPrompt,
      messages: [{ role: "user", content: userContent }],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";
    return parseJSON<FunnelClassification>(text);
  } catch (error) {
    console.error("Funnel classification failed, using fallback:", error);
    return fallbackFunnelClassification(post);
  } finally {
    limiter.release();
  }
}

// ─── Full Audit Report ──────────────────────────────────────────────

export async function generateAuditReport(
  data: ProcessedAuditData
): Promise<string> {
  await limiter.acquire();
  try {
    const systemPrompt = await loadPrompt("audit-report");
    const prompt = systemPrompt
      .replace("{handle}", data.handle)
      .replaceAll("{niche}", data.niche);

    const dataPayload = JSON.stringify(
      {
        profile: {
          username: data.profile.username,
          name: data.profile.name,
          followers: data.profile.followers_count,
          following: data.profile.follows_count,
          totalPosts: data.profile.media_count,
        },
        overallScore: data.overallScore,
        engagementRate: data.engagementRate,
        funnelDistribution: data.funnelDistribution,
        postingActivity: data.postingActivity,
        industryBenchmark: data.industryBenchmark,
        averageNicheRelevance: data.averageNicheRelevance,
        averageHookScore: data.averageHookScore,
        averageQualityScore: data.averageQualityScore,
        saveRate: data.saveRate,
        postsPerWeek: data.postsPerWeek,
        topPosts: data.analyzedPosts
          .filter((p) => p.contentAnalysis)
          .sort(
            (a, b) =>
              (b.contentAnalysis?.qualityScore ?? 0) -
              (a.contentAnalysis?.qualityScore ?? 0)
          )
          .slice(0, 5)
          .map((p) => ({
            caption: p.media.caption?.slice(0, 200),
            type: p.media.media_type,
            likes: p.media.like_count,
            comments: p.media.comments_count,
            qualityScore: p.contentAnalysis?.qualityScore,
            nicheRelevance: p.contentAnalysis?.nicheRelevance,
            hookScore: p.hookAnalysis?.hookScore,
            funnelStage: p.funnelClassification?.stage,
            category: p.contentAnalysis?.category,
          })),
        postSummaries: data.analyzedPosts.map((p) => ({
          type: p.media.media_type,
          likes: p.media.like_count,
          comments: p.media.comments_count,
          qualityScore: p.contentAnalysis?.qualityScore,
          funnelStage: p.funnelClassification?.stage,
          hookScore: p.hookAnalysis?.hookScore,
        })),
      },
      null,
      2
    );

    const response = await getClient().messages.create({
      model: MODEL,
      max_tokens: 4096,
      system: prompt,
      messages: [
        {
          role: "user",
          content: `Here is the analyzed data for the audit:\n\n${dataPayload}\n\nPlease generate the audit report.`,
        },
      ],
    });

    return response.content[0].type === "text"
      ? response.content[0].text
      : "";
  } catch (error) {
    console.error("Audit report generation failed:", error);
    return "Audit report generation failed. Please try again later.";
  } finally {
    limiter.release();
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────

function parseJSON<T>(text: string): T {
  // Try to extract JSON from the response (may be wrapped in markdown code blocks)
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const jsonStr = jsonMatch ? jsonMatch[1].trim() : text.trim();
  return JSON.parse(jsonStr) as T;
}

// ─── Fallback Scoring (rule-based) ───────────────────────────────────

function fallbackContentAnalysis(post: IGMedia): ContentAnalysis {
  const caption = post.caption || "";
  const hasHashtags = caption.includes("#");
  const hasCTA =
    /DM|link in bio|book now|shop|buy|contact|sign up/i.test(caption);
  const hookLine = caption.split("\n")[0] || "";

  return {
    nicheRelevance: 50,
    qualityScore: 50,
    category: "Educational",
    captionAnalysis: {
      hookQuality: hookLine.length > 10 ? 60 : 30,
      readability: caption.length > 500 ? "complex" : "moderate",
      ctaPresent: hasCTA,
      ctaStrength: hasCTA ? "moderate" : "none",
      hashtagRelevance: hasHashtags ? 50 : 0,
    },
    improvements: [
      "Add a stronger hook in the first line of your caption",
      "Include a clear call-to-action",
      "Use relevant industry hashtags",
    ],
    summary: "Analysis generated using rule-based fallback.",
  };
}

function fallbackHookAnalysis(): HookAnalysis {
  return {
    hookScore: 50,
    retentionPrediction: "moderate",
    hookType: "Other",
    patternInterrupt: false,
    textOverlayPresent: false,
    facePresent: false,
    strengths: ["Video content detected"],
    weaknesses: ["Unable to analyze frames in detail"],
    improvements: [
      "Add text overlay in the first frame",
      "Start with a pattern-interrupting visual",
      "Include a face in the opening frame",
    ],
    summary: "Analysis generated using rule-based fallback.",
  };
}

function fallbackFunnelClassification(post: IGMedia): FunnelClassification {
  const caption = (post.caption || "").toLowerCase();
  const hasCTA =
    /dm|link in bio|book now|shop|buy|contact|sign up|order|get started/i.test(
      caption
    );
  const hasTestimonial = /review|testimonial|client|result|case study/i.test(
    caption
  );

  if (hasCTA || hasTestimonial) {
    return {
      stage: "BOFU",
      confidence: 0.5,
      reasoning: "Detected conversion-oriented language",
      conversionIntent: "soft",
    };
  }

  if (/how to|tip|learn|guide|step/i.test(caption)) {
    return {
      stage: "MOFU",
      confidence: 0.5,
      reasoning: "Detected educational/trust-building content",
      conversionIntent: "none",
    };
  }

  return {
    stage: "TOFU",
    confidence: 0.5,
    reasoning: "Default classification — broad awareness content",
    conversionIntent: "none",
  };
}
