import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";

export function BlogsSection() {
  const { blogs } = siteConfig;

  return (
    <section
      id="blogs"
      aria-labelledby="blogs-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionEyebrow text={blogs.eyebrow} />
            <h2
              id="blogs-heading"
              className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
            >
              {blogs.heading}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
              {blogs.description}
            </p>
            <div className="mt-5">
              <Link
                href={blogs.cta.href}
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--brand-accent-hover)]"
              >
                <span>{blogs.cta.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Full-Bleed Image Overlay Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {blogs.posts.map((post) => (
            <article
              key={post.title}
              className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[26px] bg-[var(--brand-primary)] p-6 sm:min-h-[420px]"
            >
              <Image
                src={post.image}
                alt={post.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-primary)] via-[var(--brand-primary)]/45 to-transparent" />

              {/* Frosted Category Pill */}
              <div className="relative z-10">
                <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  {post.category}
                </span>
              </div>

              {/* Bottom Title + Read More */}
              <div className="relative z-10">
                <h3 className="font-display text-xl leading-snug font-semibold text-white sm:text-[22px]">
                  {post.title}
                </h3>
                <Link
                  href={post.href}
                  className="mt-5 inline-flex items-center gap-2.5 text-sm font-semibold text-white transition-colors group-hover:text-[var(--brand-accent)]"
                >
                  <span>Read More</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
