import { createFileRoute } from "@tanstack/react-router";

import { CtaBand, ImageSlot, Reveal } from "@/components/sections";
import logoDark from "@/assets/logo-dark.jpg";
import { capabilities, company, founder, work } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CIS Lurano Technologies — Built in Accra. Used every day." },
      {
        name: "description",
        content:
          "CIS LURANO Technologies builds software people rely on: school systems, business tools, web and mobile apps, and AI features. Based in Accra, Ghana.",
      },
      {
        property: "og:title",
        content: "CIS Lurano Technologies — Built in Accra. Used every day.",
      },
      {
        property: "og:description",
        content:
          "School systems, business tools, web and mobile apps, and AI features — built in Accra.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Hero — cyan statement panel beside a navy panel carrying the logo */}
      <section className="grid md:grid-cols-2">
        <div className="bg-brand px-6 py-16 text-ink md:py-24 lg:pl-[max(2rem,calc((100vw_-_88rem)/2_+_2rem))] lg:pr-12">
          <h1 className="animate-rise text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-[4.75rem]">
            Built in Accra.
            <br />
            Used every day.
          </h1>
          <p className="mt-6 max-w-lg animate-rise text-xl leading-relaxed text-ink/90 [animation-delay:100ms]">
            CIS LURANO Technologies builds software people rely on: school systems, business tools,
            web and mobile apps, and AI features.
          </p>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex animate-rise items-center rounded-sm bg-ink px-6 py-3.5 text-base font-bold text-white shadow-[0_2px_0_rgb(0_0_0/0.25)] transition-colors [animation-delay:180ms] hover:bg-ink/85"
          >
            Talk to us on WhatsApp
          </a>
        </div>

        {/* Logo fills the whole navy half; its own dark backdrop becomes the panel. */}
        <div className="relative aspect-square overflow-hidden bg-[#06111b] md:aspect-auto md:min-h-[36rem]">
          <img
            src={logoDark}
            alt={`${company.name} logo: ${company.motto}`}
            width={1080}
            height={1080}
            className="absolute inset-0 h-full w-full animate-settle object-cover"
          />
        </div>
      </section>

      <div className="mx-auto max-w-[88rem] px-6 lg:px-8">
        {/* Our work */}
        <Reveal as="div" className="py-16 md:py-20">
          <section id="work" aria-labelledby="work-title">
            <p className="eyebrow">Our work</p>
            <h2 id="work-title" className="mt-2 text-3xl font-bold md:text-5xl">
              Systems that are live and in use
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              We start with what we have shipped. Each one is a real client, running today.
            </p>

            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {work.map((item) => {
                const body = (
                  <>
                    <ImageSlot
                      image={item.image}
                      alt={`${item.name} screenshot`}
                      label={`${item.name} screenshot`}
                      className="aspect-[4/3] w-full rounded-sm transition-transform duration-300 group-hover:-translate-y-1"
                    />
                    <h3 className="mt-4 font-sans text-xl font-bold tracking-normal">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-base text-muted-foreground">{item.line}</p>
                  </>
                );
                return (
                  <li key={item.name}>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer" className="group block">
                        {body}
                      </a>
                    ) : (
                      <div className="group">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </Reveal>

        {/* What we build */}
        <Reveal as="div" className="pb-16 md:pb-20">
          <section id="build" aria-labelledby="build-title">
            <p className="eyebrow">What we build</p>
            <h2 id="build-title" className="mt-2 text-3xl font-bold md:text-5xl">
              Four things we do well
            </h2>

            <div className="mt-6 grid border-t-2 border-foreground sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((item, index) => (
                <div
                  key={item.title}
                  className={
                    "py-6 sm:px-5 " +
                    (index > 0 ? "border-t border-border sm:border-t-0 " : "") +
                    (index % 2 === 1 ? "sm:border-l sm:border-border " : "sm:pl-0 ") +
                    (index === 2 ? "lg:border-l lg:pl-5 " : "")
                  }
                >
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Who we are */}
        <Reveal as="div" className="pb-16 md:pb-24">
          <section aria-labelledby="who-title">
            <p id="who-title" className="eyebrow">
              Who we are
            </p>
            <div className="mt-6 grid items-center gap-10 md:grid-cols-[minmax(0,19rem)_1fr] md:gap-14">
              <ImageSlot
                image={founder.image}
                alt={`${founder.name}, ${founder.title}`}
                label="Founder photo"
                className="aspect-[9/10] w-full max-w-xs rounded-sm"
              />
              <figure>
                <blockquote className="font-display text-2xl leading-snug md:text-[2rem]">
                  “{founder.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  {founder.name}, {founder.title}, {company.name}. Started {founder.started}.
                </figcaption>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  We are a small team that writes the code ourselves. You talk to the people
                  building it, from the first call to the support after launch.
                </p>
              </figure>
            </div>
          </section>
        </Reveal>
      </div>

      <CtaBand />
    </>
  );
}
