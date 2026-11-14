import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Brain, Cpu, Cloud, ShieldCheck, Workflow, LineChart, ArrowUpRight, Moon, Sun, Menu, X,
  Mail, Phone, MapPin
} from "lucide-react";
import logoDark from "@/assets/logo-dark.jpg";
import logoLight from "@/assets/logo-light.jpg";
import lounge from "@/assets/office-lounge.jpg";
import team from "@/assets/team-lounge.jpg";
import workspace from "@/assets/workspace.jpg";
import meeting from "@/assets/meeting.jpg";
import reception from "@/assets/reception.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CIS Lurano Technologies — Intelligence, Engineered." },
      { name: "description", content: "CIS Lurano Technologies builds AI, software, cloud and automation systems that help businesses work smarter." },
      { property: "og:title", content: "CIS Lurano Technologies — Intelligence, Engineered." },
      { property: "og:description", content: "AI, software engineering, cloud and automation for ambitious organisations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Brain, title: "Artificial Intelligence", text: "Custom machine learning, computer vision and language models that turn data into decisions." },
  { icon: Cpu, title: "Software Engineering", text: "Web, mobile and enterprise platforms built to scale — from first idea to production." },
  { icon: Cloud, title: "Cloud & Infrastructure", text: "Secure, resilient cloud architecture, migration and DevOps that keeps you running 24/7." },
  { icon: Workflow, title: "Intelligent Automation", text: "Automate repetitive workflows so your people can focus on high-impact work." },
  { icon: LineChart, title: "Data & Analytics", text: "Dashboards, pipelines and insight engines that reveal what really drives growth." },
  { icon: ShieldCheck, title: "Cybersecurity", text: "Audits, hardening and monitoring that protect your systems and your customers." },
];

const steps = ["Ideation", "System Design", "Development", "Testing", "Deployment", "Scale"];
const words = ["People", "Ideas", "Technology", "Real Impact", "Innovation", "Collaboration", "A Brighter Tomorrow"];

function Logo({ dark, className = "" }: { dark: boolean; className?: string }) {
  return <img src={(dark ? logoDark : logoLight)} alt="CIS Lurano Technologies" className={className} />;
}

