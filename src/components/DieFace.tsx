import { cn } from "@/lib/utils";
import { FACE_BG, PIPS, type FaceNumber } from "@/lib/sections";

/** A small flat die face used as an icon and chapter marker. */
export function DieFace({ face, className }: { face: FaceNumber; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative block aspect-square shrink-0 rounded-[22%] border border-ink/15 shadow-soft",
        FACE_BG[face],
        className,
      )}
    >
      <span className="absolute inset-[16%] grid grid-cols-3 grid-rows-3">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className="flex items-center justify-center">
            {PIPS[face].includes(i) && <span className="block aspect-square w-[72%] rounded-full bg-ink" />}
          </span>
        ))}
      </span>
    </span>
  );
}
