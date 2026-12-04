import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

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
      <Reveal className="mx-auto max-w-[88rem] px-6 py-24 md:py-32 lg:px-8">{children}</Reveal>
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
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p>
      )}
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
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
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
  title = "Have a system in mind?",
  text = "Send a message and tell us what it should do. We reply with a plain plan and price.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-[88rem] px-6 pb-12 md:pb-16 lg:px-8">
      <div className="flex flex-col gap-8 rounded-md bg-ink px-8 py-10 text-ink-foreground md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <h2 className="text-3xl font-bold leading-tight md:text-[2.4rem]">{title}</h2>
          <p className="mt-2 max-w-xl text-lg leading-relaxed text-ink-foreground/75">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-sm bg-brand px-6 py-3.5 text-base font-bold text-brand-foreground transition-colors hover:bg-brand/85"
          >
            WhatsApp {company.phoneDisplay}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-sm border border-white/25 px-6 py-3.5 text-base font-semibold transition-colors hover:bg-white/10"
          >
            Other ways to reach us
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Image slot that shows a labelled dashed box until a real image is supplied. */
export function ImageSlot({
  image,
  alt,
  label,
  className,
  tone = "light",
}: {
  image?: string | undefined;
  alt: string;
  label: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  if (image)
    return <img src={image} alt={alt} loading="lazy" className={cn("object-cover", className)} />;
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "grid place-items-center border border-dashed p-4 text-center text-sm",
        tone === "dark"
          ? "border-white/40 bg-white/10 text-white/70"
          : "border-foreground/40 bg-placeholder text-foreground/60",
        className,
      )}
    >
      [{label}]
    </div>
  );
}
