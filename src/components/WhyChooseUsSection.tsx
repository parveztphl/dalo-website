import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";
import { EcoWatermarkBg } from "./EcoWatermarkBg";

const iconMap = {
  cpu: Cpu,
  shield: ShieldCheck,
  activity: Activity,
  trending: TrendingUp,
};

export function WhyChooseUsSection() {
  const { whyChooseUs } = siteConfig;

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="relative overflow-hidden bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24"
    >
      <EcoWatermarkBg variant="skyline" />

      <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Visual + Intro */}
          <div className="lg:col-span-5">
            <SectionEyebrow text={whyChooseUs.eyebrow} />
            <h2
              id="why-choose-us-heading"
              className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[42px]"
            >
              {whyChooseUs.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
              {whyChooseUs.description}
            </p>

            <div className="relative mt-7">
              <div className="image-shine relative aspect-[4/3] w-full overflow-hidden rounded-[24px] shadow-md">
                <Image
                  src={whyChooseUs.image.src}
                  alt={whyChooseUs.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute right-4 bottom-4 rounded-2xl bg-[var(--brand-primary)] px-5 py-3.5 text-white shadow-lg">
                <p className="font-display text-2xl leading-none font-bold text-[var(--brand-accent)]">
                  {whyChooseUs.badge.value}
                </p>
                <p className="mt-1 text-xs text-white/80">
                  {whyChooseUs.badge.label}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 2x2 Crisp Advantage & Core Feature Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {whyChooseUs.features.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <div
                    key={item.title}
                    className="flex flex-col justify-between rounded-[24px] bg-white p-6 shadow-[0_6px_26px_rgba(0,37,91,0.04)] transition-transform duration-300 hover:-translate-y-1 sm:p-7"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="mt-6">
                      <h3 className="font-display text-xl font-semibold text-[var(--brand-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--brand-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-white px-6 py-4 shadow-xs">
              <p className="text-sm font-medium text-[var(--brand-primary)]">
                Ready to see your custom roof yield &amp; savings report?
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
              >
                <span>Get Free Audit</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
