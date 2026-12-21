import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { links, story } from "@/content";
import { useQualityTier, useReducedMotion } from "@/app/QualityProvider";
import { useSmoothScroll } from "@/app/SmoothScroll";
import { StickerButton } from "@/components/sketch";
import { AtlasIsland } from "@/components/layout/AtlasIsland";
import { CHAPTER_RANGES, storyStore } from "@/lib/storyStore";
import { ChapterCard } from "./ChapterCard";

// Real voxel island (three.js), lazy so first paint is DOM. The flat SVG
// AtlasIsland is only the loading / no-WebGL fallback.
const IslandCanvas = React.lazy(() => import("@/three/IslandCanvas"));
import { cn } from "@/lib/utils";
import { StoryStatic } from "./StoryStatic";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Card side per chapter, like the singular site: L R L R L. */
const SIDES: Record<string, "left" | "right"> = {
  roots: "left",
  shield: "right",
  build: "left",
  neighbors: "right",
  bloom: "left",
};

const ANNOTATIONS: Record<string, string> = {
  seed: "this is your server ↓ scroll to watch it grow",
  roots: "this glowy stuff = your CPU",
  shield: "boing. not today.",
  build: "built in one click",
  neighbors: "that's us, hi!",
  bloom: "your world, day 1 of forever",
};

export function Story() {
  const { tier } = useQualityTier();
  const reducedMotion = useReducedMotion();
  if (tier === "static" || reducedMotion) return <StoryStatic />;
  return <StoryInteractive />;
}