function Index() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setDark(saved === "dark");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const nav = [["Services", "#services"], ["Process", "#process"], ["About", "#about"], ["Contact", "#contact"]];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="glass mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full px-3 py-2 md:px-5">
          <a href="#top" className="flex items-center gap-2">
            <span className="h-11 w-11 overflow-hidden rounded-full bg-logo-bg">
              <Logo dark={dark} className="h-full w-full scale-[2.3] object-cover object-[52%_18%]" />
            </span>
            <span className="font-display text-sm font-bold tracking-wide">
              CIS LURANO
            </span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
            {nav.map(([l, h]) => <a key={l} href={h} className="transition hover:text-foreground">{l}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button aria-label="Toggle theme" onClick={() => setDark(!dark)} className="grid h-10 w-10 place-items-center rounded-full border border-border transition hover:bg-secondary">
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a href="#contact" className="bg-brand hidden rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground md:inline-block">Start a project</a>
            <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="glass mx-4 mt-2 rounded-2xl p-4 md:hidden">
            {nav.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="block py-2 font-medium">{l}</a>)}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative pt-36 pb-24 md:pt-44">
                <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-rise">
            <p className="text-sm font-medium text-muted-foreground">Digital engineering studio · Accra, Ghana</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Intelligence,<br />engineered.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              We design and build AI, software and automation systems that make businesses smarter, faster and ready for what's next.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="bg-brand inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-primary-foreground transition hover:-translate-y-0.5">
                Start a project <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#services" className="inline-flex items-center rounded-full border border-border px-7 py-3.5 font-semibold transition hover:bg-secondary">Explore services</a>
            </div>
          </div>

          <div className="relative animate-rise [animation-delay:.2s]">
                        <div className="relative overflow-hidden rounded-2xl border border-border bg-logo-bg">
              <Logo dark={dark} className="w-full" />
            </div>
          </div>
        </div>
      </section>


      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-primary">What we build</p>
            <h2 className="mt-3 max-w-xl text-4xl font-bold md:text-5xl">Engineering for the intelligent era</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">Six practices under one roof, so the systems we deliver fit together.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="group relative overflow-hidden rounded-xl border border-border bg-card p-7 transition hover:border-primary/50">
                            <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
              <div className="mt-4 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-5 md:grid-cols-3 md:grid-rows-2">
          <div className="relative overflow-hidden rounded-xl md:col-span-2 md:row-span-2">
            <img src={workspace} alt="CIS Lurano engineers at work" className="h-full w-full object-cover transition duration-700 hover:scale-105" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute bottom-0 p-8">
              <p className="text-sm font-semibold text-primary">Our culture</p>
              <h3 className="mt-2 text-3xl font-bold">Good people build great technology.</h3>
            </div>
          </div>
          <img src={team} alt="Team collaborating" className="h-64 w-full rounded-xl object-cover md:h-full" loading="lazy" />
          <img src={reception} alt="CIS Lurano reception" className="h-64 w-full rounded-xl object-cover md:h-full" loading="lazy" />
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="mx-auto max-w-6xl px-6 py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img src={meeting} alt="Project roadmap session" className="rounded-xl border border-border" loading="lazy" />
          </div>
          <div>
            <p className="text-sm font-semibold text-primary">How we work</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">From idea to scale</h2>
            <p className="mt-4 text-muted-foreground">Clear milestones and regular check-ins, so you always know where things stand.</p>
            <ol className="relative mt-10 space-y-6 border-l border-border pl-8">
              {steps.map((s, i) => (
                <li key={s} className="relative">
                  <span className="bg-brand absolute -left-[41px] grid h-5 w-5 place-items-center rounded-full ring-4 ring-background" />
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                    <span className="font-display text-lg font-semibold">{s}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative overflow-hidden border-y border-border bg-secondary/40 py-28">
                <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-primary">About us</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Different minds,<br />brighter futures.</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              CIS Lurano Technologies is a digital engineering company building cognitive, intelligent systems for a better world. We blend deep technical expertise with a people-centred approach — because technology only matters when it creates real impact.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[["Learn", "Always curious"], ["Innovate", "Bold ideas"], ["Grow", "Together"]].map(([t, s]) => (
                <div key={t} className="rounded-2xl border border-border bg-card p-5">
                  <div className="font-display font-bold">{t}</div>
                  <div className="text-xs text-muted-foreground">{s}</div>
                </div>
              ))}
            </div>
          </div>
          <img src={lounge} alt="CIS Lurano office lounge" className="rounded-xl border border-border" loading="lazy" />
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
        <div className="bg-brand relative overflow-hidden rounded-2xl p-10 text-primary-foreground md:p-16">
                    <div className="relative grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-bold md:text-5xl">Have a project in mind?</h2>
              <p className="mt-4 opacity-85">Tell us about your idea and our engineers will get back to you within one business day.</p>
              <ul className="mt-8 space-y-3 text-sm">
                <li className="flex items-center gap-3"><Mail className="h-4 w-4" /> hello@cislurano.com</li>
                <li className="flex items-center gap-3"><Phone className="h-4 w-4" /> +233 00 000 0000</li>
                <li className="flex items-center gap-3"><MapPin className="h-4 w-4" /> Accra, Ghana</li>
              </ul>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you! We'll be in touch soon."); (e.target as HTMLFormElement).reset(); }}
              className="space-y-4 rounded-xl bg-background/95 p-6 text-foreground md:p-8">
              <input required placeholder="Your name" className="w-full rounded-xl border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
              <input required type="email" placeholder="Email address" className="w-full rounded-xl border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
              <textarea required rows={4} placeholder="Tell us about your project" className="w-full rounded-xl border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
              <button className="bg-brand w-full rounded-xl py-3.5 font-semibold text-primary-foreground">Send message</button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10">
          <div className="flex items-center gap-3">
            <span className="h-14 w-14 overflow-hidden rounded-2xl bg-logo-bg">
              <Logo dark={dark} className="h-full w-full scale-[2.3] object-cover object-[52%_18%]" />
            </span>
            <div>
              <div className="font-display font-bold">CIS LURANO TECHNOLOGIES</div>
              <div className="text-xs text-muted-foreground">Intelligence, Engineered.</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} CIS Lurano Technologies. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
