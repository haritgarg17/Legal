"use client";

import * as React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/config/catalog";
import { Badge } from "@/components/ui/badge";
import {
  AnimatedSectionHeading,
  ScrollReveal,
} from "@/components/glass/scroll-reveal";

export function FaqSection() {
  return (
    <section
      id="faqs"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <AnimatedSectionHeading
          badge={<Badge variant="default">Pre-Launch Clarity</Badge>}
          title="Frequently Asked Questions"
          subtitle="Clear, transparent answers reflecting our current pre-launch validation and research stage."
        />

        <ScrollReveal>
          <Accordion.Root
            type="single"
            collapsible
            defaultValue="item-0"
            className="space-y-3"
          >
            {FAQ_ITEMS.map((item, idx) => (
              <Accordion.Item
                key={item.q}
                value={`item-${idx}`}
                className="rounded-2xl glass-panel glass-refraction-ring overflow-hidden transition-all data-[state=open]:border-[#34D399]/40"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left text-sm sm:text-base font-semibold text-ink cursor-pointer">
                    <span>{item.q}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#6EE7B7]" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="px-6 pb-5 text-sm leading-relaxed text-ink-secondary">
                  {item.a}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </ScrollReveal>
      </div>
    </section>
  );
}
