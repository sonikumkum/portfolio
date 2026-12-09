import { BriefcaseBusiness, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

export default function Experience() {
  return (
    <section className="section-shell section-padding scroll-mt-24" id="experience">
      <ScrollReveal className="section-heading">
        <p className="eyebrow">Where I’ve worked</p>
        <h2 className="section-title">Experience that ships.</h2>
        <p className="section-description">
          Building across software development, API quality, and data analysis.
        </p>
      </ScrollReveal>
      <div className="relative mt-12 space-y-6 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-gradient-to-b before:from-violet-400/50 before:to-transparent sm:ml-2">
        {portfolio.experience.map((job) => (
          <article className="relative pl-14" key={job.company}>
            <span className="absolute left-0 top-7 grid size-10 place-items-center rounded-xl border border-violet-400/20 bg-[#11131b] text-violet-300">
              <BriefcaseBusiness size={17} />
            </span>
            <div className="surface-card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-violet-300">{job.period}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{job.role}</h3>
                  <p className="mt-1 text-slate-300">{job.company}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] px-3 py-1.5 text-xs text-slate-400">
                  <MapPin size={13} /> {job.location}
                </span>
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-400">{job.summary}</p>
              <ul className="mt-4 space-y-2.5">
                {job.responsibilities.map((responsibility) => (
                  <li
                    className="flex gap-3 text-sm leading-6 text-slate-400"
                    key={responsibility}
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-400" />
                    {responsibility}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((item) => (
                  <span className="skill-pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
