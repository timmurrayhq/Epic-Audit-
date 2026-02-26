import { IGProfile, IGMedia, IGInsights, AuditRawData } from "./types";
import { calculatePostingActivity } from "./scoring";

const IG_API_BASE = "https://graph.facebook.com/v18.0";

export class InstagramClient {
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  private async fetchWithRetry(
    url: string,
    retries = 3,
    delay = 1000
  ): Promise<Response> {
    for (let attempt = 0; attempt <= retries; attempt++) {
      const response = await fetch(url);

      if (response.ok) return response;

      // Rate limited — back off and retry
      if (response.status === 429 && attempt < retries) {
        await new Promise((resolve) =>
          setTimeout(resolve, delay * Math.pow(2, attempt))
        );
        continue;
      }

      // Auth error — don't retry
      if (response.status === 401 || response.status === 403) {
        throw new Error(
          `Instagram API auth error (${response.status}): Please re-authenticate.`
        );
      }

      if (attempt === retries) {
        const body = await response.text();
        throw new Error(
          `Instagram API error (${response.status}): ${body}`
        );
      }

      await new Promise((resolve) =>
        setTimeout(resolve, delay * Math.pow(2, attempt))
      );
    }

    throw new Error("Unexpected error in fetchWithRetry");
  }

  async getProfile(userId: string): Promise<IGProfile> {
    const fields =
      "id,username,name,biography,followers_count,follows_count,media_count,profile_picture_url";
    const url = `${IG_API_BASE}/${userId}?fields=${fields}&access_token=${this.accessToken}`;
    const response = await this.fetchWithRetry(url);
    return response.json();
  }

  async getRecentMedia(
    userId: string,
    limit = 25
  ): Promise<IGMedia[]> {
    const fields =
      "id,caption,media_type,media_url,thumbnail_url,timestamp,like_count,comments_count,permalink";
    const url = `${IG_API_BASE}/${userId}/media?fields=${fields}&limit=${limit}&access_token=${this.accessToken}`;
    const response = await this.fetchWithRetry(url);
    const data = await response.json();
    return data.data || [];
  }

  async getMediaInsights(mediaId: string): Promise<IGInsights> {
    const metrics = "impressions,reach,saved,shares,video_views,plays";
    const url = `${IG_API_BASE}/${mediaId}/insights?metric=${metrics}&access_token=${this.accessToken}`;

    try {
      const response = await this.fetchWithRetry(url);
      const data = await response.json();

      const insights: IGInsights = {
        impressions: 0,
        reach: 0,
        saved: 0,
        shares: 0,
        video_views: 0,
        plays: 0,
      };

      if (data.data) {
        for (const metric of data.data) {
          const key = metric.name as keyof IGInsights;
          if (key in insights) {
            insights[key] = metric.values?.[0]?.value ?? 0;
          }
        }
      }

      return insights;
    } catch {
      // Insights may not be available for all post types
      return {
        impressions: 0,
        reach: 0,
        saved: 0,
        shares: 0,
        video_views: 0,
        plays: 0,
      };
    }
  }

  async getAllDataForAudit(userId: string): Promise<AuditRawData> {
    const [profile, media] = await Promise.all([
      this.getProfile(userId),
      this.getRecentMedia(userId, 25),
    ]);

    // Fetch insights for each post with concurrency limit
    const insightsMap = new Map<string, IGInsights>();
    const batchSize = 3;

    for (let i = 0; i < media.length; i += batchSize) {
      const batch = media.slice(i, i + batchSize);
      const results = await Promise.allSettled(
        batch.map((m) => this.getMediaInsights(m.id))
      );

      results.forEach((result, idx) => {
        if (result.status === "fulfilled") {
          insightsMap.set(batch[idx].id, result.value);
        }
      });
    }

    const postingActivity = calculatePostingActivity(media);

    return {
      profile,
      media,
      insights: insightsMap,
      postingActivity,
    };
  }
}
