import Image from "next/image";
import Link from "next/link";
import { Calendar, ChevronRight, User } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  meta?: {
    author: string;
    date: string;
  };
}

/**
 * Shared Sunex-style full-bleed Page Header Banner used across all inner pages.
 */
export function PageHeader({ title, breadcrumbs, meta }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#001638] py-14 sm:py-24 lg:py-32">
      {/* Crisp Full-Visibility Solar Skyline Background */}
      <Image
        src={pagesConfig.pageHeaderBg}
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-center opacity-100"
      />

      {/* Balanced Cinematic Navy Scrim (keeps solar panels clearly visible while ensuring crisp white text) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#001433]/60 via-[#001D47]/50 to-[#00122E]/75"
      />

      {/* Subtle Warm Solar Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(217, 140, 43, 0.18), transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1300px] px-4 text-center sm:px-6 lg:px-8">
        <h1 className="mx-auto max-w-4xl font-display text-3xl leading-[1.14] font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-[56px]">
          {title}
        </h1>

        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="mt-4 flex justify-center sm:mt-6">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-medium text-white/90 shadow-sm backdrop-blur-md sm:text-sm"
            >
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <span
                    key={crumb.label}
                    className="inline-flex items-center gap-1.5"
                  >
                    {idx > 0 && (
                      <ChevronRight className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                    )}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="transition-colors hover:text-[var(--brand-accent)]"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-[var(--brand-accent)]">
                        {crumb.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>
          </div>
        )}

        {meta && (
          <div className="mt-4 flex justify-center sm:mt-6">
            <div className="inline-flex flex-wrap items-center justify-center gap-5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-medium text-white/90 backdrop-blur-md sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <User className="h-4 w-4 text-[var(--brand-accent)]" />
                {meta.author}
              </span>
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[var(--brand-accent)]" />
                {meta.date}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
