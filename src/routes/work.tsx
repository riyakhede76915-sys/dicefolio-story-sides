import { createFileRoute } from "@tanstack/react-router";
import { SectionLayout, pageHead } from "@/components/SectionLayout";
import { ACTIVITIES } from "@/data/activities";
import { HaierProject } from "@/components/HaierProject";

export const Route = createFileRoute("/work")({
  head: () =>
    pageHead(
      "/work",
      "Additional Experience & Activities | Riya Khede PR Portfolio",
      "Film festival marketing, Social Media Conclave volunteering, news bulletin hosting, short film art direction, debate hosting and Spell Bee — Riya Khede’s activities.",
    ),
  component: Work,
});

function Work() {
  return (
    <SectionLayout face={5} headline={<>Additional Experience <em>&amp; Activities.</em></>}>
      <ol className="relative max-w-3xl border-l border-ink/20 pl-8 sm:pl-12">
        {ACTIVITIES.map((a, i) => (
          <li key={a.title} className="relative pb-10 last:pb-0">
            <span aria-hidden className="absolute -left-[calc(2rem+5px)] top-2 size-2.5 rounded-full bg-ink sm:-left-[calc(3rem+5px)]" />
            <p className="eyebrow text-muted-foreground">
              {String(i + 1).padStart(2, "0")}
              {a.year ? ` · ${a.year}` : ""}
            </p>
            <h2 className="mt-2 text-3xl leading-tight sm:text-4xl">{a.title}</h2>
            <p className="mt-2 text-lg text-muted-foreground">{a.detail}</p>
          </li>
        ))}
      </ol>
      <HaierProject />
    </SectionLayout>
  );
}
