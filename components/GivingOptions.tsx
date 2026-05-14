import { givingOptions } from "@/data/site";

type Props = {
  compact?: boolean;
};

export function GivingOptions({ compact = false }: Props) {
  return (
    <section
      className={[
        "bg-navy-dark text-cream",
        compact ? "py-12" : "py-16 sm:py-20",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl text-cream">
            Support the Ministry
          </h2>
          <p className="mt-4 text-base sm:text-lg text-cream/85 leading-relaxed">
            Your giving supports the worship, outreach, youth programs,
            Christian Education, and ministry work of Clear Lake AME Church.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {givingOptions.map((g) => (
            <li
              key={g.label}
              className="rounded-lg bg-navy p-5 ring-1 ring-cream/10"
            >
              <p className="font-serif text-lg text-cream">{g.label}</p>
              {"value" in g && g.value && (
                <p className="mt-1 break-words text-gold font-semibold text-sm">
                  {g.value}
                </p>
              )}
              <p className="mt-2 text-sm text-cream/80 leading-relaxed">
                {g.note}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-cream/70">
          Choose the giving method that works best for you.
        </p>
      </div>
    </section>
  );
}
