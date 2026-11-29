import type { Metadata } from "next";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { BlogListClient } from "@/components/BlogListClient";

export const metadata: Metadata = {
  title: "Latest Blogs",
  description:
    "Read solar industry insights, rooftop sizing guides, battery storage trends, and maintenance tips from Dalo.",
};

export default function BlogsPage() {
  return (
    <>
      <PageHeader
        title="Latest Blogs"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
      />

      <section className="bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <BlogListClient posts={pagesConfig.blogs} perPage={3} />
        </div>
      </section>
    </>
  );
}
