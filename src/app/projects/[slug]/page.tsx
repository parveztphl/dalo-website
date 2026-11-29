import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Leaf,
  TrendingUp,
  Zap,
} from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { SidebarCtaCard } from "@/components/SidebarCtaCard";
import { SimpleAccordion } from "@/components/SimpleAccordion";

export function generateStaticParams() {
  return pagesConfig.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = pagesConfig.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = pagesConfig.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const metaRows = [
    { label: "Project Name", value: project.title },
    { label: "Category", value: project.category },
    { label: "Capacity", value: project.capacity },
    { label: "Country", value: project.country },
    { label: "Estimated Time", value: project.estimatedTime },
    { label: "Project Status", value: project.status },
  ];

  const techHighlights = [
    { icon: Zap, value: project.capacity, label: "Installed Capacity" },
    { icon: TrendingUp, value: "3.8–4.5 Yrs", label: "Projected Payback" },
    { icon: Leaf, value: "950+ Tons", label: "Annual CO₂ Saved" },
    { icon: Clock, value: project.estimatedTime, label: "Turnkey Delivery" },
  ];

  const deliverables = [
    "3D PVsyst irradiance & shading yield modeling",
    "Tier-1 monocrystalline modules with 25-year performance warranty",
    "Non-penetrating weatherproof structural mounting & surge protection",
    "Live SCADA / mobile app telemetry with proactive O&M support",
  ];

  const fullFaqs = [
    ...project.faqs,
    {
      question: "What warranty and post-commissioning O&M support is included?",
      answer:
        "Every Dalo project carries a 25-year linear panel performance warranty, 5–10 year inverter coverage, and proactive scheduled cleaning plus remote performance diagnostics.",
    },
    {
      question: "Can Dalo design a similar solar system for our facility?",
      answer:
        "Yes. Share your recent electricity bills and site location through our Contact page, and our engineers will prepare a free custom yield simulation and financial ROI proposal.",
    },
  ];

  const relatedProjects = pagesConfig.projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <PageHeader
        title={project.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.category },
        ]}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Sticky Sidebar: Project Info Card + CTA */}
            <aside className="space-y-6 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-[24px] bg-[var(--brand-surface)]">
                <div className="bg-[var(--brand-accent)] px-6 py-4 text-white">
                  <h2 className="font-display text-lg font-semibold">
                    Project Information
                  </h2>
                </div>
                <dl className="divide-y divide-[var(--brand-border-light)] px-6 py-2">
                  {metaRows.map((row) => (
                    <div key={row.label} className="py-3.5">
                      <dt className="text-xs font-medium text-[var(--brand-muted)]">
                        {row.label}
                      </dt>
                      <dd className="mt-1 font-display text-sm font-semibold text-[var(--brand-primary)]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <SidebarCtaCard />
            </aside>

            {/* Right Main Case-Study Content */}
            <div className="lg:col-span-8">
              <div className="image-shine relative aspect-[16/9] overflow-hidden rounded-[26px]">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              {/* 4-Card Technical Highlights Strip */}
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {techHighlights.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-[20px] bg-[var(--brand-surface)] p-4 text-center sm:p-5"
                    >
                      <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="mt-3 font-display text-lg font-bold text-[var(--brand-primary)] sm:text-xl">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--brand-muted)]">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Project Overview */}
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)] sm:text-3xl">
                  Project Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                  {project.overview}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                  From initial structural load verification and electrical single-line
                  diagrams to grid synchronization and staff handover training, Dalo
                  executed the complete EPC scope under strict IEC safety compliance
                  and transparent milestone reporting.
                </p>
              </div>

              {/* Key Engineering Deliverables */}
              <div className="mt-9">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  Key Engineering Deliverables
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl bg-[var(--brand-surface)] p-4 text-sm font-medium text-[var(--brand-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2-Photo Site & Engineering Gallery */}
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="image-shine relative aspect-[4/3] overflow-hidden rounded-[22px]">
                  <Image
                    src="/images/people/engineers-inspecting.jpg"
                    alt="Dalo engineers inspecting installed solar panels"
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="image-shine relative aspect-[4/3] overflow-hidden rounded-[22px]">
                  <Image
                    src="/images/people/solar-installers.jpg"
                    alt="Dalo certified technicians mounting photovoltaic panels"
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Challenges */}
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  Project Challenges
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                  {project.challenges}
                </p>
              </div>

              {/* Solution & Verified Metrics */}
              <div className="mt-9">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  Our Solution &amp; Verified Results
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                  {project.solution}
                </p>

                <div className="mt-6 space-y-5 rounded-[22px] bg-[var(--brand-surface)] p-6">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="flex items-center justify-between text-sm font-semibold text-[var(--brand-primary)]">
                        <span>{metric.label}</span>
                        <span>{metric.percentage}%</span>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white">
                        <div
                          className="h-full rounded-full bg-[var(--brand-accent)]"
                          style={{ width: `${Math.min(metric.percentage, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project FAQs */}
              <div className="mt-12">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5">
                  <SimpleAccordion items={fullFaqs} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Strip */}
      <section className="bg-[var(--brand-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)] sm:text-3xl">
                Related Solar Projects
              </h2>
              <p className="mt-1.5 text-sm text-[var(--brand-muted)]">
                Explore more turnkey clean-energy deployments delivered by Dalo.
              </p>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-accent)] hover:text-[var(--brand-primary)]"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] bg-white p-4 shadow-xs transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="image-shine relative aspect-[16/10] w-full overflow-hidden rounded-[18px]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-end justify-between gap-3 px-1">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-accent)]">
                      {item.category} · {item.capacity}
                    </p>
                    <h3 className="mt-1 font-display text-base leading-snug font-semibold text-[var(--brand-primary)] group-hover:text-[var(--brand-accent)]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
