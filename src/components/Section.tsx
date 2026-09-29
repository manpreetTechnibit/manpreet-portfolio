import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({
  index,
  title,
  lede,
  light = false,
}: {
  index: string;
  title: string;
  lede?: string;
  light?: boolean;
}) {
  return (
    <div>
      <p className="text-xs font-medium tracking-[0.24em] text-copper uppercase">
        {index}
      </p>
      <h2
        className={`mt-3 font-display text-4xl leading-none sm:text-5xl ${
          light ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lede ? (
        <p className={`mt-4 max-w-xl text-base leading-7 ${light ? "text-paper/70" : "text-muted"}`}>
          {lede}
        </p>
      ) : null}
    </div>
  );
}
