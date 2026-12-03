import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { processSteps } from "@/lib/site-data";
import lounge from "@/assets/office-lounge.jpg";
import meeting from "@/assets/meeting.jpg";
import reception from "@/assets/reception.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — CIS Lurano Technologies" },
      { name: "description", content: "Meet CIS Lurano Technologies, a people-centred digital engineering company in Accra building thoughtful AI, software and automation systems." },
      { property: "og:title", content: "About Us — CIS Lurano Technologies" },
      { property: "og:description", content: "Different minds, practical thinking and technology built around real people." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Different minds. Shared standards. Useful technology."
        description="CIS Lurano Technologies is a digital engineering company building cognitive, intelligent systems for a better world. We care as much about how we work with people as we do about the systems we deliver."
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-primary">Why we exist</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Technology should make work feel simpler, not more complicated.</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              We started CIS Lurano with a straightforward belief: the best technical solution is the one people can understand, trust and use with confidence.
            </p>
            <p>
              That means listening before recommending, explaining trade-offs in plain language and designing for the realities of your team. We bring together engineering discipline and human judgement to create systems that last.
            </p>
          </div>
        </div>
        <img src={lounge} alt="The welcoming CIS Lurano office lounge" className="aspect-[4/3] w-full rounded-xl border border-border object-cover" />
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold text-primary">How we show up</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Three values we put into practice.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { number: "01", title: "Stay curious", text: "We ask the extra question, challenge assumptions and keep learning as technology changes." },
              { number: "02", title: "Build with care", text: "We pay attention to the details others may miss, from accessibility to long-term maintenance." },
              { number: "03", title: "Grow together", text: "We share knowledge openly and leave your team stronger than we found it." },
            ].map((value) => (
              <article key={value.title} className="border-t-2 border-primary pt-6">
                <span className="font-display text-sm text-muted-foreground">{value.number}</span>
                <h3 className="mt-5 text-2xl font-bold">{value.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold text-primary">Our working process</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Clear steps. No mystery.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Every engagement is different, but our commitment to communication stays the same. You get regular updates, honest advice and visible progress.
            </p>
            <img src={meeting} alt="A collaborative project planning session" className="mt-8 aspect-[4/3] w-full rounded-xl border border-border object-cover" />
          </div>
          <ol className="border-t border-border">
            {processSteps.map((step, index) => (
              <li key={step.title} className="grid gap-4 border-b border-border py-7 sm:grid-cols-[3rem_1fr]">
                <span className="font-display text-sm font-semibold text-primary">0{index + 1}</span>
                <div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-xl border border-border">
          <img src={reception} alt="CIS Lurano Technologies reception" className="h-80 w-full object-cover" />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-background via-background/50 to-transparent p-8">
            <div>
              <h2 className="text-3xl font-bold">Come build something useful with us.</h2>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">
                Meet the team <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
