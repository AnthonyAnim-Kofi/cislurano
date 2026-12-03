import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const company = String(form.get("company") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\n\n${message}`);

    setPrepared(true);
    window.location.href = `mailto:hello@cislurano.com?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none transition focus:ring-2 focus:ring-ring"
          />
        </label>
        <label className="text-sm font-medium">
          Email address
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none transition focus:ring-2 focus:ring-ring"
          />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium">
        Company <span className="font-normal text-muted-foreground">(optional)</span>
        <input
          name="company"
          autoComplete="organization"
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none transition focus:ring-2 focus:ring-ring"
        />
      </label>
      <label className="mt-5 block text-sm font-medium">
        Tell us about your project
        <textarea
          required
          name="message"
          rows={6}
          placeholder="What are you trying to improve or build?"
          className="mt-2 w-full resize-y rounded-lg border border-input bg-background px-4 py-3 outline-none transition focus:ring-2 focus:ring-ring"
        />
      </label>
      <button type="submit" className="mt-6 w-full rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90">
        Prepare email
      </button>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        This opens your email app with your message filled in, so you can review and send it directly to us.
      </p>
      {prepared && (
        <p role="status" className="mt-4 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">
          Your email is ready. If your email app did not open, write to hello@cislurano.com.
        </p>
      )}
    </form>
  );
}
