import { Hero } from "@/components/Hero";
import { PastorWelcome } from "@/components/PastorWelcome";
import { ServiceTimes } from "@/components/ServiceTimes";
import { NewHere } from "@/components/NewHere";
import { MinistryGrid } from "@/components/MinistryGrid";
import { EventsPreview } from "@/components/EventsPreview";
import { PrayerCTA } from "@/components/PrayerCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PastorWelcome />
      <ServiceTimes />
      <NewHere />
      <MinistryGrid />
      <EventsPreview />
      <PrayerCTA />
    </>
  );
}
