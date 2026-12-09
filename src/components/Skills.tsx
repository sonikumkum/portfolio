import {
  Braces,
  Database,
  FlaskConical,
  PanelsTopLeft,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

const icons = {
  panels: PanelsTopLeft,
  code: Braces,
  database: Database,
  flask: FlaskConical,
} as const;

export default function Skills() {
  return (
    <section className="section-shell section-padding scroll-mt-24" id="skills">
      <ScrollReveal className="section-heading">
        <p className="eyebrow">Tools of the trade</p>
        <h2 className="section-title">Skills & technologies.</h2>
        <p className="section-description">
          Technologies and tools from my development, data, and API testing
          experience.
        </p>
      </ScrollReveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {portfolio.skillGroups.map((group) => {
          const Icon = icons[group.icon];
          return (
            <article className="surface-card p-6 sm:p-7" key={group.category}>
              <div className="mb-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Icon size={19} />
                </span>
                <h3 className="font-semibold text-white">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
