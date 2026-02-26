import { NextRequest, NextResponse } from "next/server";
import { InstagramClient } from "@/lib/instagram";

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
  const limit = parseInt(
    request.nextUrl.searchParams.get("limit") || "25",
    10
  );
  const accessToken =
    request.nextUrl.searchParams.get("accessToken") ||
    process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!userId) {
    return NextResponse.json(
      { error: "userId parameter is required" },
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
    const media = await client.getRecentMedia(userId, limit);
    return NextResponse.json({ data: media });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch media";
    const status = message.includes("auth error") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
