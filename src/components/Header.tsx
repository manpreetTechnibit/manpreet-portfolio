"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/profile";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`glass mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-full px-3 text-paper transition sm:px-5 ${
          scrolled ? "shadow-black/40" : ""
        }`}
      >
        <a href="#top" className="flex items-center gap-3">
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-copper/80">
            <Image
              src={profile.photo}
              alt=""
              fill
              priority
              sizes="36px"
              className="object-cover object-[center_18%]"
            />
          </span>
          <span className="text-sm tracking-wide">{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-paper/75 transition-colors hover:text-copper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden h-9 items-center rounded-full bg-copper px-4 text-sm font-medium text-ink transition hover:brightness-110 lg:inline-flex"
        >
          Hire me
        </a>

        <button
          type="button"
          className="glass grid h-10 w-10 place-items-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
            <span className={`h-px w-full bg-paper transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-full bg-paper transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-px bg-paper transition ${open ? "w-full -translate-y-[3.5px] -rotate-45" : "w-3/4"}`} />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="glass mx-auto mt-2 w-full max-w-6xl rounded-3xl px-5 py-4 text-paper lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-xl px-2 py-3 text-lg text-paper/90 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
