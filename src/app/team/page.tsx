import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { EcoWatermarkBg } from "@/components/EcoWatermarkBg";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet dalo's certified solar engineers, project directors, and clean-energy advisors.",
};

function TeamSocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key === "x" || key.includes("twitter")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.46 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHeader
        title="Our Team"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
      />

      <section className="relative overflow-hidden bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24">
        <EcoWatermarkBg variant="skyline" />

        <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          {/* Centered Section Intro Header */}
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow text="Certified Solar Experts" />
            <h2 className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[44px]">
              Meet the engineers &amp; leaders powering dalo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
              Every residential rooftop and megawatt industrial plant is designed,
              installed, and supported by our in-house certified team.
            </p>
          </div>

          {/* 3-Column Team Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {pagesConfig.team.map((member) => {
              const expShort = member.experience.split(" in ")[0];
              return (
                <article
                  key={member.slug}
                  className="group flex flex-col overflow-hidden rounded-[26px] bg-white p-4 shadow-[0_6px_28px_rgba(0,37,91,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,37,91,0.10)] sm:p-5"
                >
                  {/* Portrait + Experience Badge + Hover Circular Social Icons */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[var(--brand-primary)]">
                    <Link href={`/team/${member.slug}`} className="block h-full w-full">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    {/* Experience Pill Badge */}
                    <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-[var(--brand-primary)]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      {expShort}
                    </span>

                    {/* Circular Social Icons Floating Bar */}
                    <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-[var(--brand-primary)]/80 py-2.5 opacity-95 backdrop-blur-md transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {member.socials.map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          aria-label={`${member.name} on ${s.label}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)]"
                        >
                          <TeamSocialIcon label={s.label} />
                        </a>
                      ))}
                      <a
                        href={`mailto:${member.email}`}
                        aria-label={`Email ${member.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Card Footer: Name + Role + View Profile */}
                  <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                    <div className="text-center">
                      <Link href={`/team/${member.slug}`}>
                        <h3 className="font-display text-xl font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-accent)]">
                          {member.name}
                        </h3>
                      </Link>
                      <p className="mt-1 text-sm text-[var(--brand-muted)]">
                        {member.role}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[var(--brand-border-light)] pt-4">
                      <Link
                        href={`/team/${member.slug}`}
                        className="inline-flex w-full items-center justify-between text-sm font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-accent)]"
                      >
                        <span>View Profile</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white transition-transform duration-300 group-hover:rotate-45">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Dark Navy Engineering Consultation CTA Banner */}
          <div className="relative mt-16 overflow-hidden rounded-[28px] bg-[var(--brand-primary)] p-8 text-white sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[var(--brand-accent)]/20 blur-3xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
                  Direct Engineering Advisory
                </p>
                <h2 className="mt-2 font-display text-2xl leading-snug font-semibold text-white sm:text-3xl">
                  Ready to work with our certified solar engineers on your next project?
                </h2>
                <p className="mt-2 text-sm text-white/75 sm:text-base">
                  Schedule a free site assessment and receive a custom PVsyst yield
                  and ROI roadmap from our team.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
              >
                <span>Schedule a Consultation</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
