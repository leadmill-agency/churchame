import Link from "next/link";
import { events } from "@/data/site";

type Props = {
  variant?: "preview" | "full";
};

export function EventsPreview({ variant = "preview" }: Props) {
  const items = variant === "preview" ? events.slice(0, 3) : events;
  const empty = items.length === 0;

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              Events & Announcements
            </h2>
            <p className="mt-3 text-base text-charcoal/80">
              Updates from the life of Clear Lake AME.
            </p>
          </div>
          {variant === "preview" && (
            <Link
              href="/events"
              className="text-sm font-semibold text-burgundy underline-offset-4 hover:underline"
            >
              View Calendar →
            </Link>
          )}
        </div>

        {empty ? (
          <p className="mt-8 rounded-lg bg-cream p-6 text-sm text-charcoal/80 ring-1 ring-line">
            Updated events will be posted here soon.
          </p>
        ) : (
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {items.map((e) => (
              <li
                key={e.title}
                className="flex flex-col rounded-lg bg-cream p-6 ring-1 ring-line"
              >
                <p className="text-xs uppercase tracking-wide text-burgundy font-semibold">
                  {e.date}
                </p>
                <h3 className="mt-2 font-serif text-lg text-navy">
                  {e.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                  {e.description}
                </p>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 text-xs text-muted">
          Check back for updated dates and announcements.
        </p>
      </div>
    </section>
  );
}
