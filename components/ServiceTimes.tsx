import Link from "next/link";
import { churchInfo, directionsUrl, serviceTimes } from "@/data/site";

export function ServiceTimes() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl text-navy">
            Join Us This Week
          </h2>
          <p className="mt-3 text-base text-charcoal/80">
            Weekly worship, Bible Study, and Sunday Church School at Clear Lake
            AME.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {serviceTimes.map((s) => (
            <div
              key={s.label}
              className="rounded-lg bg-white p-6 ring-1 ring-line"
            >
              <p className="font-serif text-lg text-navy">{s.label}</p>
              <p className="mt-1 text-2xl font-semibold text-burgundy">
                {s.time}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-center rounded-lg bg-navy text-cream p-6 sm:p-8">
          <address className="not-italic">
            <p className="font-serif text-xl text-cream">{churchInfo.name}</p>
            <p className="mt-2 text-sm text-cream/85">
              {churchInfo.address.street}
              <br />
              {churchInfo.address.city}, {churchInfo.address.state}{" "}
              {churchInfo.address.zip}
              <br />
              <a
                className="hover:text-gold"
                href={`tel:${churchInfo.phoneTel}`}
              >
                {churchInfo.phone}
              </a>
            </p>
          </address>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-navy-dark hover:bg-gold-soft"
            >
              Get Directions
            </a>
            <Link
              href="/visit"
              className="inline-flex items-center justify-center rounded-md border border-cream/30 px-4 py-2.5 text-sm font-semibold text-cream hover:border-cream"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
