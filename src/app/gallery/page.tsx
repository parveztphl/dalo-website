"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";

const PER_PAGE = 6;

export default function ImageGalleryPage() {
  const [selected, setSelected] = useState<
    (typeof pagesConfig.gallery)[number] | null
  >(null);
  const [currentPage, setCurrentPage] = useState(1);

  const items = pagesConfig.gallery;
  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const start = (currentPage - 1) * PER_PAGE;
  const visibleItems = items.slice(start, start + PER_PAGE);

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    const el = document.getElementById("gallery-grid");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <PageHeader
        title="Our Gallery"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Gallery" }]}
      />

      <section
        id="gallery-grid"
        className="scroll-mt-24 bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => setSelected(item)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[var(--brand-primary)] text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[var(--brand-primary)]/85 via-transparent to-transparent p-5 opacity-90 transition-opacity group-hover:opacity-100">
                  <span className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors group-hover:bg-[var(--brand-accent)]">
                    <Expand className="h-4 w-4" />
                  </span>
                  <p className="font-display text-base font-semibold text-white">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Sunex-Style Pagination Controls */}
          {totalPages > 1 && (
            <nav
              aria-label="Gallery pagination"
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
      </section>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[var(--brand-primary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[var(--brand-accent)]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="px-6 py-4 text-center text-sm font-medium text-white">
              {selected.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
