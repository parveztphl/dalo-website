import Link from "next/link";
import { ArrowUpRight, Headphones, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function SidebarCtaCard() {
  return (
    <div className="relative overflow-hidden rounded-[24px] bg-[var(--brand-primary)] p-6 text-white sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-[var(--brand-accent)]/25 blur-2xl"
      />
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-accent)] text-white">
        <Headphones className="h-6 w-6" />
      </span>
      <h3 className="mt-5 font-display text-2xl leading-snug font-semibold">
        Need Expert Solar Advice?
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-white/75">
        Talk to a certified Dalo engineer for a free roof assessment, ROI
        calculation, and custom quotation.
      </p>

      <a
        href={siteConfig.company.phoneHref}
        className="mt-5 inline-flex items-center gap-2.5 text-sm font-semibold text-white transition-colors hover:text-[var(--brand-accent)]"
      >
        <PhoneCall className="h-4 w-4 text-[var(--brand-accent)]" />
        <span>{siteConfig.company.phone}</span>
      </a>

      <div className="mt-6">
        <Link
          href="/contact"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
        >
          <span>Get Free Quote</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}

