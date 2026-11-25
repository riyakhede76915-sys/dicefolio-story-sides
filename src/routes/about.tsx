import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionLayout, pageHead } from "@/components/SectionLayout";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead("/about", "About Me | Riya Khede, Fashion PR & Luxury Brand Communication", "Why Riya Khede is drawn to Fashion PR, luxury brand communication, strategic communication and storytelling — the interests behind her PR portfolio."),
  component: About,
});

const values = [
  "Continuous improvement",
  "Reliability",
  "Organisation",
  "Responsibility",
  "Time management",
  "Structured planning",
  "Listening",
  "Collaboration",
];

function About() {
  return (
    <SectionLayout
      face={2}
      hideChapterLinks
      headline={<>Creative by instinct. <em>Strategic</em> by thought.</>}
    >
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div className="max-w-2xl space-y-6 text-lg leading-relaxed">
          <p>
            I'm motivated, creative and a quick learner — someone who believes the best work comes from caring about
            the details and always looking for ways to do better.
          </p>
          <p>
            I'm drawn to <span className="font-serif text-2xl italic">fashion PR</span>,{" "}
            <span className="font-serif text-2xl italic">luxury brands</span>, communication and storytelling — the
            spaces where a brand's voice and the story behind it come together.
          </p>
          <div className="pt-6">
            <Link
              to="/education"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-paper transition-transform hover:-translate-y-0.5"
            >
              Explore My Journey
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <div>
          <p className="eyebrow text-muted-foreground">What I value</p>
          <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
            {values.map((v) => (
              <li key={v} className="py-3 font-serif text-2xl">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionLayout>
  );
}
