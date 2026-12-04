import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroImage from "@/assets/workspace.jpg";
import { PageHero } from "@/components/page-hero";
import { CtaBand, Section, SectionHeading } from "@/components/sections";
import { ServiceNav } from "@/components/service-nav";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { services } from "@/lib/site-data";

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
      { property: "og:description", content: "Six services, one team responsible for the result." },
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
    a: "Yes. Start with the problem you want to solve, not the technology. We'll recommend the simplest approach that gets you there.",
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
        title="Six services, one team responsible for the result."
        description="From a first website to an AI-assisted workflow, we cover the full journey — strategy, design, engineering and long-term support."
        image={heroImage}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            Discuss your project
          </Link>
          <a href="#faq" className="btn-outline">
            Common questions
          </a>
        </div>
      </PageHero>

      <ServiceNav />

      <section className="mx-auto max-w-[88rem] px-6 lg:px-8">
        {services.map((service, index) => (
          <article
            key={service.slug}
            id={service.slug}
            className="grid gap-10 border-b border-border py-20 last:border-b-0 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-20"
          >
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <img
                src={service.image}
                alt={service.alt}
                className="aspect-[4/3] w-full rounded-lg object-cover"
                loading={index > 0 ? "lazy" : "eager"}
              />
            </div>
            <div>
              <span className="text-sm font-medium text-muted-foreground">0{index + 1}</span>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{service.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{service.text}</p>
              <h3 className="mt-10 text-sm font-semibold">What's included</h3>
              <ul className="mt-4 grid gap-x-8 border-t border-border sm:grid-cols-2">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable} className="border-b border-border py-3 text-[0.95rem]">
                    {deliverable}
                  </li>
                ))}
              </ul>
              <Link to="/contact" search={{ service: service.title }} className="link-arrow mt-8">
                Enquire about {service.title} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <Section tone="muted" id="faq">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked questions."
            description="Can't find the answer you're looking for? Get in touch and we'll be glad to help."
          />
          <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-border">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="py-6 text-left font-display text-lg font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <div className="pt-24 md:pt-32">
        <CtaBand
          title="Not sure which service you need?"
          text="Start with the problem, not the technology. We'll help you work out the right approach."
        />
      </div>
    </>
  );
}
