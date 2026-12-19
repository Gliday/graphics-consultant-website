"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const PROJECT_TYPES = ["Branding & Identity", "Art Direction & Campaign", "UX/UI Design", "Graphic Design & Print", "Other"];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const projectType = String(data.get("projectType") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`New project enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\n\n${message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" type="text" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
      </div>
      <div className="field">
        <label htmlFor="projectType">Project type</label>
        <select id="projectType" name="projectType" defaultValue={PROJECT_TYPES[0]}>
          {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="field"><label htmlFor="message">Tell me about the project</label><textarea id="message" name="message" rows={6} required /></div>
      <button type="submit" className="pill pill--solid mag">Send enquiry</button>
      <p className="text-sm text-ink/60" aria-live="polite">
        {sent
          ? `Your email app should have opened with this enquiry addressed to ${site.email}. If it didn’t, email directly at ${site.email}.`
          : "This opens your email app with the message pre-filled — nothing is sent until you press send there."}
      </p>
    </form>
  );
}
