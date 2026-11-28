import type { Metadata } from "next";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { ProjectListClient } from "@/components/ProjectListClient";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Browse completed residential, commercial, and megawatt-scale industrial solar installations delivered by dalo.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Our Projects"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Projects" }]}
      />

      <section className="bg-[var(--brand-surface)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <ProjectListClient projects={pagesConfig.projects} perPage={3} />
        </div>
      </section>
    </>
  );
}
