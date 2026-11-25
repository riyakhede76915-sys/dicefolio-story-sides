import { createFileRoute } from "@tanstack/react-router";
import { SectionLayout, pageHead } from "@/components/SectionLayout";

export const Route = createFileRoute("/experience")({
  head: () =>
    pageHead("/experience", "Experience | PR & Media Relations Internships — Riya Khede", "PR internship at Archer Public Relations and social media internship at Skillgenic: media relations, press releases and brand communication experience."),
  component: Experience,
});

const roles = [
  {
    org: "Archer Public Relations",
    place: "Indore",
    role: "Public Relations Intern",
    when: "June – December 2025 · 7 months",
    body: "Exposure to media handling, press release drafting, press conference processes, client interviews and crisis-related communication.",
  },
  {
    org: "Skillgenic",
    place: "Indore",
    role: "Social Media Manager Intern",
    when: "2024 · 1 month",
    body: "Experience in social media management and digital communication.",
  },
];

const beyond = [
  "Managed marketing at Prestige International Film Festival (2022–2023).",
  "Volunteered at Social Media Conclave, DAVV, Indore (2022).",
  "Hosted a news bulletin.",
  "Managed art direction for a short film.",
  "Hosted a Hindi debate competition at school.",
  "Participated in interschool Spell Bee competitions.",
];

const certifications = [
  "Event Management Certification Course — affiliated with PIMR",
  "Introduction to Advertising — upGrad",
];

const skills = [
  "Project Management",
  "Communication",
  "Problem-solving",
  "MS Word",
  "MS Excel",
  "Written and Verbal English Proficiency",
];

function Experience() {
  return (
    <SectionLayout face={4} headline={<>Learning on the <em>job.</em></>}>
      <div className="grid gap-5 md:grid-cols-2">
        {roles.map((r) => (
          <article key={r.org} className="rounded-3xl border border-ink/10 bg-card p-7 shadow-soft sm:p-9">
            <p className="eyebrow text-muted-foreground">{r.when}</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">{r.org}</h2>
            <p className="mt-1 text-muted-foreground">{r.place}</p>
            <p className="mt-6 font-medium">{r.role}</p>
            <p className="mt-2 leading-relaxed">{r.body}</p>
          </article>
        ))}
      </div>

      <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-4xl sm:text-5xl">
          Beyond the <em>Job Description</em>
        </h2>
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {beyond.map((b, i) => (
            <li key={b} className="flex gap-6 py-4 text-lg">
              <span className="w-6 shrink-0 font-serif text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              {b}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl">Certifications</h2>
          <ul className="mt-6 space-y-3">
            {certifications.map((c) => (
              <li key={c} className="rounded-2xl border border-ink/10 bg-card px-5 py-4">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-3xl">Skills</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {skills.map((s) => (
              <li key={s} className="rounded-full border border-ink/20 px-4 py-2 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SectionLayout>
  );
}
