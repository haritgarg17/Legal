import Link from "next/link";
import { brandConfig } from "@/config/brand";
import { footerLinks } from "@/config/navigation";
import { BrandLogoMark } from "@/components/glass/glass-navbar";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-subtle)] glass-subtle rounded-none">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Link href="/#home" className="inline-flex items-center gap-3">
              <BrandLogoMark />
              <div>
                <p className="font-display text-lg font-bold text-ink">
                  {brandConfig.name}
                </p>
                <p className="text-xs font-mono text-[#6EE7B7]">
                  {brandConfig.identityNotice}
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-ink-secondary max-w-md">
              {brandConfig.shortDescription}
            </p>
            <div className="rounded-2xl glass-panel border-amber-400/25 p-4 text-xs leading-relaxed text-ink-secondary">
              {brandConfig.preLaunchDisclaimer}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-ink">
                Concept &amp; Vision
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.platform.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-secondary transition-colors hover:text-[#6EE7B7]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-ink">
                Participate
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.participate.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-secondary transition-colors hover:text-[#6EE7B7]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-ink">
                Privacy &amp; Trust
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.trustAndLegal.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-secondary transition-colors hover:text-[#6EE7B7]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Social Channels (Placeholders)
                </p>
                <ul className="mt-2 space-y-1.5">
                  {brandConfig.socialLinks.map((social) => (
                    <li key={social.label}>
                      <Link
                        href={social.href}
                        className="text-xs text-ink-secondary hover:text-[#6EE7B7]"
                      >
                        {social.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {brandConfig.name} · Pre-Launch Concept Validation Initiative · No
            commercial subscriptions active.
          </p>
          <p className="font-mono text-[11px]">
            Data Controller Config: {brandConfig.legalEntityPlaceholder}
          </p>
        </div>
      </div>
    </footer>
  );
}
