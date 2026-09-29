import { education } from "@/data/profile";
import { Container, SectionHeading } from "@/components/Section";

export function Education() {
  const [degree, ...earlier] = education;

  return (
    <section id="education" className="scroll-mt-24 py-8 sm:py-16">
      <Container>
        <SectionHeading index="05" title="Education" />
        <article className="card lift mt-10 rounded-[28px] p-6 sm:p-10">
          <p className="text-xs font-medium tracking-[0.18em] text-copper uppercase">
            {degree.dates}
          </p>
          <h3 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-ink sm:text-4xl">
            {degree.credential}
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{degree.school}</p>
          <p className="mt-6 inline-flex rounded-full bg-copper px-4 py-1.5 font-display text-xl text-ink">
            {degree.result}
          </p>
        </article>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {earlier.map((item) => (
            <article key={item.credential} className="card lift rounded-[28px] p-6">
              <p className="text-xs font-medium tracking-[0.18em] text-copper uppercase">
                {item.dates}
              </p>
              <h3 className="mt-3 font-display text-2xl text-ink">{item.credential}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.school}</p>
              <p className="mt-4 text-sm font-medium text-ink">{item.result}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
