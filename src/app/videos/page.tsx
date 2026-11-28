"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";

const PER_PAGE = 3;

export default function VideoGalleryPage() {
  const [activeVideo, setActiveVideo] = useState<
    (typeof pagesConfig.videos)[number] | null
  >(null);
  const [currentPage, setCurrentPage] = useState(1);

  const items = pagesConfig.videos;
  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const start = (currentPage - 1) * PER_PAGE;
  const visibleVideos = items.slice(start, start + PER_PAGE);

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    const el = document.getElementById("videos-grid");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <PageHeader
        title="Our Video"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Video" }]}
      />

      <section
        id="videos-grid"
        className="scroll-mt-24 bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleVideos.map((video) => (
              <button
                key={video.title}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group flex flex-col overflow-hidden rounded-[24px] bg-white p-4 text-left shadow-xs transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[var(--brand-primary)]">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/45">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                  <span className="absolute right-3 bottom-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
                    {video.duration}
                  </span>
                </div>

                <h2 className="mt-4 px-1 font-display text-lg leading-snug font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-accent)]">
                  {video.title}
                </h2>
              </button>
            ))}
          </div>

          {/* Sunex-Style Pagination Controls */}
          {totalPages > 1 && (
            <nav
              aria-label="Video gallery pagination"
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

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[var(--brand-accent)]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
