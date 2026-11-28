import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page Not Found"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "404 Error Page" }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <p className="font-display text-8xl font-bold tracking-tight text-[var(--brand-accent)] sm:text-[120px]">
            404
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[var(--brand-primary)] sm:text-4xl">
            Oops! Page Not Found
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
            The page you are looking for might have been moved, renamed, or is
            temporarily unavailable.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
            >
              <span>Back To Home</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

