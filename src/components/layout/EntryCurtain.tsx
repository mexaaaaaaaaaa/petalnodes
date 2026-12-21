import * as React from "react";
import { AtlasIsland } from "./AtlasIsland";

const SESSION_KEY = "petalnodes-entry-seen";
const PANELS = [0, 1, 2, 3, 4];

function captionFor(pct: number) {
  if (pct >= 100) return "all grown!";
  if (pct >= 55) return "warming the lanterns.";
  return "planting your world…";
}

/**
 * Cream entry loader recreating petalnode.vercel.app's feel: floating
 * island, staged handwritten captions, hand-drawn wavy progress line with
 * raspberry percentage, then a soft fade while the hero rises beneath.
 * Once per session, reduced-motion safe, hard timeout failsafe.
 */
export function EntryCurtain() {
  const [phase, setPhase] = React.useState<"loading" | "opening" | "done">(
    () => {
      if (typeof window === "undefined") return "done";
      try {
        if (window.sessionStorage.getItem(SESSION_KEY)) return "done";
      } catch {
        /* storage unavailable — still play once */
      }
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        return "done";
      }
      return "loading";
    },
  );
  const [pct, setPct] = React.useState(0);

  React.useEffect(() => {
    if (phase === "done") return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    let raf = 0;
    const timers: number[] = [];
    const start = performance.now();
    const DURATION = 1400;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timers.push(window.setTimeout(() => setPhase("opening"), 220));
        timers.push(window.setTimeout(() => setPhase("done"), 1250));
      }
    };
    raf = requestAnimationFrame(tick);
    timers.push(window.setTimeout(() => setPhase("done"), 3200));

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
      root.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    if (phase === "done") document.documentElement.style.overflow = "";
  }, [phase]);

  if (phase === "done") return null;

  const wave =
    "M2 6 Q 16 1, 30 6 T 58 6 T 86 6 T 114 6 T 142 6 T 170 6 T 198 6 T 226 6 T 254 6 T 282 6 T 298 6";

  return (
    <div className="entry-curtain" data-phase={phase} aria-hidden="true">
      <div className="entry-curtain__panels">
        {PANELS.map((i) => (
          <div
            key={i}
            className="entry-curtain__panel"
            style={{ "--panel-index": i } as React.CSSProperties}
          />
        ))}
      </div>
      <div className="entry-curtain__content">
        <div className="relative grid place-items-center">
          <svg viewBox="0 0 300 300" className="w-64 sm:w-72" aria-hidden="true">
            <circle cx="150" cy="150" r="132" fill="none" stroke="#e4d6c1" strokeWidth="7" strokeLinecap="round" strokeDasharray="760 90" transform="rotate(115 150 150)" />
            <circle cx="150" cy="150" r="132" fill="none" stroke="#251a30" strokeWidth="7" strokeLinecap="round" pathLength={100} strokeDasharray={`${pct * 0.9} 100`} transform="rotate(115 150 150)" style={{ transition: "stroke-dasharray 90ms linear" }} />
          </svg>
          <AtlasIsland progress={0.25 + pct / 140} className="island-bob absolute w-44 sm:w-52" />
        </div>
        <div>
          <p className="font-fraunces-italic text-3xl text-ink sm:text-4xl">
            {captionFor(pct)}
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            petalnodes · minecraft, vps &amp; bot hosting
          </p>
        </div>
        <div className="flex items-center gap-3">
          <svg width="300" height="12" viewBox="0 0 300 12" className="w-56 sm:w-72">
            <path
              d={wave}
              fill="none"
              stroke="#d8c7a8"
              strokeWidth="2"
              strokeDasharray="1 6"
              strokeLinecap="round"
            />
            <path
              d={wave}
              fill="none"
              stroke="#251a30"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={`${pct} 100`}
            />
          </svg>
          <span className="font-fraunces-italic text-lg font-semibold text-blossom-600 tabular-nums">
            {pct}%
          </span>
        </div>
      </div>
    </div>
  );
}
