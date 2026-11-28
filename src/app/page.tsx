import { siteConfig } from "@/config/site.config";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { MetricsSection } from "@/components/MetricsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ImpactSection } from "@/components/ImpactSection";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { BlogsSection } from "@/components/BlogsSection";

export default function HomePage() {
  const { sections } = siteConfig;

  return (
    <>
      <JsonLd />
      {sections.hero && <Hero />}
      {sections.about && <AboutSection />}
      {sections.services && <ServicesSection />}
      {sections.metrics && <MetricsSection />}
      {sections.howItWorks && <HowItWorksSection />}
      {sections.impact && <ImpactSection />}
      {sections.pricing && <PricingSection />}
      {sections.testimonials && <TestimonialsSection />}
      {sections.faq && <FaqSection />}
      {sections.blogs && <BlogsSection />}
    </>
  );
}
