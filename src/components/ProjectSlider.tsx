"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/data/profile";
import { useReducedMotion } from "@/components/useReducedMotion";

const washes = [
  "from-[#c4784a] via-[#6e3a22] to-[#10151c]",
  "from-[#e0b089] via-[#c4784a] to-[#10151c]",
  "from-[#f3d7c4] via-[#a86b45] to-[#10151c]",
  "from-[#8d5a3c] via-[#c4784a] to-[#1a140f]",
  "from-[#c4784a] via-[#243044] to-[#10151c]",
];

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4">
      {direction === "left" ? (
        <path d="M10 3.5 5.5 8 10 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      ) : (
        <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      )}
    </svg>
  );
}

export function ProjectSlider() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);
  const count = projects.length;

  const go = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 5600);
    return () => window.clearInterval(id);
  }, [count, paused, reduced]);

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(index + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(index - 1);
        }
      }}
      onTouchStart={(event) => {
        startX.current = event.touches[0]?.clientX ?? 0;
      }}
      onTouchEnd={(event) => {
        const endX = event.changedTouches[0]?.clientX ?? 0;
        const delta = endX - startX.current;
        if (delta > 48) go(index - 1);
        if (delta < -48) go(index + 1);
      }}
    >
      <div
        className="max-w-full overflow-hidden rounded-[28px] border border-ink/10 shadow-[0_30px_80px_-40px_rgba(16,21,28,0.55)]"
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        tabIndex={0}
      >
        <div
          className={`flex ${reduced ? "" : "slider-ease"}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {projects.map((project, slide) => (
            <article
              key={project.title}
              className="grid w-full shrink-0 bg-ink text-paper lg:grid-cols-2"
              aria-hidden={slide !== index}
            >
              <div className="flex flex-col p-6 sm:p-10 lg:p-12">
                <p className="text-xs font-medium tracking-[0.22em] text-copper uppercase">
                  {String(slide + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-4 text-lg leading-7 text-paper/90">{project.summary}</p>
                <p className="mt-3 text-base leading-7 text-paper/65">{project.details}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links.length > 0 ? (
                    project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={slide === index ? 0 : -1}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-copper px-5 text-sm font-medium text-ink transition hover:brightness-110"
                      >
                        {link.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                        <Arrow direction="right" />
                      </a>
                    ))
                  ) : (
                    <p className="text-sm tracking-[0.16em] text-paper/55 uppercase">
                      Private product
                    </p>
                  )}
                </div>
              </div>
              <div
                className={`relative flex min-h-72 flex-col items-center justify-center gap-8 p-6 sm:p-10 ${
                  project.image
                    ? "glass-light"
                    : `items-start justify-end bg-gradient-to-br ${washes[slide % washes.length]}`
                }`}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? ""}
                    width={520}
                    height={280}
                    priority={slide === 0}
                    className="h-auto max-h-64 w-full max-w-md object-contain"
                  />
                ) : null}
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full px-3 py-1.5 text-sm ${
                        project.image
                          ? "border border-ink/10 bg-white text-ink"
                          : "border border-white/20 bg-black/20 text-paper backdrop-blur-sm"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a project">
          {projects.map((project, dot) => (
            <button
              key={project.title}
              type="button"
              role="tab"
              aria-selected={dot === index}
              aria-label={`Show ${project.title}`}
              className={`h-2.5 rounded-full transition-all ${
                dot === index ? "w-8 bg-copper" : "w-2.5 bg-ink/20 hover:bg-ink/40"
              }`}
              onClick={() => go(dot)}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="glass-light grid h-11 w-11 place-items-center rounded-full text-ink transition hover:text-copper"
            aria-label="Previous project"
            onClick={() => go(index - 1)}
          >
            <Arrow direction="left" />
          </button>
          <button
            type="button"
            className="glass-light grid h-11 w-11 place-items-center rounded-full text-ink transition hover:text-copper"
            aria-label="Next project"
            onClick={() => go(index + 1)}
          >
            <Arrow direction="right" />
          </button>
        </div>
      </div>
      <div className="mt-4 h-px overflow-hidden bg-ink/10" aria-hidden="true">
        {!reduced && !paused ? <div key={index} className="progress-bar h-px bg-copper" /> : null}
      </div>
    </div>
  );
}
