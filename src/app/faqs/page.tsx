import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { SidebarCtaCard } from "@/components/SidebarCtaCard";
import { SimpleAccordion } from "@/components/SimpleAccordion";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Find answers to common questions about solar energy, installation timelines, costs, savings, and maintenance.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />

      <section className="bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Sticky Category Anchor Sidebar */}
            <aside className="space-y-6 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-[24px] bg-white shadow-xs">
                <div className="bg-[var(--brand-accent)] px-6 py-4 text-white">
                  <h2 className="font-display text-lg font-semibold">
                    FAQ Categories
                  </h2>
                </div>
                <ul className="divide-y divide-[var(--brand-border-light)] p-3">
                  {pagesConfig.faqCategories.map((cat) => (
                    <li key={cat.id}>
                      <a
                        href={`#${cat.id}`}
                        className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-[var(--brand-primary)] transition-colors hover:bg-[var(--brand-surface)] hover:text-[var(--brand-accent)]"
                      >
                        <span>{cat.title}</span>
                        <ArrowUpRight className="h-4 w-4 text-[var(--brand-accent)]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <SidebarCtaCard />
            </aside>

            {/* Right Categorized Accordions */}
            <div className="space-y-12 lg:col-span-8">
              {pagesConfig.faqCategories.map((cat) => (
                <div key={cat.id} id={cat.id} className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)] sm:text-3xl">
                    {cat.title}
                  </h2>
                  <div className="mt-5">
                    <SimpleAccordion items={cat.items} defaultOpen={0} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

