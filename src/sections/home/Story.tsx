import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { links, story } from "@/content";
import { useQualityTier, useReducedMotion } from "@/app/QualityProvider";
import { useSmoothScroll } from "@/app/SmoothScroll";
import { StickerButton } from "@/components/sketch";
import { AtlasIsland } from "@/components/layout/AtlasIsland";
import { storyStore } from "@/lib/storyStore";

// Real voxel island (three.js), lazy so first paint is DOM. The flat SVG
// AtlasIsland is only the loading / no-WebGL fallback.
const IslandCanvas = React.lazy(() => import("@/three/IslandCanvas"));
import { cn } from "@/lib/utils";
import { StoryStatic } from "./StoryStatic";

const CHAPTER_TINTS = [
  "radial-gradient(60rem 40rem at 82% 18%, rgba(255,201,214,0.55), transparent 60%)",
  "radial-gradient(60rem 40rem at 85% 30%, rgba(255,233,222,0.8), transparent 60%)",
  "radial-gradient(60rem 40rem at 80% 22%, rgba(207,230,255,0.65), transparent 60%)",
  "radial-gradient(60rem 40rem at 84% 34%, rgba(255,241,244,0.95), transparent 60%)",
  "radial-gradient(60rem 40rem at 82% 26%, rgba(255,215,225,0.7), transparent 60%)",
  "radial-gradient(64rem 44rem at 80% 20%, rgba(255,171,194,0.6), transparent 62%)",
];

