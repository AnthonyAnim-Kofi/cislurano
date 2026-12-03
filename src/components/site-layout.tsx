import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, ChevronDown, Mail, MapPin, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import logoDark from "@/assets/logo-dark.jpg";
import logoLight from "@/assets/logo-light.jpg";
import { company, navigation, services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Logo({ dark, className = "" }: { dark: boolean; className?: string }) {
  return <img src={dark ? logoDark : logoLight} alt={company.name} className={className} />;
}

function Brand({ dark }: { dark: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${company.name} — home`}>
      <span className="h-10 w-10 overflow-hidden rounded-full bg-logo-bg ring-1 ring-border">
        <Logo dark={dark} className="h-full w-full scale-[2.3] object-cover object-[52%_18%]" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-sm font-bold tracking-wide">CIS LURANO</span>
        <span className="block text-[10px] font-semibold tracking-[0.22em] text-muted-foreground">TECHNOLOGIES</span>
      </span>
    </Link>
  );
}

const navLinkClass =
  "relative inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-primary after:transition-transform hover:text-foreground";

export function SiteLayout({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setDark(savedTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the page changes.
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* Utility bar */}
      <div className="hidden border-b border-border bg-secondary/40 text-xs text-muted-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <p>{company.tagline} — software, AI and data engineering from Ghana.</p>
          <div className="flex items-center gap-6">
            <a href={company.phoneHref} className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
              <Phone className="h-3.5 w-3.5" /> {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
              <Mail className="h-3.5 w-3.5" /> {company.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled || menuOpen || megaOpen
            ? "border-border bg-background/85 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.25)] backdrop-blur-xl"
            : "border-transparent bg-background",
        )}
      >
        <div className={cn("mx-auto flex max-w-7xl items-center justify-between px-6 transition-all", scrolled ? "py-3" : "py-4")}>
          <Brand dark={dark} />

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) =>
              item.to === "/services" ? (
                <div key={item.to} className="flex items-center" onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: true }}
                    activeProps={{ className: "text-foreground after:scale-x-100" }}
                    inactiveProps={{ className: "text-muted-foreground after:scale-x-0" }}
                    className={cn(navLinkClass, "pr-1.5")}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Show services menu"
                    aria-expanded={megaOpen}
                    aria-controls="services-menu"
                    onClick={() => setMegaOpen((open) => !open)}
                    className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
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
              className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/contact" className="btn-primary hidden px-5! py-2.5! text-sm sm:inline-flex">
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((current) => !current)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:bg-secondary lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Services mega menu (desktop) */}
        <div
          id="services-menu"
          onMouseEnter={openMega}
          onMouseLeave={closeMegaSoon}
          className={cn(
            "absolute inset-x-0 top-full hidden border-b border-border bg-background/95 backdrop-blur-xl transition-all duration-200 lg:block",
            megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
          )}
        >
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[1fr_18rem]">
            <ul className="grid grid-cols-3 gap-2">
              {services.map(({ slug, title, short, icon: Icon }) => (
                <li key={slug}>
                  <Link
                    to="/services"
                    hash={slug}
                    className="group flex gap-4 rounded-xl p-4 transition-colors hover:bg-secondary"
                    onClick={() => setMegaOpen(false)}
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{title}</span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">{short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="relative overflow-hidden rounded-xl bg-brand p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Not sure where to start?</p>
              <p className="mt-3 font-display text-lg font-semibold leading-snug">
                Tell us the problem. We'll recommend the simplest way to solve it.
              </p>
              <Link
                to="/contact"
                onClick={() => setMegaOpen(false)}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-transform hover:-translate-y-0.5"
              >
                Talk to an expert <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background px-6 pb-10 pt-4 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {navigation.map((item) =>
                item.to === "/services" ? (
                  <div key={item.to} className="border-b border-border">
                    <div className="flex items-center justify-between">
                      <Link to={item.to} activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} className="flex-1 py-4 font-display text-xl font-semibold">
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Show services"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((open) => !open)}
                        className="grid h-10 w-10 place-items-center rounded-full border border-border"
                      >
                        <ChevronDown className={cn("h-4 w-4 transition-transform", mobileServicesOpen && "rotate-180")} />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <ul className="grid gap-1 pb-4">
                        {services.map(({ slug, title, icon: Icon }) => (
                          <li key={slug}>
                            <Link
                              to="/services"
                              hash={slug}
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                            >
                              <Icon className="h-4 w-4 text-primary" /> {title}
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
                    className="flex items-center justify-between border-b border-border py-4 font-display text-xl font-semibold"
                  >
                    {item.label}
                    <ArrowRight className="h-5 w-5 opacity-40" />
                  </Link>
                ),
              )}
              <Link to="/contact" className="btn-primary mt-8 justify-center">
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a href={company.phoneHref} className="flex items-center justify-center gap-2 rounded-lg border border-border py-3 text-sm font-medium">
                  <Phone className="h-4 w-4 text-primary" /> Call us
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center justify-center gap-2 rounded-lg border border-border py-3 text-sm font-medium">
                  <Mail className="h-4 w-4 text-primary" /> Email us
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="relative overflow-hidden border-t border-border bg-slate-950 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-circuit opacity-40" />
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-[oklch(0.55_0.2_255/0.25)] blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
            <div>
              <Link to="/" className="flex items-center gap-3" aria-label={`${company.name} — home`}>
                <span className="h-11 w-11 overflow-hidden rounded-full bg-logo-bg ring-1 ring-white/15">
                  <Logo dark className="h-full w-full scale-[2.3] object-cover object-[52%_18%]" />
                </span>
                <span className="leading-tight">
                  <span className="block font-display text-sm font-bold tracking-wide">CIS LURANO</span>
                  <span className="block text-[10px] font-semibold tracking-[0.22em] text-white/55">TECHNOLOGIES</span>
                </span>
              </Link>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
                {company.tagline}. Practical AI, software, data and infrastructure for organisations ready to work better.
              </p>
            </div>

            <FooterColumn title="Company">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-white/60 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Services">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to="/services" hash={service.slug} className="text-sm text-white/60 transition-colors hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Get in touch">
              <li>
                <a href={company.phoneHref} className="flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.82_0.14_210)]" /> {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-start gap-3 break-all text-sm text-white/60 transition-colors hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.82_0.14_210)]" /> {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.82_0.14_210)]" /> {company.location}
              </li>
            </FooterColumn>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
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
          "fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-0.5",
          showTop && !menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">{title}</h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}
