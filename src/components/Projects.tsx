import { Container, SectionHeading } from "@/components/Section";
import { ProjectSlider } from "@/components/ProjectSlider";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <SectionHeading
          index="03"
          title="Projects"
          lede="Six products, from restaurant QR menus to a school platform."
        />
        <ProjectSlider />
      </Container>
    </section>
  );
}
