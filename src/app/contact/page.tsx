import * as React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AuroraBackground } from "@/components/glass/aurora-background";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact & Data Deletion Requests",
  description:
    "Contact our pre-launch LegalTech research team for enquiries, pilot interest, collaboration, or data deletion requests.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <AuroraBackground fixed className="opacity-70" />
      <Navbar />
      <main className="relative z-10 flex-1 pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <Badge variant="default">Get in Touch</Badge>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-5xl">
              Contact &amp; Data Rights
            </h1>
            <p className="text-base text-ink-secondary">
              Have questions about our pre-launch roadmap, pilot programme, or
              submitted research data? Reach out below.
            </p>
          </div>

          <React.Suspense
            fallback={
              <div className="h-72 rounded-3xl glass-panel animate-pulse" />
            }
          >
            <ContactForm />
          </React.Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
