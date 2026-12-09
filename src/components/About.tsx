import { Award, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

export default function About() {
  return (
    <section className="section-shell section-padding scroll-mt-24" id="about">
      <ScrollReveal className="section-heading">
        <p className="eyebrow">A little about me</p>
        <h2 className="section-title">Curiosity meets craft.</h2>
        <p className="section-description">{portfolio.summary}</p>
      </ScrollReveal>
      <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
        <article className="surface-card p-7 sm:p-9">
          <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-300">
            <GraduationCap size={23} />
          </div>
          <p className="eyebrow">Education</p>
          <div className="mt-5 space-y-4">
            {portfolio.education.map((item) => (
              <div
                className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5"
                key={item.institution}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-white">{item.degree}</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {item.institution}, {item.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 text-sm text-violet-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </article>
        <article className="surface-card p-7 sm:p-9">
          <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
            <Award size={22} />
          </div>
          <p className="eyebrow">Certifications</p>
          <div className="mt-5 space-y-3">
            {portfolio.certifications.map((certification) => (
              <a
                className="group flex items-start justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition hover:border-violet-400/25"
                href={certification.url}
                key={certification.name}
                rel="noreferrer"
                target="_blank"
              >
                <div>
                  <h3 className="text-sm font-medium leading-6 text-slate-200 group-hover:text-white">
                    {certification.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{certification.issuer}</p>
                </div>
                <span aria-hidden="true" className="pt-1 text-violet-300">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
