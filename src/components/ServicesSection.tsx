import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Factory,
  Home,
  PhoneCall,
  Star,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";
import { EcoWatermarkBg } from "./EcoWatermarkBg";

const iconMap = {
  home: Home,
  building: Building2,
  factory: Factory,
};

export function ServicesSection() {
  const { services } = siteConfig;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24"
    >
      <EcoWatermarkBg variant="skyline" />
      <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow text={services.eyebrow} />
          <h2
            id="services-heading"
            className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
          >
            {services.heading}
          </h2>
        </div>

        {/* 3-Column Equal Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {services.items.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.title}
                className="group flex flex-col overflow-hidden rounded-[26px] bg-white p-4 shadow-[0_6px_28px_rgba(0,26,41,0.04)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
              >
                {/* Top Photo + Overlapping Green Icon Badge */}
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

                {/* Card Copy */}
                <div className="mt-9 flex flex-1 flex-col px-1 pb-1">
                  <h3 className="font-display text-xl font-semibold text-[var(--brand-primary)] sm:text-[22px]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-[15px]">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--brand-border-light)] pt-4">
                    <Link
                      href={service.href}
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

        {/* Bottom Trust & Rating Bar */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:mt-12">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[var(--brand-muted)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--brand-accent)] shadow-xs">
              <PhoneCall className="h-4 w-4" />
            </span>
            <span>{services.trustBar.text}</span>
            <Link
              href={services.trustBar.href}
              className="font-semibold text-[var(--brand-accent)] underline underline-offset-4 transition-colors hover:text-[var(--brand-primary)]"
            >
              {services.trustBar.linkLabel}
            </Link>
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white px-5 py-2 text-sm shadow-xs">
            <span className="font-display font-bold text-[var(--brand-primary)]">
              {services.trustBar.rating}
            </span>
            <span className="flex items-center gap-0.5 text-[var(--brand-accent)]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span className="text-[var(--brand-muted)]">
              {services.trustBar.reviewsText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
