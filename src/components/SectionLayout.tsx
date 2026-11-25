import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Dices } from "lucide-react";
import { DieFace } from "@/components/DieFace";
import { FACE_BG, SECTIONS, sectionForFace, type FaceNumber } from "@/lib/sections";
import { cn } from "@/lib/utils";

export function SiteHeader({ current }: { current?: FaceNumber }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
      <Link to="/" className="group flex items-baseline gap-2" aria-label="Dicefolio home">
        <span className="font-serif text-2xl leading-none">Dicefolio</span>
        <span className="hidden text-xs text-muted-foreground sm:inline">by Riya Khede</span>
      </Link>
      <nav aria-label="Chapters" className="flex items-center gap-1.5 sm:gap-2">
        {SECTIONS.map((s) => (
          <Link
            key={s.face}
            to={s.path}
            title={`${s.face}. ${s.title}`}
            aria-label={`${s.face}. ${s.title}`}
            className={cn(
              "rounded-[22%] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
              current === s.face ? "ring-2 ring-ink ring-offset-2 ring-offset-transparent" : "opacity-80 hover:opacity-100",
            )}
          >
            <DieFace face={s.face} className="w-6 sm:w-7" />
          </Link>
        ))}
      </nav>
    </header>
  );
}

type Props = {
  face: FaceNumber;
  headline: ReactNode;
  children: ReactNode;
  /** Hide the previous/next chapter links (used where the page keeps a single CTA). */
  hideChapterLinks?: boolean;
};

export function SectionLayout({ face, headline, children, hideChapterLinks }: Props) {
  const section = sectionForFace(face);
  const prev = sectionForFace((((face + 4) % 6) + 1) as FaceNumber);
  const next = sectionForFace(((face % 6) + 1) as FaceNumber);

  return (
    <div className={cn("min-h-screen text-ink transition-colors duration-700", FACE_BG[face])}>
      <SiteHeader current={face} />

      <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <div className="animate-rise flex items-center gap-4">
          <DieFace face={face} className="w-10" />
          <p className="eyebrow">
            {String(face).padStart(2, "0")} — {section.title}
          </p>
        </div>
        <h1 className="animate-rise mt-8 max-w-4xl text-5xl leading-[1.02] sm:text-7xl lg:text-8xl [animation-delay:80ms]">
          {headline}
        </h1>
        <div className="animate-rise mt-14 [animation-delay:160ms]">{children}</div>
      </main>

      <footer className="border-t border-ink/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
          {hideChapterLinks ? (
            <span />
          ) : (
            <Link to={prev.path} className="group inline-flex items-center gap-2 text-sm">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-muted-foreground">{String(prev.face).padStart(2, "0")}</span> {prev.title}
            </Link>
          )}
          <div className="order-first flex w-full items-center justify-center gap-2 sm:order-none sm:w-auto">
            <Link
              to="/"
              className="rounded-full border border-ink/20 px-4 py-2 text-sm transition-colors hover:bg-ink/5"
            >
              Home
            </Link>
            <Link
              to="/"
              search={{ roll: 1 }}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-paper transition-transform hover:-translate-y-0.5"
            >
              <Dices className="size-4" /> Roll again
            </Link>
          </div>
          {hideChapterLinks ? (
            <span />
          ) : (
            <Link to={next.path} className="group inline-flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">{String(next.face).padStart(2, "0")}</span> {next.title}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
}

export const SITE_URL = "https://dicefolio-story-sides.lovable.app";

export function pageHead(path: string, title: string, description: string, extraScripts: { type: string; children: string }[] = []) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: extraScripts,
  };
}

/** Schema.org Person + ProfilePage (only facts stated on the site). */
export function profileJsonLd(path: string) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${SITE_URL}${path}`,
      mainEntity: {
        "@type": "Person",
        name: "Riya Khede",
        jobTitle: "Public Relations student",
        email: "mailto:riyakhede522399@gmail.com",
        sameAs: ["https://www.linkedin.com/in/riya-khede-2032212a7"],
        alumniOf: "PIMR Indore",
        affiliation: { "@type": "CollegeOrUniversity", name: "Xavier Institute of Communications" },
        knowsAbout: ["Public Relations", "Corporate Communication", "Media Relations", "Brand Communication", "Strategic Communication", "Storytelling"],
      },
    }),
  };
}
