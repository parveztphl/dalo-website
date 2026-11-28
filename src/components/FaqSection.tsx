"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Headphones } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";
import { EcoWatermarkBg } from "./EcoWatermarkBg";

export function FaqSection() {
  const { faq } = siteConfig;
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24"
    >
      <EcoWatermarkBg variant="solar-house" />
      <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro + Dark Support CTA Card */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <SectionEyebrow text={faq.eyebrow} />
              <h2
                id="faq-heading"
                className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[42px]"
              >
                {faq.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                {faq.description}
              </p>
            </div>

            {/* Dark Navy Support CTA Card */}
            <div className="relative overflow-hidden rounded-[26px] bg-[var(--brand-primary)] p-6 text-white sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-[var(--brand-accent)]/20 blur-2xl"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-accent)] text-white">
                <Headphones className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-2xl leading-snug font-semibold">
                {faq.supportCard.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                {faq.supportCard.text}
              </p>
              <div className="mt-6">
                <Link
                  href={faq.supportCard.href}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-accent)] transition-colors hover:text-white"
                >
                  <span>{faq.supportCard.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="space-y-4 lg:col-span-7">
            {faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-[22px] bg-white shadow-[0_4px_20px_rgba(0,26,41,0.03)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
                  >
                    <span className="font-display text-base font-semibold text-[var(--brand-primary)] sm:text-lg">
                      <span className="mr-2 text-[var(--brand-accent)]">
                        {num}.
                      </span>
                      {item.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[var(--brand-accent)] text-white"
                          : "bg-[var(--brand-surface)] text-[var(--brand-primary)]"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-[var(--brand-border-light)] px-5 pt-4 pb-6 text-sm leading-relaxed text-[var(--brand-muted)] sm:px-7 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
