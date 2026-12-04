import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import heroImage from "@/assets/collaboration-studio.jpg";
import teamImage from "@/assets/team-lounge.jpg";
import { CtaBand, Reveal, Section, SectionHeading } from "@/components/sections";
import { ServiceNav } from "@/components/service-nav";
import { company, engagementModels, industries, partners, processSteps, reasons, services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CIS Lurano Technologies — Intelligence, Engineered." },
      {
        name: "description",
        content:
          "CIS Lurano Technologies builds web and mobile applications, integrates AI and delivers data analytics, cloud, automation and cybersecurity services for organisations in Ghana.",
      },
      { property: "og:title", content: "CIS Lurano Technologies — Intelligence, Engineered." },
      { property: "og:description", content: "Cognitive intelligent systems — software, AI and data solutions for organisations in Ghana." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/" }],
  }),
  component: OverviewPage,
});

const principles = [
  { title: "One team, start to finish", text: "The people who scope your project are the people who build and support it." },
  { title: "Clear milestones", text: "Agreed deliverables, regular demos and no surprises on scope or cost." },
  { title: "Support after launch", text: "We maintain what we build and train your team to run it with confidence." },
] as const;

type CardVariant = "wide" | "tall" | "compact" | "solid";

/**
 * Mixed card sizes for the services grid. On large screens this forms a 3 × 3 grid:
 *   [ wide        ][ tall ]
 *   [ compact ][ compact ][ tall ]
 *   [ solid   ][ wide         ]
 */
const cardLayout: { span: string; variant: CardVariant }[] = [
  { span: "sm:col-span-2 lg:col-span-2", variant: "wide" },
  { span: "lg:row-span-2", variant: "tall" },
  { span: "", variant: "compact" },
  { span: "", variant: "compact" },
  { span: "", variant: "solid" },
  { span: "sm:col-span-2 lg:col-span-2", variant: "wide" },
];

