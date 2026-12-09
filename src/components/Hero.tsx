import { ArrowDown, ArrowRight, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

export default function Hero() {
  return (
    <section
      className="section-shell relative flex min-h-[760px] scroll-mt-24 items-center overflow-hidden pb-16 pt-28 sm:min-h-[820px] sm:py-32"
      id="home"
    >
      <div className="pointer-events-none absolute left-[20%] top-1/2 -z-10 size-[600px] -translate-y-1/2 rounded-full bg-violet-600/[0.12] blur-[140px]" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3.5 py-2 text-sm text-emerald-300">
            <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
            SDE Trainee · MCA graduate
          </div>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-300">
            {portfolio.tagline}
          </p>
          <ScrollReveal className="max-w-4xl">
            <h1 className="text-5xl font-semibold leading-[1.07] tracking-[-0.055em] text-white sm:text-7xl lg:text-8xl">
              Kumkum
              <br />
              <span className="gradient-text">Soni.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              MCA graduate and SDE Trainee building frontend and backend experiences.
              Working with React, TypeScript, Node.js, REST APIs, and SQL.
            </p>
          </ScrollReveal>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="button-primary" href="#projects">
              View Projects <ArrowRight size={16} />
            </Link>
            <Link className="button-secondary" href="#contact">
              Contact Me
            </Link>
            <a className="button-secondary" download href="/resume.pdf">
              Download Resume <ArrowDown size={16} />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <a
              aria-label="LinkedIn profile"
              className="social-link"
              href={portfolio.links.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              <Linkedin size={18} />
            </a>
            <a
              aria-label="GitHub profile"
              className="social-link"
              href={portfolio.links.github}
              rel="noreferrer"
              target="_blank"
            >
              <Github size={18} />
            </a>
            <span className="h-px w-12 bg-white/10" />
            <span className="text-sm text-slate-500">{portfolio.location}</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[390px] px-5 pb-9 pt-8 sm:max-w-[440px] lg:max-w-[460px] lg:justify-self-end">
          <div aria-hidden="true" className="portrait-ambient" />
          <div
            aria-hidden="true"
            className="portrait-sparkle portrait-sparkle-one"
          />
          <div
            aria-hidden="true"
            className="portrait-sparkle portrait-sparkle-two"
          />
          <div className="portrait-float">
            <div className="portrait-frame">
              <div className="portrait-inner">
                <Image
                  alt="Portrait of Kumkum Soni"
                  className="portrait-image"
                  fill
                  priority
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 440px, 460px"
                  src="/img.png"
                />
              </div>
            </div>
          </div>
          <div className="greeting-badge">
            <span aria-hidden="true" className="greeting-wave">
              👋
            </span>
            <span>Hello!</span>
          </div>
          <div className="portrait-status">
            <span className="portrait-status-dot" />
            Open to SDE Roles
          </div>
        </div>
      </div>
    </section>
  );
}
