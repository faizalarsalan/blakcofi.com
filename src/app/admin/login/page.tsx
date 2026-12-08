"use client";

import React, { useState } from "react";
import { Lock } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { authClient } from "@/lib/auth-client";

export default function AdminLoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (mode === "signin") {
        const res = await authClient.signIn.email({
          email,
          password,
        });
        if (res.error) {
          setError(res.error.message || "Invalid email or password.");
          setLoading(false);
          return;
        }
      } else {
        const res = await authClient.signUp.email({
          name: name || "Blakcofi Admin",
          email,
          password,
        });
        if (res.error) {
          setError(
            res.error.message ||
              res.error.statusText ||
              "Could not create admin account. Ensure DATABASE_URL and ADMIN_EMAILS are configured and deployed."
          );
          setLoading(false);
          return;
        }
      }

      const isSubdomain =
        typeof window !== "undefined" &&
        window.location.hostname.startsWith("admin.");
      window.location.assign(isSubdomain ? "/" : "/admin");
    } catch {
      setError("Authentication service unavailable. Check DATABASE_URL.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg-canvas)]">
      <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-7 sm:p-8 w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <BrandLogo variant="dark" />
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--bg-peach)] border border-[var(--border-ink)]">
            <Lock className="w-3 h-3" aria-hidden="true" />
            <span>admin.blakcofi.com</span>
          </span>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold">
            {mode === "signin" ? "Admin Sign In" : "First-Time Admin Setup"}
          </h1>
          <p className="text-xs text-[var(--text-muted)]">
            Protected by Better Auth + <code className="font-mono">ADMIN_EMAILS</code> allowlist.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === "signup" && (
            <div>
              <label htmlFor="admin-name" className="block text-xs font-bold mb-1">
                Full Name
              </label>
              <input
                id="admin-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Faiz Khan"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm"
              />
            </div>
          )}

          <div>
            <label htmlFor="admin-email" className="block text-xs font-bold mb-1">
              Allowlisted Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@blakcofi.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold mb-1">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[var(--bg-peach)] border border-[var(--accent)] text-xs font-semibold text-[var(--accent)]"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-offset w-full py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] font-bold text-sm disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "signin"
              ? "Sign In to Dashboard"
              : "Create Admin Account"}
          </button>
        </form>

        <div className="pt-2 border-t border-[var(--border-subtle)] text-center text-xs">
          {mode === "signin" ? (
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError("");
              }}
              className="font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] underline"
            >
              First time here? Create your allowlisted admin account
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError("");
              }}
              className="font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] underline"
            >
              Already have an account? Sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
