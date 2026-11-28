import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ContactFormCard } from "@/components/ContactFormCard";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with dalo for a free residential, commercial, or industrial solar consultation and savings quote.",
};

export default function ContactPage() {
  const { company } = siteConfig;

  return (
    <>
      <PageHeader
        title="Contact Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      {/* 2-Column Contact Split */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Dark Navy Contact Info Card (~40%) */}
            <div className="flex flex-col justify-between rounded-[26px] bg-[var(--brand-primary)] p-7 text-white sm:p-9 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  Contact Information
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  Speak directly with our solar advisory team for site audits,
                  pricing proposals, or ongoing system support.
                </p>

                <div className="mt-8 space-y-6">
                  <a
                    href={company.phoneHref}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-white/60">Phone Number</p>
                      <p className="mt-0.5 font-display text-lg font-semibold text-white transition-colors group-hover:text-[var(--brand-accent)]">
                        {company.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={company.emailHref}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-white/60">Email Address</p>
                      <p className="mt-0.5 font-display text-lg font-semibold text-white transition-colors group-hover:text-[var(--brand-accent)]">
                        {company.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-white/60">Our Location</p>
                      <p className="mt-0.5 font-display text-base leading-snug font-semibold text-white">
                        {company.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-[var(--brand-border-dark)] pt-6 text-xs text-white/60">
                Office Hours: Saturday – Thursday, 9:00 AM – 6:00 PM
              </div>
            </div>

            {/* Right Form Card (~60%) */}
            <div className="lg:col-span-7">
              <ContactFormCard />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Full-Width Location Map */}
      <section className="bg-[var(--brand-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow text="Our Location" />
            <h2 className="mt-4 font-display text-3xl font-semibold text-[var(--brand-primary)] sm:text-4xl">
              Connecting you to clean energy
            </h2>
            <p className="mt-3 text-sm text-[var(--brand-muted)] sm:text-base">
              Visit our headquarters or schedule an on-site engineering
              assessment anywhere across the region.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[28px] border border-[var(--brand-border-light)] bg-white shadow-sm">
            <iframe
              src={pagesConfig.contact.mapEmbedUrl}
              title="dalo Solar Headquarters Location Map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[400px] w-full border-0 sm:h-[480px] lg:h-[560px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}

