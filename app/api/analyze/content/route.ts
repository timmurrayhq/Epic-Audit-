import { NextRequest, NextResponse } from "next/server";
import { analyzeContent } from "@/lib/claude";
import { IGMedia } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { post, niche } = body as { post: IGMedia; niche: string };

    if (!post || !niche) {
      return NextResponse.json(
        { error: "post and niche are required" },
        { status: 400 }
      );
    }

    const analysis = await analyzeContent(post, niche);
    return NextResponse.json(analysis);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Content analysis failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
