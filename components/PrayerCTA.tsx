import Link from "next/link";

export function PrayerCTA() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl text-navy">
          Need Prayer?
        </h2>
        <p className="mt-4 text-base sm:text-lg text-charcoal/85 leading-relaxed max-w-2xl mx-auto">
          Send a prayer request and someone from Clear Lake AME will receive
          it.
        </p>
        <div className="mt-7">
          <Link
            href="/prayer"
            className="inline-flex items-center justify-center rounded-md bg-burgundy px-6 py-3 text-sm font-semibold text-cream hover:bg-burgundy/90"
          >
            Submit Prayer Request
          </Link>
        </div>
      </div>
    </section>
  );
}
