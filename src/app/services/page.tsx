import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BatteryCharging,
  Building2,
  Factory,
  Home,
  Wrench,
  Zap,
} from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore dalo's full range of residential, commercial, industrial solar installations, hybrid battery storage, and O&M maintenance.",
};

const iconMap = {
  home: Home,
  building: Building2,
  factory: Factory,
  battery: BatteryCharging,
  wrench: Wrench,
  zap: Zap,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {pagesConfig.services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <article
                  key={service.slug}
                  className="group flex flex-col overflow-hidden rounded-[26px] bg-white p-4 shadow-[0_6px_28px_rgba(0,26,41,0.04)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
                >
                  <div className="relative">
                    <div className="image-shine relative aspect-[16/10] w-full overflow-hidden rounded-[20px]">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="absolute -bottom-6 left-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[var(--brand-accent)] text-white shadow-md">
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>

                  <div className="mt-9 flex flex-1 flex-col px-1 pb-1">
                    <h2 className="font-display text-xl font-semibold text-[var(--brand-primary)] sm:text-[22px]">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                      {service.shortDesc}
                    </p>
                    <div className="mt-6 border-t border-[var(--brand-border-light)] pt-4">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex w-full items-center justify-between text-sm font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-accent)]"
                      >
                        <span>Learn More</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white transition-transform duration-300 group-hover:rotate-45">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <FaqSection />
    </>
  );
}

