import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Compare flexible monthly and turnkey solar plans from dalo designed for maximum home and business savings.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Our Pricing"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Pricing" }]}
      />
      <PricingSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}

