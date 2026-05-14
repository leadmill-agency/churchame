"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, churchInfo } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={[
          "sticky top-0 z-40 transition-shadow",
          scrolled
            ? "bg-cream/95 shadow-sm backdrop-blur"
            : "bg-cream",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Clear Lake AME Church home"
          >
            <span
              aria-hidden
              className="grid h-10 w-10 place-items-center rounded-full bg-navy text-cream font-serif text-lg"
            >
              CL
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="font-serif text-base font-bold text-navy">
                Clear Lake AME
              </span>
              <span className="text-xs text-muted">
                {churchInfo.tagline}
              </span>
            </span>
          </Link>

          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive(link.href)
                    ? "text-navy bg-gold-soft/40"
                    : "text-charcoal hover:text-navy hover:bg-gold-soft/30",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/visit"
              className="ml-2 inline-flex items-center justify-center rounded-md bg-navy px-4 py-2 text-sm font-semibold text-cream hover:bg-navy-dark transition-colors"
            >
              Plan Your Visit
            </Link>
          </nav>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-navy hover:bg-gold-soft/40"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            className="lg:hidden border-t border-line bg-cream"
            aria-label="Mobile"
          >
            <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={[
                      "block rounded-md px-3 py-3 text-base font-medium",
                      isActive(link.href)
                        ? "text-navy bg-gold-soft/40"
                        : "text-charcoal hover:bg-gold-soft/30",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 pb-3">
                <Link
                  href="/visit"
                  className="block rounded-md bg-navy px-3 py-3 text-center text-base font-semibold text-cream"
                >
                  Plan Your Visit
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <nav
        className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-line bg-cream/95 backdrop-blur"
        aria-label="Quick actions"
      >
        <ul className="mx-auto grid max-w-6xl grid-cols-3">
          {[
            { label: "Visit", href: "/visit" },
            { label: "Prayer", href: "/prayer" },
            { label: "Give", href: "/give" },
          ].map((item) => (
            <li key={item.href} className="text-center">
              <Link
                href={item.href}
                className={[
                  "flex flex-col items-center justify-center py-2.5 text-xs font-medium",
                  isActive(item.href)
                    ? "text-navy"
                    : "text-charcoal hover:text-navy",
                ].join(" ")}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div aria-hidden className="h-12 lg:hidden" />
    </>
  );
}
