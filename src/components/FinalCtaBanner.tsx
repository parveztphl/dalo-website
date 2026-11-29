import Link from "next/link";
import { ArrowUpRight, CheckCircle2, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function FinalCtaBanner() {
  const { company } = siteConfig;

  return (
    <section
      aria-label="Free Solar Consultation Call To Action"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--brand-primary)] p-8 text-white shadow-xl sm:p-12 lg:p-16">
          {/* Warm Solar Gold Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--brand-accent)]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[var(--brand-accent)]/15 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[var(--brand-accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" />
                Start Saving From Month One
              </span>
              <h2 className="mt-4 font-display text-3xl leading-[1.16] font-semibold tracking-tight text-white sm:text-4xl lg:text-[44px]">
                Ready to slash your electricity bill by up to 70%?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                Book a zero-obligation roof assessment and receive a custom
                PVsyst generation forecast and BDT payback roadmap from Dalo
                engineers.
              </p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-white/85 sm:text-sm">
                {[
                  "Free Site Survey",
                  "25-Yr Performance Warranty",
                  "Net-Metering Handled",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[var(--brand-accent)]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row lg:flex-col">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--brand-accent)] px-7 py-4 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[var(--brand-accent-hover)] sm:text-[15px]"
              >
                <span>Book Free Site Audit</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={company.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[var(--brand-accent)] hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4 text-[var(--brand-accent)]" />
                <span>{company.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
