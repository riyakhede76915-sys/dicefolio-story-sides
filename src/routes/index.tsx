import { createFileRoute, ClientOnly, Link, useNavigate } from "@tanstack/react-router";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Dices, Volume2, VolumeX } from "lucide-react";
import { DieFace } from "@/components/DieFace";
import { SiteHeader, pageHead, profileJsonLd } from "@/components/SectionLayout";
import { playRollSound, speakNumber, stopSpeech } from "@/lib/sound";
import { randomFace, rollTarget } from "@/lib/dice";
import { FACE_BG, SECTIONS, sectionForFace, type FaceNumber } from "@/lib/sections";
import type { RollRequest } from "@/components/dice/DiceScene";
import { cn } from "@/lib/utils";

const DiceScene = lazy(() => import("@/components/dice/DiceScene"));

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { roll?: number } =>
    search["roll"] ? { roll: 1 } : {},
  head: () =>
    pageHead(
      "/",
      "Personal Portfolio | Journalism, Public Relations & Corporate Communication",
      "Explore the portfolio of a Journalism graduate pursuing PGDM in Public Relations and Corporate Communication at XIC, with interests in storytelling, media relations and brand communication.",
      [profileJsonLd("/")],
    ),
  component: Home,
});

const NAVIGATE_DELAY = 1300;

function DiceFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <DieFace face={1} className="w-28 animate-pulse" />
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  const { roll: autoRoll } = Route.useSearch();
  const [roll, setRoll] = useState<RollRequest | null>(null);
  const [rolling, setRolling] = useState(false);
  const [result, setResult] = useState<FaceNumber | null>(null);
  const [ready, setReady] = useState(false);
  const rollId = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [soundOn, setSoundOn] = useState(true);
  const soundRef = useRef(true);
  useEffect(() => {
    if (localStorage.getItem("dicefolio-sound") === "off") {
      soundRef.current = false;
      setSoundOn(false);
    }
  }, []);
  const toggleSound = () => {
    const next = !soundRef.current;
    soundRef.current = next;
    setSoundOn(next);
    localStorage.setItem("dicefolio-sound", next ? "on" : "off");
    if (!next) stopSpeech();
  };

  const tumbling = useRef(false);
  const startRoll = useCallback(() => {
    if (tumbling.current) return;
    tumbling.current = true;
    if (timer.current) clearTimeout(timer.current);
    setResult(null);
    setRolling(true);
    stopSpeech();
    if (soundRef.current) playRollSound();
    const pick = () => (Math.random() < 0.5 ? 1 : 2) * (Math.random() < 0.5 ? -1 : 1);
    rollId.current += 1;
    setRoll({
      id: rollId.current,
      target: rollTarget(randomFace(), { x: pick(), y: Math.random() < 0.5 ? 0 : 1, z: pick() }, Math.floor(Math.random() * 4)),
    });
  }, []);

  const onSettled = useCallback(
    (face: FaceNumber) => {
      tumbling.current = false;
      setResult(face);
      if (soundRef.current) speakNumber(face);
      timer.current = setTimeout(() => {
        navigate({ to: sectionForFace(face).path });
      }, NAVIGATE_DELAY);
    },
    [navigate],
  );

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // "Roll again" from a chapter page lands here with ?roll=1
  const autoRolled = useRef(false);
  useEffect(() => {
    if (autoRoll && ready && !autoRolled.current) {
      autoRolled.current = true;
      startRoll();
      navigate({ to: "/", search: {}, replace: true });
    }
  }, [autoRoll, ready, navigate, startRoll]);

  const landed = result ? sectionForFace(result) : null;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-6xl items-center gap-6 px-5 pb-10 pt-6 sm:px-8 lg:min-h-[calc(100vh-180px)] lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <section className="order-1 animate-rise">
          <p className="eyebrow text-muted-foreground">Riya Khede · Portfolio</p>
          <h1 className="mt-6 text-6xl leading-[0.95] sm:text-7xl lg:text-[6.5rem]">
            Every side <br className="hidden sm:block" />
            has a <em className="italic">story.</em>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
            Six sides. Six chapters. One creative journey. Roll the dice and discover mine.
          </p>
          <div className="mt-9 hidden items-center gap-5 lg:flex">
            <RollButton onClick={startRoll} disabled={rolling && !result} />
            <ResultLine landed={landed} rolling={rolling} />
          </div>
        </section>

        <section className="order-2 flex flex-col items-center">
          <div className="relative aspect-square w-full max-w-[520px]">
            <div
              aria-hidden
              className={cn(
                "absolute inset-[12%] rounded-full blur-3xl transition-colors duration-700",
                landed ? FACE_BG[landed.face] : "bg-face-1/70",
              )}
            />
            <div
              role="button"
              tabIndex={0}
              aria-label="Roll the dice"
              data-scene-ready={ready ? "" : undefined}
              onClick={startRoll}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  startRoll();
                }
              }}
              className="relative h-full w-full cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <ClientOnly fallback={<DiceFallback />}>
                <Suspense fallback={<DiceFallback />}>
                  <DiceScene roll={roll} onSettled={onSettled} onReady={() => setReady(true)} />
                </Suspense>
              </ClientOnly>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            className="mt-1 inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-1.5 text-xs transition-colors hover:bg-ink/5"
          >
            {soundOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
            Sound {soundOn ? "on" : "off"}
          </button>
          <div className="mt-2 flex flex-col items-center gap-4 lg:hidden">
            <RollButton onClick={startRoll} disabled={rolling && !result} />
            <ResultLine landed={landed} rolling={rolling} />
          </div>
        </section>
      </main>

      <section aria-labelledby="chapters" className="border-t border-ink/10">
        <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
          <h2 id="chapters" className="eyebrow text-muted-foreground">
            Or go straight to a chapter
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SECTIONS.map((s) => (
              <li key={s.face}>
                <Link
                  to={s.path}
                  className={cn(
                    "group flex h-full flex-col justify-between gap-6 rounded-2xl border border-ink/10 p-4 transition-transform hover:-translate-y-1",
                    FACE_BG[s.face],
                  )}
                >
                  <DieFace face={s.face} className="w-8 transition-transform group-hover:rotate-12" />
                  <span>
                    <span className="block text-xs text-muted-foreground">{String(s.face).padStart(2, "0")}</span>
                    <span className="font-serif text-xl">{s.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function RollButton({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-base text-paper shadow-soft transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
    >
      <Dices className="size-5" />
      Roll the Dice
    </button>
  );
}

function ResultLine({ landed, rolling }: { landed: ReturnType<typeof sectionForFace> | null; rolling: boolean }) {
  return (
    <p aria-live="polite" className="min-h-6 text-sm text-muted-foreground">
      {landed ? (
        <>
          You rolled a <span className="font-serif text-lg text-ink">{landed.face}</span> — opening{" "}
          <span className="text-ink">{landed.title}</span>…
        </>
      ) : rolling ? (
        "Rolling…"
      ) : (
        "Or simply click the dice."
      )}
    </p>
  );
}
