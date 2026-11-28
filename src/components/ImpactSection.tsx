"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sun } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";

export function ImpactSection() {
  const { impact } = siteConfig;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact"
      aria-labelledby="impact-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy + Progress Bars + CTA */}
          <div className="lg:col-span-5">
            <SectionEyebrow text={impact.eyebrow} />
            <h2
              id="impact-heading"
              className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[44px]"
            >
              {impact.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
              {impact.description}
            </p>

            {/* Animated Progress Bars */}
            <div className="mt-8 space-y-6">
              {impact.bars.map((bar) => (
                <div key={bar.label}>
                  <div className="flex items-center justify-between text-sm font-semibold text-[var(--brand-primary)]">
                    <span>{bar.label}</span>
                    <span>{bar.percentage}%</span>
                  </div>
                  <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--brand-surface)]">
                    <div
                      className="h-full rounded-full bg-[var(--brand-accent)] transition-all duration-1000 ease-out"
                      style={{ width: visible ? `${bar.percentage}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href={impact.cta.href}
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--brand-accent-hover)]"
              >
                <span>{impact.cta.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Minimalist World Map with Glowing Pins + Floating Stat Card */}
          <div className="lg:col-span-7">
            <div className="relative py-4 sm:py-6">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/sections/world-map.png"
                  alt="dalo global solar installation footprint across continents"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-contain"
                />

                {/* Glowing Location Pins */}
                {impact.mapPins.map((pin) => (
                  <div
                    key={pin.label}
                    style={{ top: pin.top, left: pin.left }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <span className="map-pin-pulse absolute inset-0 rounded-full bg-[var(--brand-accent)]" />
                    <span className="relative block h-3.5 w-3.5 rounded-full border-2 border-white bg-[var(--brand-accent)] shadow-md" />
                    <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--brand-primary)] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                      {pin.label}
                    </span>
                  </div>
                ))}

                {/* Floating Stat Tooltip Card */}
                <div className="absolute right-0 bottom-0 flex items-center gap-3 rounded-2xl border border-[var(--brand-border-light)] bg-white px-4 py-3 shadow-[0_12px_32px_rgba(0,37,91,0.10)] sm:right-4 sm:bottom-2 sm:px-5 sm:py-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                    <Sun className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl leading-none font-bold text-[var(--brand-primary)] sm:text-2xl">
                      {impact.mapStat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[var(--brand-muted)]">
                      {impact.mapStat.label}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
