"use client";

import { useState } from "react";

export function ContactForm({ email }: { email: string }) {
  const [error, setError] = useState("");

  if (!email) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
        Contact email is not configured yet. Add a contact email before public submission.
      </div>
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const sender = String(form.get("email") || "").trim();
    const subject = String(form.get("subject") || "").trim();
    const message = String(form.get("message") || "").trim();

    if (!name || !sender || !subject || !message) {
      setError("Please complete all fields before sending your message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${sender}\n\n${message}`);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6">
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-slate-900">
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 text-slate-950"
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold text-slate-900">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 text-slate-950"
          required
        />
      </div>
      <div>
        <label htmlFor="subject" className="text-sm font-semibold text-slate-900">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 text-slate-950"
          required
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-slate-900">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 text-slate-950"
          required
        />
      </div>
      {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
      >
        Open Email Message
      </button>
    </form>
  );
}
