"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Mail, Phone, Send } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { BrandLogo } from "./BrandLogo";

function SocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes("facebook")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.6v3h2.6V21h3.3z" />
      </svg>
    );
  }
  if (key === "x" || key.includes("twitter")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (key.includes("instagram")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.46 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

export function Footer() {
  const { company, footer } = siteConfig;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#00183D] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Dramatic Dusk Solar & Power Grid Background Image (Full Visibility) */}
      <Image
        src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1920&q=85"
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-100"
      />
      {/* Balanced Deep Navy Tint Overlay so Dusk Towers Stay Clearly Visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#001638]/72 via-[#002050]/62 to-[#00122E]/78"
      />
      {/* Subtle Solar Gold Corner Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(217, 140, 43, 0.16), transparent 44%), radial-gradient(circle at 12% 88%, rgba(217, 140, 43, 0.10), transparent 42%)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Grand Sunex-Style Translucent Glassmorphic Bordered Container */}
        <div className="rounded-[28px] border border-white/20 bg-[#00183D]/35 p-7 shadow-2xl backdrop-blur-[6px] sm:rounded-[34px] sm:p-11 lg:rounded-[40px] lg:p-14 xl:p-16">
          {/* Top Bar: Logo + Phone & Email with Vertical Divider */}
          <div className="flex flex-col justify-between gap-7 border-b border-white/15 pb-9 lg:flex-row lg:items-center">
            <BrandLogo variant="dark-bg" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
              <a
                href={company.phoneHref}
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-white/65">
                    Phone Number
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-white transition-colors group-hover:text-[var(--brand-accent)]">
                    {company.phone}
                  </p>
                </div>
              </a>

              <a
                href={company.emailHref}
                className="group flex items-center gap-4 sm:border-l sm:border-white/15 sm:pl-10"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-white/65">
                    Email Address
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-white transition-colors group-hover:text-[var(--brand-accent)]">
                    {company.email}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Main 4-Column Grid */}
          <div className="grid grid-cols-1 gap-10 py-11 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-14">
            {/* Col 1: About + Circular Social Icon Buttons */}
            <div className="lg:col-span-4">
              <h3 className="font-display text-xl font-semibold text-white">
                About Our Solar Company
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                {footer.aboutText}
              </p>

              <div className="mt-7 border-t border-white/15 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-white">
                    Follow Us On:
                  </span>
                  <div className="flex items-center gap-2.5">
                    {company.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all duration-300 hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white"
                      >
                        <SocialIcon label={social.label} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-xl font-semibold text-white">
                Quick Links
              </h3>
              <ul className="mt-5 space-y-3.5">
                {footer.quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-[var(--brand-accent)] sm:text-[15px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Our Services */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-xl font-semibold text-white">
                Our Services
              </h3>
              <ul className="mt-5 space-y-3.5">
                {footer.serviceLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-[var(--brand-accent)] sm:text-[15px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Subscribe To Newsletter */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-xl font-semibold text-white">
                {footer.newsletter.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                {footer.newsletter.description}
              </p>

              <form onSubmit={handleSubmit} className="mt-6">
                <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] py-1.5 pr-1.5 pl-5 transition-colors focus-within:border-[var(--brand-accent)]">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder={footer.newsletter.placeholder}
                    aria-label="Email address for newsletter"
                    className="footer-input w-full bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none sm:text-[15px]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white shadow-md transition-transform duration-300 hover:scale-105 hover:bg-[var(--brand-accent-hover)]"
                  >
                    {subscribed ? (
                      <Check className="h-4.5 w-4.5" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {subscribed && (
                  <p className="mt-3 text-xs font-medium text-[var(--brand-accent)]">
                    Thanks for subscribing to Dalo updates!
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 text-center text-xs text-white/65 sm:flex-row sm:text-sm">
            <p>{company.copyright}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 font-medium text-white/80 transition-colors hover:text-[var(--brand-accent)]"
            >
              <span>Get Free Solar Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
