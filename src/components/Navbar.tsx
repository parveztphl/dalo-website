"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false);
  const [desktopPagesOpen, setDesktopPagesOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopPagesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isPagesActive = siteConfig.nav.pagesDropdown.some((item) =>
    pathname.startsWith(item.href)
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--brand-border-light)] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1300px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo variant="light-bg" />

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {siteConfig.nav.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[15px] font-medium transition-colors ${
                isActive(item.href)
                  ? "text-[var(--brand-accent)]"
                  : "text-[var(--brand-primary)] hover:text-[var(--brand-accent)]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Pages Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDesktopPagesOpen(true)}
            onMouseLeave={() => setDesktopPagesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDesktopPagesOpen((prev) => !prev)}
              aria-expanded={desktopPagesOpen}
              className={`inline-flex items-center gap-1 py-2 text-[15px] font-medium transition-colors ${
                isPagesActive
                  ? "text-[var(--brand-accent)]"
                  : "text-[var(--brand-primary)] hover:text-[var(--brand-accent)]"
              }`}
            >
              <span>Pages</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  desktopPagesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute top-full left-0 w-56 pt-2 transition-all duration-200 ${
                desktopPagesOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-2 opacity-0"
              }`}
            >
              <div className="rounded-2xl border border-[var(--brand-border-light)] bg-white p-2 shadow-xl">
                {siteConfig.nav.pagesDropdown.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive(sub.href)
                        ? "bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]"
                        : "text-[var(--brand-primary)] hover:bg-[var(--brand-surface)] hover:text-[var(--brand-accent)]"
                    }`}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href={siteConfig.nav.contactLink.href}
            className={`text-[15px] font-medium transition-colors ${
              isActive(siteConfig.nav.contactLink.href)
                ? "text-[var(--brand-accent)]"
                : "text-[var(--brand-primary)] hover:text-[var(--brand-accent)]"
            }`}
          >
            {siteConfig.nav.contactLink.label}
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            href={siteConfig.nav.cta.href}
            className="group inline-flex items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--brand-accent-hover)] hover:shadow-md"
          >
            <span>{siteConfig.nav.cta.label}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--brand-border-light)] text-[var(--brand-primary)] transition-colors hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Slide-Down Drawer */}
      <div
        className={`overflow-hidden border-t border-[var(--brand-border-light)] bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? "max-h-[80vh] overflow-y-auto opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto flex max-w-[1300px] flex-col gap-1 px-4 py-4 sm:px-6"
        >
          {siteConfig.nav.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]"
                  : "text-[var(--brand-primary)] hover:bg-[var(--brand-surface)]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Mobile Collapsible Pages Submenu */}
          <div>
            <button
              type="button"
              onClick={() => setMobilePagesOpen((prev) => !prev)}
              aria-expanded={mobilePagesOpen}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                isPagesActive
                  ? "text-[var(--brand-accent)]"
                  : "text-[var(--brand-primary)] hover:bg-[var(--brand-surface)]"
              }`}
            >
              <span>Pages</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  mobilePagesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobilePagesOpen && (
              <div className="mt-1 ml-4 flex flex-col gap-1 border-l-2 border-[var(--brand-accent)]/30 pl-3">
                {siteConfig.nav.pagesDropdown.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive(sub.href)
                        ? "text-[var(--brand-accent)]"
                        : "text-[var(--brand-muted)] hover:text-[var(--brand-primary)]"
                    }`}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={siteConfig.nav.contactLink.href}
            onClick={() => setMobileOpen(false)}
            className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
              isActive(siteConfig.nav.contactLink.href)
                ? "bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]"
                : "text-[var(--brand-primary)] hover:bg-[var(--brand-surface)]"
            }`}
          >
            {siteConfig.nav.contactLink.label}
          </Link>

          <div className="mt-3 border-t border-[var(--brand-border-light)] pt-3">
            <Link
              href={siteConfig.nav.cta.href}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
            >
              <span>{siteConfig.nav.cta.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
