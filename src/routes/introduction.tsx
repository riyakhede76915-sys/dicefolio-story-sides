import { createFileRoute } from "@tanstack/react-router";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { SectionLayout, pageHead, profileJsonLd } from "@/components/SectionLayout";

export const Route = createFileRoute("/introduction")({
  head: () =>
    pageHead("/introduction", "Introduction | Riya Khede, Public Relations Student & PR Portfolio", "Meet Riya Khede, a Journalism and Mass Communication graduate pursuing PGDM in Public Relations and Corporate Communication at XIC, focused on storytelling and media relations.", [profileJsonLd("/introduction")]),
  component: Introduction,
});

function Introduction() {
  return (
    <SectionLayout face={1} headline={<>Ideas. Stories. <em>Connections.</em></>}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <ProfilePhoto />
          <h2 className="mt-8 font-serif text-3xl leading-snug sm:text-4xl">Hello, I'm Riya Khede.</h2>
        </div>
        <div className="max-w-2xl space-y-6 text-lg leading-relaxed">
          <p>
            A Journalism and Mass Communication graduate currently pursuing PGDM in Public Relations and
            Corporate Communication at Xavier Institute of Communications (XIC).
          </p>
          <p>
            I'm an aspiring PR professional interested in storytelling, brand communication, media relations and
            creative strategy.
          </p>
          <ul className="flex flex-wrap gap-2 pt-4">
            {["Storytelling", "Brand communication", "Media relations", "Creative strategy"].map((t) => (
              <li key={t} className="rounded-full border border-ink/20 px-4 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionLayout>
  );
}
