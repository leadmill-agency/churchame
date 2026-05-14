type Props = {
  label: string;
  aspect?: "hero" | "portrait" | "square" | "landscape";
  className?: string;
  tone?: "navy" | "cream" | "gold";
};

const aspectMap: Record<NonNullable<Props["aspect"]>, string> = {
  hero: "aspect-[16/9]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[3/2]",
};

const toneMap: Record<NonNullable<Props["tone"]>, { bg: string; fg: string; sub: string }> = {
  navy: { bg: "#10283B", fg: "#E7D7A0", sub: "#C8A24A" },
  cream: { bg: "#E5E0D6", fg: "#10283B", sub: "#6F1D2F" },
  gold: { bg: "#C8A24A", fg: "#071927", sub: "#10283B" },
};

export function PhotoPlaceholder({
  label,
  aspect = "landscape",
  className = "",
  tone = "navy",
}: Props) {
  const t = toneMap[tone];
  return (
    <div
      role="img"
      aria-label={`Placeholder for ${label}`}
      className={`${aspectMap[aspect]} w-full overflow-hidden rounded-lg ${className}`}
    >
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden
      >
        <rect width="800" height="500" fill={t.bg} />
        <g fill={t.fg} opacity="0.18">
          <circle cx="640" cy="80" r="160" />
          <circle cx="120" cy="440" r="120" />
        </g>
        <text
          x="50%"
          y="48%"
          textAnchor="middle"
          fill={t.fg}
          fontFamily="Georgia, serif"
          fontSize="28"
          fontWeight="700"
        >
          Photo needed
        </text>
        <text
          x="50%"
          y="58%"
          textAnchor="middle"
          fill={t.sub}
          fontFamily="Georgia, serif"
          fontSize="20"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}
