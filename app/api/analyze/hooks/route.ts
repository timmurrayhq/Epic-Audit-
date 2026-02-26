import { NextRequest, NextResponse } from "next/server";
import { analyzeReelHook } from "@/lib/claude";
import { FrameData } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { frames, caption, niche } = body as {
      frames: FrameData[];
      caption: string;
      niche: string;
    };

    if (!frames || !Array.isArray(frames) || frames.length === 0) {
      return NextResponse.json(
        { error: "frames array is required and must not be empty" },
        { status: 400 }
      );
    }

    if (!niche) {
      return NextResponse.json(
        { error: "niche is required" },
        { status: 400 }
      );
    }

    const analysis = await analyzeReelHook(frames, caption || "", niche);
    return NextResponse.json(analysis);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Hook analysis failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
