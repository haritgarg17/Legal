"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Database,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Users,
} from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { brandConfig } from "@/config/brand";
import { BrandLogoMark } from "@/components/glass/glass-navbar";
import { AuroraBackground } from "@/components/glass/aurora-background";
import { Badge } from "@/components/ui/badge";
import type { AdminAccountRecord } from "@/lib/auth/admin-auth";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/analytics", label: "Market Analytics", icon: BarChart3 },
  { href: "/admin/leads", label: "Lead CRM", icon: Users },
  { href: "/admin/submissions", label: "All Submissions", icon: Database },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = React.useState(false);
  const [admin, setAdmin] = React.useState<AdminAccountRecord | null>(null);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (active && json?.admin) setAdmin(json.admin);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      const supabase = createBrowserSupabaseClient();
      await supabase.auth.signOut();
      router.push("/admin/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col lg:flex-row bg-canvas text-ink">
      <AuroraBackground fixed className="opacity-70" />

      <aside className="relative z-10 lg:w-72 shrink-0 p-3 sm:p-4 lg:p-5">
        <div className="lg:sticky lg:top-5 h-full lg:h-[calc(100vh-2.5rem)] rounded-[24px] glass-elevated glass-refraction-ring p-4 sm:p-5 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between lg:justify-start gap-3 px-1">
              <Link href="/admin" className="flex items-center gap-2.5">
                <BrandLogoMark />
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    {brandConfig.name}
                  </p>
                  <p className="text-[10px] font-mono tracking-[0.14em] text-[#6EE7B7]">
                    ADMIN WORKSPACE
                  </p>
                </div>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="lg:hidden text-xs text-red-300 font-semibold cursor-pointer"
              >
                Sign Out
              </button>
            </div>

            <nav
              aria-label="Admin sidebar"
              className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0"
            >
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold transition-all shrink-0 ${
                      active
                        ? "glass-panel border-[#34D399]/45 text-ink shadow-[0_0_24px_-12px_rgba(16,185,129,0.4)]"
                        : "text-ink-secondary hover:bg-white/[0.04] hover:text-ink border border-transparent"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#34D399]" : "text-ink-muted"
                      }`}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-6 hidden lg:block space-y-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="rounded-2xl glass-subtle p-3.5 space-y-1">
              <p className="text-xs font-semibold text-ink truncate">
                {admin?.display_name || "Admin Session"}
              </p>
              <p className="text-[11px] text-ink-muted truncate">
                {admin?.email || "Verified Account"}
              </p>
              <Badge variant="emerald" className="mt-1">
                {admin?.role || "admin"}
              </Badge>
            </div>

            <Link
              href="/"
              className="flex items-center justify-between rounded-2xl glass-subtle px-3.5 py-2.5 text-xs text-ink-secondary hover:text-ink"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              disabled={signingOut}
              onClick={handleSignOut}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-3.5 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/20 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{signingOut ? "Signing Out..." : "Sign Out"}</span>
            </button>
          </div>
        </div>
      </aside>

      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
