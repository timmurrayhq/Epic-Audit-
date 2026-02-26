import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ audits: [] });
  }

  try {
    const { data: audits, error } = await getSupabaseAdmin()
      .from("audits")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      throw error;
    }

    return NextResponse.json({ audits: audits || [] });
  } catch (error) {
    console.error("Failed to fetch audit history:", error);
    return NextResponse.json({ audits: [] });
  }
}
