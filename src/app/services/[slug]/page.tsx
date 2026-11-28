import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { SidebarCtaCard } from "@/components/SidebarCtaCard";
import { SimpleAccordion } from "@/components/SimpleAccordion";

export function generateStaticParams() {
  return pagesConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = pagesConfig.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = pagesConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader
        title={service.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Sticky Sidebar */}
            <aside className="space-y-6 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-[24px] bg-[var(--brand-surface)]">
                <div className="bg-[var(--brand-accent)] px-6 py-4 text-white">
                  <h2 className="font-display text-lg font-semibold">
                    Explore Our Services
                  </h2>
                </div>
                <ul className="divide-y divide-[var(--brand-border-light)] p-3">
                  {pagesConfig.services.map((item) => {
                    const active = item.slug === service.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/services/${item.slug}`}
                          className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                            active
                              ? "bg-white text-[var(--brand-accent)] shadow-xs"
                              : "text-[var(--brand-primary)] hover:bg-white hover:text-[var(--brand-accent)]"
                          }`}
                        >
                          <span>{item.title}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <SidebarCtaCard />
            </aside>

            {/* Right Main Content */}
            <div className="lg:col-span-8">
              <div className="image-shine relative aspect-[16/9] overflow-hidden rounded-[26px]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-8">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)] sm:text-3xl">
                  Service Overview
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                  {service.overview}
                </p>
              </div>

              {/* What We Offer */}
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  What We Offer
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {service.whatWeOffer.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl bg-[var(--brand-surface)] p-4 text-sm font-medium text-[var(--brand-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Benefits */}
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  Our Key Benefits
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {service.keyBenefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="rounded-[22px] border border-[var(--brand-border-light)] bg-white p-6"
                    >
                      <h3 className="font-display text-lg font-semibold text-[var(--brand-primary)]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service FAQs */}
              <div className="mt-12">
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5">
                  <SimpleAccordion items={service.faqs} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

