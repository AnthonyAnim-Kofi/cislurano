import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

import heroImage from "@/assets/reception.jpg";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/sections";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string | undefined } => ({
    service: typeof search["service"] === "string" ? search["service"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact Us — CIS Lurano Technologies" },
      {
        name: "description",
        content: "Talk to CIS Lurano Technologies about your next web, mobile, AI, data, cloud, automation or cybersecurity project.",
      },
      { property: "og:title", content: "Contact Us — CIS Lurano Technologies" },
      { property: "og:description", content: "Bring us a defined brief or an early idea. We will help you find a sensible next step." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/contact" }],
  }),
  component: ContactPage,
});

const channels: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  { icon: Phone, label: "Call us", value: company.phoneDisplay, href: company.phoneHref },
  { icon: Mail, label: "Email us", value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: "Location", value: company.location },
];

const nextSteps = [
  "We review your message and get back to you.",
  "A short call to understand your goals.",
  "A clear proposal with scope, timeline and cost.",
] as const;

function ContactPage() {
  const { service } = Route.useSearch();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you're trying to achieve."
        description="You don't need a perfect brief. Share the challenge, the idea or the process that's slowing your team down, and we'll start from there."
        image={heroImage}
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-4 sm:grid-cols-3">
          {channels.map(({ icon: Icon, label, value, href }, index) => {
            const content = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="mt-1 block break-words text-sm text-muted-foreground">{value}</span>
                </span>
              </>
            );
            const className = "flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5";
            return (
              <Reveal key={label} delay={index * 70}>
                {href ? (
                  <a href={href} className={`${className} transition-all hover:-translate-y-0.5 hover:border-primary/40`}>
                    {content}
                  </a>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span className="h-px w-6 bg-primary" aria-hidden />
              Send a message
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">Let's make the first step easy.</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Send us a few details and tell us where you need help. We'll use that context to make our first conversation
              genuinely useful.
            </p>
            <h3 className="mt-10 text-sm font-semibold uppercase tracking-wider text-muted-foreground">What happens next</h3>
            <ol className="mt-5 space-y-4">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex items-center gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <ContactForm defaultService={service} />
        </div>
      </section>
    </>
  );
}
