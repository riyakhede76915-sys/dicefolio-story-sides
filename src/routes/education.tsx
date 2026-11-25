import { createFileRoute } from "@tanstack/react-router";
import { SectionLayout, pageHead } from "@/components/SectionLayout";

export const Route = createFileRoute("/education")({
  head: () =>
    pageHead("/education", "Education | Journalism & PGDM in Public Relations — Riya Khede", "Riya Khede’s education: PGDM in Public Relations and Corporate Communication at XIC, BA in Journalism and Mass Communication at PIMR Indore, and schooling in Indore."),
  component: Education,
});

const timeline = [
  {
    when: "Currently pursuing",
    title: "PGDM in Public Relations and Corporate Communication",
    place: "Xavier Institute of Communications (XIC)",
    current: true,
  },
  {
    when: "2022 – 2025",
    title: "BA in Journalism and Mass Communication",
    place: "Prestige Institute of Management and Research, Indore",
  },
  {
    when: "2022",
    title: "Schooling",
    place: "St. Raphael's Higher Secondary School, Indore",
  },
];

function Education() {
  return (
    <SectionLayout face={3} headline={<>Where the <em>learning</em> happened.</>}>
      <ol className="relative max-w-3xl border-l border-ink/25 pl-8 sm:pl-12">
        {timeline.map((item) => (
          <li key={item.title} className="relative pb-14 last:pb-0">
            <span
              aria-hidden
              className={
                "absolute -left-[calc(2rem+7px)] top-2 size-3.5 rounded-full border-2 border-ink sm:-left-[calc(3rem+7px)] " +
                (item.current ? "bg-ink" : "bg-face-3")
              }
            />
            <p className="eyebrow text-muted-foreground">{item.when}</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">{item.title}</h2>
            <p className="mt-2 text-lg">{item.place}</p>
          </li>
        ))}
      </ol>
    </SectionLayout>
  );
}
