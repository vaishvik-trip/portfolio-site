"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import profileImage from "@/profile.jpeg";
import type { PortfolioData } from "@/types/portfolio";

const riseIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface PortfolioPageProps {
  data: PortfolioData;
}

export function PortfolioPage({ data }: PortfolioPageProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-120px] top-[-160px] h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl dark:bg-cyan-500/20" />
        <div className="absolute bottom-[-180px] right-[-120px] h-[28rem] w-[28rem] rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-500/20" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10 lg:px-16">
        <header className="mb-16 flex items-center justify-between">
          <p className="text-sm font-semibold tracking-[0.22em] text-slate-600 dark:text-slate-300">
            VT / PORTFOLIO
          </p>
          <ThemeToggle />
        </header>

        <motion.section
          id="hero"
          variants={riseIn}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="grid gap-12 pb-16 lg:grid-cols-[1.3fr_1fr]"
        >
          <div>
            <div className="mb-6 inline-flex rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 p-1.5">
              <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-white/90 shadow-lg dark:border-slate-900 sm:h-32 sm:w-32">
                <Image
                  src={profileImage}
                  alt={`${data.personal.name} profile photo`}
                  className="h-full w-full object-cover object-[center_20%]"
                  priority
                />
              </div>
            </div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
              {data.personal.location} • {data.personal.experience}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {data.personal.name}
            </h1>
            <p className="mt-4 text-lg font-semibold text-slate-700 dark:text-slate-300">
              {data.personal.role}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
              {data.personal.tagline}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400">
              {data.personal.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={data.personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-500 dark:border-slate-600 dark:text-slate-200"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/30 bg-white/75 p-6 shadow-[0_24px_80px_rgba(12,26,49,0.12)] backdrop-blur dark:border-slate-700 dark:bg-slate-900/70">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Domain Snapshot
            </p>
            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                  Specialization
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{data.personal.domain}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                  Focus
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  AI-driven full-stack ownership, lending lifecycle engineering, and high-reliability transaction intelligence systems.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="about"
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-3xl border border-slate-200 bg-white/80 p-8 dark:border-slate-800 dark:bg-slate-900/65"
        >
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700 dark:text-slate-300">{data.about.summary}</p>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400">
            I work across product engineering and platform systems, with a strong bias toward ownership, performance,
            and decision intelligence in lending and payments.
          </p>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Focus Areas
            </p>
            <ul className="mt-3 grid gap-3 md:grid-cols-2 text-sm text-slate-700 dark:text-slate-300">
              {data.about.focusAreas.map((item) => (
                <li key={item} className="rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800/70">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        <motion.section
          id="experience"
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pt-16"
        >
          <h2 className="text-2xl font-semibold">Experience</h2>
          <div className="mt-7 space-y-6 border-l border-slate-300 pl-6 dark:border-slate-700">
            {data.experience.map((item) => (
              <article key={item.company} className="relative rounded-2xl border border-slate-200 bg-white/85 p-6 dark:border-slate-800 dark:bg-slate-900/70">
                <span className="absolute -left-[34px] top-8 h-3.5 w-3.5 rounded-full bg-emerald-500" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{item.duration}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.company}</h3>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{item.roles}</p>
                <ul className="mt-4 grid gap-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                  {item.highlights.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="projects"
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pt-16"
        >
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {data.projects.map((project) => (
              <article
                key={project.name}
                className="rounded-2xl border border-slate-200 bg-white/85 p-6 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70"
              >
                <h3 className="text-xl font-semibold">{project.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    Key Contributions
                  </p>
                  <ul className="mt-2 grid gap-1.5 text-sm leading-7 text-slate-700 dark:text-slate-300">
                    {project.contributions.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    Measurable Outcomes
                  </p>
                  <ul className="mt-2 grid gap-1.5 text-sm leading-7 text-slate-700 dark:text-slate-300">
                    {project.outcomes.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="skills"
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pt-16"
        >
          <h2 className="text-2xl font-semibold">Skills</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {Object.entries(data.skills).map(([group, entries]) => (
              <article key={group} className="rounded-2xl border border-slate-200 bg-white/85 p-5 dark:border-slate-800 dark:bg-slate-900/70">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{group}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {entries.map((entry) => (
                    <span
                      key={entry}
                      className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {entry}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="achievements"
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pt-16"
        >
          <h2 className="text-2xl font-semibold">Achievements</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {data.achievements.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-slate-200 bg-white/85 px-5 py-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.section
          id="contact"
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="pb-8 pt-16"
        >
          <div className="pb-8">
            <h2 className="text-2xl font-semibold">Education</h2>
            <ul className="mt-5 grid gap-3 md:grid-cols-2 text-sm text-slate-700 dark:text-slate-300">
              {data.about.education.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-slate-200 bg-white/85 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-cyan-50 to-emerald-50 p-8 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
            <h2 className="text-2xl font-semibold">Contact</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-700 dark:text-slate-300">
              Open to meaningful engineering conversations, product challenges, and platform-scale fintech opportunities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${data.personal.email}`}
                className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-500 dark:border-slate-600 dark:text-slate-200"
              >
                Email
              </a>
              <a
                href={`tel:${data.personal.phone.replace(/\s+/g, "")}`}
                className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-500 dark:border-slate-600 dark:text-slate-200"
              >
                Phone
              </a>
              <a
                href={data.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-500 dark:border-slate-600 dark:text-slate-200"
              >
                LinkedIn
              </a>
              <a
                href={data.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-500 dark:border-slate-600 dark:text-slate-200"
              >
                GitHub
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-600 dark:text-slate-400">
              {data.personal.email} • {data.personal.phone}
            </p>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
