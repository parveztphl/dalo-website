"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export function SimpleAccordion({
  items,
  defaultOpen = 0,
}: {
  items: readonly FaqItem[];
  defaultOpen?: number | null;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpen);

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const num = String(idx + 1).padStart(2, "0");
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-[20px] border border-[var(--brand-border-light)] bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="font-display text-base font-semibold text-[var(--brand-primary)] sm:text-[17px]">
                <span className="mr-2 text-[var(--brand-accent)]">{num}.</span>
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 bg-[var(--brand-accent)] text-white"
                    : "bg-[var(--brand-surface)] text-[var(--brand-primary)]"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-[var(--brand-border-light)] px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[var(--brand-muted)] sm:px-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

