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
      <img src={image} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40" />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-white/70">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-white">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 className="mt-6 max-w-3xl animate-rise text-4xl font-bold leading-[1.1] md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-white/80 [animation-delay:120ms]">
          {description}
        </p>
        {children && <div className="mt-9 animate-rise [animation-delay:220ms]">{children}</div>}
      </div>
    </section>
  );
}