function ServiceCard({
  service,
  index,
  variant,
}: {
  service: (typeof services)[number];
  index: number;
  variant: CardVariant;
}) {
  const { slug, title, short, image, icon: Icon, deliverables } = service;
  const number = `0${index + 1}`;

  if (variant === "solid") {
    return (
      <Link
        to="/services"
        hash={slug}
        className="group hover-lift flex h-full flex-col justify-between rounded-lg bg-primary p-7 text-primary-foreground"
      >
        <div className="flex items-start justify-between">
          <Icon className="h-9 w-9" strokeWidth={1.5} />
          <span className="text-sm font-medium opacity-70">{number}</span>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">{title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed opacity-85">{short}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
            Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/services"
      hash={slug}
      className="group hover-lift relative isolate flex h-full flex-col justify-between overflow-hidden rounded-lg p-7 text-white"
    >
      <img
        src={image}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 transition-opacity duration-500",
          variant === "wide"
            ? "bg-gradient-to-r from-black/85 via-black/55 to-black/10"
            : "bg-gradient-to-t from-black/85 via-black/45 to-black/5",
        )}
      />

      <div className="flex items-start justify-between">
        <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
          {number}
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-slate-900 opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className={variant === "wide" ? "max-w-md" : undefined}>
        <h3 className={cn("font-semibold", variant === "compact" ? "text-xl" : "text-2xl md:text-3xl")}>{title}</h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-white/85">{short}</p>

        {variant === "wide" && (
          <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
            {deliverables.slice(0, 3).map((item) => (
              <li key={item} className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                {item}
              </li>
            ))}
          </ul>
        )}

        {variant === "tall" && (
          <ul className="mt-6 hidden space-y-2 border-t border-white/20 pt-5 text-sm lg:block">
            {deliverables.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0" /> {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}

function OverviewPage() {
  return (
    <>
      {/* Hero — photograph faded behind the text */}
      <section className="dark relative isolate overflow-hidden bg-background text-foreground">
        <img src={heroImage} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full animate-settle object-cover" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/30"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />

        <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pb-20 md:pt-20 lg:px-8">
          <p className="animate-rise text-sm font-semibold uppercase tracking-[0.14em] text-primary">{company.descriptor}</p>
          <h1 className="mt-5 max-w-3xl animate-rise text-5xl [animation-delay:80ms] font-semibold leading-[1.02] sm:text-6xl lg:text-[5.5rem]">
            {company.motto}
          </h1>
          <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-muted-foreground [animation-delay:160ms] md:text-xl">
            We build web and mobile applications, integrate AI into everyday workflows and turn data into clear
            decisions — for schools, businesses and organisations across Ghana.
          </p>
          <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
            <Link to="/contact" className="btn-primary">
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/services" className="btn-outline bg-background/60 backdrop-blur-sm">
              Our services
            </Link>
          </div>

          <div className="mt-16 grid max-w-4xl animate-rise gap-8 [animation-delay:340ms] sm:grid-cols-3 md:mt-24">
            {principles.map((item) => (
              <div key={item.title} className="border-t border-foreground/30 pt-5">
                <h2 className="text-base font-semibold">{item.title}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section aria-label="Organisations we have worked with" className="border-y border-border bg-secondary/50">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-sm text-muted-foreground">Organisations we've worked with</p>
          <ul className="flex flex-wrap items-center gap-x-12 gap-y-3">
            {partners.map((partner) => (
              <li key={partner.name}>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display text-lg font-semibold tracking-tight text-foreground/70 transition-colors hover:text-foreground"
                >
                  {partner.logo ? <img src={partner.logo} alt={partner.name} className="h-8 w-auto" /> : partner.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="What we do" title="Six services, one team responsible for the result." />
          <div className="lg:justify-self-end">
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              Most projects draw on more than one discipline. We bring them together so you don't have to manage
              several suppliers.
            </p>
            <Link to="/services" className="link-arrow mt-5">
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* On phones and tablets a sticky bar follows the cards as you scroll. */}
        <ServiceNav idPrefix="home-" className="-mx-6 mt-12 lg:hidden" />

        <div className="mt-8 grid auto-rows-[19rem] gap-5 sm:grid-cols-2 lg:mt-14 lg:auto-rows-[20rem] lg:grid-cols-3">
          {services.map((service, index) => {
            const variant = cardLayout[index]?.variant ?? "compact";
            return (
              <Reveal
                key={service.slug}
                id={`home-${service.slug}`}
                delay={(index % 3) * 110}
                className={cn("h-full", cardLayout[index]?.span)}
              >
                <ServiceCard service={service} index={index} variant={variant} />
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Why us */}
      <Section tone="muted">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <img
            src={teamImage}
            alt="Members of the CIS Lurano team in a project discussion"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-lg object-cover lg:aspect-auto lg:h-full"
          />
          <div>
            <SectionHeading
              eyebrow="Why work with us"
              title="We care about the outcome, not just the code."
              description="Good software comes from understanding how an organisation actually works. That's where every project starts."
            />
            <ol className="mt-12 divide-y divide-border border-y border-border">
              {reasons.map((reason, index) => (
                <li key={reason.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-7">
                  <span className="text-sm font-medium text-muted-foreground">0{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{reason.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{reason.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/about" className="link-arrow mt-8">
              About our company <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Industries */}
      <Section>
        <SectionHeading
          eyebrow="Industries"
          title="Who we work with."
          description="Every sector has its own pressures and regulations. These are the areas we build for."
        />
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ title, text }) => (
            <div key={title} className="border-t border-border pt-6">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Engagement models */}
      <Section tone="muted">
        <SectionHeading
          eyebrow="How to work with us"
          title="Choose the arrangement that suits you."
          description="Some clients need a single product delivered. Others want a long-term partner. We offer both."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">
          {engagementModels.map(({ title, text, points }) => (
            <div key={title} className="flex flex-col bg-background p-8 md:p-10">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
              <ul className="mt-8 space-y-3 border-t border-border pt-6 text-[0.95rem]">
                {points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-foreground" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="Our process" title="Four stages, with you involved at every one." />
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:justify-self-end">
            You'll always know what we're working on, why, and what happens next.
          </p>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-foreground pt-6">
              <span className="text-sm font-medium text-muted-foreground">Stage {index + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand />
    </>
  );
}
