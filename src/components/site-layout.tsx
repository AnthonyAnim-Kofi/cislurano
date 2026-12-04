import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUp, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import logoDark from "@/assets/logo-dark.jpg";
import logoLight from "@/assets/logo-light.jpg";
import { company, navigation } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Logo({ dark, className = "" }: { dark: boolean; className?: string }) {
  return <img src={dark ? logoDark : logoLight} alt={company.name} className={className} />;
}

/** Text wordmark: "CIS LURANO Technologies". */
function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("flex items-center gap-3 text-lg font-bold tracking-wide", className)}
      aria-label={`${company.name} — home`}
    >
      {/* Head mark cropped from the full logo; multiply blends its off-white backdrop into the page. */}
      <span aria-hidden className="relative h-11 w-11 shrink-0 overflow-hidden">
        <img
          src={logoLight}
          alt=""
          className="absolute left-[-29%] top-[8%] h-[150%] w-[150%] max-w-none mix-blend-multiply"
        />
      </span>
      <span>
        CIS LURANO <span className="font-semibold tracking-normal text-brand">Technologies</span>
      </span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  // The site uses a single light palette; clear any theme saved by older versions.
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.removeItem("cis-theme-mode");
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between px-6 lg:px-8">
          <Wordmark />

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                activeProps={{
                  className:
                    "text-foreground underline decoration-brand decoration-2 underline-offset-8",
                }}
                inactiveProps={{ className: "text-foreground/80" }}
                className="text-base transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((current) => !current)}
            className="grid h-9 w-9 place-items-center rounded-md transition-colors hover:bg-secondary md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-6 pb-10 pt-2 md:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "text-brand" }}
                  className="border-b border-border py-4 font-display text-xl font-semibold"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-8 justify-center"
              >
                Talk to us on WhatsApp
              </a>
              <div className="mt-8 space-y-1 text-sm text-muted-foreground">
                <a href={company.phoneHref} className="block py-1 hover:text-foreground">
                  {company.phoneDisplay}
                </a>
                <a href={`mailto:${company.email}`} className="block py-1 hover:text-foreground">
                  {company.email}
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        {/* Re-keyed on navigation so each page fades in gently. */}
        <div key={pathname} className="animate-page-in">
          {children}
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[88rem] px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-t border-border py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}, {company.location}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <a
                href={`mailto:${company.email}`}
                className="transition-colors hover:text-foreground"
              >
                {company.email}
              </a>
            </li>
            <li>
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                WhatsApp {company.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </footer>

      <button
        type="button"
        aria-label="Scroll back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "fixed bottom-5 right-5 z-40 grid h-10 w-10 place-items-center rounded-md border border-border bg-background text-foreground shadow-md transition-all duration-300 hover:bg-secondary",
          showTop && !menuOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}
