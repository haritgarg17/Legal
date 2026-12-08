import * as React from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { LeadDetailClient } from "@/components/admin/lead-detail-client";

export const instant = false;

export const metadata: Metadata = {
  title: "Lead Profile | Admin CRM",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return [{ id: "__placeholder__" }];
}

async function LeadDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  if (id === "__placeholder__") {
    notFound();
  }
  return <LeadDetailClient leadId={id} />;
}

export default function AdminLeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <React.Suspense
      fallback={<div className="h-96 rounded-2xl glass-panel animate-pulse" />}
    >
      <LeadDetailLoader params={params} />
    </React.Suspense>
  );
}
