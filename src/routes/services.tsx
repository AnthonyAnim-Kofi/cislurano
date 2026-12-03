import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — CIS Lurano Technologies" },
      { name: "description", content: "Explore AI, software engineering, cloud infrastructure, intelligent automation, data analytics and cybersecurity services from CIS Lurano Technologies." },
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

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="The right expertise for the whole system."
        description="You do not need to assemble several suppliers to move from idea to working technology. Our six practices work together, with one team responsible for the outcome."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="space-y-16">
          {services.map((service, index) => (
            <article key={service.title} className="grid items-center gap-8 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2 lg:gap-14">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-border">
                  <img src={service.image} alt={service.alt} className="h-full w-full object-cover" loading={index > 1 ? "lazy" : "eager"} />
                </div>
              </div>
              <div>
                <span className="font-display text-sm font-semibold text-primary">0{index + 1}</span>
                <h2 className="mt-4 text-3xl font-bold md:text-4xl">{service.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{service.text}</p>
                <ul className="mt-7 space-y-3">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-center gap-3 text-sm">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-secondary text-primary">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-6 py-14">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">Not sure which service you need?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">Start with the problem, not the technology. We will help you identify the right approach.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground">
            Discuss your project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
