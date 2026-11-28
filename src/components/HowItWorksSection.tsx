import { ClipboardCheck, Compass, Wrench, Activity } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SectionEyebrow } from "./SectionEyebrow";
import { EcoWatermarkBg } from "./EcoWatermarkBg";

const stepIcons = [ClipboardCheck, Compass, Wrench, Activity];

/**
 * Symmetrical Sunex-style geometric SVG mask paths (viewBox 0 0 200 200).
 * Replaces uneven organic border-radius blobs with crisp, balanced shapes.
 */
const clipMaskIds = [
  "how-mask-clover",
  "how-mask-flower",
  "how-mask-starburst",
  "how-mask-clover",
] as const;

function MaskedStepPhoto({
  src,
  alt,
  maskId,
  sizeClass = "h-44 w-44 sm:h-48 sm:w-48",
}: {
  src: string;
  alt: string;
  maskId: string;
  sizeClass?: string;
}) {
  return (
    <div
      className={`group relative ${sizeClass} drop-shadow-[0_10px_22px_rgba(0,37,91,0.12)] transition-transform duration-300 hover:scale-105`}
    >
      <svg
        viewBox="0 0 200 200"
        className="h-full w-full"
        role="img"
        aria-label={alt}
      >
        <image
          href={src}
          x="0"
          y="0"
          width="200"
          height="200"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${maskId})`}
        />
      </svg>
    </div>
  );
}

export function HowItWorksSection() {
  const { howItWorks } = siteConfig;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24"
    >
      {/* Shared Symmetrical SVG ClipPath Definitions */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {/* 1. Symmetrical 4-Leaf Clover / Quatrefoil */}
          <clipPath id="how-mask-clover" clipPathUnits="userSpaceOnUse">
            <path d="M100 8 C126 8 144 26 144 50 C144 52 144 54 143.8 56.2 C146 56 148 56 150 56 C174 56 192 74 192 100 C192 126 174 144 150 144 C148 144 146 144 143.8 143.8 C144 146 144 148 144 150 C144 174 126 192 100 192 C74 192 56 174 56 150 C56 148 56 146 56.2 143.8 C54 144 52 144 50 144 C26 144 8 126 8 100 C8 74 26 56 50 56 C52 56 54 56 56.2 56.2 C56 54 56 52 56 50 C56 26 74 8 100 8 Z" />
          </clipPath>

          {/* 2. Symmetrical 8-Petal Scalloped Flower */}
          <clipPath id="how-mask-flower" clipPathUnits="userSpaceOnUse">
            <path d="M100 6 C115 6 125 18 128 30 C139 24 154 25 164 36 C175 46 176 61 170 72 C182 75 194 85 194 100 C194 115 182 125 170 128 C176 139 175 154 164 164 C154 175 139 176 128 170 C125 182 115 194 100 194 C85 194 75 182 72 170 C61 176 46 175 36 164 C25 154 24 139 30 128 C18 125 6 115 6 100 C6 85 18 75 30 72 C24 61 25 46 36 36 C46 25 61 24 72 30 C75 18 85 6 100 6 Z" />
          </clipPath>

          {/* 3. Symmetrical 6-Petal Geometric Blossom */}
          <clipPath id="how-mask-starburst" clipPathUnits="userSpaceOnUse">
            <path d="M100 6 C120 6 134 20 135 38 C151 30 170 36 180 54 C190 71 185 91 170 100 C185 109 190 129 180 146 C170 164 151 170 135 162 C134 180 120 194 100 194 C80 194 66 180 65 162 C49 170 30 164 20 146 C10 129 15 109 30 100 C15 91 10 71 20 54 C30 36 49 30 65 38 C66 20 80 6 100 6 Z" />
          </clipPath>
        </defs>
      </svg>

      <EcoWatermarkBg variant="solar-house" />
      <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow text={howItWorks.eyebrow} />
          <h2
            id="how-it-works-heading"
            className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
          >
            {howItWorks.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
            {howItWorks.subtext}
          </p>
        </div>

        {/* Mobile & Tablet Clean Grid (< lg) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
          {howItWorks.steps.map((item, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            const maskId = clipMaskIds[idx % clipMaskIds.length];
            return (
              <div
                key={item.step}
                className="flex flex-col items-center rounded-[24px] bg-white p-6 text-center shadow-xs"
              >
                <MaskedStepPhoto
                  src={item.image}
                  alt={item.alt}
                  maskId={maskId}
                  sizeClass="h-40 w-40"
                />
                <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--brand-accent)]">
                  <Icon className="h-3.5 w-3.5" />
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[var(--brand-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Desktop 4-Step Alternating Horizontal Timeline (lg+) */}
        <div className="relative mt-16 hidden lg:block">
          {/* Thick Horizontal Accent Progress Bar across the middle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-8 left-8 h-2.5 -translate-y-1/2 rounded-full bg-[var(--brand-accent)]"
          />

          <div className="relative grid grid-cols-4 gap-6">
            {howItWorks.steps.map((item, idx) => {
              const Icon = stepIcons[idx % stepIcons.length];
              const maskId = clipMaskIds[idx % clipMaskIds.length];
              const imageOnTop = idx % 2 === 0;

              const ImageBlock = (
                <div className="flex flex-col items-center justify-center py-3">
                  <MaskedStepPhoto
                    src={item.image}
                    alt={item.alt}
                    maskId={maskId}
                    sizeClass="h-48 w-48"
                  />
                </div>
              );

              const TextBlock = (
                <div className="flex flex-col items-center px-2 py-4 text-center">
                  <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[var(--brand-accent)] shadow-xs">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[var(--brand-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                    {item.description}
                  </p>
                </div>
              );

              return (
                <div
                  key={item.step}
                  className="grid grid-rows-[1fr_auto_1fr] items-center gap-5"
                >
                  <div>{imageOnTop ? ImageBlock : TextBlock}</div>

                  {/* Center Node on the Progress Bar */}
                  <div className="relative z-10 flex justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-[var(--brand-surface)] bg-[var(--brand-primary)] text-white shadow-md">
                      <Icon className="h-5 w-5 text-[var(--brand-accent)]" />
                    </span>
                  </div>

                  <div>{imageOnTop ? TextBlock : ImageBlock}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
