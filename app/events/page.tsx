import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EventsPreview } from "@/components/EventsPreview";

export const metadata: Metadata = {
  title: "Events & Announcements",
  description:
    "Upcoming events and announcements from Clear Lake AME Church in Houston.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Events & Announcements"
        subtitle="What is happening at Clear Lake AME."
      />
      <EventsPreview variant="full" />
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-white p-6 sm:p-8 ring-1 ring-line">
            <h2 className="font-serif text-2xl text-navy">Calendar</h2>
            <p className="mt-3 text-sm text-charcoal/80 leading-relaxed">
              A full church calendar will be published here once the church
              provides current event dates and recurring meetings.
            </p>
            <p className="mt-3 text-xs text-muted">
              TODO: connect a Google Calendar embed or other calendar source.
            </p>
          </div>
          <div className="mt-6 rounded-lg bg-white p-6 sm:p-8 ring-1 ring-line">
            <h2 className="font-serif text-2xl text-navy">Newsletter</h2>
            <p className="mt-3 text-sm text-charcoal/80 leading-relaxed">
              Recent newsletters from Clear Lake AME will be linked here.
            </p>
            <p className="mt-3 text-xs text-muted">
              TODO: link the current newsletter PDF or signup form.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
