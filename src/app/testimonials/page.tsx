import type { Metadata } from "next";
import Image from "next/image";
import { Star } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { PageHeader } from "@/components/PageHeader";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read verified reviews from residential, commercial, and industrial solar customers powered by dalo.",
};

const extraReviews = [
  ...siteConfig.testimonials.items,
  {
    title: "Fastest Payback We Have Seen",
    quote:
      "dalo's engineering accuracy was spot-on. Our textile shed rooftop array generated 6% above the initial PVsyst projection in its very first quarter.",
    name: "Kamrul Hasan",
    role: "Managing Director, Apparel Exporter",
    avatar: "/images/people/team-1.jpg",
  },
  {
    title: "Clean, Silent Backup Power",
    quote:
      "Switching from our noisy generator to dalo's hybrid solar + lithium battery system transformed our clinic's daytime and emergency reliability.",
    name: "Dr. Samira Rahman",
    role: "Clinic Director, Healthcare Client",
    avatar: "/images/people/team-6.jpg",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        title="Testimonials"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Testimonials" }]}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {extraReviews.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-[24px] bg-[var(--brand-surface)] p-6 sm:p-7"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[var(--brand-accent)]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold text-[var(--brand-primary)]">
                    &ldquo;{item.title}&rdquo;
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-[15px]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-[var(--brand-border-light)] pt-5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-[var(--brand-primary)]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[var(--brand-muted)]">
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}

