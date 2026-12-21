import * as React from "react";
import { AtlasIsland } from "./AtlasIsland";

const SESSION_KEY = "petalnodes-entry-seen";

/**
 * Singular-site loader: cream void, centred island illustration,
 * handwritten "planting your world", sans "warming the lanterns.",
 * hand-drawn wavy progress line (solid + dotted) with pink %,
 * then a plain crossfade into the hero. Once per session,
 * reduced-motion safe, hard timeout failsafe.
 */
export function EntryCurtain() {
  const [phase, setPhase] = React.useState<"loading" | "opening" | "done">(() => {
    if (typeof window === "undefined") return "done";
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return "done";
    } catch {
      /* storage unavailable — still play once */
    }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return "done";
    return "loading";
  });
  const [pct, setPct] = React.useState(4);

  React.useEffect(() => {
    if (phase === "done") return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    let raf = 0;
    const timers: number[] = [];
    const start = performance.now();
    const DURATION = 1500;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timers.push(window.setTimeout(() => setPhase("opening"), 240));
        timers.push(window.setTimeout(() => setPhase("done"), 900));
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
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-[#fbf3e4] transition-opacity duration-[600ms]"
      style={{ opacity: phase === "opening" ? 0 : 1, pointerEvents: "none" }}
      aria-hidden="true"
    >
      <div
        className="flex flex-col items-center gap-5 px-6 text-center transition-transform duration-[600ms]"
        style={{ transform: phase === "opening" ? "translateY(-14px)" : "none" }}
      >
        <div className="relative">
          <AtlasIsland progress={0.3 + pct / 150} className="island-bob w-60 sm:w-64" />
          {/* mascot watering the sprout */}
          <svg viewBox="0 0 64 64" className="absolute -bottom-1 -right-8 w-14" aria-hidden="true">
            <rect x="22" y="26" width="22" height="22" rx="3" fill="#fff7ee" stroke="#251a30" strokeWidth="2" />
            <circle cx="29" cy="36" r="2.2" fill="#251a30" />
            <circle cx="38" cy="36" r="2.2" fill="#251a30" />
            <path d="M30 43 q4 3 8 0" fill="none" stroke="#251a30" strokeWidth="2" strokeLinecap="round" />
            <path d="M33 26 q-2-8-9-9 M33 26 q1-9 8-11" fill="none" stroke="#5f9e52" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="22" cy="16" rx="6" ry="3.5" fill="#93c07f" transform="rotate(-24 22 16)" />
            <ellipse cx="43" cy="13" rx="6" ry="3.5" fill="#6faf5b" transform="rotate(20 43 13)" />
            <path d="M44 38 l12-5 3 8-11 4z" fill="#ffc9d6" stroke="#251a30" strokeWidth="2" strokeLinejoin="round" />
            <path d="M58 44 q3 5 0 8 M52 46 q2 4 0 7" fill="none" stroke="#7fb8d8" strokeWidth="2" strokeLinecap="round" />
            <path d="M27 48 v7 M40 48 v7" stroke="#251a30" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="font-handwriting text-[32px] font-bold leading-tight text-ink sm:text-4xl">
            planting your world
          </p>
          <p className="mt-1.5 text-[15px] font-medium text-ink-soft">
            {pct >= 100 ? "all grown!" : "warming the lanterns."}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <svg width="300" height="12" viewBox="0 0 300 12" className="w-56 sm:w-72" aria-hidden="true">
            <path d={wave} fill="none" stroke="#d8c7a8" strokeWidth="2" strokeDasharray="1 6" strokeLinecap="round" />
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
          <span className="font-handwriting text-xl font-bold tabular-nums text-blossom-600">
            {pct}%
          </span>
        </div>
      </div>
    </div>
  );
}
