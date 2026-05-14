"use client";

import { useState } from "react";

// TODO: connect to a real backend (Formspree, Google Forms, Airtable, or
// church email notification). Frontend-only for the MVP per PRD §10.5/§13.

export function PrayerRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-lg bg-white p-8 ring-1 ring-line text-center">
        <h3 className="font-serif text-2xl text-navy">Thank you.</h3>
        <p className="mt-3 text-charcoal/85 leading-relaxed">
          Your prayer request has been received. Someone from Clear Lake AME
          will be in touch if you indicated it is okay to contact you.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-lg bg-white p-6 sm:p-8 ring-1 ring-line space-y-5"
    >
      <div>
        <label
          htmlFor="prayer-name"
          className="block text-sm font-semibold text-navy"
        >
          Name
        </label>
        <input
          id="prayer-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-1.5 w-full rounded-md border border-line bg-cream px-3 py-2.5 text-sm text-charcoal focus:border-navy focus:bg-white"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="prayer-email"
            className="block text-sm font-semibold text-navy"
          >
            Email
          </label>
          <input
            id="prayer-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full rounded-md border border-line bg-cream px-3 py-2.5 text-sm text-charcoal focus:border-navy focus:bg-white"
          />
        </div>
        <div>
          <label
            htmlFor="prayer-phone"
            className="block text-sm font-semibold text-navy"
          >
            Phone <span className="text-muted font-normal">(optional)</span>
          </label>
          <input
            id="prayer-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-md border border-line bg-cream px-3 py-2.5 text-sm text-charcoal focus:border-navy focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="prayer-message"
          className="block text-sm font-semibold text-navy"
        >
          Prayer request
        </label>
        <textarea
          id="prayer-message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-md border border-line bg-cream px-3 py-2.5 text-sm text-charcoal focus:border-navy focus:bg-white"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="prayer-permission"
          name="permission"
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-line text-navy focus:ring-navy"
        />
        <label htmlFor="prayer-permission" className="text-sm text-charcoal/85">
          It is okay for someone from the church to contact me.
        </label>
      </div>

      <p className="text-xs text-muted">
        Prayer requests are received by the church. Please do not include
        sensitive information you do not want shared with church leadership.
      </p>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-md bg-burgundy px-5 py-3 text-sm font-semibold text-cream hover:bg-burgundy/90"
      >
        Submit Prayer Request
      </button>
    </form>
  );
}
