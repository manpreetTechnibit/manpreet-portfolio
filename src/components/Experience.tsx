"use client";

import { useRef, useState } from "react";
import { experience } from "@/data/profile";
import { Container, SectionHeading } from "@/components/Section";
import { useReducedMotion } from "@/components/useReducedMotion";

export function Experience() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  function syncActive() {
    const el = scroller.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let best = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - center);
      if (distance < best) {
        best = distance;
        closest = index;
      }
    });
    setActive(closest);
  }

  function scrollTo(index: number) {
    const el = scroller.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({
      left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }

  return (
    <section id="experience" className="scroll-mt-24 py-8 sm:py-16">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading index="02" title="Experience" />
          <div className="flex gap-2">
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-white/80 transition hover:border-copper hover:text-copper"
              aria-label="Previous role"
              onClick={() => scrollTo(Math.max(0, active - 1))}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-white/80 transition hover:border-copper hover:text-copper"
              aria-label="Next role"
              onClick={() => scrollTo(Math.min(experience.length - 1, active + 1))}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          onScroll={syncActive}
          className="mt-8 flex max-w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {experience.map((job) => (
            <article
              key={`${job.company}-${job.dates}`}
              className="card lift w-[88%] shrink-0 snap-center rounded-[28px] p-6 sm:w-[70%] sm:p-8 lg:w-[calc(50%-10px)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-copper">{job.dates}</p>
                {job.current ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-copper/15 px-3 py-1 text-xs font-medium tracking-[0.14em] text-copper uppercase">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-copper" />
                    Current
                  </span>
                ) : null}
              </div>
              <h3 className="mt-5 font-display text-3xl text-ink">{job.role}</h3>
              <p className="mt-2 text-base text-ink/80">
                {job.company}
                {job.place ? <span className="text-muted"> · {job.place}</span> : null}
              </p>
              <ul className="mt-6 space-y-3">
                {job.points.map((point) => (
                  <li key={point} className="text-base leading-7 text-muted">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-2 flex justify-center gap-2" role="tablist" aria-label="Roles">
          {experience.map((job, index) => (
            <button
              key={job.company}
              type="button"
              role="tab"
              aria-label={`Show ${job.company}`}
              aria-selected={index === active}
              className={`h-2.5 rounded-full transition-all ${
                index === active ? "w-8 bg-copper" : "w-2.5 bg-ink/20"
              }`}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
