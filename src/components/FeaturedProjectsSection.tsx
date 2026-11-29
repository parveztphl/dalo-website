import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { SectionEyebrow } from "./SectionEyebrow";
import { EcoWatermarkBg } from "./EcoWatermarkBg";

export function FeaturedProjectsSection() {
  const featured = [
    pagesConfig.projects[0],
    pagesConfig.projects[1],
    pagesConfig.projects[3],
  ];

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="relative overflow-hidden bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24"
    >
      <EcoWatermarkBg variant="skyline" />

      <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionEyebrow text="Featured Projects" />
            <h2
              id="featured-projects-heading"
              className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
            >
              Proven solar plants powering real homes &amp; factories
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--brand-accent-hover)]"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* 3 Flagship Project Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-[26px] bg-white p-4 shadow-[0_6px_28px_rgba(0,37,91,0.05)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
            >
              <div className="image-shine relative aspect-[16/11] w-full overflow-hidden rounded-[20px]">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[var(--brand-primary)]/90 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {project.capacity}
                </span>
              </div>

              <div className="mt-5 flex flex-1 items-end justify-between gap-4 px-1 pb-1">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-accent)]">
                    {project.category} · {project.country}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg leading-snug font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-accent)] sm:text-xl">
                    {project.title}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
