"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, User } from "lucide-react";
import type { BlogPost } from "@/config/pages.config";

interface BlogListClientProps {
  posts: readonly BlogPost[];
  perPage?: number;
}

export function BlogListClient({ posts, perPage = 3 }: BlogListClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(posts.length / perPage));

  const start = (currentPage - 1) * perPage;
  const visiblePosts = posts.slice(start, start + perPage);

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    const el = document.getElementById("blog-grid");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="blog-grid" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col overflow-hidden rounded-[26px] bg-white p-4 shadow-[0_6px_28px_rgba(0,26,41,0.04)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
          >
            <Link href={`/blogs/${post.slug}`} className="block">
              <div className="image-shine relative aspect-[16/10] w-full overflow-hidden rounded-[20px]">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[var(--brand-primary)]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {post.category}
                </span>
              </div>
            </Link>

            <div className="mt-5 flex flex-1 flex-col px-1 pb-1">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--brand-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                  {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                  {post.date}
                </span>
              </div>

              <Link href={`/blogs/${post.slug}`}>
                <h2 className="mt-3 font-display text-lg leading-snug font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-accent)] sm:text-xl">
                  {post.title}
                </h2>
              </Link>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                {post.excerpt}
              </p>

              <div className="mt-5 border-t border-[var(--brand-border-light)] pt-4">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex w-full items-center justify-between text-sm font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-accent)]"
                >
                  <span>Read More</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Sunex-Style Pagination Controls */}
      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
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
