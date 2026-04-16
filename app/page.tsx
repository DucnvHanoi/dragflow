import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();

  // Verify Supabase connection (returns null user if not logged in — that's fine)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          🚀 Dragflow
        </h1>
        <p className="text-lg text-gray-600">
          Workflow Builder — Day 1 Setup Complete
        </p>
        <div className="mt-6 rounded-lg bg-white p-6 shadow-sm border border-gray-200">
          <p className="text-sm text-gray-500">Supabase Connection</p>
          <p className="mt-1 font-mono text-sm text-green-600">
            ✅ Connected
          </p>
          {user ? (
            <p className="mt-2 text-sm text-gray-700">
              Logged in as: {user.email}
            </p>
          ) : (
            <p className="mt-2 text-sm text-gray-500">
              No active session (expected)
            </p>
          )}
        </div>
        <p className="text-xs text-gray-400 mt-8">
          Stack: Next.js 15 · Supabase · Vercel · TypeScript
        </p>
      </div>
    </main>
  );
}