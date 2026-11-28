interface EcoWatermarkBgProps {
  variant?: "skyline" | "solar-house";
}

/**
 * Crisp, zero-pixelation architectural eco-city & solar-house SVG watermark
 * matching Sunex's subtle faded backgrounds on #F4F8FA light sections.
 */
export function EcoWatermarkBg({ variant = "skyline" }: EcoWatermarkBgProps) {
  if (variant === "solar-house") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden text-[var(--brand-primary)] opacity-[0.06]"
      >
        <svg
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="xMidYMax slice"
          className="h-44 w-full sm:h-56 lg:h-64"
        >
          {/* Left Wind Turbines */}
          <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="160" y1="260" x2="160" y2="90" />
            <path d="M160 90L135 55M160 90L198 85M160 90L148 128" />
            <circle cx="160" cy="90" r="4" fill="currentColor" />

            <line x1="255" y1="260" x2="255" y2="128" />
            <path d="M255 128L236 100M255 128L285 124M255 128L246 156" />
            <circle cx="255" cy="128" r="3.5" fill="currentColor" />
          </g>

          {/* Subtle Sun & Rays */}
          <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="720" cy="86" r="24" />
            <path d="M720 44V54M720 118V128M678 86H688M752 86H762M690 56L697 63M743 109L750 116M750 56L743 63M697 109L690 116" />
          </g>

          {/* Architectural Solar House Outline (Right-Center) */}
          <g stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M980 260V165L1085 110L1190 165V260" />
            <path d="M962 174L1085 108L1208 174" />
            {/* Rooftop Solar Panels */}
            <path d="M1025 148L1082 119L1122 140L1065 169Z" fill="currentColor" fillOpacity="0.22" />
            <line x1="1045" y1="138" x2="1085" y2="159" />
            <line x1="1064" y1="128" x2="1104" y2="149" />
            {/* Windows & Door */}
            <rect x="1020" y="196" width="38" height="32" rx="3" />
            <rect x="1082" y="196" width="44" height="64" rx="3" />
            <rect x="1142" y="196" width="28" height="32" rx="3" />
          </g>

          {/* Right Wind Turbine */}
          <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="1310" y1="260" x2="1310" y2="105" />
            <path d="M1310 105L1288 72M1310 105L1345 100M1310 105L1298 140" />
            <circle cx="1310" cy="105" r="4" fill="currentColor" />
          </g>

          {/* Rolling Eco Hills */}
          <path
            d="M0 245C220 205 420 220 680 238C960 256 1210 212 1440 232V260H0V245Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden text-[var(--brand-primary)] opacity-[0.055]"
    >
      <svg
        viewBox="0 0 1440 280"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="h-48 w-full sm:h-60 lg:h-72"
      >
        {/* Wind Turbines Across Horizon */}
        <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <line x1="140" y1="280" x2="140" y2="82" />
          <path d="M140 82L112 44M140 82L184 76M140 82L126 126" />
          <circle cx="140" cy="82" r="4" fill="currentColor" />

          <line x1="330" y1="280" x2="330" y2="115" />
          <path d="M330 115L306 84M330 115L368 110M330 115L318 150" />
          <circle cx="330" cy="115" r="3.5" fill="currentColor" />

          <line x1="1115" y1="280" x2="1115" y2="108" />
          <path d="M1115 108L1090 76M1115 108L1154 102M1115 108L1104 144" />
          <circle cx="1115" cy="108" r="3.5" fill="currentColor" />

          <line x1="1295" y1="280" x2="1295" y2="76" />
          <path d="M1295 76L1268 38M1295 76L1340 70M1295 76L1282 120" />
          <circle cx="1295" cy="76" r="4" fill="currentColor" />
        </g>

        {/* Clean Modern City Skyline Silhouettes */}
        <path
          d="M0 280V220H48V188H92V226H172V172H214V146H258V205H290V235H385V196H432V150H480V182H522V124H574V176H612V140H668V192H712V162H764V132H816V184H862V154H918V202H966V170H1024V218H1165V184H1218V158H1262V214H1345V192H1395V222H1440V280H0Z"
          fill="currentColor"
          fillOpacity="0.45"
        />

        {/* Foreground Solar Array Row */}
        <g stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.22">
          <path d="M460 278L482 238H590L568 278H460Z" />
          <path d="M620 278L642 238H750L728 278H620Z" />
          <path d="M780 278L802 238H910L888 278H780Z" />
        </g>
      </svg>
    </div>
  );
}
