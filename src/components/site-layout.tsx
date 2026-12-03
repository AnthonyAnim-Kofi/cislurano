import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, Mail, MapPin, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import logoDark from "@/assets/logo-dark.jpg";
import logoLight from "@/assets/logo-light.jpg";
import { company, navigation, services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Logo({ dark, className = "" }: { dark: boolean; className?: string }) {
  return <img src={dark ? logoDark : logoLight} alt={company.name} className={className} />;
}

function Brand({ dark, onClick }: { dark: boolean; onClick?: () => void }) {
  return (
    <Link to="/" className="flex items-center gap-3" onClick={onClick} aria-label={`${company.name} — home`}>
      <span className="h-10 w-10 overflow-hidden rounded-full bg-logo-bg ring-1 ring-border">
        <Logo dark={dark} className="h-full w-full scale-[2.3] object-cover object-[52%_18%]" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-sm font-bold tracking-wide">CIS LURANO</span>
        <span className="block text-[11px] font-medium tracking-wide text-muted-foreground">TECHNOLOGIES</span>
      </span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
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

  // Close the mobile menu whenever the page changes or Escape is pressed.
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const themeLabel = dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled || menuOpen
            ? "border-border bg-background/90 shadow-sm backdrop-blur-lg"
            : "border-transparent bg-background",
        )}
      >
        <div className={cn("mx-auto flex max-w-6xl items-center justify-between px-6 transition-all", scrolled ? "py-3" : "py-4")}>
          <Brand dark={dark} />

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-foreground after:scale-x-100" }}
                inactiveProps={{ className: "text-muted-foreground after:scale-x-0" }}
                className="relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-primary after:transition-transform hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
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
              Start a project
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

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background px-6 pb-10 pt-4 lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "text-primary" }}
                  className="flex items-center justify-between border-b border-border py-4 font-display text-xl font-semibold"
                >
                  {item.label}
                  <ArrowRight className="h-5 w-5 opacity-50" />
                </Link>
              ))}
              <Link to="/contact" className="btn-primary mt-8 justify-center">
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-6 grid grid-cols-2 gap-3">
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

      <footer className="border-t border-border bg-secondary/30">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
          <div>
            <Brand dark={dark} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {company.tagline}. Practical AI, software, data and infrastructure for organisations ready to work better.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Company</h2>
            <ul className="mt-4 space-y-3">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Services</h2>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to="/services"
                    hash={service.slug}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Get in touch</h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a href={company.phoneHref} className="flex items-start gap-3 text-muted-foreground transition-colors hover:text-primary">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-start gap-3 break-all text-muted-foreground transition-colors hover:text-primary">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {company.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
            <p>
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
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
