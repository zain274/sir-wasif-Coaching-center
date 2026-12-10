"use client";

import { useState } from "react";
import { WhatsApp } from "./Icons";
import { SITE, waLink } from "@/lib/site";

const options = [
  "Classes I – X",
  "Classes XI – XII (Commerce)",
  "Science Group",
  "General Group",
  "English Language Course",
  "Kids Summer Camp",
  "Other",
];

export default function Contact() {
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const program = String(f.get("program") || "").trim();
    const message = String(f.get("message") || "").trim();

    const errs: typeof errors = {};
    if (name.length < 2) errs.name = "Please enter your name.";
    if (phone.replace(/\D/g, "").length < 10) errs.phone = "Enter a valid phone number (e.g. 0345-1234567).";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const text = [
      "Assalam o Alaikum, Sir Wasif Tuition Center!",
      "I would like to enquire about admission.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Class / Program: ${program || "Not selected"}`,
      message ? `Message: ${message}` : "",
      "",
      "(Sent from website)",
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");

    const url = waLink(text);
    setSent(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="sec sec--wash">
      <div className="container contact">
        <div>
          <h2>Enroll your child</h2>
          <p>Fill in the form and your message opens in WhatsApp, addressed to our team. We reply during center hours.</p>

          <dl className="cinfo">
            <div><dt>Phone and WhatsApp</dt><dd><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></dd></div>
            <div><dt>Address</dt><dd><a href={SITE.maps} target="_blank" rel="noopener noreferrer">{SITE.address}</a></dd></div>
            <div><dt>Timing</dt><dd>{SITE.timing}</dd></div>
            <div><dt>Follow us</dt><dd><a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>, <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></dd></div>
          </dl>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate>
          <h3>Message us on WhatsApp</h3>

          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-e" : undefined} />
          {errors.name && <p id="name-e" className="err" role="alert">{errors.name}</p>}

          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0345-1234567" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-e" : undefined} />
          {errors.phone && <p id="phone-e" className="err" role="alert">{errors.phone}</p>}

          <label htmlFor="program">Class or program</label>
          <select id="program" name="program" defaultValue="">
            <option value="">Select one</option>
            {options.map((o) => <option key={o}>{o}</option>)}
          </select>

          <label htmlFor="message">Message <span className="opt">(optional)</span></label>
          <textarea id="message" name="message" rows={3} maxLength={500} />

          <button type="submit" className="btn btn--wa"><WhatsApp size={18} /> Send on WhatsApp</button>

          {sent && (
            <p className="ok" role="status">
              WhatsApp should have opened with your message. If it did not, <a href={sent} target="_blank" rel="noopener noreferrer">open it here</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
