"use client";

import confetti from "canvas-confetti";

export function triggerCelebrationConfetti() {
  if (typeof window === "undefined") return;
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) return;

  try {
    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.65 },
      colors: ["#10B981", "#34D399", "#6EE7B7", "#F0FDF4"],
    });
  } catch {
    // Graceful no-op if canvas blocked
  }
}
