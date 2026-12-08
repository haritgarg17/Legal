"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <MotionConfig reducedMotion="user">
        {children}
        <Toaster
          richColors
          position="bottom-right"
          toastOptions={{
            className: "glass-panel text-ink",
          }}
        />
      </MotionConfig>
    </ThemeProvider>
  );
}
