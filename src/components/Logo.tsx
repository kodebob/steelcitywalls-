// The stacked-block wall mark from the business card and yard sign.
export function WallMark({ className = "", color = "var(--color-gold)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 230 122" className={className} aria-hidden="true">
      <g fill={color}>
        <rect x="40" y="0" width="90" height="34" rx="2" />
        <rect x="140" y="0" width="90" height="34" rx="2" />
        <rect x="0" y="44" width="84" height="34" rx="2" />
        <rect x="94" y="44" width="84" height="34" rx="2" />
        <rect x="188" y="44" width="42" height="34" rx="2" />
        <rect x="0" y="88" width="42" height="34" rx="2" />
        <rect x="52" y="88" width="84" height="34" rx="2" />
        <rect x="146" y="88" width="84" height="34" rx="2" />
      </g>
    </svg>
  );
}

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <WallMark className="h-8 w-auto" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl font-extrabold uppercase tracking-wide ${light ? "text-paper" : "text-ink"}`}
        >
          Steel City
        </span>
        <span className="whitespace-nowrap font-display text-[0.8rem] font-semibold uppercase tracking-[0.28em] text-gold">
          Retaining Walls
        </span>
      </span>
    </span>
  );
}
