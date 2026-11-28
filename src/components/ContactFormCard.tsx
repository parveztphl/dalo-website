"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

interface ContactFormCardProps {
  heading?: string;
  subtitle?: string;
}

export function ContactFormCard({
  heading = "Get In Touch",
  subtitle = "Fill out the form below and a certified dalo solar engineer will respond within 24 hours.",
}: ContactFormCardProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div className="rounded-[26px] bg-[var(--brand-surface)] p-6 sm:p-8 lg:p-10">
      <h2 className="font-display text-2xl font-semibold text-[var(--brand-primary)] sm:text-3xl">
        {heading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
        {subtitle}
      </p>

      {submitted ? (
        <div className="mt-8 rounded-2xl border border-[var(--brand-accent)]/30 bg-white p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--brand-accent)]" />
          <h3 className="mt-3 font-display text-xl font-semibold text-[var(--brand-primary)]">
            Message Received!
          </h3>
          <p className="mt-1.5 text-sm text-[var(--brand-muted)]">
            Thank you for reaching out to dalo. Our solar advisory team will
            contact you shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="first-name"
                className="mb-1.5 block text-xs font-semibold text-[var(--brand-primary)]"
              >
                First Name *
              </label>
              <input
                id="first-name"
                name="firstName"
                type="text"
                required
                placeholder="First Name"
                className="w-full rounded-xl border border-[var(--brand-border-light)] bg-white px-4 py-3 text-sm text-[var(--brand-primary)] placeholder:text-[var(--brand-muted)]/70 focus:border-[var(--brand-accent)] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="last-name"
                className="mb-1.5 block text-xs font-semibold text-[var(--brand-primary)]"
              >
                Last Name *
              </label>
              <input
                id="last-name"
                name="lastName"
                type="text"
                required
                placeholder="Last Name"
                className="w-full rounded-xl border border-[var(--brand-border-light)] bg-white px-4 py-3 text-sm text-[var(--brand-primary)] placeholder:text-[var(--brand-muted)]/70 focus:border-[var(--brand-accent)] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="phone-number"
                className="mb-1.5 block text-xs font-semibold text-[var(--brand-primary)]"
              >
                Phone Number *
              </label>
              <input
                id="phone-number"
                name="phone"
                type="tel"
                required
                placeholder="+880 1XXX-XXXXXX"
                className="w-full rounded-xl border border-[var(--brand-border-light)] bg-white px-4 py-3 text-sm text-[var(--brand-primary)] placeholder:text-[var(--brand-muted)]/70 focus:border-[var(--brand-accent)] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="email-address"
                className="mb-1.5 block text-xs font-semibold text-[var(--brand-primary)]"
              >
                Email Address *
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className="w-full rounded-xl border border-[var(--brand-border-light)] bg-white px-4 py-3 text-sm text-[var(--brand-primary)] placeholder:text-[var(--brand-muted)]/70 focus:border-[var(--brand-accent)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="message-body"
              className="mb-1.5 block text-xs font-semibold text-[var(--brand-primary)]"
            >
              Message *
            </label>
            <textarea
              id="message-body"
              name="message"
              rows={4}
              required
              placeholder="Tell us about your roof size, monthly electricity bill, or project requirements..."
              className="w-full resize-none rounded-xl border border-[var(--brand-border-light)] bg-white px-4 py-3 text-sm text-[var(--brand-primary)] placeholder:text-[var(--brand-muted)]/70 focus:border-[var(--brand-accent)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-accent)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--brand-accent-hover)] sm:w-auto"
          >
            <span>Submit Message</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </form>
      )}
    </div>
  );
}

