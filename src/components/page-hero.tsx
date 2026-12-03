import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

/** Page banner with a background photo, breadcrumb trail and headline. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <img src={image} alt="" aria-hidden className="absolute inset-0 -z-30 h-full w-full scale-105 object-cover" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-circuit opacity-60" />
      <div
        aria-hidden
        className="absolute -right-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-[oklch(0.55_0.2_255/0.35)] blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-14 md:pb-28 md:pt-20">
        <nav aria-label="Breadcrumb">
          <ol className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/70 backdrop-blur">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3 w-3" />
            </li>
            <li aria-current="page" className="text-white">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 className="mt-7 max-w-4xl animate-rise text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-white/75 [animation-delay:120ms] md:text-xl">
          {description}
        </p>
        {children && <div className="mt-10 animate-rise [animation-delay:220ms]">{children}</div>}
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    </section>
  );
}
