import { experience, profile } from "@/data/profile";
import { Container } from "@/components/Section";
import { CountUp } from "@/components/CountUp";

const stack = ["React", "Next.js", "Node.js", "Express", "MySQL", "MongoDB"];

export function Hero() {
  const current = experience[0];

  return (
    <section id="top" className="relative overflow-hidden bg-ink text-paper">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="orb pointer-events-none absolute -top-24 right-[-4rem] h-80 w-80 rounded-full bg-copper/30 blur-3xl" aria-hidden="true" />
      <div className="orb orb-late pointer-events-none absolute bottom-0 left-[-3rem] h-72 w-72 rounded-full bg-[#8d5a3c]/40 blur-3xl" aria-hidden="true" />

      <Container className="relative grid min-h-[100svh] items-center gap-12 py-28 lg:grid-cols-12 lg:py-32">
        <div className="min-w-0 lg:col-span-7">
          <p className="hero-rise text-xs font-medium tracking-[0.28em] text-copper uppercase">
            {profile.role}
          </p>
          <h1 className="hero-rise mt-5 max-w-full font-display text-[2.7rem] leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl [animation-delay:120ms]">
            {profile.name}
          </h1>
          <p className="hero-rise mt-6 max-w-full text-lg leading-relaxed text-pretty text-paper/75 sm:max-w-xl sm:text-xl [animation-delay:220ms]">
            {profile.proof}
          </p>
          <div className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row [animation-delay:320ms]">
            <a
              href="#projects"
              className="inline-flex h-12 items-center justify-center rounded-full bg-copper px-6 text-sm font-medium text-ink transition hover:brightness-110"
            >
              View projects
            </a>
            <a
              href={profile.cv}
              download="Manpreet-Singh-CV.pdf"
              className="glass inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium text-paper transition hover:text-copper"
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="glass inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium text-paper transition hover:text-copper"
            >
              Get in touch
            </a>
          </div>

          <dl className="hero-rise mt-12 grid w-full max-w-md grid-cols-3 gap-2 sm:gap-4 [animation-delay:420ms]">
            <div className="glass rounded-2xl px-3 py-4">
              <dt className="font-display text-3xl">
                <CountUp to={4} suffix="+" />
              </dt>
              <dd className="mt-1 text-[11px] tracking-[0.16em] text-paper/55 uppercase">Years</dd>
            </div>
            <div className="glass rounded-2xl px-3 py-4">
              <dt className="font-display text-3xl">
                <CountUp to={6} />
              </dt>
              <dd className="mt-1 text-[11px] tracking-[0.16em] text-paper/55 uppercase">Products</dd>
            </div>
            <div className="glass rounded-2xl px-3 py-4">
              <dt className="font-display text-3xl">MERN</dt>
              <dd className="mt-1 text-[11px] tracking-[0.16em] text-paper/55 uppercase">Stack</dd>
            </div>
          </dl>
        </div>

        <aside className="hero-rise glass rounded-[28px] p-6 sm:p-8 lg:col-span-5 [animation-delay:280ms]">
          <div className="flex items-center gap-2">
            <span className="pulse-dot h-2 w-2 rounded-full bg-copper" aria-hidden="true" />
            <p className="text-xs font-medium tracking-[0.24em] text-copper uppercase">Now</p>
          </div>
          <p className="mt-6 font-display text-3xl leading-tight">{current.role}</p>
          <p className="mt-3 text-lg text-paper/85">{current.company}</p>
          <p className="text-paper/60">{current.place}</p>
          <p className="mt-8 text-sm text-copper">{current.dates}</p>
          <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs tracking-wide text-paper/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </Container>
    </section>
  );
}
