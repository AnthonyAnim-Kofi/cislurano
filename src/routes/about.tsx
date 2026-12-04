import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroImage from "@/assets/office-lounge.jpg";
import missionImage from "@/assets/workspace.jpg";
import processImage from "@/assets/meeting.jpg";
import { PageHero } from "@/components/page-hero";
import { CtaBand, Section, SectionHeading } from "@/components/sections";
import { processSteps } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — CIS Lurano Technologies" },
      {
        name: "description",
        content:
          "Meet CIS Lurano Technologies, a software engineering company in Accra building web, mobile, AI and data solutions for organisations in Ghana.",
      },
      { property: "og:title", content: "About Us — CIS Lurano Technologies" },
      { property: "og:description", content: "A team of engineers, designers and problem solvers turning ideas into dependable software." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/about" }],
  }),
  component: AboutPage,
});

const values = [
  { title: "Stay curious", text: "We ask the extra question, challenge assumptions and keep learning as technology changes." },
  { title: "Build with care", text: "We pay attention to the details others miss, from accessibility to long-term maintenance." },
  { title: "Grow together", text: "We share what we know openly and leave your team stronger than we found it." },
] as const;

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A software company built around the people we work with."
        description="CIS Lurano Technologies helps organisations make better use of technology — through web and mobile development, AI integration and data analytics."
        image={heroImage}
      />

      {/* Mission */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <SectionHeading eyebrow="Our mission" title="Turning ideas into software people rely on." />
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              We are a team of engineers, designers and analysts united by a simple commitment: to turn good ideas into
              digital products that work well and last.
            </p>
            <p>
              We treat every challenge as an opportunity to find a better way of doing things. That means listening
              before we recommend, explaining trade-offs in plain language and designing for the realities of your team.
            </p>
            <p>
              At our core, we are problem solvers. Our job is to help organisations and individuals do their best work
              — and to make technology feel simpler, not more complicated.
            </p>
          </div>
        </div>
      </Section>

      {/* Image + quote */}
      <section className="mx-auto max-w-[88rem] px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
          <img
            src={missionImage}
            alt="CIS Lurano engineers working together on software"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-lg object-cover"
          />
          <figure className="border-l-2 border-primary pl-8">
            <blockquote className="font-display text-2xl font-medium leading-snug md:text-3xl">
              “Our commitment to clients goes beyond code. It's about building partnerships that last well after
              launch.”
            </blockquote>
            <figcaption className="mt-6 text-sm text-muted-foreground">The CIS Lurano team</figcaption>
          </figure>
        </div>
      </section>

      {/* Values */}
      <Section>
        <SectionHeading eyebrow="Our values" title="What we hold ourselves to." />
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {values.map((value, index) => (
            <div key={value.title} className="border-t border-border pt-6">
              <span className="text-sm font-medium text-muted-foreground">0{index + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{value.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{value.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section tone="muted">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="How we work"
              title="Clear steps, regular updates."
              description="Every engagement is different, but our approach to communication stays the same: honest advice and visible progress."
            />
            <img
              src={processImage}
              alt="A project planning session"
              loading="lazy"
              className="mt-10 aspect-[4/3] w-full rounded-lg object-cover"
            />
          </div>
          <div>
            <ol className="divide-y divide-border border-y border-border">
              {processSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 py-8">
                  <span className="font-display text-2xl font-semibold text-muted-foreground/60">{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/services" className="link-arrow mt-8">
              See our services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      <div className="pt-24 md:pt-32">
        <CtaBand title="Let's build something useful together." />
      </div>
    </>
  );
}
