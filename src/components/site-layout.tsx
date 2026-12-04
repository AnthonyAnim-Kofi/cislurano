import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import logoDark from "@/assets/logo-dark.jpg";
import logoLight from "@/assets/logo-light.jpg";
import { company, navigation, services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const THEME_KEY = "cis-theme-mode";

export function Logo({ dark, className = "" }: { dark: boolean; className?: string }) {
  return <img src={dark ? logoDark : logoLight} alt={company.name} className={className} />;
}

function Brand({ dark, inverted = false }: { dark: boolean; inverted?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={`${company.name} — home`}>
      <span className="h-9 w-9 overflow-hidden rounded-full bg-logo-bg">
        <Logo dark={dark || inverted} className="h-full w-full scale-[2.3] object-cover object-[52%_18%]" />
      </span>
      <span className="font-display text-[0.95rem] font-semibold tracking-tight">
        CIS Lurano <span className={inverted ? "text-ink-foreground/55" : "text-muted-foreground"}>Technologies</span>
      </span>
    </Link>
  );
}

const navLinkClass =
  "relative inline-flex h-16 items-center px-3 text-sm font-medium transition-colors hover:text-foreground after:absolute after:inset-x-3 after:bottom-[1.15rem] after:h-0.5 after:origin-left after:rounded-full after:bg-primary after:transition-transform after:duration-300";

export function SiteLayout({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) setDark(savedTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setMegaOpen(false);
      }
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

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 150);
  };

  const themeLabel = dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Brand dark={dark} />

          <nav aria-label="Main navigation" className="hidden items-center lg:flex">
            {navigation.map((item) =>
              item.to === "/services" ? (
                <div key={item.to} className="flex items-center" onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: true }}
                    activeProps={{ className: "text-foreground after:scale-x-100" }}
                    inactiveProps={{ className: "text-muted-foreground after:scale-x-0" }}
                    className={cn(navLinkClass, "pr-1")}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Show services menu"
                    aria-expanded={megaOpen}
                    aria-controls="services-menu"
                    onClick={() => setMegaOpen((open) => !open)}
                    className="grid h-7 w-6 place-items-center text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ChevronDown className={cn("h-4 w-4 transition-transform", megaOpen && "rotate-180")} />
                  </button>
                </div>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "text-foreground after:scale-x-100" }}
                  inactiveProps={{ className: "text-muted-foreground after:scale-x-0" }}
                  className={navLinkClass}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={() => setDark((current) => !current)}
              className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/contact" className="btn-primary hidden px-4! py-2! text-sm! sm:inline-flex">
              Contact us
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((current) => !current)}
              className="grid h-9 w-9 place-items-center rounded-md transition-colors hover:bg-secondary lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Services menu (desktop) */}
        <div
          id="services-menu"
          onMouseEnter={openMega}
          onMouseLeave={closeMegaSoon}
          className={cn(
            "absolute inset-x-0 top-full hidden border-b border-border bg-background shadow-[0_16px_32px_-16px_rgb(0_0_0/0.15)] transition-[opacity,visibility] duration-150 lg:block",
            megaOpen ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-8 py-10 lg:grid-cols-[1fr_17rem]">
            <ul className="grid grid-cols-3 gap-x-8 gap-y-2">
              {services.map(({ slug, title, short }) => (
                <li key={slug}>
                  <Link
                    to="/services"
                    hash={slug}
                    className="group block rounded-md p-3 transition-colors hover:bg-secondary"
                    onClick={() => setMegaOpen(false)}
                  >
                    <span className="block text-sm font-semibold group-hover:text-primary">{title}</span>
                    <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">{short}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-l border-border pl-10">
              <p className="text-sm font-semibold">Not sure where to start?</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Tell us about the problem and we'll recommend a sensible approach.
              </p>
              <Link to="/contact" onClick={() => setMegaOpen(false)} className="link-arrow mt-4 text-sm">
                Talk to us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-6 pb-10 pt-2 lg:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item) =>
                item.to === "/services" ? (
                  <div key={item.to} className="border-b border-border">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to}
                        activeOptions={{ exact: true }}
                        activeProps={{ className: "text-primary" }}
                        className="flex-1 py-4 text-lg font-medium"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Show services"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((open) => !open)}
                        className="grid h-10 w-10 place-items-center rounded-md hover:bg-secondary"
                      >
                        <ChevronDown className={cn("h-5 w-5 transition-transform", mobileServicesOpen && "rotate-180")} />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <ul className="pb-3">
                        {services.map(({ slug, title }) => (
                          <li key={slug}>
                            <Link
                              to="/services"
                              hash={slug}
                              onClick={() => setMenuOpen(false)}
                              className="block py-2.5 pl-4 text-[0.95rem] text-muted-foreground hover:text-foreground"
                            >
                              {title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: true }}
                    activeProps={{ className: "text-primary" }}
                    className="border-b border-border py-4 text-lg font-medium"
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <Link to="/contact" className="btn-primary mt-8 justify-center">
                Contact us
              </Link>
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

      <footer className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1.3fr]">
            <div>
              <Brand dark={dark} inverted />
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-foreground/60">
                {company.motto} {company.descriptor} — software, AI and data solutions for organisations in Ghana.
              </p>
            </div>

            <FooterColumn title="Company">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Services">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to="/services"
                    hash={service.slug}
                    className="text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Contact">
              <li>
                <a href={company.phoneHref} className="text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground">
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="break-all text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground"
                >
                  {company.email}
                </a>
              </li>
              <li className="text-sm text-ink-foreground/60">{company.location}</li>
            </FooterColumn>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-ink-foreground/50 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-foreground"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>

      <button
        type="button"
        aria-label="Scroll back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "fixed bottom-5 right-5 z-40 grid h-10 w-10 place-items-center rounded-md border border-border bg-background text-foreground shadow-md transition-all duration-300 hover:bg-secondary",
          showTop && !menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}
