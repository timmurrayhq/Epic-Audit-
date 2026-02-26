import { NextRequest, NextResponse } from "next/server";
import { InstagramClient } from "@/lib/instagram";

export async function GET(request: NextRequest) {
  const mediaId = request.nextUrl.searchParams.get("mediaId");
  const accessToken =
    request.nextUrl.searchParams.get("accessToken") ||
    process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!mediaId) {
    return NextResponse.json(
      { error: "mediaId parameter is required" },
      { status: 400 }
    );
  }

  if (!accessToken) {
    return NextResponse.json(
      { error: "Access token not configured. Please authenticate." },
      { status: 401 }
    );
  }

  try {
    const client = new InstagramClient(accessToken);
    const insights = await client.getMediaInsights(mediaId);
    return NextResponse.json(insights);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch insights";
    const status = message.includes("auth error") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
