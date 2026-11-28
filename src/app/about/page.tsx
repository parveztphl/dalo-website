import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Eye, Target } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { MetricsSection } from "@/components/MetricsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about dalo's certified solar engineering team, mission, vision, and 25+ years of combined clean energy expertise.",
};

export default function AboutPage() {
  const featuredTeam = pagesConfig.team.slice(0, 3);

  return (
    <>
      <PageHeader
        title="About Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* 2-Col Sunex About Intro */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Overlapping Photos + Experience Badge */}
            <div className="relative lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="image-shine relative col-span-7 aspect-[3/4] overflow-hidden rounded-[24px]">
                  <Image
                    src="/images/people/engineers-inspecting.jpg"
                    alt="dalo Asian solar engineers inspecting rooftop panels"
                    fill
                    sizes="(max-width: 1024px) 60vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-5 flex flex-col justify-between gap-4">
                  <div className="rounded-[22px] bg-[var(--brand-primary)] p-5 text-white">
                    <p className="font-display text-3xl font-bold text-[var(--brand-accent)] sm:text-4xl">
                      25+
                    </p>
                    <p className="mt-1 text-xs leading-snug text-white/80 sm:text-sm">
                      Years Combined Solar Engineering Experience
                    </p>
                  </div>
                  <div className="image-shine relative flex-1 min-h-[180px] overflow-hidden rounded-[22px]">
                    <Image
                      src="/images/people/about-solar-team.jpg"
                      alt="dalo Asian female solar engineer holding blueprints"
                      fill
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Copy + Checklist */}
            <div className="lg:col-span-6">
              <SectionEyebrow text="About Our Company" />
              <h2 className="mt-4 font-display text-3xl leading-[1.18] font-semibold text-[var(--brand-primary)] sm:text-4xl lg:text-[44px]">
                Turning your clean energy vision into lasting reality
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                dalo was founded to make high-efficiency solar power reliable,
                affordable, and transparent. From single-family rooftops to
                megawatt-scale industrial factories, our in-house engineers
                handle every audit, design, permit, and maintenance visit.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Tier-1 monocrystalline panels & IEC-certified safety hardware",
                  "Zero-penetration roof mounting engineered for monsoon climates",
                  "24/7 real-time mobile generation & savings monitoring",
                  "Dedicated local O&M engineering team with rapid SLA support",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-[var(--brand-primary)] sm:text-[15px]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-border-light)] px-7 py-3.5 text-sm font-semibold text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)]"
                >
                  <span>View Our Projects</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Vision & Mission Cards */}
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[26px] bg-[var(--brand-surface)] p-7 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                <Target className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--brand-primary)]">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                To empower homes, commercial buildings, and industrial facilities
                with smart, bankable solar energy systems that reduce utility
                costs from day one while cutting carbon emissions for decades.
              </p>
            </div>

            <div className="rounded-[26px] bg-[var(--brand-primary)] p-7 text-white sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                <Eye className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                Our Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                To become Asia&apos;s most trusted clean-energy engineering
                partner—where every rooftop and industrial shed actively powers a
                cleaner, self-reliant grid.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us (Core Features & Advantages) */}
      <WhyChooseUsSection />

      {/* Metrics */}
      <MetricsSection />

      {/* Team Preview */}
      <section className="bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow text="Our Team" />
              <h2 className="mt-4 font-display text-3xl font-semibold text-[var(--brand-primary)] sm:text-4xl">
                Meet the engineers behind dalo
              </h2>
            </div>
            <Link
              href="/team"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
            >
              <span>View Full Team</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTeam.map((member) => (
              <Link
                key={member.slug}
                href={`/team/${member.slug}`}
                className="group overflow-hidden rounded-[24px] bg-white p-4 shadow-xs transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="image-shine relative aspect-[3/4] overflow-hidden rounded-[18px]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 px-1 pb-1 text-center">
                  <h3 className="font-display text-xl font-semibold text-[var(--brand-primary)] group-hover:text-[var(--brand-accent)]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--brand-muted)]">
                    {member.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <FaqSection />
    </>
  );
}

