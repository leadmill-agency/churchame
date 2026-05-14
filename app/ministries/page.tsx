import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { MinistryGrid } from "@/components/MinistryGrid";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Ministries at Clear Lake AME Church — find a place to serve, grow, and stay connected.",
};

export default function MinistriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Ministries"
        title="Ministries at Clear Lake AME"
        subtitle="Find a place to serve, grow, and stay connected."
      />
      <MinistryGrid showHeader={false} showAllCta={false} />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl text-navy">Get Connected</h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal/85 leading-relaxed">
            Interested in serving with one of our ministries? Reach out to the
            church and we will connect you with the right ministry leader.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-dark"
            >
              Contact the Church
            </Link>
            <Link
              href="/visit"
              className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-cream px-5 py-3 text-sm font-semibold text-navy hover:border-navy/40"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
