import Image from "next/image";
import Link from "next/link";
import { churchInfo, directionsUrl } from "@/data/site";

export function Hero() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 lg:px-8 lg:pt-20 lg:pb-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-burgundy font-semibold">
              {churchInfo.name}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-navy">
              Worship With Us This Sunday at 10:00 AM
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg text-charcoal/85 leading-relaxed">
              Join us for worship, fellowship, youth programs, outreach, and
              Christian Education as we continue Kingdom Building, One Soul at
              a Time.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/visit"
                className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-dark transition-colors"
              >
                Plan Your Visit
              </Link>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-navy/40 transition-colors"
              >
                Get Directions
              </a>
            </div>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
              <div>
                <dt className="font-semibold text-navy">Sunday Worship</dt>
                <dd className="text-charcoal/80">10:00 AM</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Church School</dt>
                <dd className="text-charcoal/80">8:30 AM</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Address</dt>
                <dd className="text-charcoal/80">
                  {churchInfo.address.street}, {churchInfo.address.city}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:pl-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg ring-1 ring-navy/10">
              <Image
                src="/images/pastor-pulpit.jpg"
                alt="Rev. Derrick A. Cyprian preaching at Clear Lake AME Church"
                fill
                priority
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
