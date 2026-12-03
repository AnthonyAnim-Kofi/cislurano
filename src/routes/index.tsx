import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/site-layout";
import { services } from "@/lib/site-data";
import team from "@/assets/team-lounge.jpg";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CIS Lurano Technologies — Intelligence, Engineered" },
      { name: "description", content: "Explore CIS Lurano Technologies: practical AI, software, cloud, automation, data and cybersecurity engineering in Accra, Ghana." },
      { property: "og:title", content: "CIS Lurano Technologies — Intelligence, Engineered" },
      { property: "og:description", content: "Practical technology, thoughtfully engineered for organisations ready to work better." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/" }],
  }),
  component: OverviewPage,
});

const pageLinks = [
  { to: "/about", number: "01", title: "About Us", text: "Meet the people and principles behind our work." },
  { to: "/services", number: "02", title: "Our Services", text: "Explore six connected technology practices." },
  { to: "/partners", number: "03", title: "Our Partners", text: "See how we approach lasting collaborations." },
  { to: "/contact", number: "04", title: "Contact Us", text: "Tell us what you would like to build or improve." },
] as const;

function OverviewPage() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const observer = new MutationObserver(() => setDark(document.documentElement.classList.contains("dark")));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Digital engineering studio · Accra, Ghana</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Technology that earns its place in your business.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              We design and build AI, software and automation systems around real people, real operations and measurable outcomes.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90">
                Start a project <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center rounded-lg border border-border px-6 py-3.5 font-semibold transition-colors hover:bg-secondary">
                Explore our services
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-border bg-logo-bg p-6">
            <Logo dark={dark} className="w-full" />
          </div>
        </div>
      </section>

      <section aria-labelledby="explore-title" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">A quick look around</p>
          <h2 id="explore-title" className="mt-3 text-3xl font-bold md:text-4xl">Everything starts with understanding your needs.</h2>
        </div>
        <div className="mt-10 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {pageLinks.map((item) => (
            <Link key={item.to} to={item.to} className="group flex min-h-56 flex-col border-b border-r border-border p-6 transition-colors hover:bg-secondary/60">
              <span className="font-display text-sm text-muted-foreground">{item.number}</span>
              <h3 className="mt-10 text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              <ArrowRight className="mt-auto h-5 w-5 pt-1 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-semibold text-primary">What we do</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Connected expertise, one accountable team.</h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              View all six services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <Link key={service.title} to="/services" className="group overflow-hidden rounded-xl border border-border bg-card">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={service.image} alt={service.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <img src={team} alt="The CIS Lurano team spending time together" className="aspect-[4/3] w-full rounded-xl border border-border object-cover" />
        <div>
          <p className="text-sm font-semibold text-primary">People first</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Good technology begins with a good working relationship.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            We are a curious, practical team that values clear communication. You will always know what we are building, why it matters and what comes next.
          </p>
          <Link to="/about" className="mt-7 inline-flex items-center gap-2 font-semibold text-primary">
            More about our team <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-8 rounded-xl bg-primary p-8 text-primary-foreground md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <p className="text-sm font-semibold opacity-80">Have something in mind?</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Let’s talk it through.</h2>
            <p className="mt-4 max-w-xl opacity-85">Bring us a defined brief or an early idea. We will help you work out a sensible next step.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-background px-6 py-3.5 font-semibold text-foreground">
            Contact us <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
