import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceTimes } from "@/components/ServiceTimes";
import { NewHere } from "@/components/NewHere";
import { PrayerCTA } from "@/components/PrayerCTA";
import { churchInfo, directionsUrl, fullAddress } from "@/data/site";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description:
    "Service times, address, and what to expect when you visit Clear Lake AME Church in Houston.",
};

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit"
        title="Plan Your Visit"
        subtitle="Everything you need to know before joining us on Sunday."
      />
      <ServiceTimes />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl text-navy">Find Us</h2>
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
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-dark"
                >
                  Get Directions
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-cream px-5 py-3 text-sm font-semibold text-navy hover:border-navy/40"
                >
                  Contact the Church
                </Link>
              </div>
            </div>
            <div>
              <div className="aspect-[4/3] w-full rounded-lg bg-navy/90 grid place-items-center text-cream text-sm text-center px-6">
                <span>
                  Map placeholder
                  <br />
                  <span className="text-cream/70 text-xs">
                    A Google Map embed will be added in production.
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <NewHere showAllFaqs />
      <PrayerCTA />
    </>
  );
}
