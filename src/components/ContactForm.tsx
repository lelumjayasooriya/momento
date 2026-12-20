"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { budgetRanges, eventTypes, type Enquiry } from "@/lib/contact";
import { site } from "@/data/site";

type Errors = Partial<Record<keyof Enquiry, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const control =
  "w-full border-0 border-b border-divider bg-transparent py-3 text-body-lg transition-colors duration-180 ease-out focus:border-ink aria-invalid:border-ink";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const body = await res.json();
      if (res.ok) {
        form.reset();
        setStatus("sent");
        setMessage(`Thank you, we have your enquiry. ${site.responseTime}`);
        return;
      }
      setErrors(body.errors ?? {});
      setStatus("error");
      setMessage(body.error ?? "Please check the highlighted fields.");
    } catch {
      setStatus("error");
      setMessage(`Something went wrong sending your enquiry. Please email ${site.email} or message us on Instagram.`);
    }
  }

  // Wires label, error text and aria attributes together for one field.
  const field = (name: keyof Enquiry, label: string, input: ReactNode, required = false) => (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="eyebrow">
        {label}
        {required ? " *" : " (optional)"}
      </label>
      {input}
      {errors[name] && (
        <p id={`${name}-error`} className="text-body text-ink">
          {errors[name]}
        </p>
      )}
    </div>
  );
  const a11y = (name: keyof Enquiry) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: control,
  });

  return (
    <form onSubmit={onSubmit} className="relative grid gap-8 md:grid-cols-2">
      {field("name", "Name", <input {...a11y("name")} required autoComplete="name" maxLength={100} />, true)}
      {field("email", "Email", <input {...a11y("email")} type="email" required autoComplete="email" />, true)}
      {field("phone", "Phone", <input {...a11y("phone")} type="tel" autoComplete="tel" />)}
      {field(
        "eventType",
        "What are you planning",
        <select {...a11y("eventType")} required defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {eventTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>,
        true,
      )}
      {field(
        "date",
        "Date",
        // min = today in the visitor's own timezone; set in the browser so the prerendered HTML doesn't bake in a build date.
        <input
          {...a11y("date")}
          type="date"
          ref={(el) => {
            if (el) el.min = new Date().toLocaleDateString("en-CA"); // en-CA formats as YYYY-MM-DD
          }}
        />,
      )}
      {field("location", "Location", <input {...a11y("location")} maxLength={120} placeholder="City or venue" />)}
      {field(
        "budget",
        "Budget range",
        <select {...a11y("budget")} required defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {budgetRanges.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>,
        true,
      )}
      <div className="md:col-span-2">
        {field(
          "message",
          "Tell us about it",
          <textarea {...a11y("message")} required minLength={10} maxLength={2000} rows={5} />,
          true,
        )}
      </div>

      {/* Honeypot: hidden from people, filled in by bots. The API ignores any enquiry that fills it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col items-start gap-4 md:col-span-2">
        <button type="submit" disabled={status === "sending"} className="button-primary disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send enquiry →"}
        </button>
        <p role="status" className="min-h-6 text-body-lg">
          {status === "sent" || status === "error" ? message : ""}
        </p>
      </div>
    </form>
  );
}
