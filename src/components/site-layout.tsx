import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import logoDark from "@/assets/logo-dark.jpg";
import logoLight from "@/assets/logo-light.jpg";

const navigation = [
  { label: "Overview", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Services", to: "/services" },
  { label: "Our Partners", to: "/partners" },
  { label: "Contact Us", to: "/contact" },
] as const;

export function Logo({ dark, className = "" }: { dark: boolean; className?: string }) {
  return (
    <img
      src={dark ? logoDark : logoLight}
      alt="CIS Lurano Technologies"
      className={className}
    />
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setDark(savedTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="h-11 w-11 overflow-hidden rounded-full bg-logo-bg">
              <Logo dark={dark} className="h-full w-full scale-[2.3] object-cover object-[52%_18%]" />
            </span>
            <span className="font-display text-sm font-bold tracking-wide">CIS LURANO</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setDark((current) => !current)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((current) => !current)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile navigation" className="border-t border-border px-6 py-4 lg:hidden">
            <div className="mx-auto flex max-w-6xl flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "text-primary" }}
                  className="border-b border-border py-3 text-sm font-medium last:border-0"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-12 w-12 overflow-hidden rounded-full bg-logo-bg">
                <Logo dark={dark} className="h-full w-full scale-[2.3] object-cover object-[52%_18%]" />
              </span>
              <div>
                <div className="font-display text-sm font-bold">CIS LURANO TECHNOLOGIES</div>
                <div className="mt-1 text-xs text-muted-foreground">Intelligence, engineered.</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Practical AI, software and infrastructure for organisations ready to work better.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Explore</h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              {navigation.slice(1).map((item) => (
                <Link key={item.to} to={item.to} className="text-sm text-muted-foreground hover:text-primary">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Start a conversation</h2>
            <a href="mailto:hello@cislurano.com" className="mt-4 block text-sm text-muted-foreground hover:text-primary">
              hello@cislurano.com
            </a>
            <p className="mt-3 text-sm text-muted-foreground">Accra, Ghana</p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Tell us about your project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="border-t border-border px-6 py-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} CIS Lurano Technologies. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
