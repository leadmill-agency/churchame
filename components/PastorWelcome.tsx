import Image from "next/image";
import Link from "next/link";
import { churchInfo } from "@/data/site";

export function PastorWelcome() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="lg:max-w-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg ring-1 ring-line">
              <Image
                src="/images/pastor-portrait.jpg"
                alt={`${churchInfo.pastor}, Pastor of Clear Lake AME Church`}
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              Welcome to Clear Lake AME
            </h2>
            <p className="mt-5 font-serif text-xl text-charcoal/90 leading-relaxed">
              {churchInfo.welcome}
            </p>
            <p className="mt-4 text-base sm:text-lg text-charcoal/85 leading-relaxed">
              {churchInfo.mission}
            </p>
            <p className="mt-6 font-serif text-lg text-navy">
              {churchInfo.pastor}, Pastor
            </p>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-cream px-5 py-3 text-sm font-semibold text-navy hover:border-navy/40"
              >
                Meet Our Pastor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
