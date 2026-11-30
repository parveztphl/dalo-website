"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";

function InlineSolarPanelIcon() {
  return (
    <span
      aria-hidden="true"
      className="mx-1 inline-flex h-8 w-10 align-middle items-center justify-center sm:mx-1.5 sm:h-11 sm:w-13 lg:h-12 lg:w-14"
    >
      <svg viewBox="0 0 64 52" fill="none" className="h-full w-full drop-shadow-sm">
        <ellipse cx="32" cy="45" rx="22" ry="5" fill="#DCE8E2" />
        <path
          d="M14 34L22 14H54L46 34H14Z"
          fill="#1B4D6B"
          stroke="#0F2E42"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M18 24H50M27 14L20 34M37 14L30 34M46 14L39 34"
          stroke="#7EC8E3"
          strokeWidth="1.5"
        />
        <path d="M30 34L27 44H37L34 34" fill="#64748B" />
        <circle cx="15" cy="18" r="8" fill="#4AAB3D" />
        <path d="M12 18.5C13.5 16 16 14.5 18.5 14C17.5 17 15.5 19.5 12 20.5V18.5Z" fill="#E8F8E6" />
      </svg>
    </span>
  );
}

function InlineSunIcon() {
  return (
    <span
      aria-hidden="true"
      className="mx-1 inline-flex h-8 w-8 align-middle items-center justify-center sm:mx-1.5 sm:h-11 sm:w-11 lg:h-12 lg:w-12"
    >
      <svg viewBox="0 0 56 56" fill="none" className="h-full w-full drop-shadow-sm">
        <circle cx="28" cy="28" r="14" fill="url(#sunGrad)" />
        <g stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round">
          <path d="M28 5V10" />
          <path d="M28 46V51" />
          <path d="M5 28H10" />
          <path d="M46 28H51" />
          <path d="M11.7 11.7L15.3 15.3" />
          <path d="M40.7 40.7L44.3 44.3" />
          <path d="M44.3 11.7L40.7 15.3" />
          <path d="M15.3 40.7L11.7 44.3" />
        </g>
        <defs>
          <radialGradient
            id="sunGrad"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(24 23) rotate(45) scale(18)"
          >
            <stop stopColor="#FDE047" />
            <stop offset="0.6" stopColor="#F59E0B" />
            <stop offset="1" stopColor="#EA580C" />
          </radialGradient>
        </defs>
      </svg>
    </span>
  );
}

function InlineEcoFutureIcon() {
  return (
    <span
      aria-hidden="true"
      className="mx-1 inline-flex h-8 w-9 align-middle items-center justify-center sm:mx-1.5 sm:h-11 sm:w-12 lg:h-12 lg:w-13"
    >
      <svg viewBox="0 0 56 52" fill="none" className="h-full w-full drop-shadow-sm">
        <ellipse cx="28" cy="45" rx="18" ry="5" fill="#4AAB3D" />
        <path d="M28 43V26" stroke="#1E4D2B" strokeWidth="3" strokeLinecap="round" />
        <path d="M28 33C20 33 15 28 15 22C21 22 26 25 28 33Z" fill="#4AAB3D" />
        <path d="M28 30C36 30 41 25 41 19C35 19 30 22 28 30Z" fill="#65C458" />
        <circle cx="28" cy="17" r="9" fill="#FACC15" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="28" cy="17" r="4" fill="#EA580C" />
      </svg>
    </span>
  );
}

