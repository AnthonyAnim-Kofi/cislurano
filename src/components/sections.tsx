import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import ctaImage from "@/assets/meeting.jpg";
import { company } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/** Standard page section with consistent, generous vertical spacing. */
export function Section({
  children,
  className,
  tone = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted";
  id?: string;
}) {
  return (
    <section id={id} className={cn(tone === "muted" && "bg-secondary", className)}>
      <Reveal className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">{children}</Reveal>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-semibold leading-[1.15] md:text-[2.75rem]">
        {title}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}

/** Gentle fade-in as content scrolls into view. Respects reduced-motion preferences. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      id={id}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Closing call-to-action used at the bottom of every page. */
export function CtaBand({
  title = "Let's talk about your project.",
  text = "Whether you have a detailed brief or an early idea, we'll help you work out a sensible next step.",
  image = ctaImage,
}: {
  title?: string;
  text?: string;
  image?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 md:pb-32 lg:px-8">
      <div className="relative isolate grid gap-10 overflow-hidden rounded-lg bg-ink px-8 py-14 text-ink-foreground md:grid-cols-[1fr_auto] md:items-end md:px-14 md:py-16">
        <img src={image} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/75 to-black/45" />
        <div>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-ink-foreground/70">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-[0.9375rem] font-semibold text-slate-900 transition-colors hover:bg-white/90"
          >
            Contact us <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={company.phoneHref}
            className="inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-3 text-[0.9375rem] font-semibold transition-colors hover:bg-white/10"
          >
            {company.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
