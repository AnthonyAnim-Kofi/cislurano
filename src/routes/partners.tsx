import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Handshake, Layers3, Users } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import teamDiscussion from "@/assets/team-lounge.jpg";
import engineeringSession from "@/assets/workspace.jpg";
import studio from "@/assets/collaboration-studio.jpg";
import welcome from "@/assets/reception.jpg";
import officeLounge from "@/assets/office-lounge.jpg";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Our Partners — CIS Lurano Technologies" },
      { name: "description", content: "Discover how CIS Lurano Technologies works with clients, delivery partners and technology specialists to create lasting value." },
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
  {
    icon: Users,
    title: "Client partnerships",
    text: "We work closely with your team, share what we know and build systems you can confidently own.",
  },
  {
    icon: Layers3,
    title: "Technology collaborations",
    text: "We bring the right platforms and specialists together when a project needs additional depth.",
  },
  {
    icon: Handshake,
    title: "Delivery partnerships",
    text: "We support other organisations with reliable engineering capacity and clear accountability.",
  },
];

const collaborationImages = [
  {
    image: teamDiscussion,
    alt: "CIS Lurano team members in a relaxed project discussion",
    title: "Listen before we build",
    text: "Open conversations help us understand the people, pressures and possibilities behind every project.",
  },
  {
    image: engineeringSession,
    alt: "CIS Lurano engineers working together on software",
    title: "Solve problems together",
    text: "Close collaboration keeps technical decisions grounded in the outcome the work needs to achieve.",
  },
  {
    image: studio,
    alt: "CIS Lurano technology studio with engineers at their workstations",
    title: "Turn ideas into working systems",
    text: "Design, engineering and practical testing happen side by side throughout delivery.",
  },
  {
    image: welcome,
    alt: "A visitor being welcomed at the CIS Lurano reception",
    title: "Make every client feel welcome",
    text: "A good partnership starts with a warm welcome and a clear, honest conversation.",
  },
  {
    image: officeLounge,
    alt: "CIS Lurano colleagues talking through a project in the office lounge",
    title: "Keep communication easy",
    text: "Regular, informal check-ins help everyone stay aligned as the work moves forward.",
  },
] as const;

function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Our partners"
        title="Good work grows through good relationships."
        description="Our strongest results come from working openly with clients and collaborators. Every partnership starts with a shared goal, clear responsibilities and mutual respect."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {partnershipTypes.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="rounded-xl border border-border bg-card p-7">
              <div className="flex items-center justify-between">
                <Icon className="h-6 w-6 text-primary" />
                <span className="font-display text-sm text-muted-foreground">0{index + 1}</span>
              </div>
              <h2 className="mt-8 text-xl font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary">Inside our collaborations</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">A working environment built around people.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              From the first conversation to the final handover, we create space for clients and engineers to ask questions, share knowledge and make decisions together.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {collaborationImages.map((item, index) => (
              <figure key={item.title} className={`overflow-hidden rounded-xl border border-border bg-card ${index === 0 ? "md:col-span-2" : ""}`}>
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={`w-full object-cover ${index === 0 ? "aspect-[2/1]" : "aspect-[4/3]"}`}
                />
                <figcaption className="p-5">
                  <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-sm font-semibold text-primary">Work with us</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Could your next project be our next partnership?</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Whether you need a long-term engineering team or specialist support for one important initiative, we would be glad to hear what you are working on.
          </p>
        </div>
        <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground">
          Start a conversation <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
