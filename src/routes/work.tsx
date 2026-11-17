import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, ImageIcon } from "lucide-react";
import { SectionLayout, pageHead } from "@/components/SectionLayout";
import { CATEGORIES, PROJECTS, type Category, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work")({
  head: () =>
    pageHead(
      "My Work",
      "Stories I've been a part of — PR & media, social media, event management, creative projects and hosting by Riya Khede.",
    ),
  component: Work,
});

function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-ink/35 px-2 py-0.5 text-xs text-muted-foreground">
      <span className="eyebrow text-[0.6rem]">Placeholder</span> {children}
    </span>
  );
}

function Work() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const [open, setOpen] = useState<string | null>(null);
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <SectionLayout face={5} headline={<>Stories I've been <em>a part of.</em></>}>
      <div role="group" aria-label="Filter by category" className="-mx-1 flex flex-wrap gap-2">
        {(["All", ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              filter === c ? "border-ink bg-ink text-paper" : "border-ink/20 hover:bg-ink/5",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {list.map((p) => (
          <li key={p.id}>
            <ProjectCard project={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
          </li>
        ))}
      </ul>
    </SectionLayout>
  );
}

function ProjectCard({ project: p, open, onToggle }: { project: Project; open: boolean; onToggle: () => void }) {
  const panelId = `project-${p.id}`;
  return (
    <article className="h-full rounded-3xl border border-ink/10 bg-card shadow-soft">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start justify-between gap-6 p-6 text-left sm:p-8"
      >
        <span>
          <span className="eyebrow text-muted-foreground">{p.category}</span>
          <span className="mt-3 block font-serif text-3xl leading-tight">{p.title}</span>
          <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {p.year ? <span>{p.year}</span> : <Placeholder>Year</Placeholder>}
            <span aria-hidden className="text-muted-foreground">·</span>
            {p.role ? <span>{p.role}</span> : <Placeholder>Role</Placeholder>}
          </span>
          <span className="mt-4 block leading-relaxed text-muted-foreground">{p.description}</span>
        </span>
        <ChevronDown
          className={cn("mt-1 size-5 shrink-0 transition-transform duration-300", open && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-6 border-t border-ink/10 px-6 pb-8 pt-6 sm:px-8">
            <div>
              <p className="eyebrow text-muted-foreground">Details</p>
              {p.details.length ? (
                <ul className="mt-3 space-y-1.5">
                  {p.details.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                      {d}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3">
                  <Placeholder>Project details to be added</Placeholder>
                </p>
              )}
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Images</p>
              {p.images.length ? (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {p.images.map((img) => (
                    <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
                  ))}
                </div>
              ) : (
                <div className="mt-3 flex aspect-[16/7] items-center justify-center gap-2 rounded-xl border border-dashed border-ink/30 text-sm text-muted-foreground">
                  <ImageIcon className="size-4" /> Placeholder — images to be added
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
