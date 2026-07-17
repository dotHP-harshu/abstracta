import { NextRequest, NextResponse } from "next/server";
import {
  verifyCredentials,
  signSession,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from "@/src/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const username = typeof body.username === "string" ? body.username : "";
  const password = typeof body.password === "string" ? body.password : "";

  // Generic error message — never reveal whether the username or password
  // was the part that failed.
  if (!username || !password) {
    return NextResponse.json(
      { error: "Username and password are required." },
      { status: 400 },
    );
  }

  // Small artificial delay to blunt brute-force timing heuristics.
  await new Promise((r) => setTimeout(r, 150));

  if (!verifyCredentials(username, password)) {
    return NextResponse.json(
      { error: "Invalid username or password." },
      { status: 401 },
    );
  }

  let token: string;
  try {
    token = await signSession(username);
  } catch (error) {
    console.error("Failed to sign session:", error);
    return NextResponse.json(
      { error: "Authentication is misconfigured. Contact the admin." },
      { status: 500 },
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
