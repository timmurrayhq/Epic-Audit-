import { NextRequest, NextResponse } from "next/server";
import { InstagramClient } from "@/lib/instagram";

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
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
    const profile = await client.getProfile(userId);
    return NextResponse.json(profile);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch profile";
    const status = message.includes("auth error") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
