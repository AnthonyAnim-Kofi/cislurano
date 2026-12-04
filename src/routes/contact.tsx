import { createFileRoute } from "@tanstack/react-router";

import heroImage from "@/assets/reception.jpg";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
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

const nextSteps = [
  "We read your message and get back to you.",
  "We arrange a short call to understand your goals.",
  "You receive a clear proposal with scope, timeline and cost.",
] as const;

function ContactPage() {
  const { service } = Route.useSearch();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you're working on."
        description="You don't need a perfect brief. Share the challenge, the idea or the process that's slowing your team down, and we'll take it from there."
        image={heroImage}
      />

      <section className="mx-auto max-w-[88rem] px-6 pb-24 md:pb-32 lg:px-8">
        <div className="grid gap-14 pt-16 md:pt-20 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div>
            <dl className="divide-y divide-border border-b border-border">
              <div className="pb-6">
                <dt className="text-sm text-muted-foreground">Phone</dt>
                <dd className="mt-1.5 text-lg font-medium">
                  <a href={company.phoneHref} className="hover:text-primary">
                    {company.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-6">
                <dt className="text-sm text-muted-foreground">Email</dt>
                <dd className="mt-1.5 break-all text-lg font-medium">
                  <a href={`mailto:${company.email}`} className="hover:text-primary">
                    {company.email}
                  </a>
                </dd>
              </div>
              <div className="py-6">
                <dt className="text-sm text-muted-foreground">Location</dt>
                <dd className="mt-1.5 text-lg font-medium">{company.location}</dd>
              </div>
            </dl>

            <h2 className="mt-12 text-base font-semibold">What happens next</h2>
            <ol className="mt-5 space-y-4">
              {nextSteps.map((step, index) => (
                <li key={step} className="grid grid-cols-[1.75rem_1fr] text-[0.95rem] leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">{index + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Send us a message</h2>
            <p className="mt-2 text-muted-foreground">Fields marked * are required.</p>
            <div className="mt-8">
              <ContactForm defaultService={service} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
