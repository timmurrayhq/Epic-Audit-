import { NextRequest, NextResponse } from "next/server";
import { extractFrames } from "@/lib/video";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { videoUrl } = body as { videoUrl: string };

    if (!videoUrl) {
      return NextResponse.json(
        { error: "videoUrl is required" },
        { status: 400 }
      );
    }

    const frames = await extractFrames(videoUrl);

    if (frames.length === 0) {
      return NextResponse.json(
        { error: "Failed to extract frames from video" },
        { status: 500 }
      );
    }

    return NextResponse.json({ frames });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Frame extraction failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
