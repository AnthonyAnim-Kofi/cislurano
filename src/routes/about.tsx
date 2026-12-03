import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, Lightbulb } from "lucide-react";

import heroImage from "@/assets/office-lounge.jpg";
import missionImage from "@/assets/workspace.jpg";
import processImage from "@/assets/meeting.jpg";
import ctaImage from "@/assets/reception.jpg";
import { PageHero } from "@/components/page-hero";
import { CtaBand, Reveal, SectionHeading } from "@/components/sections";
import { processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — CIS Lurano Technologies" },
      {
        name: "description",
        content:
          "Meet CIS Lurano Technologies, a people-centred digital engineering team in Ghana building thoughtful web, mobile, AI and data solutions.",
      },
      { property: "og:title", content: "About Us — CIS Lurano Technologies" },
      { property: "og:description", content: "A dynamic team of visionaries and problem solvers turning ideas into digital realities." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/about" }],
  }),
  component: AboutPage,
});

const missionPoints = [
  "We are a dynamic team of visionaries, tech enthusiasts and creative minds united by a shared commitment to turning ideas into digital realities.",
  "Our identity is rooted in a culture of innovation, where every challenge is an opportunity to push boundaries, craft solutions and leave a lasting impact.",
  "At our core, we are problem solvers, storytellers and architects of exceptional digital experiences, dedicated to helping organisations and individuals thrive.",
] as const;

const values = [
  { icon: Lightbulb, title: "Stay curious", text: "We ask the extra question, challenge assumptions and keep learning as technology changes." },
  { icon: Compass, title: "Build with care", text: "We pay attention to the details others miss, from accessibility to long-term maintenance." },
  { icon: HeartHandshake, title: "Grow together", text: "We share knowledge openly and leave your team stronger than we found it." },
] as const;

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Different minds. Shared standards. Useful technology."
        description="Welcome to CIS Lurano Technologies. With services across software engineering, AI and data, we help organisations unleash their full potential."
        image={heroImage}
      />

      {/* Mission */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <img
            src={missionImage}
            alt="CIS Lurano engineers working together on software"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </Reveal>
        <div>
          <SectionHeading eyebrow="Our mission" title="Step into the heart of our mission." />
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Technology should make work feel simpler, not more complicated. We listen before we recommend, explain trade-offs
            in plain language and design for the realities of your team.
          </p>
          <ul className="mt-8 space-y-5">
            {missionPoints.map((point, index) => (
              <Reveal as="li" key={point} delay={index * 90} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="leading-relaxed">{point}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Commitment quote */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-circuit opacity-50" />
        <div aria-hidden className="absolute -right-32 top-0 -z-10 h-96 w-96 rounded-full bg-[oklch(0.55_0.2_255/0.3)] blur-3xl" />
        <Reveal className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
          <p className="font-display text-7xl leading-none text-[oklch(0.82_0.14_210)]" aria-hidden>
            &ldquo;
          </p>
          <blockquote className="mt-2 font-display text-2xl font-semibold leading-snug md:text-4xl">
            Our commitment to you goes beyond code. It's about building{" "}
            <span className="text-gradient">lasting partnerships</span> that help your organisation reach new heights.
          </blockquote>
          <p className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-white/60">The CIS Lurano team</p>
        </Reveal>
      </section>

      {/* Values */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <SectionHeading eyebrow="How we show up" title="Three values we put into practice." align="center" />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, index) => (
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

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Our working process"
              title="Clear steps. No mystery."
              description="Every engagement is different, but our commitment to communication stays the same: regular updates, honest advice and visible progress."
            />
            <img
              src={processImage}
              alt="A collaborative project planning session"
              loading="lazy"
              className="mt-10 aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
          <ol className="relative space-y-4 before:absolute before:bottom-8 before:left-[1.4rem] before:top-8 before:w-px before:bg-border">
            {processSteps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 90} className="relative flex gap-6 rounded-2xl p-2">
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <div className="flex-1 rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            ))}
            <li className="pl-[4.25rem] pt-4">
              <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                See what we can build for you <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          </ol>
        </div>
      </section>

      <CtaBand title="Come build something useful with us." image={ctaImage} />
    </>
  );
}
