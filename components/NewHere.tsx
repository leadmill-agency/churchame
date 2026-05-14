import Link from "next/link";
import { visitFaqs } from "@/data/site";

type Props = {
  showAllFaqs?: boolean;
};

export function NewHere({ showAllFaqs = false }: Props) {
  const items = showAllFaqs ? visitFaqs : visitFaqs.slice(0, 5);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              New to Clear Lake AME?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-charcoal/85 leading-relaxed">
              We would be glad to have you worship with us. Sunday Worship
              begins at 10:00 AM, and Sunday Church School begins at 8:30 AM.
            </p>
            <div className="mt-6">
              <Link
                href="/visit"
                className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-cream hover:bg-navy-dark"
              >
                Plan Your Visit
              </Link>
            </div>
          </div>

          <dl className="divide-y divide-line border-y border-line">
            {items.map((faq) => (
              <div key={faq.question} className="py-5">
                <dt className="font-serif text-lg text-navy">{faq.question}</dt>
                <dd
                  className={[
                    "mt-1 text-sm leading-relaxed",
                    faq.isTodo
                      ? "text-burgundy/90 font-medium"
                      : "text-charcoal/85",
                  ].join(" ")}
                >
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
