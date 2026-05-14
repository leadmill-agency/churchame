import Link from "next/link";
import {
  churchInfo,
  fullAddress,
  navLinks,
  serviceTimes,
} from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-cream mt-16">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl font-bold text-cream">
              {churchInfo.name}
            </p>
            <p className="mt-2 text-sm text-gold-soft">
              {churchInfo.tagline}
            </p>
            <address className="not-italic mt-4 text-sm leading-relaxed text-cream/90">
              {churchInfo.address.street}
              <br />
              {churchInfo.address.city}, {churchInfo.address.state}{" "}
              {churchInfo.address.zip}
              <br />
              <a
                className="hover:text-gold"
                href={`tel:${churchInfo.phoneTel}`}
              >
                {churchInfo.phone}
              </a>
              <br />
              <a
                className="hover:text-gold break-words"
                href={`mailto:${churchInfo.email}`}
              >
                {churchInfo.email}
              </a>
            </address>
          </div>

          <div>
            <p className="font-serif text-sm uppercase tracking-wide text-gold">
              Service Times
            </p>
            <ul className="mt-4 space-y-2 text-sm text-cream/90">
              {serviceTimes.map((s) => (
                <li key={s.label}>
                  <span className="block font-semibold">{s.label}</span>
                  <span className="text-cream/80">{s.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-serif text-sm uppercase tracking-wide text-gold">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
              {[...navLinks, { label: "Prayer", href: "/prayer" }, { label: "Contact", href: "/contact" }].map(
                (link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-cream/90 hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-cream/70">
          <p>
            © {year} {churchInfo.name}. All rights reserved.
          </p>
          <p className="sr-only">{fullAddress}</p>
        </div>
      </div>
    </footer>
  );
}
