import { NextRequest, NextResponse } from "next/server";
import { verifySession } from "@/src/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("abstracta_session")?.value;
  const session = await verifySession(token);
  return NextResponse.json({ authenticated: Boolean(session) });
}
