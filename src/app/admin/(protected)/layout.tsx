import * as React from "react";
import { redirect } from "next/navigation";
import { getVerifiedAdminContext } from "@/lib/auth/admin-auth";
import { AdminShell } from "@/components/admin/admin-shell";

async function VerifiedAdminGate() {
  const adminCtx = await getVerifiedAdminContext();
  if (!adminCtx) {
    redirect("/admin/login?reason=forbidden");
  }
  return null;
}

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <React.Suspense fallback={null}>
        <VerifiedAdminGate />
      </React.Suspense>
      <AdminShell>{children}</AdminShell>
    </>
  );
}
