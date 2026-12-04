import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/**
 * Page introduction. The photograph sits behind the text and fades into the page,
 * so the headline stays readable in both light and dark mode.
 */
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
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="dark relative isolate overflow-hidden border-b border-border bg-background text-foreground">
      {image && (
        <>
          <img src={image} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full animate-settle object-cover" />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/40"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-background to-transparent" />
        </>
      )}
      <div className="mx-auto max-w-[88rem] px-6 pb-16 pt-8 md:pb-24 md:pt-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="animate-rise">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="transition-colors hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-foreground">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 className="mt-6 max-w-3xl animate-rise text-4xl font-semibold leading-[1.08] md:text-6xl [animation-delay:80ms]">{title}</h1>
        <p className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">{description}</p>
        {children && <div className="mt-8 animate-rise [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  );
}
