"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PhoneCall, ShieldCheck, Sun, Users, Zap } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";

const iconMap = {
  sun: Sun,
  zap: Zap,
  shield: ShieldCheck,
  users: Users,
};

function AnimatedCounter({
  target,
  decimals,
  suffix,
  active,
}: {
  target: number;
  decimals: number;
  suffix: string;
  active: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function MetricsSection() {
  const { metrics } = siteConfig;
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
      id="what-we-do"
      aria-labelledby="metrics-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionEyebrow text={metrics.eyebrow} />
            <h2
              id="metrics-heading"
              className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
            >
              {metrics.heading}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
              {metrics.description}
            </p>
            <div className="mt-5">
              <Link
                href={metrics.cta.href}
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--brand-accent-hover)]"
              >
                <span>{metrics.cta.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 50/50 Split: 2x2 Metric Bento Grid + Full-Height Solar Photo */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-6">
            {metrics.cards.map((card) => {
              const Icon = iconMap[card.icon];
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-[20px] bg-[var(--brand-surface)] p-4 transition-shadow duration-300 hover:shadow-md sm:rounded-[24px] sm:p-6"
                >
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white sm:h-12 sm:w-12">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <h3 className="mt-3 font-display text-base leading-snug font-semibold text-[var(--brand-primary)] sm:mt-4 sm:text-lg">
                      {card.title}
                    </h3>
                  </div>

                  <div className="mt-5 border-t border-[var(--brand-border-light)] pt-3 sm:mt-7 sm:pt-4">
                    <p className="font-display text-2xl font-bold text-[var(--brand-primary)] sm:text-4xl">
                      <AnimatedCounter
                        target={card.target}
                        decimals={card.decimals}
                        suffix={card.suffix}
                        active={visible}
                      />
                    </p>
                    <p className="mt-1 text-xs text-[var(--brand-muted)] sm:text-sm">
                      {card.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="image-shine relative min-h-[300px] overflow-hidden rounded-[26px] sm:min-h-[380px] lg:col-span-6 lg:min-h-full">
            <Image
              src={metrics.sideImage.src}
              alt={metrics.sideImage.alt}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Bottom Mini CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-[var(--brand-muted)]">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
            <PhoneCall className="h-4 w-4" />
          </span>
          <span>{metrics.miniCta.text}</span>
          <Link
            href={metrics.miniCta.href}
            className="font-semibold text-[var(--brand-accent)] underline underline-offset-4 transition-colors hover:text-[var(--brand-primary)]"
          >
            {metrics.miniCta.linkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
