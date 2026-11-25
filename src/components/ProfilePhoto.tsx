import { User } from "lucide-react";
import portrait from "@/assets/riya-khede-portrait.webp.asset.json";

/** Set to the photo URL once Riya's photograph is uploaded. */
const PHOTO_URL: string | null = portrait.url;
const ALT = "Portrait of a Journalism and Public Relations student.";

export function ProfilePhoto({ className = "" }: { className?: string }) {
  return (
    <figure className={`relative w-full max-w-[340px] ${className}`}>
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-ink/25" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-ink/10 bg-card shadow-soft">
        {PHOTO_URL ? (
          <img src={PHOTO_URL} alt={ALT} width={720} height={1280} decoding="async" fetchPriority="high" className="h-full w-full object-cover object-[50%_55%]" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 border-2 border-dashed border-ink/25 text-sm text-muted-foreground">
            <User className="size-8" />
            <span className="eyebrow text-[0.6rem]">Placeholder</span> Profile photo to be added
          </div>
        )}
      </div>
    </figure>
  );
}
