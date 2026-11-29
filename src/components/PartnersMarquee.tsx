import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function PartnersMarquee() {
  const { partners } = siteConfig;
  const doubled = [...partners.items, ...partners.items];

  return (
    <section
      aria-label="Technology Partners and Certifications"
      className="border-y border-[var(--brand-border-light)] bg-[var(--brand-surface)] py-7 sm:py-8"
    >
      <div className="mx-auto max-w-[1300px] px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-muted)]">
          {partners.label}
        </p>
      </div>

      <div className="relative mt-5 overflow-hidden">
        {/* Soft left/right edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--brand-surface)] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--brand-surface)] to-transparent sm:w-28"
        />

        <div className="animate-marquee flex w-max flex-row flex-nowrap items-center gap-5 sm:gap-7">
          {doubled.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-2xl border border-[var(--brand-border-light)] bg-white px-5 py-3 shadow-[0_2px_10px_rgba(0,37,91,0.03)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="font-display text-sm font-bold tracking-tight text-[var(--brand-primary)] sm:text-[15px]">
                  {item.name}
                </p>
                <p className="text-[11px] font-medium text-[var(--brand-muted)]">
                  {item.tag}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
