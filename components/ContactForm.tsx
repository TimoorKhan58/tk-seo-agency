"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/constants";

export function ContactForm() {
  const [sentHint, setSentHint] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `Project inquiry from ${name || "website"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSentHint(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-primary/10 bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8"
      noValidate
    >
      <div className="grid gap-5">
        <div>
          <label
            htmlFor="name"
            className="text-sm font-medium text-primary"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="mt-2 w-full rounded-xl border border-primary/15 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="text-sm font-medium text-primary"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-2 w-full rounded-xl border border-primary/15 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="text-sm font-medium text-primary"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="mt-2 w-full resize-y rounded-xl border border-primary/15 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
            placeholder="Tell us about your website, market, and goals."
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-2xl bg-primary py-3.5 text-sm font-semibold text-background transition hover:brightness-110 sm:w-auto sm:px-10"
      >
        Start Your Project Today
      </button>
      {sentHint && (
        <p className="mt-3 text-sm text-muted" role="status">
          Opening your email app — send the message to {CONTACT_EMAIL}. If
          nothing opens, copy the details and email us directly.
        </p>
      )}
    </form>
  );
}
