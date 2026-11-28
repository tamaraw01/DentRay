import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
  const backendConfigured = Boolean(
    process.env.NEXT_PUBLIC_AI_BACKEND_URL || process.env.AI_BACKEND_URL
  );

  return NextResponse.json({
    status: "ok",
    supabaseConfigured,
    backendConfigured
  });
}
