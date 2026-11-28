"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Sign-in failed.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && (
        <div role="alert" className="border-l-2 border-signal bg-signal-soft/60 p-3.5 text-sm text-ink">
          {error}
        </div>
      )}
      <div>
        <label htmlFor="admin-email" className="block text-sm font-medium text-ink">
          Admin email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@proincite.com"
          className="mt-2 block min-h-11 w-full rounded-lg border border-rule-strong bg-white px-4 text-sm text-ink focus-visible:border-ink"
        />
      </div>
      <div>
        <label htmlFor="admin-password" className="block text-sm font-medium text-ink">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 block min-h-11 w-full rounded-lg border border-rule-strong bg-white px-4 text-sm text-ink focus-visible:border-ink"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-signal disabled:opacity-60"
      >
        {loading ? "Signing in..." : "Sign in to admin panel"}
      </button>
    </form>
  );
}
