import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { company, services } from "@/lib/site-data";

const fieldClass =
  "mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-base outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/40";

export function ContactForm({ defaultService }: { defaultService?: string | undefined }) {
  const [prepared, setPrepared] = useState(false);
  const knownService = services.some((s) => s.title === defaultService) ? defaultService : "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = (key: string) => String(form.get(key) ?? "").trim();
    const name = get("name");
    const service = get("service");
    const subject = encodeURIComponent(`Project enquiry from ${name}${service ? ` — ${service}` : ""}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${get("email")}`,
        `Phone: ${get("phone") || "Not provided"}`,
        `Organisation: ${get("company") || "Not provided"}`,
        `Service of interest: ${service || "Not sure yet"}`,
        "",
        get("message"),
      ].join("\n"),
    );

    setPrepared(true);
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Your name <span className="text-primary">*</span>
          <input required name="name" autoComplete="name" placeholder="Ama Mensah" className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Email address <span className="text-primary">*</span>
          <input required name="email" type="email" autoComplete="email" placeholder="you@company.com" className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Phone <span className="font-normal text-muted-foreground">(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+233 …" className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Organisation <span className="font-normal text-muted-foreground">(optional)</span>
          <input name="company" autoComplete="organization" className={fieldClass} />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium">
        What can we help with?
        <select name="service" defaultValue={knownService} className={fieldClass}>
          <option value="">Not sure yet — help me decide</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-5 block text-sm font-medium">
        Tell us about your project <span className="text-primary">*</span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="What are you trying to improve or build? Any timelines we should know about?"
          className={`${fieldClass} resize-y`}
        />
      </label>
      <button type="submit" className="btn-primary mt-6 w-full justify-center">
        Send message <Send className="h-4 w-4" />
      </button>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        This opens your email app with your message ready to send. Prefer to talk?{" "}
        <a href={company.phoneHref} className="font-medium text-primary hover:underline">
          Call {company.phoneDisplay}
        </a>
        .
      </p>
      {prepared && (
        <p role="status" className="mt-4 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">
          Your email is ready. If your email app didn't open, write to us directly at{" "}
          <a href={`mailto:${company.email}`} className="font-medium text-primary underline">
            {company.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
