import type { Metadata } from "next";
import Link from "next/link";
import {
  SITE_CONFIG,
  HERO,
  NEXUS_SPOTLIGHT,
  PROJECTS,
  LEADERSHIP,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  SKILL_GROUPS,
  ABOUT,
  EDUCATION,
} from "@/content";
import { ReadActions } from "@/components/ReadActions";

export const metadata: Metadata = {
  title: "Meet Ukani — Plain Text Summary",
  description:
    "Recruiter-friendly plain-text overview of Meet Ukani's projects, leadership, achievements, certifications, skills, and education.",
};

export default function ReadPage() {
  return (
    <main className="min-h-screen bg-[#080c12] text-slate-100">
      <div className="mx-auto max-w-[680px] px-5 py-12 sm:py-16">
        <Link
          href="/"
          className="inline-block text-sm font-medium text-cyan-400 underline decoration-cyan-400/70 underline-offset-4 transition hover:text-cyan-300"
        >
          Back to the Model Lab
        </Link>

        {/* Header */}
        <header className="mt-8 pb-10 border-b border-slate-800/90">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {SITE_CONFIG.name}
          </h1>
          <p className="mt-2.5 text-base text-slate-200">{HERO.splitLine}</p>

          <p className="mt-5 text-[15px] leading-relaxed text-slate-200">
            {HERO.subheadline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-1 text-[15px]">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-cyan-400 underline decoration-cyan-400/70 underline-offset-4 hover:text-cyan-300"
            >
              {SITE_CONFIG.email}
            </a>
            <span className="text-slate-400">,&nbsp;</span>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-100 underline decoration-slate-500 underline-offset-4 hover:text-white"
            >
              GitHub
            </a>
            <span className="text-slate-400">,&nbsp;</span>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 underline decoration-cyan-400/70 underline-offset-4 hover:text-cyan-300"
            >
              LinkedIn
            </a>
          </div>

          <ReadActions />
        </header>

        {/* At a glance */}
        <section className="py-10 border-b border-slate-800/90">
          <h2 className="font-display text-2xl font-bold text-white">
            At a glance
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] text-slate-200">
            <li>
              CGPA out of 10: <strong className="text-white">8.15</strong>
            </li>
            <li>
              Solo commits on SARVAM-X:{" "}
              <strong className="text-white">94</strong>
            </li>
            <li>
              Live projects: <strong className="text-white">4</strong>
            </li>
            <li>
              Certifications:{" "}
              <strong className="text-white">{CERTIFICATIONS.length}</strong>
            </li>
          </ul>
        </section>

        {/* Projects */}
        <section className="py-10 border-b border-slate-800/90">
          <h2 className="font-display text-2xl font-bold text-white">
            Projects
          </h2>

          <div className="mt-6 space-y-8">
            {/* NEXUS */}
            <article>
              <h3 className="text-[17px] font-bold text-white">
                NEXUS (co-developed)
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-200">
                {NEXUS_SPOTLIGHT.copy}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                Features: {NEXUS_SPOTLIGHT.chips.slice(0, 4).join(", ")}.
              </p>
            </article>

            {/* All Experiment Runs */}
            {PROJECTS.map((project) => (
              <article key={project.id}>
                <h3 className="text-[17px] font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[15px] text-slate-300">
                  {project.subtitle}
                  {project.id === "sarvam-x"
                    ? " (Solo build · 94 commits)"
                    : project.id === "ayurctms"
                    ? " (Team project · Smart India Hackathon)"
                    : ""}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-200">
                  <strong className="text-white">Problem:</strong>{" "}
                  {project.problem}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-200">
                  <strong className="text-white">Build:</strong> {project.build}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-200">
                  <strong className="text-white">Result:</strong>{" "}
                  {project.result}
                </p>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block text-[15px] text-cyan-400 underline decoration-cyan-400/70 underline-offset-4 hover:text-cyan-300"
                >
                  {project.liveUrl}
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section className="py-10 border-b border-slate-800/90">
          <h2 className="font-display text-2xl font-bold text-white">
            Leadership
          </h2>
          <div className="mt-5 space-y-6">
            {LEADERSHIP.map((item) => (
              <article key={item.role}>
                <h3 className="text-[16px] font-bold text-white">
                  {item.role}, {item.period}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-200">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="py-10 border-b border-slate-800/90">
          <h2 className="font-display text-2xl font-bold text-white">
            Achievements
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-slate-200">
            {ACHIEVEMENTS.map((a) => (
              <li key={a.title}>
                <strong className="text-white">
                  {a.rank === "★" ? "Featured" : a.rank}: {a.title}.
                </strong>{" "}
                {a.detail}
              </li>
            ))}
          </ul>
        </section>

        {/* Certifications */}
        <section className="py-10 border-b border-slate-800/90">
          <h2 className="font-display text-2xl font-bold text-white">
            Certifications
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-slate-200">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.name}>
                {cert.name}, {cert.issuer}
                {cert.detail ? ` — ${cert.detail}` : ""}
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section className="py-10 border-b border-slate-800/90">
          <h2 className="font-display text-2xl font-bold text-white">Skills</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-200">
            {SKILL_GROUPS.map((group) => (
              <p key={group.id}>
                <strong className="text-white">{group.id}:</strong>{" "}
                {group.skills
                  .map((s) => (s.note ? `${s.name} (${s.note})` : s.name))
                  .join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="py-10 border-b border-slate-800/90">
          <h2 className="font-display text-2xl font-bold text-white">About</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-200">
            {ABOUT.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            <p>How I build: Define, Build, Ship, Learn, repeat.</p>
          </div>
        </section>

        {/* Education */}
        <section className="py-10">
          <h2 className="font-display text-2xl font-bold text-white">
            Education
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-200">
            <p>
              <strong className="text-white">{EDUCATION.institution}.</strong>{" "}
              {EDUCATION.degree}. CGPA {EDUCATION.cgpa}.
            </p>
            <p>
              {EDUCATION.semesters
                .map((s) => `${s.label} ${s.value}`)
                .join(", ")}
              .
            </p>
            <p>
              Best Semester 2 marks:{" "}
              {EDUCATION.bestMarks
                .map((m) => `${m.subject} ${m.score}`)
                .join(", ")}
              .
            </p>
          </div>
        </section>

        <footer className="mt-6 border-t border-slate-800/90 pt-6">
          <Link
            href="/"
            className="text-sm font-medium text-cyan-400 underline decoration-cyan-400/70 underline-offset-4 hover:text-cyan-300"
          >
            Back to the Model Lab
          </Link>
        </footer>
      </div>
    </main>
  );
}
