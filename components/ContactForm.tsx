"use client";

import { useState } from "react";

// TODO: connect to a real backend (Formspree, Google Forms, church email).

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-lg bg-white p-8 ring-1 ring-line text-center">
        <h3 className="font-serif text-2xl text-navy">Message sent.</h3>
        <p className="mt-3 text-charcoal/85">
          Thank you for reaching out to Clear Lake AME. Someone from the church
          will respond as soon as they are able.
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
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-navy"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-1.5 w-full rounded-md border border-line bg-cream px-3 py-2.5 text-sm text-charcoal focus:border-navy focus:bg-white"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-navy"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full rounded-md border border-line bg-cream px-3 py-2.5 text-sm text-charcoal focus:border-navy focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-semibold text-navy"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          className="mt-1.5 w-full rounded-md border border-line bg-cream px-3 py-2.5 text-sm text-charcoal focus:border-navy focus:bg-white"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-navy"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-md border border-line bg-cream px-3 py-2.5 text-sm text-charcoal focus:border-navy focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-dark"
      >
        Send Message
      </button>
    </form>
  );
}
