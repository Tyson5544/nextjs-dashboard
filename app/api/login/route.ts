import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (email === "admin@example.com" && password === "password123") {
    const token = "secure-session-token-12345"; // you can later replace with a real JWT

    // ✅ Set secure HTTP-only cookie
    const response = NextResponse.json({ message: "Login successful!" });
    response.cookies.set("session_token", token, {
      httpOnly: true, // can't be accessed by JS
      secure: process.env.NODE_ENV === "production", // only https in prod
      sameSite: "strict",
      path: "/", // accessible on all routes
      maxAge: 60 * 60 * 24, // 1 day
    });

    return response;
  }

  return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
}
