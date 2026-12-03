import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useState } from "react";

import heroImage from "@/assets/workspace.jpg";
import { PageHero } from "@/components/page-hero";
import { CtaBand, Reveal, SectionHeading } from "@/components/sections";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — CIS Lurano Technologies" },
      {
        name: "description",
        content:
          "Web and mobile development, AI integration, data analytics, cloud infrastructure, intelligent automation and cybersecurity from CIS Lurano Technologies.",
      },
      { property: "og:title", content: "Our Services — CIS Lurano Technologies" },
      { property: "og:description", content: "Six connected technology practices, from early ideas to reliable systems in production." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/services" }],
  }),
  component: ServicesPage,
});

const faqs = [
  {
    q: "How do we get started?",
    a: "Send us a message or give us a call. We'll arrange a short conversation to understand your goals, then share a clear proposal with scope, timeline and cost.",
  },
  {
    q: "I'm not sure which service I need. Can you help?",
    a: "Absolutely. Start with the problem you want to solve, not the technology. We'll recommend the simplest approach that gets you there.",
  },
  {
    q: "Do you work with small businesses and schools as well as large organisations?",
    a: "Yes. We work with organisations of all sizes and shape each engagement around your budget and priorities.",
  },
  {
    q: "What happens after launch?",
    a: "We stay with you. We offer ongoing support, maintenance and improvements, and we train your team so you can confidently own what we build.",
  },
] as const;

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="The right expertise for the whole system."
        description="A comprehensive suite of solutions designed around your unique needs. Our practices work together, with one team responsible for the outcome."
        image={heroImage}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            Discuss your project <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#faq"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
          >
            Read the FAQ
          </a>
        </div>
      </PageHero>

      <ServiceNav />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="space-y-24">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                    <img
                      src={service.image}
                      alt={service.alt}
                      className="h-full w-full object-cover"
                      loading={index > 1 ? "lazy" : "eager"}
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-slate-950/70 px-3 py-1 font-display text-xs font-semibold text-white backdrop-blur">
                      0{index + 1}
                    </span>
                  </div>
                </Reveal>
                <Reveal delay={100}>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 text-3xl font-bold md:text-4xl">{service.title}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{service.text}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {service.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex items-center gap-3 text-sm font-medium">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    search={{ service: service.title }}
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                  >
                    Enquire about {service.title} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section id="faq" className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked questions."
            description="Can't find what you're looking for? Get in touch and we'll be happy to help."
          />
          <Accordion type="single" collapsible defaultValue="item-0" className="rounded-2xl border border-border bg-card px-6">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={`item-${index}`} className="last:border-b-0">
                <AccordionTrigger className="py-5 font-display text-base font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" text="Start with the problem, not the technology. We'll help you identify the right approach." />
    </>
  );
}

/** Sticky in-page navigation that highlights the service currently in view. */
function ServiceNav() {
  const [active, setActive] = useState<string>(services[0]?.slug ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        const first = visible[0];
        if (first) setActive(first.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    services.forEach(({ slug }) => {
      const node = document.getElementById(slug);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Jump to a service"
      className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur-xl"
    >
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 py-3 [scrollbar-width:none]">
        {services.map(({ slug, title, icon: Icon }) => (
          <li key={slug} className="shrink-0">
            <a
              href={`#${slug}`}
              aria-current={active === slug ? "true" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active === slug
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" /> {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
