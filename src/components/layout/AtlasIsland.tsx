import * as React from "react";
import { cn } from "@/lib/utils";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const spring = (t: number) => {
  const c = 1.70158;
  const u = t - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
};

/**
 * Sakura Atlas island: one layered SVG that starts as a pencil sketch and
 * "colors in" through a growing circular reveal as scroll progress rises,
 * while roots, shield dome, trees, house and lanterns grow chapter by
 * chapter. Pure function of `progress` (0-1), fully reversible, no canvas.
 */
export function AtlasIsland({
  progress = 1,
  className,
}: {
  progress?: number;
  className?: string;
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = clamp01(progress);
  const revealR = 26 + seg(p, 0.04, 0.92) * 320;
  const soil = 0.32 + seg(p, 0.1, 0.3) * 0.68;
  const roots = seg(p, 0.14, 0.32);
  const domeIn = seg(p, 0.34, 0.5);
  const domeOut = 1 - seg(p, 0.6, 0.72) * 0.75;
  const tree = spring(seg(p, 0.5, 0.64));
  const house = spring(seg(p, 0.55, 0.69));
  const pond = seg(p, 0.58, 0.7);
  const lanterns = seg(p, 0.68, 0.8);
  const bloom = seg(p, 0.84, 1);

  const island = (sketch: boolean) => (
    <g
      style={
        sketch
          ? { filter: "grayscale(1) contrast(0.92)", opacity: 0.5 }
          : undefined
      }
    >
      {/* soil cone + roots */}
      <g
        style={{
          transform: `scaleY(${soil})`,
          transformOrigin: "160px 148px",
          transformBox: "view-box",
        }}
      >
        <path d="M52 148 L268 148 L196 234 Q160 254 124 234 Z" fill="#8a5a44" />
        <path d="M52 148 L268 148 L240 184 L80 184 Z" fill="#a06a4e" />
        <g
          stroke="#5d3d2c"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity={roots}
        >
          <path d="M140 160 C132 182 118 196 104 206" />
          <path d="M160 164 C160 188 154 206 146 220" />
          <path d="M182 160 C190 180 202 194 214 202" />
        </g>
        <g fill="#ffc75a" opacity={roots}>
          <circle cx="128" cy="188" r="4" />
          <circle cx="176" cy="200" r="3.4" />
          <circle cx="154" cy="216" r="3" />
        </g>
      </g>
      <ellipse cx="160" cy="148" rx="108" ry="16" fill="#7fae6d" />
      <ellipse cx="160" cy="144" rx="108" ry="15" fill="#93c07f" />
      {/* pond */}
      <ellipse cx="222" cy="150" rx={30 * pond} ry={6 * pond} fill="#bcd9e8" />
      {/* seed sprout (always there) */}
      <g stroke="#5f9e52" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M160 144 C160 132 159 124 160 116" />
      </g>
      <path d="M160 122 C148 114 140 118 141 126 C148 129 156 127 160 122 Z" fill="#6faf5b" />
      <path d="M160 118 C171 109 180 112 180 121 C173 124 164 123 160 118 Z" fill="#93c07f" />
      {/* cherry tree */}
      <g
        style={{
          transform: `scale(${Math.max(0.001, tree)})`,
          transformOrigin: "118px 146px",
          transformBox: "view-box",
          opacity: tree > 0.02 ? 1 : 0,
        }}
      >
        <path
          d="M118 146 C116 118 112 104 102 90 M118 146 C120 120 128 106 140 94"
          stroke="#6b4a3a"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="92" cy="76" r="30" fill="#f6b8cb" />
        <circle cx="128" cy="58" r="36" fill="#f9cdd9" />
        <circle cx="162" cy="80" r="28" fill="#f4a9c0" />
        <circle cx="120" cy="88" r="24" fill="#fbdce6" />
      </g>
      {/* house */}
      <g
        style={{
          transform: `scale(${Math.max(0.001, house)})`,
          transformOrigin: "207px 146px",
          transformBox: "view-box",
          opacity: house > 0.02 ? 1 : 0,
        }}
      >
        <rect x="186" y="112" width="42" height="34" rx="2" fill="#fff7ee" stroke="#251a30" strokeOpacity="0.18" />
        <path d="M180 114 L207 94 L234 114 Z" fill="#b5546e" />
        <rect x="200" y="124" width="13" height="22" rx="6" fill="#6b4a3a" />
        <rect x="190" y="120" width="8" height="8" rx="1" fill="#ffd98a" />
      </g>
      {/* lanterns */}
      <g opacity={lanterns}>
        <g stroke="#251a30" strokeOpacity="0.4">
          <path d="M70 130 v12" />
          <path d="M252 126 v12" />
          <path d="M96 138 v10" />
        </g>
        <circle cx="70" cy="148" r="6.5" fill="#ffc75a" className="lantern-glow" />
        <circle cx="252" cy="144" r="6.5" fill="#ffc75a" className="lantern-glow" />
        <circle cx="96" cy="153" r="5" fill="#ffd98a" className="lantern-glow" />
      </g>
      {/* bloom petals */}
      <g fill="#f4a9c0" opacity={0.35 + bloom * 0.65}>
        <ellipse cx="52" cy="70" rx="6" ry="3.5" transform="rotate(-24 52 70)" />
        <ellipse cx="272" cy="58" rx="7" ry="4" transform="rotate(20 272 58)" />
        <ellipse cx="238" cy="96" rx="5" ry="3" transform="rotate(-14 238 96)" />
        <ellipse cx="76" cy="108" rx="5" ry="3" transform="rotate(28 76 108)" />
        <ellipse cx="292" cy="118" rx="6" ry="3.5" transform="rotate(16 292 118)" opacity={bloom} />
        <ellipse cx="34" cy="128" rx="6" ry="3.5" transform="rotate(-18 34 128)" opacity={bloom} />
      </g>
    </g>
  );

  return (
    <svg
      viewBox="0 0 320 268"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <clipPath id={`reveal-${uid}`}>
          <circle cx="160" cy="140" r={revealR} />
        </clipPath>
        <pattern
          id={`hatch-${uid}`}
          width="7"
          height="7"
          patternTransform="rotate(45)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="#251a30" strokeWidth="1" opacity="0.16" />
        </pattern>
      </defs>
      {island(true)}
      <rect x="0" y="0" width="320" height="268" fill={`url(#hatch-${uid})`} opacity={1 - seg(p, 0.04, 0.92)} />
      <g clipPath={`url(#reveal-${uid})`}>{island(false)}</g>
      {p < 0.96 ? (
        <circle
          cx="160"
          cy="140"
          r={revealR}
          stroke="#d81e5b"
          strokeWidth="1.6"
          strokeDasharray="3 7"
          strokeLinecap="round"
          opacity="0.5"
        />
      ) : null}
      {/* shield dome */}
      <path
        d="M24 150 A 142 142 0 0 1 296 150"
        stroke="#d81e5b"
        strokeWidth="2"
        strokeDasharray="4 8"
        strokeLinecap="round"
        opacity={domeIn * domeOut * 0.75}
        style={{
          transform: `scale(${0.82 + domeIn * 0.18})`,
          transformOrigin: "160px 150px",
          transformBox: "view-box",
        }}
      />
    </svg>
  );
}
