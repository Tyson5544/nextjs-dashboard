import { NextResponse } from "next/server";

export async function POST() {
  // Clear the cookie by setting an expired one
  const response = NextResponse.json({ success: true });
  response.cookies.set("session_token", "", {
    path: "/",
    expires: new Date(0),
  });

  return response;
}
