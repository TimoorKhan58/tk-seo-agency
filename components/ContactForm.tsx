"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_PHONE } from "@/lib/constants";
import { services } from "@/lib/services";

const enquiryOptions = [
  { value: "free-audit", label: "Free one-page SEO review" },
  ...services.map(({ slug, title }) => ({ value: slug, label: title })),
  { value: "other", label: "Something else" },
];

export function ContactForm({ requestedService }: { requestedService?: string }) {
  const initialService = enquiryOptions.find(({ value }) => value === requestedService);
  const [service, setService] = useState(initialService?.value ?? enquiryOptions[0].value);
  const [draft, setDraft] = useState<{ whatsapp: string; email: string } | null>(null);
  const draftHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (draft) draftHeading.current?.focus();
  }, [draft]);

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const website = String(data.get("website")).trim();
    const goal = String(data.get("goal")).trim();

    if (name.length < 2 || goal.length < 10 || (service === "free-audit" && !website)) {
      const field = name.length < 2 ? "name" : goal.length < 10 ? "goal" : "website";
      const control = form.elements.namedItem(field) as HTMLInputElement;
      const message = field === "name" ? "Enter at least two characters for your name."
        : field === "goal" ? "Add at least ten characters about your goal."
        : "Enter the public URL you want us to review.";
      control.setCustomValidity(message);
      control.reportValidity();
      return;
    }

    let pageUrl = "";
    if (website) {
      try {
        const parsed = new URL(/^https?:\/\//i.test(website) ? website : `https://${website}`);
        if (!parsed.hostname.includes(".") || parsed.username || parsed.password) throw new Error("Invalid public URL");
        pageUrl = parsed.href;
      } catch {
        const field = form.elements.namedItem("website") as HTMLInputElement;
        field.setCustomValidity("Enter a public website address, such as example.com/services.");
        field.reportValidity();
        return;
      }
    }

    const topic = enquiryOptions.find(({ value }) => value === service)?.label ?? "Project enquiry";
    const body = [
      "Hi TK Digital,",
      `I'm ${name}. I'd like to discuss ${topic.toLowerCase()}.`,
      pageUrl && `Website: ${pageUrl}`,
      `My goal: ${goal}`,
    ].filter(Boolean).join("\n\n");

    setDraft({
      whatsapp: `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(body)}`,
      email: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`TK Digital enquiry: ${topic}`)}&body=${encodeURIComponent(body)}`,
    });
  }

  return (
    <form className="enquiry-form" method="dialog" onSubmit={prepareMessage} onInput={(event) => {
      const field = event.target;
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
      if (draft) setDraft(null);
    }}>
      <div className="fields">
        <label htmlFor="name">Your name
          <input id="name" name="name" autoComplete="name" required minLength={2} maxLength={80} />
        </label>
        <label htmlFor="service">What do you need?
          <select id="service" name="service" value={service} onChange={(event) => {
            setService(event.target.value);
            const field = event.currentTarget.form?.elements.namedItem("website");
            if (field instanceof HTMLInputElement) field.setCustomValidity("");
          }}>
            {enquiryOptions.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}
          </select>
        </label>
        <label htmlFor="website">Website {service === "free-audit" ? "URL" : "(optional)"}
          <input id="website" name="website" type="text" inputMode="url" autoComplete="url" placeholder="example.com/page" required={service === "free-audit"} maxLength={250} />
        </label>
        <label htmlFor="goal">What would you like to improve?
          <textarea id="goal" name="goal" rows={4} placeholder="For example, more enquiries for our main service in Islamabad." required minLength={10} maxLength={600} />
        </label>
      </div>
      <button type="submit" className="button">Prepare enquiry <span aria-hidden="true">→</span></button>
      {draft && <div className="draft-result">
        <h3 ref={draftHeading} tabIndex={-1}>Choose how to send your enquiry</h3>
        <p>Review your draft in WhatsApp or your email app, then send it when you’re ready.</p>
        <div className="actions">
          <a className="button button-small" href={draft.whatsapp} target="_blank" rel="noopener noreferrer">Open WhatsApp <span aria-hidden="true">↗</span></a>
          <a className="button button-outline button-small" href={draft.email}>Open email draft</a>
        </div>
      </div>}
    </form>
  );
}
