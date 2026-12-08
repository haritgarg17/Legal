"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { mainNavItems } from "@/config/navigation";
import { GlassButton } from "@/components/glass/glass-button";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/client/analytics";

export function BrandLogoMark() {
  return (
    <span className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6EE7B7]/60 via-[#10B981]/50 to-[#0B2119] p-[1px] shadow-[0_0_20px_rgba(16,185,129,0.28)]">
      <span className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#061510]">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
            stroke="url(#ngEmeraldGrad)"
            strokeWidth="1.8"
          />
          <path
            d="M8.5 14.5V9.5L15.5 14.5V9.5"
            stroke="#F0FDF4"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient
              id="ngEmeraldGrad"
              x1="4"
              y1="2.5"
              x2="20"
              y2="21.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#6EE7B7" />
              <stop offset="0.55" stopColor="#10B981" />
              <stop offset="1" stopColor="#34D399" />
            </linearGradient>
          </defs>
        </svg>
      </span>
    </span>
  );
}

const emptySubscribe = () => () => {};
function subscribeToScroll(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}

export function GlassNavbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const scrolled = React.useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 28,
    () => false
  );

  const [hoveredHref, setHoveredHref] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex items-center justify-between glass-nav glass-refraction-ring rounded-full transition-all duration-300",
          scrolled
            ? "max-w-5xl px-3.5 py-2 shadow-[0_20px_54px_-16px_rgba(2,10,6,0.9)]"
            : "max-w-7xl px-4 py-2.5 shadow-[0_14px_40px_-14px_rgba(2,10,6,0.68)]"
        )}
      >
        <Link
          href="/#home"
          className="flex items-center gap-2.5 shrink-0 pl-1"
          onClick={() => trackEvent("nav_logo_click", "navbar")}
        >
          <BrandLogoMark />
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-ink">
            {brandConfig.name}
          </span>
        </Link>

        <ul
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden xl:flex items-center gap-0.5 rounded-full bg-white/[0.03] px-1.5 py-1 border border-[rgba(110,231,183,0.12)]"
        >
          {mainNavItems.map((item) => {
            const isHovered = hoveredHref === item.href;
            return (
              <li key={item.label} className="relative">
                {isHovered && (
                  <motion.span
                    layoutId="nav-emerald-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#10B981]/15 border border-[#6EE7B7]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                  />
                )}
                <Link
                  href={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onClick={() =>
                    trackEvent("nav_link_click", "navbar", { label: item.label })
                  }
                  className="relative z-10 block rounded-full px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 pr-0.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full glass-subtle text-ink-secondary transition-colors hover:border-[#34D399]/45 hover:text-[#6EE7B7] cursor-pointer"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <Sun className="h-4 w-4 opacity-50" />
            )}
          </button>

          <GlassButton
            asChild
            size="sm"
            variant="primary"
            magnetic
            className="hidden sm:inline-flex rounded-full"
          >
            <Link
              href="/#early-access"
              onClick={() =>
                trackEvent("cta_click", "navbar", { label: "Navbar Early Access" })
              }
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Early Access</span>
            </Link>
          </GlassButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
            className="flex xl:hidden h-9 w-9 items-center justify-center rounded-full glass-subtle text-ink cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="mx-auto mt-2.5 max-w-5xl rounded-[24px] glass-elevated glass-refraction-ring p-4 xl:hidden"
        >
          <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {mainNavItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-2xl px-3 py-2.5 text-sm font-medium text-ink-secondary hover:bg-[#10B981]/12 hover:text-ink transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[var(--border-subtle)] pt-3 flex flex-wrap gap-2">
            <GlassButton asChild size="sm" className="w-full sm:w-auto">
              <Link href="/#early-access" onClick={() => setMobileOpen(false)}>
                Join Early Access
              </Link>
            </GlassButton>
            <GlassButton asChild variant="outline" size="sm" className="w-full sm:w-auto">
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                Contact &amp; Privacy
              </Link>
            </GlassButton>
          </div>
        </motion.div>
      )}
    </header>
  );
}
