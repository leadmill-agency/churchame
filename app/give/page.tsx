import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { GivingOptions } from "@/components/GivingOptions";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Support the ministry of Clear Lake AME Church through PayPal, Zelle, Cash App, or Givelify.",
};

export default function GivePage() {
  return (
    <>
      <PageHero
        eyebrow="Give"
        title="Support the Ministry"
        subtitle="Your giving supports the worship, outreach, youth programs, Christian Education, and ministry work of Clear Lake AME Church."
      />
      <GivingOptions />
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl text-navy">
            Questions about giving?
          </h2>
          <p className="mt-3 text-base text-charcoal/85 leading-relaxed">
            Reach out to the church and someone will be glad to help.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-dark"
            >
              Contact the Church
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
