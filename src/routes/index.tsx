import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

import heroImage from "@/assets/collaboration-studio.jpg";
import teamImage from "@/assets/team-lounge.jpg";
import { CtaBand, Reveal, SectionHeading } from "@/components/sections";
import { partners, processSteps, reasons, services } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CIS Lurano Technologies — Unlocking Tech-Driven Potential" },
      {
        name: "description",
        content:
          "CIS Lurano Technologies offers web and mobile development, AI integration, data analytics, cloud, automation and cybersecurity services in Ghana.",
      },
      { property: "og:title", content: "CIS Lurano Technologies — Unlocking Tech-Driven Potential" },
      { property: "og:description", content: "Practical technology, thoughtfully engineered for organisations ready to work better." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/" }],
  }),
  component: OverviewPage,
});

const highlights = [
  { value: "6", label: "Connected technology practices" },
  { value: "1", label: "Accountable team, idea to launch" },
  { value: "4", label: "Step process with clear milestones" },
] as const;

function OverviewPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <img src={heroImage} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <p className="inline-flex animate-rise items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/85 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.82_0.14_210)]" /> Software · AI · Data — Accra, Ghana
          </p>
          <h1 className="mt-7 max-w-3xl animate-rise text-5xl font-bold leading-[1.05] tracking-tight [animation-delay:100ms] md:text-7xl">
            Unlocking tech-driven <span className="text-gradient">potential.</span>
          </h1>
          <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-white/80 [animation-delay:200ms]">
            We design and build web, mobile, AI and data solutions around real people and measurable outcomes — so your
            organisation can do more with less effort.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:300ms]">
            <Link to="/contact" className="btn-primary">
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore our services
            </Link>
          </div>

          <dl className="mt-16 grid max-w-2xl animate-rise grid-cols-3 gap-6 border-t border-white/15 pt-8 [animation-delay:400ms]">
            {highlights.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-display text-3xl font-bold md:text-4xl">{item.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-white/65 md:text-sm">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Partners strip */}
      <section aria-label="Organisations we work with" className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between">
          <p className="shrink-0 text-sm font-medium text-muted-foreground">Trusted by organisations across Ghana</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {partners.map((partner) => (
              <li key={partner.name}>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display text-lg font-semibold text-muted-foreground/80 transition-colors hover:text-foreground"
                >
                  {partner.logo ? <img src={partner.logo} alt={partner.name} className="h-8 w-auto" /> : partner.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What we do"
            title="Connected expertise, one accountable team."
            description="Explore our specialised services and discover how we can help you achieve your goals with excellence."
          />
          <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            View all services <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ slug, title, short, icon: Icon }, index) => (
            <Reveal key={slug} delay={(index % 3) * 90}>
              <Link
                to="/services"
                hash={slug}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{short}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
          <Reveal className="relative">
            <img
              src={teamImage}
              alt="The CIS Lurano team in a relaxed project discussion"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl object-cover md:aspect-[4/3] lg:aspect-[4/5]"
            />
            <div className="glass absolute -bottom-6 left-6 right-6 rounded-xl p-5 sm:left-auto sm:right-6 sm:w-72">
              <p className="font-display text-sm font-semibold">Beyond code</p>
              <p className="mt-1 text-sm text-muted-foreground">We build lasting partnerships, not one-off projects.</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why choose us" title="Redefining the software experience." />
            <ul className="mt-10 space-y-8">
              {reasons.map((reason, index) => (
                <Reveal as="li" key={reason.title} delay={index * 100} className="flex gap-4">
                    <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <div>
                      <h3 className="text-lg font-bold">{reason.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{reason.text}</p>
                    </div>
                </Reveal>
              ))}
            </ul>
            <Link to="/about" className="btn-outline mt-10">
              More about us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          eyebrow="How we work"
          title="A simple, transparent process."
          description="You always know what we're building, why it matters and what comes next."
          align="center"
        />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 90} className="relative h-full rounded-2xl border border-border bg-card p-7">
                <span className="font-display text-4xl font-bold text-primary/25">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}
