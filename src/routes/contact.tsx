import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — CIS Lurano Technologies" },
      { name: "description", content: "Talk to CIS Lurano Technologies about your next AI, software, cloud, automation, data or cybersecurity project." },
      { property: "og:title", content: "Contact Us — CIS Lurano Technologies" },
      { property: "og:description", content: "Bring us a defined brief or an early idea. We will help you find a sensible next step." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cislurano.lovable.app/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cislurano.lovable.app/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Tell us what you are trying to achieve."
        description="You do not need a perfect brief. Share the challenge, the idea or the process that is slowing your team down, and we will start from there."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold text-primary">A direct line to our team</p>
          <h2 className="mt-3 text-3xl font-bold">Let’s make the first step easy.</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Send us a few details and tell us where you need help. We will use that context to make our first conversation useful.
          </p>
          <address className="mt-9 space-y-5 not-italic">
            <a href="mailto:hello@cislurano.com" className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-secondary">
              <Mail className="mt-0.5 h-5 w-5 text-primary" />
              <span>
                <span className="block text-sm font-semibold">Email</span>
                <span className="mt-1 block text-sm text-muted-foreground">hello@cislurano.com</span>
              </span>
            </a>
            <div className="flex items-start gap-4 rounded-lg border border-border p-4">
              <Phone className="mt-0.5 h-5 w-5 text-primary" />
              <span>
                <span className="block text-sm font-semibold">Phone</span>
                <span className="mt-1 block text-sm text-muted-foreground">+233 00 000 0000</span>
              </span>
            </div>
            <div className="flex items-start gap-4 rounded-lg border border-border p-4">
              <MapPin className="mt-0.5 h-5 w-5 text-primary" />
              <span>
                <span className="block text-sm font-semibold">Location</span>
                <span className="mt-1 block text-sm text-muted-foreground">Accra, Ghana</span>
              </span>
            </div>
          </address>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
