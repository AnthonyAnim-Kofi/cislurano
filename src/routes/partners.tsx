import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Handshake, Layers3, MapPin, Users } from "lucide-react";

import heroImage from "@/assets/team-lounge.jpg";
import engineeringSession from "@/assets/workspace.jpg";
import studio from "@/assets/collaboration-studio.jpg";
import welcome from "@/assets/reception.jpg";
import officeLounge from "@/assets/office-lounge.jpg";
import { PageHero } from "@/components/page-hero";
import { CtaBand, Reveal, SectionHeading } from "@/components/sections";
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
  { icon: Users, title: "Client partnerships", text: "We work closely with your team, share what we know and build systems you can confidently own." },
  { icon: Layers3, title: "Technology collaborations", text: "We bring the right platforms and specialists together when a project needs additional depth." },
  { icon: Handshake, title: "Delivery partnerships", text: "We support other organisations with reliable engineering capacity and clear accountability." },
] as const;

const gallery = [
  { image: engineeringSession, alt: "CIS Lurano engineers working together on software", title: "Solve problems together" },
  { image: studio, alt: "CIS Lurano technology studio with engineers at their workstations", title: "Turn ideas into working systems" },
  { image: welcome, alt: "A visitor being welcomed at the CIS Lurano reception", title: "Make every client feel welcome" },
  { image: officeLounge, alt: "CIS Lurano colleagues talking through a project in the office lounge", title: "Keep communication easy" },
] as const;

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Good work grows through good relationships."
        description="Our strongest results come from working openly with clients and collaborators. Every partnership starts with a shared goal, clear responsibilities and mutual respect."
        image={heroImage}
      />

      {/* Partner organisations */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow="Who we work with"
          title="Organisations that trust us."
          description="A selection of the partners we've had the privilege to build with. Select a card to visit their website."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner, index) => (
            <Reveal key={partner.name} delay={index * 90}>
              <a
                href={partner.url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
              >
                <div className="grid aspect-[16/9] place-items-center bg-gradient-to-br from-primary/15 via-secondary to-secondary p-8">
                  {partner.logo ? (
                    <img src={partner.logo} alt={`${partner.name} logo`} className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="grid h-20 w-20 place-items-center rounded-2xl bg-card font-display text-2xl font-bold text-primary shadow-sm">
                      {initials(partner.name)}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 items-start justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-lg font-bold">{partner.name}</h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {partner.location}
                    </p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="sr-only">Visit website (opens in a new tab)</span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Ways to partner */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading eyebrow="Ways to partner" title="Three ways we work together." align="center" />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {partnershipTypes.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 90}>
                <article className="h-full rounded-2xl border border-border bg-card p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow="Inside our collaborations"
          title="A working environment built around people."
          description="From the first conversation to the final handover, we create space for clients and engineers to ask questions, share knowledge and decide together."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className={index === 0 || index === 3 ? "lg:col-span-2" : ""}>
              <figure className="group relative h-72 overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-5 pt-16 font-display font-semibold text-white">
                  {item.title}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Could your next project be our next partnership?"
        text="Whether you need a long-term engineering team or specialist support for one important initiative, we'd be glad to hear what you're working on."
      />
    </>
  );
}
