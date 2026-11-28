import Image from "next/image";
import Link from "next/link";
import { themeConfig } from "@/config/theme.config";

interface BrandLogoProps {
  variant?: "light-bg" | "dark-bg";
  className?: string;
}

/**
 * Renders the dummy 'dalo.' SVG logo by default.
 * When you're ready to swap in your real brand logo, drop it in
 * /public/images/brand/ and set `themeConfig.logo.mode = "image"`.
 */
export function BrandLogo({
  variant = "light-bg",
  className = "",
}: BrandLogoProps) {
  const isDark = variant === "dark-bg";

  if (themeConfig.logo.mode === "image") {
    return (
      <Link
        href="/"
        aria-label={`${themeConfig.brandName} Home`}
        className={`inline-flex items-center ${className}`}
      >
        <Image
          src={isDark ? themeConfig.logo.darkBgSrc : themeConfig.logo.lightBgSrc}
          alt={themeConfig.logo.alt}
          width={themeConfig.logo.width}
          height={themeConfig.logo.height}
          priority
          unoptimized
          className="h-10 w-auto object-contain sm:h-11"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${themeConfig.brandName} Home`}
      className={`group inline-flex items-center gap-2.5 focus:outline-none ${className}`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
        {/* Clean Sun + Lightning Solar Mark */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M13 2L4.5 13.2H11.5L10.8 22L19.5 10.8H12.5L13 2Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span
        className={`font-display text-2xl font-bold tracking-tight sm:text-[26px] ${
          isDark ? "text-white" : "text-[var(--brand-primary)]"
        }`}
      >
        {themeConfig.brandName}
        <span className="text-[var(--brand-accent)]">
          {themeConfig.brandSuffix}
        </span>
      </span>
    </Link>
  );
}
