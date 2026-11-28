import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Layers,
  PhoneCall,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header Row */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionEyebrow text={about.eyebrow} />
          </div>
          <div className="lg:col-span-8">
            <h2
              id="about-heading"
              className="font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
            >
              {about.heading}
            </h2>
          </div>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          {/* Left Column: 2 Stacked Cards */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            {/* Social Proof Stat Card */}
            <div className="flex flex-1 flex-col justify-between rounded-[24px] bg-[var(--brand-surface)] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex -space-x-3">
                  {about.customerStat.avatars.map((src, idx) => (
                    <div
                      key={idx}
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white"
                    >
                      <Image
                        src={src}
                        alt={`dalo customer ${idx + 1}`}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-semibold text-[var(--brand-primary)] sm:text-sm">
                  {about.customerStat.label}
                </span>
              </div>

              <div className="mt-8 flex items-end justify-between border-t border-[var(--brand-border-light)] pt-5">
                <div>
                  <p className="font-display text-4xl font-bold text-[var(--brand-primary)] sm:text-[44px]">
                    {about.customerStat.value}
                  </p>
                  <p className="mt-1 text-sm text-[var(--brand-muted)]">
                    {about.customerStat.subtitle}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                  <Users className="h-5 w-5" />
                </span>
              </div>
            </div>

            {/* Dark Navy Award Card */}
            <div className="flex flex-1 flex-col justify-between rounded-[24px] bg-[var(--brand-primary)] p-6 text-white sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[var(--brand-accent)]">
                  <Award className="h-6 w-6" />
                </span>
                <span className="font-display text-2xl font-bold text-white/90">
                  {about.awardCard.year}
                </span>
              </div>

              <div className="mt-8">
                <div className="flex flex-wrap gap-2">
                  {about.awardCard.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 font-display text-xl leading-snug font-semibold text-white">
                  {about.awardCard.title}
                </h3>
              </div>
            </div>
          </div>

          {/* Center Column: Tall Rounded Photo */}
          <div className="image-shine relative min-h-[340px] overflow-hidden rounded-[24px] md:min-h-[420px] lg:col-span-4 lg:min-h-full">
            <Image
              src={about.centerImage.src}
              alt={about.centerImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>

          {/* Right Column: Description + Bullets + Mission Card */}
          <div className="flex flex-col justify-between gap-6 md:col-span-2 lg:col-span-4">
            <div>
              <p className="text-base leading-relaxed text-[var(--brand-muted)]">
                {about.description}
              </p>

              <div className="mt-6">
                <Link
                  href={about.cta.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--brand-accent-hover)]"
                >
                  <span>{about.cta.label}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              <ul className="mt-6 space-y-3">
                {about.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm font-medium text-[var(--brand-primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Mission Card */}
            <div className="rounded-[24px] bg-[var(--brand-surface)] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                  <Layers className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-semibold text-[var(--brand-primary)]">
                  {about.mission.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)]">
                {about.mission.text}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Category Badges + Mini CTA Strip */}
        <div className="mt-10 border-t border-[var(--brand-border-light)] pt-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {about.badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-surface)] px-4 py-2 text-xs font-medium text-[var(--brand-primary)] sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" />
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-[var(--brand-muted)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
              <PhoneCall className="h-4 w-4" />
            </span>
            <span>{about.miniCta.text}</span>
            <Link
              href={about.miniCta.href}
              className="font-semibold text-[var(--brand-accent)] underline underline-offset-4 transition-colors hover:text-[var(--brand-primary)]"
            >
              {about.miniCta.linkLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