const PETALS = [
  { left: "68%", size: 14, delay: "0s", duration: "13s", drift: "60px", opacity: 0.5 },
  { left: "78%", size: 10, delay: "2.4s", duration: "16s", drift: "-40px", opacity: 0.4 },
  { left: "86%", size: 16, delay: "5s", duration: "14s", drift: "30px", opacity: 0.45 },
  { left: "58%", size: 9, delay: "7s", duration: "17s", drift: "70px", opacity: 0.35 },
  { left: "92%", size: 11, delay: "1.2s", duration: "15s", drift: "-60px", opacity: 0.4 },
  { left: "74%", size: 8, delay: "9s", duration: "12s", drift: "45px", opacity: 0.35 },
];

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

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

  React.useEffect(() => {
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? clamp01(-el.getBoundingClientRect().top / total) : 0;
      storyStore.progress = p;
      setProgress((prev) => (Math.abs(prev - p) > 0.0005 ? p : prev));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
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
    scrollToTarget(top + (total * (index + 0.02)) / count);
  };

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-label="Petalnodes hosting story"
      className="relative h-[428svh] bg-[#f7f1e5] lg:h-[552svh]"
    >
      <div
        className="sticky top-0 flex h-svh flex-col overflow-hidden bg-[#f7f1e5]"
      >
        {/* Voxel island stage: full-bleed canvas on cream, never black. */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#f7f1e5]">
          {!canvasReady ? (
            <div className="absolute inset-x-0 top-[16%] mx-auto w-72 max-w-[82vw] lg:left-auto lg:right-[6%] lg:top-1/2 lg:mx-0 lg:w-[32rem] lg:-translate-y-1/2">
              <AtlasIsland progress={progress} className="w-full" />
            </div>
          ) : null}
          <React.Suspense fallback={null}>
            <IslandCanvas inView={inView} onReady={() => setCanvasReady(true)} />
          </React.Suspense>
        </div>
        {/* Readability wash: cream rising from the bottom on mobile,
            from the left on desktop, so panels sit on paper. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#f7f1e5] via-[#f7f1e5]/88 to-transparent lg:hidden" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-[#f7f1e5] via-[#f7f1e5]/72 to-transparent lg:block" />
        {/* Soft tint that crossfades per chapter (desktop only). */}
        {CHAPTER_TINTS.map((tint, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden transition-opacity duration-700 lg:block"
            style={{ background: tint, opacity: active === i ? 1 : 0 }}
          />
        ))}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
          {PETALS.map((p, i) => (
            <span
              key={i}
              className="story-petal"
              style={
                {
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  "--petal-drift": p.drift,
                  "--petal-opacity": p.opacity,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-end px-5 pb-16 pt-24 sm:px-8 lg:items-center lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pb-20">
          {/* Chapter panels */}
          <div className="relative min-h-[23rem] sm:min-h-[25rem] lg:min-h-[30rem]">
            {chapters.map((ch, i) => {
              const d = progress * count - i;
              const opacity = Math.pow(clamp01(1 - Math.abs(d) * 1.35), 1.6);
              const isActive = i === active;
              return (
                <article
                  key={ch.id}
                  id={`chapter-${ch.id}`}
                  aria-hidden={!isActive}
                  className="absolute inset-0 flex flex-col justify-end pt-14 lg:justify-center lg:pt-0"
                  style={{
                    opacity,
                    transform: `translateY(${(-d * 44).toFixed(1)}px)`,
                    clipPath: `inset(${d < 0 ? Math.min(60, -d * 70) : 0}% 0 0 0)`,
                    pointerEvents: isActive && opacity > 0.6 ? "auto" : "none",
                    visibility: opacity <= 0.01 ? "hidden" : "visible",
                  }}
                >
                  <span aria-hidden="true" className="pointer-events-none absolute right-1 top-1 select-none font-display text-[5.5rem] font-extrabold leading-none text-ink/[0.05] lg:-top-6 lg:right-0 lg:text-[10rem]">
                    {String(i).padStart(2, "0")}
                  </span>
                  <p className="atlas-eyebrow mt-2 text-base sm:text-lg lg:mt-0">
                    {ch.kicker ?? ch.eyebrow ?? ch.vineLabel}
                  </p>
                  {i === 0 ? (
                    <h1 className="font-display-tight mt-5 max-w-2xl text-[11vw] text-ink sm:text-7xl lg:text-[5.4rem]">
                      <span className="line-mask" style={{ "--rise-delay": 0 } as React.CSSProperties}>
                        <span>Plant a seed.</span>
                      </span>
                      <span className="line-mask" style={{ "--rise-delay": 1 } as React.CSSProperties}>
                        <span>
                          Grow a{" "}
                          <span className="font-fraunces-italic font-medium text-blossom-600">
                            world.
                          </span>
                        </span>
                      </span>
                    </h1>
                  ) : (
                    <h2 className="font-display-tight mt-5 max-w-2xl text-[9.5vw] text-ink sm:text-6xl lg:text-[4.2rem]">
                      {ch.heading}
                    </h2>
                  )}
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed sm:mt-6 sm:text-base text-ink-soft sm:text-lg">
                    {ch.body}
                  </p>

                  {ch.specs ? (
                    <dl className="mt-5 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 sm:mt-7 sm:gap-x-8 sm:gap-y-5">
                      {ch.specs.map((s) => (
                        <div key={s.label} className="pt-3">
                          <div className="spec-rule mb-3" style={{ transform: `scaleX(${clamp01(d * 2.2)})` }} />
                          <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                            {s.label}
                          </dt>
                          <dd className="mt-1 font-display text-lg font-bold text-ink">
                            {s.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  {ch.panelLoaders ? (
                    <div className="mt-9 flex flex-wrap items-center gap-2.5">
                      {ch.panelLoaders.map((name) => (
                        <span
                          key={name}
                          className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-ink/10"
                        >
                          {name}
                        </span>
                      ))}
                      {ch.panelName ? (
                        <span className="text-sm font-medium text-ink-soft">
                          {ch.panelName}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  {i === 0 ? (
                    <>
                      <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9">
                        <StickerButton
                          href={links.store}
                          external
                          variant="primary"
                          size="lg"
                        >
                          {story.heroPrimaryCta}
                        </StickerButton>
                        <Link
                          to="/plans"
                          className="sticker-btn h-13 border-ink/15 bg-white px-7 text-base font-semibold text-ink hover:border-ink/30"
                        >
                          {story.heroSecondaryCta}
                        </Link>
                      </div>
                      <p className="mt-5 inline-flex items-center gap-2 font-fraunces-italic text-base text-ink-soft lg:hidden">
                        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
                        {ch.annotation}
                      </p>
                    </>
                  ) : null}

                  {ch.id === "bloom" ? (
                    <div className="mt-9">
                      <button
                        type="button"
                        onClick={() => scrollToTarget("#plans-highlight", -24)}
                        className="sticker-btn h-13 cursor-pointer bg-ink px-7 text-base font-semibold text-paper hover:bg-[#3a2d42]"
                      >
                        {ch.ctaLabel ?? "Pick your plan"}
                      </button>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>

          <div aria-hidden="true" className="relative hidden lg:block">
            <p className="atlas-eyebrow absolute bottom-2 right-10 text-lg">
              {chapters[active].annotation}
            </p>
          </div>
        </div>

        {/* Story vine (desktop) */}
        <div className="absolute right-7 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-1 lg:flex" aria-hidden="false">
          <span className="absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 bg-ink/15" aria-hidden="true" />
          <span className="absolute left-1/2 top-2 w-[2px] -translate-x-1/2 rounded bg-blossom-600 transition-[height] duration-300" style={{ height: `${progress * 92}%` }} aria-hidden="true" />
          {chapters.map((ch, i) => (
            <button key={ch.id} type="button" onClick={() => goToChapter(i)} aria-label={`Go to ${ch.vineLabel}`} className="relative z-10 grid h-9 w-9 place-items-center">
              <span className={cn("block rounded-[80%_4px_80%_4px] transition-all duration-500", i === active ? "h-4 w-4 rotate-45 bg-blossom-600" : i < active ? "h-3 w-3 rotate-45 bg-blossom-400" : "h-2.5 w-2.5 rotate-45 bg-ink/25")} />
            </button>
          ))}
        </div>
        {/* Progress rail */}
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 sm:bottom-8">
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
                  i === active
                    ? "w-10 bg-blossom-600"
                    : "w-4 bg-ink/20 group-hover:bg-ink/40",
                )}
              />
            </button>
          ))}
        </div>
        <p
          aria-hidden="true"
          className="absolute bottom-7 right-6 hidden text-[11px] font-bold uppercase tracking-[0.22em] text-ink-soft sm:block"
        >
          {chapters[active].vineLabel} · {active + 1}/{count}
        </p>
      </div>
    </section>
  );
}
