import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import {
  associateMinisters,
  churchInfo,
} from "@/data/site";

export const metadata: Metadata = {
  title: "About / Pastor",
  description:
    "About Clear Lake AME Church and Rev. Derrick A. Cyprian, the 4th Pastor of Clear Lake AME.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About Clear Lake AME"
        subtitle="Kingdom Building, One Soul at a Time."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-navy">Our Church</h2>
          <p className="mt-5 font-serif text-xl text-charcoal/90 leading-relaxed">
            {churchInfo.welcome}
          </p>
          <p className="mt-4 text-base sm:text-lg text-charcoal/85 leading-relaxed">
            {churchInfo.mission}
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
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
              <p className="text-xs uppercase tracking-[0.18em] text-burgundy font-semibold">
                Pastor
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-navy">
                {churchInfo.pastor}
              </h2>
              <p className="mt-5 text-base text-charcoal/85 leading-relaxed">
                Rev. Derrick A. Cyprian serves as the 4th Pastor of Clear Lake
                AME Church, appointed by Bishop Vashti Murphy McKenzie on March
                8, 2013. He represents the third generation in his family’s
                ordained AME ministry.
              </p>
              <p className="mt-4 text-base text-charcoal/85 leading-relaxed">
                His parents are the retired 8th Episcopal District Presiding
                Elder, the late Dr. Joseph H. Cyprian, Jr., and former 8th
                Episcopal District WMS president, Lois W. Cyprian. He is their
                oldest son. He has lived in Houston since 1993 and has been
                happily married since 1994 to his wife Chalita. They have two
                young adult sons.
              </p>
              <p className="mt-4 text-base text-charcoal/85 leading-relaxed">
                Before becoming pastor, he served in a variety of roles
                including Minister of Christian Education, Bible study teacher,
                Sunday School superintendent and teacher, usher, Steward, youth
                choir musician, and an ordained deacon. He answered his call to
                the ministry in 2002.
              </p>
              <p className="mt-4 text-base text-charcoal/85 leading-relaxed">
                His credentials include a Master of Divinity from Southwestern
                Baptist Theological Seminary, a Juris Doctor from Tulane Law
                School, a Master’s in Taxation from Georgia State University,
                and a Bachelor of Science in Accounting from Louisiana State
                University. He holds memberships in the Texas Bar Association
                and the Louisiana State Board of CPAs, and he is a Life Member
                of Omega Psi Phi Fraternity, Inc.
              </p>
              <p className="mt-4 text-base text-charcoal/85 leading-relaxed">
                He serves as Vice President of Tax for a privately held
                drilling company and has worked with several multi-national
                Fortune 100 companies and in public accounting. His community
                service includes serving as a board member on several
                non-profit organizations, coaching youth sports, and preaching
                and teaching at homeless shelters and prisons.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-navy">Associate Ministers</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {associateMinisters.map((m) => (
              <li
                key={m.name}
                className="rounded-md bg-cream px-4 py-3 ring-1 ring-line"
              >
                <p className="font-serif text-base text-navy">
                  {m.name}
                  {"note" in m && m.note && (
                    <span className="ml-2 text-xs text-muted font-sans">
                      ({m.note})
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl text-navy">
            Have a question?
          </h2>
          <p className="mt-3 text-base text-charcoal/85">
            Reach out to the church and we will get back to you.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-dark"
            >
              Contact the Church
            </Link>
            <Link
              href="/visit"
              className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-navy/40"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
