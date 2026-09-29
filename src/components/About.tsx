import { facts, profile } from "@/data/profile";
import { Container, SectionHeading } from "@/components/Section";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <SectionHeading index="01" title="About" />
          </div>
          <p className="text-lg leading-8 text-pretty text-ink/80 lg:col-span-8">
            Interfaces, APIs, and databases shipped as complete products.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          <article className="card lift rounded-[28px] p-6 sm:p-8 lg:col-span-3">
            <p className="text-lg leading-8 text-pretty text-ink sm:text-xl sm:leading-9">
              {profile.summary}
            </p>
          </article>
          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1">
            {facts.map((fact) => (
              <article key={fact.label} className="card lift rounded-3xl px-5 py-5">
                <p className="text-xs font-medium tracking-[0.18em] text-copper uppercase">
                  {fact.label}
                </p>
                <p className="mt-2 text-base text-ink">{fact.value}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
