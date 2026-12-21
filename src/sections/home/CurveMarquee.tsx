import * as React from "react";

const WORDS = ["Paper", "Spigot", "Fabric", "Forge", "Purpur", "Java & Bedrock", "Daily backups", "Instant setup"];

/**
 * 21st.dev-inspired curved marquee: words ride a hand-drawn wave path
 * (like a cherry branch) instead of a straight ticker. Own code,
 * reduced-motion safe.
 */
export function CurveMarquee() {
  const textRef = React.useRef<SVGTextPathElement | null>(null);

  React.useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let offset = 0;
    let last = performance.now();
    const tick = (now: number) => {
      offset = (offset - (now - last) * 0.028) % 50;
      last = now;
      textRef.current?.setAttribute("startOffset", `${offset}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const line = [...WORDS, ...WORDS].map((w) => `${w}  ✿  `).join("");
  return (
    <div aria-hidden="true" className="curve-marquee">
      <svg viewBox="0 0 1200 92" className="block h-[72px] w-full sm:h-[92px]" preserveAspectRatio="none">
        <defs>
          <path id="petal-wave" d="M-40 62 C 180 14, 380 96, 600 52 C 820 8, 1020 92, 1240 44" fill="none" />
        </defs>
        <path d="M-40 62 C 180 14, 380 96, 600 52 C 820 8, 1020 92, 1240 44" fill="none" stroke="#e8c9a8" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
        <text fontSize="21">
          <textPath ref={textRef} href="#petal-wave" startOffset="0%">
            {line}
            {line}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
