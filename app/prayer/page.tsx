import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PrayerRequestForm } from "@/components/PrayerRequestForm";

export const metadata: Metadata = {
  title: "Prayer Request",
  description:
    "Send a prayer request to Clear Lake AME Church. Someone from the church will receive it.",
};

export default function PrayerPage() {
  return (
    <>
      <PageHero
        eyebrow="Prayer"
        title="Request Prayer"
        subtitle="Send a prayer request and someone from Clear Lake AME will receive it."
      />
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <PrayerRequestForm />
        </div>
      </section>
    </>
  );
}
