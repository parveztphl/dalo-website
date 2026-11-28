"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectItem } from "@/config/pages.config";

interface ProjectListClientProps {
  projects: readonly ProjectItem[];
  perPage?: number;
}

export function ProjectListClient({
  projects,
  perPage = 3,
}: ProjectListClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(projects.length / perPage));

  const start = (currentPage - 1) * perPage;
  const visibleProjects = projects.slice(start, start + perPage);

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    const el = document.getElementById("projects-grid");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="projects-grid" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {visibleProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col overflow-hidden rounded-[26px] bg-white p-4 shadow-[0_6px_28px_rgba(0,26,41,0.04)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
          >
            <div className="image-shine relative aspect-[16/11] w-full overflow-hidden rounded-[20px]">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[var(--brand-primary)]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {project.capacity}
              </span>
            </div>

            <div className="mt-5 flex flex-1 items-end justify-between gap-4 px-1 pb-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-accent)]">
                  {project.category} · {project.country}
                </p>
                <h2 className="mt-1.5 font-display text-lg leading-snug font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-accent)] sm:text-xl">
                  {project.title}
                </h2>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Sunex-Style Pagination Controls */}
      {totalPages > 1 && (
        <nav
          aria-label="Projects pagination"
          className="mt-12 flex items-center justify-center gap-2.5"
        >
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--brand-border-light)] bg-white text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--brand-border-light)] disabled:hover:bg-white disabled:hover:text-[var(--brand-primary)]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {Array.from({ length: totalPages }).map((_, i) => {
            const page = i + 1;
            const active = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => goToPage(page)}
                aria-current={active ? "page" : undefined}
                className={`flex h-11 w-11 items-center justify-center rounded-xl font-display text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--brand-accent)] text-white shadow-sm"
                    : "border border-[var(--brand-border-light)] bg-white text-[var(--brand-primary)] hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)]"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--brand-border-light)] bg-white text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--brand-border-light)] disabled:hover:bg-white disabled:hover:text-[var(--brand-primary)]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </nav>
      )}
    </div>
  );
}
