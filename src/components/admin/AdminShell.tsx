"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  SlidersHorizontal,
  Users,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { authClient } from "@/lib/auth-client";

const NAV_ITEMS = [
  { href: "/admin", match: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/leads", match: "/admin/leads", label: "Leads Inbox", icon: Inbox },
  {
    href: "/admin/case-studies",
    match: "/admin/case-studies",
    label: "Case Studies",
    icon: Briefcase,
  },
  {
    href: "/admin/creatives",
    match: "/admin/creatives",
    label: "Site Creatives",
    icon: SlidersHorizontal,
  },
  {
    href: "/admin/users",
    match: "/admin/users",
    label: "Admin Users",
    icon: Users,
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login" || pathname === "/login") {
    return <>{children}</>;
  }

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-canvas)]">
      {/* Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-[var(--bg-ink)] text-[var(--text-on-dark)] p-5 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/admin" aria-label="Blakcofi Admin Home">
              <BrandLogo variant="light" />
            </Link>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[var(--accent)] text-[var(--accent-contrast)]">
              Admin
            </span>
          </div>

          <nav aria-label="Admin navigation" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                      : "text-[var(--text-on-dark-muted)] hover:bg-[var(--bg-ink-elevated)] hover:text-[var(--text-on-dark)]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t border-[var(--text-muted)]/30 text-xs">
          <a
            href="https://blakcofi.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--bg-ink-elevated)] text-[var(--text-on-dark)] hover:opacity-90"
          >
            <span>View Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[var(--text-on-dark-muted)] hover:bg-[var(--bg-ink-elevated)] hover:text-[var(--text-on-dark)]"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full">{children}</div>
    </div>
  );
}
