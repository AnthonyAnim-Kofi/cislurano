import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BrainCircuit, Check, CheckCircle2, ShieldCheck, Smartphone } from "lucide-react";

import heroImage from "@/assets/collaboration-studio.jpg";
import teamImage from "@/assets/team-lounge.jpg";
import { CtaBand, Reveal, SectionHeading } from "@/components/sections";
import { ServiceNav } from "@/components/service-nav";
import { engagementModels, industries, partners, processSteps, reasons, services, technologies } from "@/lib/site-data";
import { cn } from "@/lib/utils";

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

// Bento layout: column spans for the six service cards on large screens.
const bentoSpans = ["lg:col-span-2", "", "", "lg:col-span-2", "", "lg:col-span-2"];

function OverviewPage() {
  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section aria-label="Organisations we work with" className="border-b border-border bg-secondary/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-9 md:flex-row md:justify-between">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Trusted by organisations across Ghana
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {partners.map((partner) => (
              <li key={partner.name}>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display text-lg font-semibold tracking-tight text-muted-foreground transition-colors hover:text-foreground"
                >
                  {partner.logo ? (
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="h-8 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                    />
                  ) : (
                    partner.name
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services bento */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What we do"
            title="Connected expertise, one accountable team."
            description="Specialised services that work together — so you get one partner from strategy to support."
          />
          <Link to="/services" className="btn-outline">
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {/* On phones and tablets a sticky bar follows the cards as you scroll. */}
        <ServiceNav idPrefix="home-" className="-mx-6 mt-10 lg:hidden" />
        <div className="mt-8 grid auto-rows-[22rem] gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {services.map(({ slug, title, short, icon: Icon, image }, index) => (
            <Reveal
              key={slug}
              id={`home-${slug}`}
              delay={(index % 3) * 90}
              className={cn("h-full", bentoSpans[index])}
            >
              <Link
                to="/services"
                hash={slug}
                className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-2xl bg-slate-950 p-7 text-white"
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover brightness-110 saturate-110 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent" />
                <span className="absolute left-7 top-7 grid h-12 w-12 place-items-center rounded-xl border border-white/20 bg-slate-950/40 backdrop-blur-md">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="absolute right-7 top-7 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-slate-950/40 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <h3 className="text-2xl font-bold [text-shadow:0_2px_12px_rgb(0_0_0/0.5)]">{title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">{short}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 lg:grid-cols-2">
          <Reveal className="relative">
            <img
              src={teamImage}
              alt="The CIS Lurano team in a relaxed project discussion"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[4/5]"
            />
            <div className="glass absolute -bottom-6 left-6 right-6 rounded-xl p-5 shadow-xl sm:left-auto sm:right-6 sm:w-72">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold">Beyond code</p>
                  <p className="text-xs text-muted-foreground">Lasting partnerships, not one-off projects.</p>
                </div>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why choose us" title="Redefining the software experience." />
            <ul className="mt-10 space-y-8">
              {reasons.map((reason, index) => (
                <Reveal as="li" key={reason.title} delay={index * 100} className="flex gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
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

      {/* Industries */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHeading
          eyebrow="Industries"
          title="Solutions shaped around your sector."
          description="Every industry has its own rhythms and regulations. We bring the right patterns to yours."
          align="center"
        />
        <Reveal className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group bg-card p-8 transition-colors hover:bg-secondary">
              <Icon className="h-7 w-7 text-primary transition-transform duration-300 group-hover:-translate-y-1" />
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Engagement models */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-circuit opacity-50" />
        <div aria-hidden className="absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-[oklch(0.55_0.2_255/0.3)] blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 py-28">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[oklch(0.82_0.14_210)]">
              <span className="h-px w-6 bg-current" aria-hidden /> Ways to work with us
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">Flexible engagement, built around you.</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/70">
              Whether you need a single product delivered or a long-term technology partner, choose the model that fits.
            </p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {engagementModels.map(({ icon: Icon, title, text, points }, index) => (
              <Reveal
                key={title}
                delay={index * 100}
                className={cn(
                  "flex flex-col rounded-2xl border p-8",
                  index === 1 ? "border-transparent bg-brand shadow-glow" : "border-white/10 bg-white/[0.04] backdrop-blur",
                )}
              >
                <Icon className="h-7 w-7" />
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className={cn("mt-3 leading-relaxed", index === 1 ? "text-white/90" : "text-white/65")}>{text}</p>
                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-6">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-sm">
                      <Check className="h-4 w-4 shrink-0" /> {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <Link
            to="/contact"
            className="mt-12 inline-flex items-center gap-2 font-semibold text-[oklch(0.82_0.14_210)] hover:underline"
          >
            Not sure which fits? Let's talk <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHeading
          eyebrow="How we work"
          title="A simple, transparent process."
          description="You always know what we're building, why it matters and what comes next."
          align="center"
        />
        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gradient-to-r from-primary/10 via-primary/50 to-primary/10 lg:block"
          />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 90} className="text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-primary/30 bg-background font-display text-sm font-bold text-primary shadow-glow">
                  0{index + 1}
                </span>
                <h3 className="mt-6 text-lg font-bold">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Technology marquee */}
      <section aria-label="Technologies we work with" className="border-y border-border bg-secondary/30 py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Technologies we work with
        </p>
        <div className="group relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
            {[...technologies, ...technologies].map((tech, index) => (
              <li
                key={`${tech}-${index}`}
                aria-hidden={index >= technologies.length}
                className="rounded-full border border-border bg-card px-5 py-2.5 font-display text-sm font-semibold text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <img src={heroImage} alt="" aria-hidden className="absolute inset-0 -z-30 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-950 via-slate-950/90 to-[oklch(0.25_0.1_262/0.9)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-circuit" />
      <div aria-hidden className="absolute -right-40 top-0 -z-10 h-[36rem] w-[36rem] rounded-full bg-[oklch(0.55_0.2_255/0.35)] blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-[oklch(0.78_0.15_215/0.18)] blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-16 md:pt-24 lg:grid-cols-[1.15fr_1fr] lg:pb-32">
        <div>
          <p className="inline-flex animate-rise items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/85 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(0.82_0.14_210)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(0.82_0.14_210)]" />
            </span>
            Software · AI · Data — Accra, Ghana
          </p>
          <h1 className="mt-8 animate-rise text-5xl font-bold leading-[1.02] tracking-tight [animation-delay:100ms] sm:text-6xl xl:text-7xl">
            Unlocking tech-driven <span className="text-gradient">potential.</span>
          </h1>
          <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-white/75 [animation-delay:200ms] md:text-xl">
            We design and build web, mobile, AI and data solutions around real people and measurable outcomes — so your
            organisation can do more with less effort.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:300ms]">
            <Link to="/contact" className="btn-primary">
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
            >
              Explore our services
            </Link>
          </div>

          <dl className="mt-16 grid max-w-xl animate-rise grid-cols-3 gap-6 border-t border-white/10 pt-8 [animation-delay:400ms]">
            {highlights.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-display text-3xl font-bold md:text-4xl">{item.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-white/60 md:text-sm">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div className="relative hidden animate-rise [animation-delay:250ms] lg:block">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50">
            <img src={heroImage} alt="CIS Lurano engineers collaborating in the studio" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          </div>

          <Link
            to="/services"
            hash="artificial-intelligence"
            className="absolute -left-10 top-12 w-60 animate-float rounded-2xl border border-white/15 bg-slate-900/70 p-4 shadow-xl backdrop-blur-xl transition-colors hover:border-white/30"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand">
                <BrainCircuit className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">AI Integration</p>
                <p className="text-xs text-white/60">Automate · Predict · Personalise</p>
              </div>
            </div>
            <div className="mt-4 flex h-10 items-end gap-1.5" aria-hidden>
              {[40, 65, 50, 80, 60, 95, 75].map((height, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-[oklch(0.55_0.2_255)] to-[oklch(0.82_0.14_210)]"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </Link>

          <Link
            to="/services"
            hash="web-mobile-development"
            className="absolute -right-6 bottom-28 w-56 animate-float rounded-2xl border border-white/15 bg-slate-900/70 p-4 shadow-xl backdrop-blur-xl transition-colors [animation-delay:-3s] hover:border-white/30"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">
                <Smartphone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Web & Mobile</p>
                <p className="text-xs text-white/60">iOS · Android · Web</p>
              </div>
            </div>
          </Link>

          <Link
            to="/services"
            hash="cybersecurity"
            className="absolute -bottom-5 left-10 flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/80 px-4 py-2.5 text-sm font-medium shadow-xl backdrop-blur-xl transition-colors hover:border-white/30"
          >
            <ShieldCheck className="h-4 w-4 text-[oklch(0.82_0.14_210)]" /> Secure by design
          </Link>
        </div>
      </div>
    </section>
  );
}
