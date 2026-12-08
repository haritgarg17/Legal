"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedSectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
}: {
  badge?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
}) {
  return (
    <ScrollReveal
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left"
      )}
    >
      {badge && <div className={align === "center" ? "flex justify-center" : ""}>{badge}</div>}
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
