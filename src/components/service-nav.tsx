import { useEffect, useRef, useState, type MouseEvent } from "react";

import { services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/**
 * Sticky bar of service shortcuts that sits under the header.
 * - Scrolling the page highlights the service in view and slides its chip into view.
 * - Tapping a chip smoothly scrolls the page to that service.
 * Each service section must have the id `${idPrefix}${slug}`.
 */
export function ServiceNav({ idPrefix = "", className }: { idPrefix?: string; className?: string }) {
  const [active, setActive] = useState<string>(services[0]?.slug ?? "");
  const listRef = useRef<HTMLUListElement>(null);
  // While a tap-triggered smooth scroll is running, ignore the observer so the
  // highlight doesn't flicker through every service in between.
  const lockUntil = useRef(0);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return;
        const first = entries.find((entry) => entry.isIntersecting);
        if (first) setActive(first.target.id.slice(idPrefix.length));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    services.forEach(({ slug }) => {
      const node = document.getElementById(`${idPrefix}${slug}`);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [idPrefix]);

  // Keep the active chip centred in the horizontally scrollable bar.
  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (!list || !chip) return;
    list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  function handleClick(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    const target = document.getElementById(`${idPrefix}${slug}`);
    if (!target) return;
    event.preventDefault();
    lockUntil.current = Date.now() + 900;
    setActive(slug);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <nav
      aria-label="Jump to a service"
      className={cn("sticky top-16 z-30 border-y border-border bg-background/90 backdrop-blur-xl", className)}
    >
      <ul
        ref={listRef}
        className="relative mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {services.map(({ slug, title, icon: Icon }) => (
          <li key={slug} data-slug={slug} className="shrink-0">
            <a
              href={`#${idPrefix}${slug}`}
              onClick={(event) => handleClick(event, slug)}
              aria-current={active === slug ? "true" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                active === slug
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" /> {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
