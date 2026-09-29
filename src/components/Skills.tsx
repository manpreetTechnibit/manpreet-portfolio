import { skillGroups } from "@/data/profile";
import { Container, SectionHeading } from "@/components/Section";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <SectionHeading index="04" title="Skills" lede="The stack behind the products above." />
        <div className="mt-10 grid items-start gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="card lift rounded-[28px] p-6 sm:p-8">
              <div className="mb-6 h-1 w-12 rounded-full bg-gradient-to-r from-copper to-transparent" />
              <h3 className="font-display text-2xl text-ink">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-sm text-ink/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
