import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Quote } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";

export function generateStaticParams() {
  return pagesConfig.blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = pagesConfig.blogs.find((b) => b.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = pagesConfig.blogs.find((b) => b.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHeader
        title={post.title}
        meta={{ author: post.author, date: post.date }}
      />

      <article className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[26px]">
            <Image
              src={post.image}
              alt={post.alt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--brand-muted)] sm:text-[17px]">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Editorial Blockquote */}
          <blockquote className="my-8 rounded-[22px] border-l-4 border-[var(--brand-accent)] bg-[var(--brand-surface)] p-6 sm:p-8">
            <Quote className="h-7 w-7 text-[var(--brand-accent)]" />
            <p className="mt-3 font-display text-lg leading-snug font-semibold text-[var(--brand-primary)] sm:text-xl">
              {post.blockquote}
            </p>
          </blockquote>

          {/* Key Takeaways List */}
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
              Key Engineering Takeaways
            </h2>
            <ul className="mt-4 space-y-3">
              {post.bulletPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-[var(--brand-primary)] sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Tags & Back Link */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--brand-border-light)] pt-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-[var(--brand-primary)]">
                Tags:
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--brand-surface)] px-3.5 py-1 text-xs font-semibold text-[var(--brand-primary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-accent)] hover:text-[var(--brand-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back To All Blogs</span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

