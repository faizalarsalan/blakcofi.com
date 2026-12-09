"use client";

import React, { useEffect, useState } from "react";
import { UserPlus, Trash2, ShieldCheck, CheckCircle2 } from "lucide-react";

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [envAdmins, setEnvAdmins] = useState<string[]>([]);
  const [currentUserEmail, setCurrentUserEmail] = useState("");
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      setUsers(data.users || []);
      setEnvAdmins(data.envAdmins || []);
      setCurrentUserEmail(data.currentUserEmail || "");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create admin user.");
        return;
      }
      setSuccess(
        `Created admin account for ${data.user.email}. They can now sign in at admin.blakcofi.com.`
      );
      setName("");
      setEmail("");
      setPassword("");
      loadUsers();
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (targetEmail: string) => {
    setError("");
    setSuccess("");
    const res = await fetch(
      `/api/admin/users?email=${encodeURIComponent(targetEmail)}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Could not remove user.");
      return;
    }
    loadUsers();
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold">Admin Users &amp; Credentials</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Create server-side Better Auth accounts for teammates without editing Vercel environment variables.
        </p>
      </div>

      {/* Create Teammate Account */}
      <form
        onSubmit={handleCreate}
        className="card-framed rounded-2xl bg-[var(--bg-surface)] p-6 space-y-4 text-xs"
      >
        <div className="flex items-center gap-2 font-extrabold text-sm">
          <UserPlus className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <span>Create New Admin Account</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="new-admin-name" className="block font-bold mb-1">
              Full Name
            </label>
            <input
              id="new-admin-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Founder Name"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label htmlFor="new-admin-email" className="block font-bold mb-1">
              Email Address
            </label>
            <input
              id="new-admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="founder1@blakcofi.com"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label htmlFor="new-admin-pass" className="block font-bold mb-1">
              Password (8+ chars)
            </label>
            <input
              id="new-admin-pass"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Set initial password"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
        </div>

        {error && (
          <p className="font-semibold text-[var(--accent)]" role="alert">
            {error}
          </p>
        )}
        {success && (
          <div className="flex items-center gap-1.5 font-bold text-[var(--status-lift)]">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{success}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={creating}
          className="btn-offset px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] font-bold disabled:opacity-60"
        >
          {creating ? "Creating..." : "Create Admin Credential"}
        </button>
      </form>

      {/* Active Accounts List */}
      <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-6 space-y-4">
        <h2 className="text-base font-extrabold">Registered Admin Accounts</h2>

        {loading ? (
          <p className="text-xs text-[var(--text-muted)]">Loading accounts...</p>
        ) : users.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">No admin accounts found.</p>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)] text-xs">
            {users.map((u) => {
              const isRootEnv = envAdmins.includes(u.email.toLowerCase());
              const isSelf =
                u.email.toLowerCase() === currentUserEmail.toLowerCase();
              return (
                <div
                  key={u.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <span>{u.name}</span>
                      {isRootEnv && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-[11px]">
                          <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                          <span>Root Owner</span>
                        </span>
                      )}
                      {isSelf && (
                        <span className="px-2 py-0.5 rounded-full bg-[var(--bg-peach)] text-[11px]">
                          You
                        </span>
                      )}
                    </div>
                    <div className="text-[var(--text-muted)]">
                      {u.email} · Created{" "}
                      {new Date(u.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  {!isRootEnv && !isSelf && (
                    <button
                      type="button"
                      onClick={() => handleDelete(u.email)}
                      aria-label={`Remove ${u.email}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:text-[var(--accent)] font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Revoke</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
