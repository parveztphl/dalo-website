"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, PhoneCall, Star } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";

export function TestimonialsSection() {
  const { testimonials } = siteConfig;
  const items = testimonials.items;
  const total = items.length;

  // Triple-cloned track enables seamless infinite horizontal sliding in both directions
  const trackItems = [...items, ...items, ...items];

  const [index, setIndex] = useState<number>(total);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(3);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 768) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const slideNext = () => {
    if (!animate) return;
    setIndex((prev) => prev + 1);
  };

  const slidePrev = () => {
    if (!animate) return;
    setIndex((prev) => prev - 1);
  };

  // Auto-slide every 4s (pauses on hover)
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setAnimate(true);
      setIndex((prev) => (prev >= total * 2 ? total : prev + 1));
    }, 4000);
    return () => clearInterval(id);
  }, [paused, total]);

  // Silently snap back to the middle clone set ONLY when the track itself finishes sliding
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (index >= total * 2 || index < total) {
      const normalized = total + (((index % total) + total) % total);
      setAnimate(false);
      setIndex(normalized);
    }
  };

  // Re-enable smooth transition on the next animation frame after a silent snap
  useEffect(() => {
    if (!animate) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [animate]);

  const activeDot = ((index % total) + total) % total;
  const centerSlideIndex = perView === 3 ? index + 1 : index;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow text={testimonials.eyebrow} />
          <h2
            id="testimonials-heading"
            className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
          >
            {testimonials.heading}
          </h2>
        </div>

        {/* Smooth Horizontal Sliding Track */}
        <div
          className="mt-10 overflow-hidden py-4 lg:mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
            setPaused(true);
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current !== null) {
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (delta < -40) slideNext();
              else if (delta > 40) slidePrev();
            }
            touchStartX.current = null;
            setPaused(false);
          }}
        >
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex items-stretch ${
              animate ? "transition-transform duration-700 ease-out" : ""
            }`}
            style={{
              transform: `translate3d(-${(index * 100) / perView}%, 0, 0)`,
            }}
          >
            {trackItems.map((item, idx) => {
              const isCenter = idx === centerSlideIndex;

              return (
                <div
                  key={`${item.name}-${idx}`}
                  style={{ flex: `0 0 ${100 / perView}%` }}
                  className="px-3"
                >
                  <article
                    className={`flex h-full flex-col justify-between rounded-[24px] p-6 transition-all duration-500 sm:p-7 ${
                      isCenter
                        ? "border border-[var(--brand-accent)]/35 bg-[var(--brand-surface)] shadow-[0_12px_32px_rgba(0,37,91,0.08)] lg:-translate-y-1.5"
                        : "border border-transparent bg-[var(--brand-surface)]/85"
                    }`}
                  >
                    <div>
                      <div
                        className="flex items-center gap-1 text-[var(--brand-accent)]"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star key={starIdx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>

                      <h3 className="mt-4 font-display text-xl font-semibold text-[var(--brand-primary)]">
                        &ldquo;{item.title}&rdquo;
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-[15px]">
                        {item.quote}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3.5 border-t border-[var(--brand-border-light)] pt-5">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div>
                        <p className="font-display text-base font-semibold text-[var(--brand-primary)]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[var(--brand-muted)]">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={slidePrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--brand-border-light)] text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setAnimate(true);
                  setIndex(total + idx);
                }}
                aria-label={`View testimonial ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeDot
                    ? "w-7 bg-[var(--brand-accent)]"
                    : "w-2.5 bg-[var(--brand-primary)]/20 hover:bg-[var(--brand-primary)]/40"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={slideNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--brand-border-light)] text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Bottom Social Proof Bar */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[var(--brand-muted)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
              <PhoneCall className="h-4 w-4" />
            </span>
            <span>{testimonials.trustBar.text}</span>
            <Link
              href={testimonials.trustBar.href}
              className="font-semibold text-[var(--brand-accent)] underline underline-offset-4 transition-colors hover:text-[var(--brand-primary)]"
            >
              {testimonials.trustBar.linkLabel}
            </Link>
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-[var(--brand-surface)] px-5 py-2 text-sm">
            <span className="font-display font-bold text-[var(--brand-primary)]">
              {testimonials.trustBar.rating}
            </span>
            <span className="flex items-center gap-0.5 text-[var(--brand-accent)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span className="text-[var(--brand-muted)]">
              {testimonials.trustBar.reviewsText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
