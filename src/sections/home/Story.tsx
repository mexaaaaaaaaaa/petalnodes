import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { links, story } from "@/content";
import { useQualityTier, useReducedMotion } from "@/app/QualityProvider";
import { useSmoothScroll } from "@/app/SmoothScroll";
import { StickerButton } from "@/components/sketch";
import { IslandMotif } from "@/components/layout/IslandMotif";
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
      className="relative h-[470svh] bg-[#f7f1e5] lg:h-[552svh]"
    >
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden bg-[#f7f1e5]">
        {/* Soft tint that crossfades per chapter — no canvas, no 3D. */}
        {CHAPTER_TINTS.map((tint, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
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

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-6 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Chapter panels */}
          <div className="relative min-h-[30rem] sm:min-h-[28rem] lg:min-h-[30rem]">
            {chapters.map((ch, i) => {
              const d = progress * count - i;
              const opacity = clamp01(1 - Math.abs(d) * 1.7);
              const isActive = i === active;
              return (
                <article
                  key={ch.id}
                  id={`chapter-${ch.id}`}
                  aria-hidden={!isActive}
                  className="absolute inset-0 flex flex-col justify-center"
                  style={{
                    opacity,
                    transform: `translateY(${(-d * 44).toFixed(1)}px)`,
                    clipPath: `inset(${d < 0 ? Math.min(100, -d * 130) : 0}% 0 0 0)`,
                    pointerEvents: isActive && opacity > 0.6 ? "auto" : "none",
                    visibility: opacity <= 0.01 ? "hidden" : "visible",
                  }}
                >
                  {i === 0 ? (
                    <IslandMotif className="island-bob mb-1 w-28 self-start sm:w-36 lg:hidden" />
                  ) : null}
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blossom-600">
                    {ch.kicker ?? ch.eyebrow ?? ch.vineLabel}
                  </p>
                  {i === 0 ? (
                    <h1 className="font-display-tight mt-5 max-w-2xl text-[12vw] text-ink sm:text-7xl lg:text-[5.4rem]">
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
                    <h2 className="font-display-tight mt-5 max-w-2xl text-[10.5vw] text-ink sm:text-6xl lg:text-[4.2rem]">
                      {ch.heading}
                    </h2>
                  )}
                  <p className="mt-4 max-w-xl text-base sm:mt-6 leading-relaxed text-ink-soft sm:text-lg">
                    {ch.body}
                  </p>

                  {ch.specs ? (
                    <dl className="mt-9 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5">
                      {ch.specs.map((s) => (
                        <div key={s.label} className="border-t border-ink/10 pt-3">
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
                      <p className="mt-6 inline-flex sm:mt-10 items-center gap-2 font-fraunces-italic text-base text-ink-soft">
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

          {/* Growing island visual — flat SVG, cream stage, no canvas. */}
          <div aria-hidden="true" className="relative hidden items-center justify-center lg:flex">
            <div
              className="absolute rounded-full border border-dashed border-blossom-400/40 transition-transform duration-300"
              style={{
                width: 460,
                height: 460,
                transform: `scale(${(0.78 + progress * 0.3).toFixed(3)})`,
              }}
            />
            <div
              className="relative transition-transform duration-300"
              style={{
                transform: `translateY(${(-progress * 26).toFixed(1)}px) scale(${(0.84 + progress * 0.3).toFixed(3)})`,
              }}
            >
              <div className="island-bob">
                <IslandMotif dome={active >= 2} className="w-[30rem] max-w-full" />
              </div>
            </div>
            <p className="absolute -bottom-2 left-1/2 w-max -translate-x-1/2 font-fraunces-italic text-base text-ink-soft">
              {chapters[active].annotation}
            </p>
          </div>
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
