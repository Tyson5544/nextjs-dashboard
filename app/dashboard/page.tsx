"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) {
    redirect("/login");
  }

  async function handleLogout() {
    "use server";

    // Build full URL manually to avoid relative fetch issues
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    await fetch(`${baseUrl}/api/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-green-50">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        🎉 Welcome to your Dashboard!
      </h1>
      <form action={handleLogout}>
        <button
          type="submit"
          className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Logout
        </button>
      </form>
    </div>
  );
}
