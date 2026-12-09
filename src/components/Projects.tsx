import { ArrowUpRight, Github } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

export default function Projects() {
  return (
    <section className="section-shell section-padding scroll-mt-24" id="projects">
      <ScrollReveal className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h2 className="section-title">Projects in practice.</h2>
        <p className="section-description">
          Applications built around real workflows, from service bookings to
          full-stack task management.
        </p>
      </ScrollReveal>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {portfolio.projects.map((project, index) => (
          <article className="surface-card group flex flex-col p-6 sm:p-8" key={project.title}>
            <div className="mb-7 flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-2xl border border-violet-300/15 bg-violet-400/[0.08] font-mono text-sm text-violet-300">
                0{index + 1}
              </span>
              <span className="text-xs text-slate-500">{project.period}</span>
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
              {project.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span className="skill-pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/[0.07] pt-5">
              <a
                className="button-secondary !min-h-10 !px-4 !text-xs"
                href={project.github}
                rel="noreferrer"
                target="_blank"
              >
                <Github size={15} /> GitHub / Code
              </a>
              {"demo" in project && project.demo && (
                <a
                  className="button-secondary !min-h-10 !px-4 !text-xs"
                  href={project.demo}
                  rel="noreferrer"
                  target="_blank"
                >
                  <ArrowUpRight size={15} /> Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
