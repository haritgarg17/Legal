"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "subtle" | "surface" | "elevated";
  glowAccent?: "emerald" | "mint" | "forest";
}

export function SpotlightCard({
  children,
  className,
  variant = "surface",
  glowAccent = "emerald",
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = React.useState({ x: -250, y: -250, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const spotlightRadial =
    glowAccent === "mint"
      ? "rgba(110, 231, 183, 0.14)"
      : glowAccent === "forest"
        ? "rgba(52, 211, 153, 0.13)"
        : "rgba(16, 185, 129, 0.15)";

  const variantClasses =
    variant === "elevated"
      ? "glass-elevated glass-refraction-ring rounded-[24px]"
      : variant === "subtle"
        ? "glass-subtle rounded-2xl"
        : "glass-panel glass-refraction-ring rounded-[22px]";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, opacity: 0 }))}
      className={cn(
        "group relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5",
        variantClasses,
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-200/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightRadial}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
