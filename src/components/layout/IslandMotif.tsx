import { cn } from "@/lib/utils";

/**
 * Small floating-island motif (soil cone, cherry tree, house, lanterns)
 * drawn as flat SVG — the calm centrepiece of the entry loader and hero,
 * recreating the reference site's island without a 3D canvas.
 */
export function IslandMotif({
  className,
  dome = false,
}: {
  className?: string;
  dome?: boolean;
}) {
  return (
    <svg viewBox="0 0 320 260" fill="none" aria-hidden="true" className={cn("shrink-0", className)}>
      {dome ? (
        <path
          d="M28 148 A 140 140 0 0 1 292 148"
          stroke="#d81e5b"
          strokeWidth="1.5"
          strokeDasharray="3 7"
          strokeLinecap="round"
          opacity="0.55"
        />
      ) : null}
      {/* soil cone */}
      <path d="M52 148 L268 148 L196 232 Q160 252 124 232 Z" fill="#8a5a44" />
      <path d="M52 148 L268 148 L240 182 L80 182 Z" fill="#a06a4e" />
      <ellipse cx="160" cy="148" rx="108" ry="16" fill="#7fae6d" />
      <ellipse cx="160" cy="144" rx="108" ry="15" fill="#93c07f" />
      {/* pond */}
      <ellipse cx="216" cy="150" rx="30" ry="6" fill="#bcd9e8" />
      {/* tree */}
      <path d="M118 144 C 116 118, 112 104, 102 90 M118 144 C 120 120, 128 106, 140 94" stroke="#6b4a3a" strokeWidth="7" strokeLinecap="round" />
      <circle cx="92" cy="76" r="30" fill="#f6b8cb" />
      <circle cx="128" cy="58" r="36" fill="#f9cdd9" />
      <circle cx="162" cy="80" r="28" fill="#f4a9c0" />
      <circle cx="120" cy="88" r="24" fill="#fbdce6" />
      {/* house */}
      <g>
        <rect x="186" y="112" width="42" height="32" rx="2" fill="#fff7ee" stroke="#251a30" strokeOpacity="0.18" />
        <path d="M180 114 L207 94 L234 114 Z" fill="#b5546e" />
        <rect x="200" y="124" width="13" height="20" rx="6" fill="#6b4a3a" />
        <rect x="190" y="120" width="8" height="8" rx="1" fill="#ffd98a" />
      </g>
      {/* lanterns */}
      <g stroke="#251a30" strokeOpacity="0.35">
        <path d="M70 132 v10" />
        <path d="M252 128 v10" />
      </g>
      <circle cx="70" cy="148" r="6" fill="#ffc75a" />
      <circle cx="252" cy="144" r="6" fill="#ffc75a" />
      {/* drifting petals */}
      <g fill="#f4a9c0">
        <ellipse cx="52" cy="70" rx="6" ry="3.5" transform="rotate(-24 52 70)" opacity="0.8" />
        <ellipse cx="272" cy="58" rx="7" ry="4" transform="rotate(20 272 58)" opacity="0.7" />
        <ellipse cx="238" cy="96" rx="5" ry="3" transform="rotate(-14 238 96)" opacity="0.8" />
        <ellipse cx="76" cy="108" rx="5" ry="3" transform="rotate(28 76 108)" opacity="0.65" />
      </g>
    </svg>
  );
}
