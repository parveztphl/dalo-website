/**
 * GLOBAL THEME & BRAND CONFIGURATION
 * ----------------------------------
 * Synced with the official 'dalo' brand logo palette (Deep Royal Navy + Solar Gold).
 * Update any color or logo path here and the entire website updates automatically.
 */

export const themeConfig = {
  brandName: "dalo",
  brandSuffix: "",

  logo: {
    mode: "image" as "dummy" | "image",
    lightBgSrc: "/images/brand/logo.png",
    darkBgSrc: "/images/brand/logo-light.png",
    width: 140,
    height: 64,
    alt: "dalo Solar Energy Logo",
  },

  colors: {
    /** Official dalo Deep Royal Navy — headings, dark highlight cards, footer */
    primary: "#00255B",
    /** Official dalo Solar Gold / Amber — CTAs, badges, icons, progress bars, stars */
    accent: "#D98C2B",
    /** Deeper Solar Gold for hover states */
    accentHover: "#BC7721",
    /** Soft warm gold tint for subtle icon halos / hover pills */
    accentSoft: "rgba(217, 140, 43, 0.14)",
    /** Pure white canvas */
    background: "#FFFFFF",
    /** Soft cool blue-tinted surface matching dalo Deep Navy */
    surface: "#F4F7FB",
    /** Neutral body copy */
    textMuted: "#68707C",
    /** Subtle dividers */
    borderLight: "rgba(0, 37, 91, 0.10)",
    borderDark: "rgba(255, 255, 255, 0.14)",
  },
} as const;

export type ThemeConfig = typeof themeConfig;
