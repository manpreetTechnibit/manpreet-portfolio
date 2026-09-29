import { skillGroups } from "@/data/profile";

const skills = skillGroups.flatMap((group) => group.items);

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className={hidden ? "marquee-copy flex shrink-0 items-center gap-3 pr-3" : "flex shrink-0 items-center gap-3 pr-3"} aria-hidden={hidden}>
      {skills.map((skill) => (
        <span
          key={`${hidden ? "copy" : "main"}-${skill}`}
          className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-paper/85"
        >
          {skill}
          <span className="text-copper" aria-hidden="true">
            /
          </span>
        </span>
      ))}
    </div>
  );
}

export function SkillMarquee() {
  return (
    <div className="marquee relative h-16 overflow-hidden border-y border-white/10 bg-ink">
      <div className="marquee-track absolute top-1/2 left-0 flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
