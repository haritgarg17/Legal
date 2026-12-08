"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, Lock, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { brandConfig } from "@/config/brand";
import { BrandLogoMark } from "@/components/glass/glass-navbar";
import { AuroraBackground } from "@/components/glass/aurora-background";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassButton } from "@/components/glass/glass-button";
import { GlassInput, GlassLabel } from "@/components/glass/glass-input";
import { Badge } from "@/components/ui/badge";

function AdminLoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";
  const reason = searchParams.get("reason");
  const supabaseReady = isSupabaseConfigured();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(
    reason === "forbidden"
      ? "Signed-in account does not have an active admin_accounts record."
      : null
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!supabaseReady) {
      setErrorMsg(
        "Supabase environment variables are not configured yet. Configure .env.local first."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        toast.error(error.message);
        return;
      }

      toast.success("Authenticated. Verifying admin role...");
      router.push(nextPath.startsWith("/admin") ? nextPath : "/admin");
      router.refresh();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Authentication failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      <AuroraBackground fixed />
      <GlassCard
        variant="spatial"
        className="relative z-10 w-full max-w-md p-8 space-y-6"
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <BrandLogoMark />
            <span className="font-display text-lg font-bold text-ink">
              {brandConfig.name}
            </span>
          </Link>
          <Badge variant="emerald">
            <Lock className="h-3 w-3" />
            <span>Private Admin</span>
          </Badge>
        </div>

        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Research &amp; CRM Console
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            Sign in with your authorized Supabase Admin credentials to access
            validation analytics and lead CRM.
          </p>
        </div>

        {!supabaseReady && (
          <div className="rounded-2xl glass-subtle border-amber-400/35 p-4 text-xs leading-relaxed text-ink-secondary space-y-1.5">
            <p className="flex items-center gap-1.5 font-semibold text-amber-300">
              <AlertTriangle className="h-4 w-4" />
              <span>Supabase Not Yet Configured</span>
            </p>
            <p>
              Set <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
              <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,
              and <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
              and seed your user in{" "}
              <code className="font-mono">public.admin_accounts</code>.
            </p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <GlassLabel htmlFor="adm-email">Admin Email</GlassLabel>
            <GlassInput
              id="adm-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <GlassLabel htmlFor="adm-password">Password</GlassLabel>
            <GlassInput
              id="adm-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="rounded-2xl border border-red-400/40 bg-red-500/12 px-4 py-2.5 text-xs text-red-300"
            >
              {errorMsg}
            </p>
          )}

          <GlassButton
            type="submit"
            variant="primary"
            loading={loading}
            disabled={!supabaseReady}
            className="w-full"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Sign In to Admin Workspace</span>
          </GlassButton>
        </form>

        <div className="border-t border-[var(--border-subtle)] pt-4 text-center">
          <Link
            href="/"
            className="text-xs text-ink-secondary hover:text-[#6EE7B7] underline"
          >
            Return to Public Pre-Launch Website
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-canvas">
          <div className="h-80 w-full max-w-md rounded-[28px] glass-panel animate-pulse" />
        </div>
      }
    >
      <AdminLoginFormInner />
    </React.Suspense>
  );
}
