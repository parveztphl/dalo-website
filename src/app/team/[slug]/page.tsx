import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Award, CheckCircle2, Mail, Phone } from "lucide-react";
import { pagesConfig } from "@/config/pages.config";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormCard } from "@/components/ContactFormCard";

export function generateStaticParams() {
  return pagesConfig.team.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = pagesConfig.team.find((t) => t.slug === slug);
  if (!member) return { title: "Team Member Not Found" };
  return {
    title: member.name,
    description: `${member.name} — ${member.role} at Dalo Solar.`,
  };
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = pagesConfig.team.find((t) => t.slug === slug);
  if (!member) notFound();

  return (
    <>
      <PageHeader
        title={member.name}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Team", href: "/team" },
          { label: member.name },
        ]}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Sticky Profile Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-[26px] bg-[var(--brand-surface)] p-5">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-5 px-1">
                  <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[var(--brand-accent)]">
                    {member.role}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[var(--brand-border-light)] pt-5 text-sm text-[var(--brand-primary)]">
                    <p className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 text-[var(--brand-accent)]" />
                      <span>{member.experience}</span>
                    </p>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2.5 hover:text-[var(--brand-accent)]"
                    >
                      <Mail className="h-4 w-4 text-[var(--brand-accent)]" />
                      <span>{member.email}</span>
                    </a>
                    <a
                      href={`tel:${member.phone.replace(/[^+\d]/g, "")}`}
                      className="flex items-center gap-2.5 hover:text-[var(--brand-accent)]"
                    >
                      <Phone className="h-4 w-4 text-[var(--brand-accent)]" />
                      <span>{member.phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Main Bio + Expertise + Achievements + Form */}
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)] sm:text-3xl">
                  About {member.name.split(" ")[0]}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
                  {member.bio}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  Areas of Expertise
                </h2>
                <div className="mt-5 space-y-5">
                  {member.expertise.map((skill) => (
                    <div key={skill.label}>
                      <div className="flex items-center justify-between text-sm font-semibold text-[var(--brand-primary)]">
                        <span>{skill.label}</span>
                        <span>{skill.percentage}%</span>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[var(--brand-surface)]">
                        <div
                          className="h-full rounded-full bg-[var(--brand-accent)]"
                          style={{ width: `${skill.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)]">
                  Key Achievements
                </h2>
                <ul className="mt-4 space-y-3">
                  {member.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[var(--brand-primary)] sm:text-[15px]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ContactFormCard
                heading={`Contact ${member.name.split(" ")[0]}`}
                subtitle="Have a specific engineering or project question? Send a direct message below."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

