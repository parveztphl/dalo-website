import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Sun } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";
import { EcoWatermarkBg } from "./EcoWatermarkBg";

export function PricingSection() {
  const { pricing } = siteConfig;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative overflow-hidden bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24"
    >
      <EcoWatermarkBg variant="skyline" />
      <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow text={pricing.eyebrow} />
          <h2
            id="pricing-heading"
            className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
          >
            {pricing.heading}
          </h2>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {pricing.plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-[26px] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                plan.featured
                  ? "bg-[var(--brand-primary)] text-white shadow-xl ring-2 ring-[var(--brand-accent)]"
                  : "bg-white text-[var(--brand-primary)] shadow-[0_6px_28px_rgba(0,26,41,0.04)]"
              }`}
            >
              {/* Top Icon + Plan Pill */}
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                  <Sun className="h-5 w-5" />
                </span>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                    plan.featured
                      ? "bg-white/10 text-white"
                      : "bg-[var(--brand-surface)] text-[var(--brand-primary)]"
                  }`}
                >
                  {plan.name}
                </span>
              </div>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold sm:text-[42px]">
                  {plan.price}
                </span>
                <span
                  className={`text-sm font-medium ${
                    plan.featured ? "text-white/70" : "text-[var(--brand-muted)]"
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <p
                className={`mt-3 text-sm leading-relaxed ${
                  plan.featured ? "text-white/75" : "text-[var(--brand-muted)]"
                }`}
              >
                {plan.description}
              </p>

              {/* Divider */}
              <div
                className={`my-6 h-px ${
                  plan.featured
                    ? "bg-[var(--brand-border-dark)]"
                    : "bg-[var(--brand-border-light)]"
                }`}
              />

              <p className="font-display text-sm font-semibold uppercase tracking-wide text-[var(--brand-accent)]">
                {plan.idealFor}
              </p>

              {/* Features */}
              <ul className="mt-4 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--brand-accent)]" />
                    <span className={plan.featured ? "text-white/90" : ""}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Full-Width CTA */}
              <div className="mt-8">
                <Link
                  href={plan.href}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--brand-accent-hover)]"
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Guarantee Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-[var(--brand-primary)]">
          {pricing.guarantees.map((guarantee) => (
            <div key={guarantee} className="flex items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[var(--brand-accent)]" />
              <span>{guarantee}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
