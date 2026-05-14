import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import {
  churchInfo,
  directionsUrl,
  fullAddress,
  serviceTimes,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Clear Lake AME Church — address, phone, email, and service times.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Clear Lake AME"
        subtitle="We would love to hear from you."
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="font-serif text-2xl text-navy">Reach the Church</h2>
              <address className="not-italic mt-4 text-base text-charcoal/85 leading-relaxed">
                {fullAddress}
                <br />
                <a
                  className="text-navy hover:text-burgundy underline-offset-4 hover:underline"
                  href={`tel:${churchInfo.phoneTel}`}
                >
                  {churchInfo.phone}
                </a>
                <br />
                <a
                  className="text-navy hover:text-burgundy underline-offset-4 hover:underline break-words"
                  href={`mailto:${churchInfo.email}`}
                >
                  {churchInfo.email}
                </a>
              </address>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`tel:${churchInfo.phoneTel}`}
                  className="inline-flex items-center justify-center rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-cream hover:bg-navy-dark"
                >
                  Call the Church
                </a>
                <a
                  href={`mailto:${churchInfo.email}`}
                  className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-cream px-4 py-2.5 text-sm font-semibold text-navy hover:border-navy/40"
                >
                  Email the Church
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-cream px-4 py-2.5 text-sm font-semibold text-navy hover:border-navy/40"
                >
                  Get Directions
                </a>
              </div>

              <div className="mt-8 rounded-lg bg-cream p-5 ring-1 ring-line">
                <p className="font-serif text-sm uppercase tracking-wide text-burgundy">
                  Service Times
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-charcoal/85">
                  {serviceTimes.map((s) => (
                    <li key={s.label}>
                      <span className="font-semibold text-navy">{s.label}:</span>{" "}
                      {s.time}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 aspect-[4/3] w-full rounded-lg bg-navy/90 grid place-items-center text-cream text-sm text-center px-6">
                <span>
                  Map placeholder
                  <br />
                  <span className="text-cream/70 text-xs">
                    A Google Map embed will be added in production.
                  </span>
                </span>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-navy">Send a Message</h2>
              <p className="mt-2 text-sm text-muted">
                For prayer requests, please use the{" "}
                <a
                  href="/prayer"
                  className="text-navy hover:text-burgundy underline-offset-4 hover:underline"
                >
                  Prayer Request
                </a>{" "}
                page.
              </p>
              <div className="mt-4">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