export function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const fgLayerRef = useRef<HTMLDivElement | null>(null);
  const { hero } = siteConfig;

  /**
   * 2-Layer Sunex-Style Parallax:
   * - Background (wind turbines + skyline + solar deck) shifts smoothly on scroll
   * - Foreground Asian engineers cutout moves independently on scroll + gentle mouse depth
   */
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let mouseOffsetX = 0;
    let targetMouseX = 0;

    const updateTransforms = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();

      // Only animate while hero is near/in viewport
      if (rect.bottom > -100 && rect.top < window.innerHeight + 100) {
        const scrollProgress = Math.max(0, -rect.top);
        mouseOffsetX += (targetMouseX - mouseOffsetX) * 0.08;

        if (bgLayerRef.current) {
          const bgY = Math.min(scrollProgress * 0.32, 140);
          bgLayerRef.current.style.transform = `translate3d(${(-mouseOffsetX * 0.45).toFixed(2)}px, ${bgY.toFixed(2)}px, 0) scale(1.02)`;
        }

        if (fgLayerRef.current) {
          const fgY = Math.min(scrollProgress * 0.06, 28);
          fgLayerRef.current.style.transform = `translate3d(${mouseOffsetX.toFixed(2)}px, ${(-fgY).toFixed(2)}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(updateTransforms);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const normX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      targetMouseX = normX * 14;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(updateTransforms);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex flex-col justify-between overflow-hidden bg-white pt-6 sm:pt-10 lg:pt-12"
    >
      {/* LAYER 1: Independent Parallax Background (Wind Turbines + Skyline + Solar Deck) */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ transform: "translate3d(0, 0, 0) scale(1.02)" }}
      >
        <Image
          src={hero.heroImage.src}
          alt={hero.heroImage.alt}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-bottom"
        />
        {/* Crisp White Top Fade for Headline & CTA legibility */}
        <div className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-white via-white/95 to-transparent sm:h-[48%]" />
      </div>

      {/* Centered Editorial Headline + Dual CTA */}
      <div className="relative z-20 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionEyebrow
            text={hero.eyebrow}
            className="border-transparent bg-[var(--brand-surface)]/95"
          />

          <h1 className="mt-4 font-display text-[30px] leading-[1.16] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-[44px] lg:text-[54px] xl:text-[58px]">
            {hero.headlineParts.beforeFirst}
            <InlineSolarPanelIcon />
            {hero.headlineParts.betweenFirstAndSecond}
            <InlineSunIcon />
            Sun
            <br className="hidden md:block" />{" "}
            To Build A Sustainable
            <InlineEcoFutureIcon />
            {hero.headlineParts.afterThird}
          </h1>

          <p className="mx-auto mt-4 hidden max-w-xl text-sm leading-relaxed text-[var(--brand-muted)] sm:block sm:text-[15px] lg:max-w-2xl lg:text-base">
            {hero.subtext}
          </p>

          {/* Dual CTA Row */}
          <div className="mt-5 flex flex-col items-center justify-center gap-3.5 sm:mt-6 sm:flex-row sm:gap-6 lg:mt-7">
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex w-auto items-center justify-center gap-2 rounded-lg bg-[var(--brand-accent)] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[var(--brand-accent-hover)] hover:shadow-md sm:py-3.5 sm:text-[15px]"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="group inline-flex items-center gap-3 text-sm font-semibold text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-accent)] sm:text-[15px]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-primary)] text-white shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:bg-[var(--brand-accent)]">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              <span>{hero.videoCta.label}</span>
            </button>
          </div>
        </div>
      </div>

      {/* LAYER 2: Independent Foreground Asian Engineers Cutout Anchored Flush to Bottom */}
      <div className="relative z-10 mx-auto mt-5 -mb-5 flex w-full max-w-[680px] justify-center px-4 sm:mt-8 sm:-mb-8 lg:mt-10">
        <div
          ref={fgLayerRef}
          className="relative aspect-[4/3] w-full max-w-[310px] will-change-transform sm:max-w-[460px] lg:max-w-[560px] xl:max-w-[600px]"
        >
          <Image
            src={hero.heroEngineers.src}
            alt={hero.heroEngineers.alt}
            fill
            priority
            unoptimized
            sizes="(max-width: 640px) 360px, (max-width: 1024px) 460px, 600px"
            className="object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,26,41,0.18)]"
          />
        </div>
      </div>

      {/* Video Lightbox Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dalo Solar Story Video"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[var(--brand-accent)]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={hero.videoCta.youtubeEmbedUrl}
                title="Dalo Solar Company Story"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
