"use client";

import * as React from "react";
import { motion } from "motion/react";
import { AnimatedNumber } from "@/components/effects/animated-number";

export function GlassProgressIndicator({
  current,
  total,
  label,
}: {
  current: number;
  total: number;
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round((current / total) * 100)));
  return (
    <div className="space-y-2.5 w-full">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono uppercase tracking-[0.14em] text-[#6EE7B7]">
          {label || `Step ${current} of ${total}`}
        </span>
        <span className="font-mono text-ink-secondary">{pct}%</span>
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full glass-subtle p-0.5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#6EE7B7] shadow-[0_0_14px_rgba(16,185,129,0.45)]"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export function GlassCircularProgress({
  score,
  size = 152,
  label = "/ 100",
}: {
  score: number;
  size?: number;
  label?: string;
}) {
  const stroke = 11;
  const center = size / 2;
  const radius = center - stroke - 4;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (Math.max(0, Math.min(100, score)) / 100) * circumference;

  const gradId = React.useId();

  return (
    <div
      className="relative inline-flex items-center justify-center rounded-full glass-subtle p-2"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#6EE7B7" />
          </linearGradient>
        </defs>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(163, 189, 179, 0.16)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.05, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-bold text-ink">
          <AnimatedNumber value={score} />
        </span>
        <span className="font-mono text-[11px] text-ink-secondary">{label}</span>
      </div>
    </div>
  );
}
