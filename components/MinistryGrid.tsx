import Link from "next/link";
import { ministries } from "@/data/site";

type Props = {
  showHeader?: boolean;
  showAllCta?: boolean;
};

export function MinistryGrid({ showHeader = true, showAllCta = true }: Props) {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              Ministries at Clear Lake AME
            </h2>
            <p className="mt-3 text-base text-charcoal/80">
              Find a place to serve, grow, and stay connected.
            </p>
          </div>
        )}

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ministries.map((m) => (
            <li
              key={m.name}
              className="rounded-lg bg-white p-5 ring-1 ring-line"
            >
              <h3 className="font-serif text-lg text-navy">{m.name}</h3>
              <p className="mt-1.5 text-sm text-charcoal/80 leading-relaxed">
                {m.description}
              </p>
            </li>
          ))}
        </ul>

        {showAllCta && (
          <div className="mt-10">
            <Link
              href="/ministries"
              className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-navy/40"
            >
              View All Ministries
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
