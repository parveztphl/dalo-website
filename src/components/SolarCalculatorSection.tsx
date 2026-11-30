"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Factory,
  Home,
  Leaf,
  Sun,
  TrendingUp,
  Zap,
} from "lucide-react";
import { SectionEyebrow } from "./SectionEyebrow";

type PropertyType = "residential" | "commercial" | "industrial";

const presets: Record<
  PropertyType,
  {
    label: string;
    icon: typeof Home;
    min: number;
    max: number;
    step: number;
    defaultBill: number;
    savingsRate: number;
    bdtPerKwMonthly: number;
  }
> = {
  residential: {
    label: "Residential",
    icon: Home,
    min: 5000,
    max: 60000,
    step: 1000,
    defaultBill: 15000,
    savingsRate: 0.65,
    bdtPerKwMonthly: 1350,
  },
  commercial: {
    label: "Commercial",
    icon: Building2,
    min: 25000,
    max: 400000,
    step: 5000,
    defaultBill: 120000,
    savingsRate: 0.6,
    bdtPerKwMonthly: 1500,
  },
  industrial: {
    label: "Industrial",
    icon: Factory,
    min: 100000,
    max: 2500000,
    step: 25000,
    defaultBill: 650000,
    savingsRate: 0.55,
    bdtPerKwMonthly: 1550,
  },
};

function formatBdt(amount: number) {
  return `BDT ${Math.round(amount).toLocaleString("en-US")}`;
}

export function SolarCalculatorSection() {
  const [type, setType] = useState<PropertyType>("residential");
  const [monthlyBill, setMonthlyBill] = useState<number>(
    presets.residential.defaultBill
  );

  const cfg = presets[type];

  const handleTypeChange = (nextType: PropertyType) => {
    setType(nextType);
    setMonthlyBill(presets[nextType].defaultBill);
  };

  // Transparent solar yield & savings estimates tailored for Bangladesh tariff rates
  const monthlySavings = monthlyBill * cfg.savingsRate;
  const yearlySavings = monthlySavings * 12;
  const recommendedKw = Math.max(
    3,
    Math.round((monthlySavings / cfg.bdtPerKwMonthly) * 2) / 2
  );
  const twentyFiveYearSavings = yearlySavings * 25;
  const treesEquivalent = Math.round(recommendedKw * 42);

  return (
    <section
      id="solar-calculator"
      aria-labelledby="calculator-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow text="Solar Savings Calculator" />
          <h2
            id="calculator-heading"
            className="mt-4 font-display text-3xl leading-[1.18] font-semibold tracking-tight text-[var(--brand-primary)] sm:text-4xl lg:text-[46px]"
          >
            Estimate your monthly solar savings in seconds
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
            Slide to your average monthly electricity bill to see your ideal
            Dalo solar capacity and 25-year savings potential.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Controls Card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[var(--brand-border-light)] bg-[var(--brand-surface)] p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-muted)]">
                1. Select Property Type
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-3">
                {(Object.keys(presets) as PropertyType[]).map((key) => {
                  const item = presets[key];
                  const Icon = item.icon;
                  const active = key === type;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleTypeChange(key)}
                      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3.5 text-xs font-semibold transition-all sm:flex-row sm:text-sm ${
                        active
                          ? "border-[var(--brand-accent)] bg-[var(--brand-primary)] text-white shadow-md"
                          : "border-[var(--brand-border-light)] bg-white text-[var(--brand-primary)] hover:border-[var(--brand-accent)]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          active
                            ? "text-[var(--brand-accent)]"
                            : "text-[var(--brand-muted)]"
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="monthly-bill-slider"
                    className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-muted)]"
                  >
                    2. Monthly Electricity Bill
                  </label>
                  <span className="font-display text-2xl font-bold text-[var(--brand-primary)] sm:text-3xl">
                    {formatBdt(monthlyBill)}
                  </span>
                </div>

                <input
                  id="monthly-bill-slider"
                  type="range"
                  min={cfg.min}
                  max={cfg.max}
                  step={cfg.step}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="mt-5 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-white accent-[var(--brand-accent)]"
                />

                <div className="mt-2.5 flex justify-between text-xs font-medium text-[var(--brand-muted)]">
                  <span>{formatBdt(cfg.min)}</span>
                  <span>{formatBdt(cfg.max)}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-white p-5 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                  <Leaf className="h-5 w-5" />
                </span>
                <p className="text-xs leading-relaxed text-[var(--brand-muted)] sm:text-sm">
                  Switching to a{" "}
                  <strong className="text-[var(--brand-primary)]">
                    {recommendedKw} kWp
                  </strong>{" "}
                  Dalo solar array offsets carbon equal to planting{" "}
                  <strong className="text-[var(--brand-primary)]">
                    ~{treesEquivalent.toLocaleString("en-US")} trees
                  </strong>{" "}
                  over its 25-year lifespan.
                </p>
              </div>
            </div>
          </div>

          {/* Right Results Dark Navy Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[var(--brand-primary)] p-5 text-white shadow-xl sm:p-8 lg:col-span-6 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[var(--brand-accent)]/20 blur-3xl"
            />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
                Your Estimated Dalo Solar Blueprint
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 sm:p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-accent)]/20 text-[var(--brand-accent)] sm:h-9 sm:w-9">
                    <Sun className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <p className="mt-2.5 text-[11px] text-white/70 sm:mt-3 sm:text-xs">
                    Recommended Capacity
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-white sm:text-3xl">
                    {recommendedKw} kWp
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 sm:p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-accent)]/20 text-[var(--brand-accent)] sm:h-9 sm:w-9">
                    <Zap className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <p className="mt-2.5 text-[11px] text-white/70 sm:mt-3 sm:text-xs">
                    Est. Monthly Savings
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[var(--brand-accent)] sm:text-3xl">
                    {formatBdt(monthlySavings)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 sm:p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-accent)]/20 text-[var(--brand-accent)] sm:h-9 sm:w-9">
                    <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <p className="mt-2.5 text-[11px] text-white/70 sm:mt-3 sm:text-xs">
                    Est. Annual Savings
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white sm:text-2xl">
                    {formatBdt(yearlySavings)}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--brand-accent)]/40 bg-[var(--brand-accent)]/15 p-3.5 sm:p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-accent)] text-white sm:h-9 sm:w-9">
                    <Leaf className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <p className="mt-2.5 text-[11px] text-white/85 sm:mt-3 sm:text-xs">
                    25-Year Total Savings
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white sm:text-2xl">
                    {formatBdt(twentyFiveYearSavings)}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-white/70">
                *Estimates based on average Bangladesh solar irradiance.
              </p>
              <Link
                href="/contact"
                className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)] sm:w-auto"
              >
                <span>Get Exact Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
