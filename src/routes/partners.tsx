import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import heroImage from "@/assets/team-lounge.jpg";
import engineeringSession from "@/assets/workspace.jpg";
import studio from "@/assets/collaboration-studio.jpg";
import welcome from "@/assets/reception.jpg";
import officeLounge from "@/assets/office-lounge.jpg";
import { PageHero } from "@/components/page-hero";
import { CtaBand, Section, SectionHeading } from "@/components/sections";
import { partners } from "@/lib/site-data";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Our Partners — CIS Lurano Technologies" },
      {
        name: "description",
        content:
          "See the organisations CIS Lurano Technologies works with, including Elite College, Lydscorn Executive Lodge and Lifevox LLC.",
      },
      { property: "og:title", content: "Our Partners — CIS Lurano Technologies" },
      { property: "og:description", content: "Strong technology is built through trust, shared knowledge and lasting collaboration." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/partners" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/partners" }],
  }),
  component: PartnersPage,
});

const partnershipTypes = [
  { title: "Client partnerships", text: "We work closely with your team, share what we know and build systems you can confidently own." },
  { title: "Technology collaborations", text: "We bring in the right platforms and specialists when a project needs additional depth." },
  { title: "Delivery partnerships", text: "We support other organisations with reliable engineering capacity and clear accountability." },
] as const;

const gallery = [
  { image: engineeringSession, alt: "CIS Lurano engineers working together on software", caption: "Solving problems together" },
  { image: welcome, alt: "A visitor being welcomed at the CIS Lurano reception", caption: "Every partnership starts with a conversation" },
  { image: studio, alt: "The CIS Lurano studio with engineers at their workstations", caption: "Design and engineering, side by side" },
  { image: officeLounge, alt: "CIS Lurano colleagues talking through a project", caption: "Regular, informal check-ins" },
] as const;

function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Good work grows through good relationships."
        description="Our best results come from working openly with clients and collaborators — with a shared goal, clear responsibilities and mutual respect."
        image={heroImage}
      />

      {/* Partner organisations */}
      <Section>
        <SectionHeading
          eyebrow="Who we work with"
          title="Organisations that trust us with their technology."
          description="A selection of the organisations we've had the privilege to build with."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {partners.map((partner) => (
            <li key={partner.name}>
              <a
                href={partner.url}
                target="_blank"
                rel="noreferrer"
                className="group hover-lift flex h-full flex-col rounded-lg border border-border bg-card p-8"
              >
                <div className="flex h-16 items-center">
                  {partner.logo ? (
                    <img src={partner.logo} alt={`${partner.name} logo`} className="max-h-14 w-auto object-contain" />
                  ) : (
                    <span className="font-display text-2xl font-semibold tracking-tight">{partner.name}</span>
                  )}
                </div>
                <p className="mt-6 text-sm text-muted-foreground">{partner.location}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 border-t border-border pt-5 text-sm font-semibold text-primary">
                  Visit website
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Ways to partner */}
      <Section tone="muted">
        <SectionHeading eyebrow="Ways to partner" title="Three ways we work together." />
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {partnershipTypes.map((type, index) => (
            <div key={type.title} className="border-t border-foreground/80 pt-6">
              <span className="text-sm font-medium text-muted-foreground">0{index + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{type.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{type.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Gallery */}
      <Section>
        <SectionHeading
          eyebrow="Inside our collaborations"
          title="A working environment built around people."
          description="From the first conversation to the final handover, clients and engineers work side by side."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {gallery.map((item) => (
            <figure key={item.caption}>
              <img src={item.image} alt={item.alt} loading="lazy" className="aspect-[3/2] w-full rounded-lg object-cover" />
              <figcaption className="mt-4 text-[0.95rem] text-muted-foreground">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Could your next project be our next partnership?"
        text="Whether you need a long-term engineering team or specialist support for one important initiative, we'd be glad to hear from you."
      />
    </>
  );
}
