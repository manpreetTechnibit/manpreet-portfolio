import { ContactForm } from "@/components/ContactForm";
import { profile } from "@/data/profile";
import { Container, SectionHeading } from "@/components/Section";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-ink py-20 text-paper sm:py-28">
      <Container>
        <div className="glass relative rounded-[32px] px-6 py-10 sm:px-10 sm:py-14">
          <div className="orb pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full bg-copper/30 blur-3xl" aria-hidden="true" />
          <div className="relative max-w-3xl">
            <SectionHeading index="06" title="Contact" light />
            <p className="mt-6 font-display text-4xl leading-tight text-pretty sm:text-6xl">
              Open to full-stack roles and product work.
            </p>
            <p className="mt-4 text-paper/65">{profile.location}</p>
            <a
              href={profile.cv}
              download="Manpreet-Singh-CV.pdf"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-copper px-6 text-sm font-medium text-ink transition hover:brightness-110"
            >
              Download CV
            </a>
          </div>
          <div className="relative mt-10 grid gap-4 sm:grid-cols-2">
            <a
              href={`mailto:${profile.email}`}
              className="glass lift rounded-3xl p-6 transition hover:border-copper/60"
            >
              <p className="text-xs tracking-[0.18em] text-copper uppercase">Email</p>
              <p className="mt-3 break-all text-lg text-paper sm:text-xl">{profile.email}</p>
            </a>
            <a
              href={profile.phoneHref}
              className="glass lift rounded-3xl p-6 transition hover:border-copper/60"
            >
              <p className="text-xs tracking-[0.18em] text-copper uppercase">Phone</p>
              <p className="mt-3 text-lg text-paper sm:text-xl">{profile.phone}</p>
            </a>
          </div>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
