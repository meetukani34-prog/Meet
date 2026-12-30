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
    <main className="min-h-screen bg-[#050505] text-[#F5EAD6]">
      <div className="mx-auto max-w-[680px] px-5 py-12 sm:py-16">
        <Link
          href="/"
          className="inline-block text-sm font-medium text-[#F97316] underline decoration-[#F97316]/70 underline-offset-4 transition hover:text-[#F5EAD6]"
        >
          Back to the Model Lab
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-[#221e19] pb-10">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#F5EAD6] sm:text-5xl">
            {SITE_CONFIG.name}
          </h1>
          <p className="mt-2.5 text-base text-[#B8A98F]">{HERO.splitLine}</p>

          <p className="mt-5 text-[15px] leading-relaxed text-[#F5EAD6]/90">
            {HERO.subheadline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-1 text-[15px]">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#F97316] underline decoration-[#F97316]/70 underline-offset-4 hover:text-[#F5EAD6]"
            >
              {SITE_CONFIG.email}
            </a>
            <span className="text-[#B8A98F]">,&nbsp;</span>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5EAD6] underline decoration-[#B8A98F]/60 underline-offset-4 hover:text-[#F97316]"
            >
              GitHub
            </a>
            <span className="text-[#B8A98F]">,&nbsp;</span>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F97316] underline decoration-[#F97316]/70 underline-offset-4 hover:text-[#F5EAD6]"
            >
              LinkedIn
            </a>
          </div>

          <ReadActions />
        </header>

        {/* At a glance */}
        <section className="border-b border-[#221e19] py-10">
          <h2 className="font-display text-2xl font-bold text-[#F5EAD6]">
            At a glance
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] text-[#B8A98F]">
            <li>
              CGPA out of 10: <strong className="text-[#F5EAD6]">8.15</strong>
            </li>
            <li>
              Solo commits on SARVAM-X:{" "}
              <strong className="text-[#F5EAD6]">94</strong>
            </li>
            <li>
              Live projects: <strong className="text-[#F5EAD6]">3 live · 1 updating</strong>
            </li>
            <li>
              Certifications:{" "}
              <strong className="text-[#F5EAD6]">{CERTIFICATIONS.length}</strong>
            </li>
          </ul>
        </section>

        {/* Projects */}
        <section className="border-b border-[#221e19] py-10">
          <h2 className="font-display text-2xl font-bold text-[#F5EAD6]">
            Projects
          </h2>

          <div className="mt-6 space-y-8">
            <article>
              <h3 className="text-[17px] font-bold text-[#F5EAD6]">
                NEXUS (co-developed)
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#F5EAD6]/90">
                {NEXUS_SPOTLIGHT.copy}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#B8A98F]">
                Features: {NEXUS_SPOTLIGHT.chips.slice(0, 4).join(", ")}.
              </p>
            </article>

            {PROJECTS.map((project) => (
              <article key={project.id}>
                <h3 className="text-[17px] font-bold text-[#F5EAD6]">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[15px] text-[#B8A98F]">
                  {project.subtitle}
                  {project.id === "sarvam-x"
                    ? " (Solo build · 94 commits)"
                    : project.id === "ayurctms"
                    ? " (Team project · Smart India Hackathon)"
                    : ""}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#F5EAD6]/90">
                  <strong className="text-[#F5EAD6]">Problem:</strong>{" "}
                  {project.problem}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#F5EAD6]/90">
                  <strong className="text-[#F5EAD6]">Build:</strong> {project.build}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#F5EAD6]/90">
                  <strong className="text-[#F5EAD6]">Result:</strong>{" "}
                  {project.result}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-4 text-[15px]">
                  {project.liveStatus === "live" ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F97316] underline decoration-[#F97316]/70 underline-offset-4 hover:text-[#F5EAD6]"
                    >
                      Live Demo
                    </a>
                  ) : (
                    <span className="text-[#D4A373]">Live Demo (updating)</span>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5EAD6] underline decoration-[#C8B99E]/60 underline-offset-4 hover:text-[#F97316]"
                  >
                    GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section className="border-b border-[#221e19] py-10">
          <h2 className="font-display text-2xl font-bold text-[#F5EAD6]">
            Leadership
          </h2>
          <div className="mt-5 space-y-6">
            {LEADERSHIP.map((item) => (
              <article key={item.role}>
                <h3 className="text-[16px] font-bold text-[#F5EAD6]">
                  {item.role}, {item.period}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#B8A98F]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="border-b border-[#221e19] py-10">
          <h2 className="font-display text-2xl font-bold text-[#F5EAD6]">
            Achievements
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-[#B8A98F]">
            {ACHIEVEMENTS.map((a) => (
              <li key={a.title}>
                <strong className="text-[#F5EAD6]">
                  {a.rank === "★" ? "Featured" : a.rank}: {a.title}.
                </strong>{" "}
                {a.detail}
              </li>
            ))}
          </ul>
        </section>

        {/* Certifications */}
        <section className="border-b border-[#221e19] py-10">
          <h2 className="font-display text-2xl font-bold text-[#F5EAD6]">
            Certifications
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-[#B8A98F]">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.name}>
                {cert.name}, {cert.issuer}
                {cert.detail ? ` — ${cert.detail}` : ""}
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section className="border-b border-[#221e19] py-10">
          <h2 className="font-display text-2xl font-bold text-[#F5EAD6]">Skills</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#B8A98F]">
            {SKILL_GROUPS.map((group) => (
              <p key={group.id}>
                <strong className="text-[#F5EAD6]">{group.id}:</strong>{" "}
                {group.skills
                  .map((s) => (s.note ? `${s.name} (${s.note})` : s.name))
                  .join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="border-b border-[#221e19] py-10">
          <h2 className="font-display text-2xl font-bold text-[#F5EAD6]">About</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#F5EAD6]/90">
            {ABOUT.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            <p className="text-[#B8A98F]">How I build: Define, Build, Ship, Learn, repeat.</p>
          </div>
        </section>

        {/* Education */}
        <section className="py-10">
          <h2 className="font-display text-2xl font-bold text-[#F5EAD6]">
            Education
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#F5EAD6]/90">
            <p>
              <strong className="text-[#F5EAD6]">{EDUCATION.institution}.</strong>{" "}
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

        <footer className="mt-6 border-t border-[#221e19] pt-6">
          <Link
            href="/"
            className="text-sm font-medium text-[#F97316] underline decoration-[#F97316]/70 underline-offset-4 hover:text-[#F5EAD6]"
          >
            Back to the Model Lab
          </Link>
        </footer>
      </div>
    </main>
  );
}