function StoryInteractive() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const [progress, setProgress] = React.useState(0);
  const [inView, setInView] = React.useState(true);
  const [canvasReady, setCanvasReady] = React.useState(false);
  const { scrollToTarget } = useSmoothScroll();
  const chapters = story.chapters;
  const count = chapters.length;
  const active = Math.min(count - 1, Math.floor(progress * count));
  const p = progress;

  React.useEffect(() => {
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const next = total > 0 ? clamp01(-el.getBoundingClientRect().top / total) : 0;
      storyStore.progress = next;
      setProgress((prev) => (Math.abs(prev - next) > 0.0005 ? next : prev));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    // Failsafe sync: if a programmatic jump (chapter dot) lands without a
    // scroll event reaching us, progress still catches up within 300ms —
    // the story can never sit blank on a stale progress value.
    const syncId = window.setInterval(update, 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(syncId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { rootMargin: "20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goToChapter = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = CHAPTER_RANGES[index];
    const target = range ? (range.start + range.end) / 2 : index / count;
    scrollToTarget(top + total * target);
  };

  const heroOut = seg(p, 0.055, 0.115);
  const noren = seg(p, 0.955, 0.998);

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-label="Petalnodes hosting story"
      className="relative h-[760svh] bg-[#fbf3e4] lg:h-[840svh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-[#fbf3e4]">
        {/* FULL-BLEED island canvas on cream void — no sheet, no seam. */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#fbf3e4]">
          {!canvasReady ? (
            <div className="absolute left-1/2 top-[30%] w-64 max-w-[76vw] -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:right-[13%] lg:top-1/2 lg:w-80 lg:translate-x-0">
              <AtlasIsland progress={Math.max(p, 0.12)} className="w-full" />
            </div>
          ) : null}
          <React.Suspense fallback={null}>
            <IslandCanvas inView={inView} onReady={() => setCanvasReady(true)} />
          </React.Suspense>
        </div>

        {/* ---- Hero text (seed chapter, no card) ---- */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 px-5 pb-24 sm:px-8 lg:inset-y-0 lg:left-[9%] lg:right-auto lg:flex lg:w-[38%] lg:flex-col lg:justify-center lg:px-0 lg:pb-0 xl:left-[12%]"
          style={{
            opacity: 1 - heroOut,
            transform: `translateY(${-heroOut * 36}px)`,
            pointerEvents: heroOut > 0.5 ? "none" : "auto",
            visibility: heroOut >= 1 ? "hidden" : "visible",
          }}
        >
          <p className="font-handwriting max-w-[34ch] text-[15px] font-bold leading-snug text-blossom-600 sm:text-lg">
            {chapters[0].eyebrow}
          </p>
          <h1 className="font-display-tight mt-3 text-[13vw] leading-[0.98] text-ink sm:text-7xl lg:text-[92px]">
            <span className="line-mask" style={{ "--rise-delay": 0 } as React.CSSProperties}>
              <span>Plant a seed.</span>
            </span>
            <span className="line-mask" style={{ "--rise-delay": 1 } as React.CSSProperties}>
              <span>
                Grow a{" "}
                <span className="hand-oval font-fraunces-italic font-medium text-blossom-600">world.<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength={100} d="M50 3 C78 1 97 8 96 20 C95 33 72 39 46 38 C20 37 3 31 4 19 C5 8 26 2 54 4" /></svg></span>
              </span>
            </span>
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft sm:text-base lg:mt-6 lg:text-lg">
            {chapters[0].body}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-9">
            <StickerButton href={links.store} external variant="primary" size="lg">
              {story.heroPrimaryCta}
            </StickerButton>
            <Link
              to="/plans"
              className="sticker-btn h-13 border-[1.5px] border-dashed border-ink bg-white px-7 text-base font-semibold text-ink shadow-[4px_4px_0_rgba(37,26,48,0.85)] hover:bg-blossom-50"
            >
              {story.heroSecondaryCta}
            </Link>
          </div>
          <p className="mt-7 hidden items-center gap-2 text-sm font-semibold text-ink-soft lg:inline-flex">
            <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
            scroll — watch it grow
          </p>
        </div>

        {/* ---- Chapter paper cards, alternating sides ---- */}
        {chapters.slice(1).map((ch, idx) => {
          const i = idx + 1;
          const range = CHAPTER_RANGES[i];
          const side = SIDES[ch.id] ?? "left";
          const enter = easeOut(seg(p, range.start - 0.035, range.start + 0.045));
          const exit = seg(p, range.end - 0.03, range.end + 0.025);
          const shown = enter * (1 - exit);
          if (shown <= 0.001 && p > range.end + 0.03) return null;
          const dir = side === "left" ? -1 : 1;
          const x = dir * (1 - enter) * 130 + dir * exit * 130;
          const rot = dir * (1 - enter) * -5 + dir * exit * 5;
          const reveal = seg(p, range.start - 0.01, range.start + 0.045);
          const isActive = i === active && shown > 0.5;
          return (
            <div
              key={ch.id}
              id={`chapter-${ch.id}`}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-x-4 bottom-20 z-10 sm:inset-x-8 lg:inset-x-auto lg:bottom-auto lg:top-1/2 lg:w-[385px]",
                side === "left" ? "lg:left-[6%] xl:left-[9%]" : "lg:right-[6%] xl:right-[9%]",
              )}
              style={{
                opacity: shown,
                transform: `translate(${x}%, ${exit * -4}%) rotate(${rot}deg)`,
                pointerEvents: isActive ? "auto" : "none",
                visibility: shown <= 0.001 ? "hidden" : "visible",
              }}
            >
              <div className="lg:-translate-y-1/2">
                <ChapterCard
                  chapter={ch}
                  side={side}
                  reveal={reveal}
                  active={isActive}
                  onPickPlanClick={() => scrollToTarget("#plans-highlight", -24)}
                />
              </div>
            </div>
          );
        })}

        {/* ---- Handwritten annotation near the island ---- */}
        {chapters.map((ch, i) => {
          const range = CHAPTER_RANGES[i];
          if (ch.id === "bloom") return null; // caption lives in the card
          const o =
            ch.id === "seed"
              ? seg(p, 0.005, 0.03) * (1 - seg(p, 0.04, 0.075))
              : seg(p, range.start + 0.02, range.start + 0.07) *
                (1 - seg(p, range.end - 0.03, range.end + 0.01));
          if (o <= 0.01) return null;
          const side = i === 0 ? "right" : SIDES[ch.id] === "left" ? "right" : "left";
          return (
            <p
              key={ch.id}
              aria-hidden="true"
              className={cn(
                "font-handwriting pointer-events-none absolute z-10 max-w-[200px] text-center text-[15px] font-bold leading-snug text-ink/85 lg:max-w-[240px] lg:text-xl",
                ch.id === "seed"
                  ? "left-[calc(50%-100px)] top-[9.5%] lg:top-[21%]"
                  : "left-[calc(50%-100px)] top-[8.5%] lg:top-[21%]",
                side === "right" ? "lg:left-auto lg:right-[16%]" : "lg:left-[16%]",
              )}
              style={{ opacity: o, transform: `rotate(-3deg)` }}
            >
              {ANNOTATIONS[ch.id] ?? ch.annotation}
              <svg
                aria-hidden="true"
                viewBox="0 0 60 34"
                className={cn(
                  "mx-auto mt-1 block h-8 w-14 text-ink/70",
                  side === "left" && "-scale-x-100",
                )}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 4 C 22 22, 38 26, 52 24" />
                <path d="M42 17 L53 24 L43 30" />
              </svg>
            </p>
          );
        })}

        {/* ---- Progress dashes + counter ---- */}
        <div className="absolute bottom-[calc(env(safe-area-inset-bottom,0px)+1.25rem)] left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
          {chapters.map((ch, i) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => goToChapter(i)}
              aria-label={`Go to ${ch.vineLabel}`}
              aria-current={i === active ? "true" : undefined}
              className="group flex h-8 items-center px-1"
            >
              <span
                className={cn(
                  "h-[3px] rounded-full transition-all duration-500",
                  i === active ? "w-10 bg-blossom-600" : "w-4 bg-ink/25 group-hover:bg-ink/45",
                )}
              />
            </button>
          ))}
        </div>
        <p
          aria-hidden="true"
          className="font-handwriting absolute bottom-7 right-6 z-20 hidden text-base font-bold text-ink-soft sm:block"
        >
          {chapters[active].vineLabel.toLowerCase()} · {active + 1}/{count}
        </p>

        {/* ---- Noren curtain wipe into the house ---- */}
        {noren > 0 ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 flex">
            {[0, 1, 2, 3, 4].map((i) => {
              const t = easeOut(seg(noren, i * 0.07, 0.72 + i * 0.07));
              return (
                <div
                  key={i}
                  className="noren-panel relative min-w-0 flex-1"
                  style={{ backgroundColor: "#d81e5b", transform: `translateY(${(1 - t) * -102}%)` }}
                >
                  <span className="absolute left-1/2 top-[38%] grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border-2 border-[#fbf3e4]/90 text-xl text-[#fbf3e4] sm:h-16 sm:w-16 sm:text-3xl">
                    ✿
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
