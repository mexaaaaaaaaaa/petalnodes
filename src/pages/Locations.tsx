import * as React from "react";
import { Check, MapPin } from "lucide-react";
import { links, locationsPage } from "@/content";
import {
  RoughBox,
  RoughUnderline,
  StickerButton,
  WashiTape,
} from "@/components/sketch";
import { cn } from "@/lib/utils";

export default function Locations() {
  const [selectedId, setSelectedId] = React.useState<"sg" | "miami" | "in">("miami");
  const parts = locationsPage.heading.split(locationsPage.highlightWord);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-28 pb-16">
      <header className="max-w-2xl mb-12">
        <p className="font-handwriting text-lg font-semibold text-blossom-600 mb-2">
          {locationsPage.eyebrow}
        </p>
        <h1 className="font-display-tight text-4xl sm:text-5xl md:text-6xl text-ink">
          {parts[0]}
          <RoughUnderline drawIn>{locationsPage.highlightWord}</RoughUnderline>
          {parts.slice(1).join(locationsPage.highlightWord)}
        </h1>
        <p className="mt-5 text-lg text-ink-soft leading-relaxed">
          {locationsPage.sub}
        </p>
      </header>

      {/* Hand-drawn World Map SVG */}
      <RoughBox
        seed={950}
        bgClassName="bg-paper"
        padding="p-5 sm:p-8"
        className="mb-12 shadow-[4px_5px_0_var(--color-ink)]"
      >
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-2/3">
            <svg
              viewBox="0 0 540 260"
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label="Petalnodes regions map: Miami, India, Singapore"
            >
              {/* Subtle notebook latitude / longitude grid */}
              <g stroke="#E4D6C1" strokeWidth="1" strokeDasharray="4 4">
                <line x1="20" y1="65" x2="520" y2="65" />
                <line x1="20" y1="130" x2="520" y2="130" />
                <line x1="20" y1="195" x2="520" y2="195" />
                <line x1="135" y1="20" x2="135" y2="240" />
                <line x1="270" y1="20" x2="270" y2="240" />
                <line x1="405" y1="20" x2="405" y2="240" />
              </g>

              {/* Continent silhouettes (simplified, true relative positions:
                  Miami on North America's east coast, India, Singapore) */}
              <g fill="#F1E7D6" stroke="#2B2230" strokeWidth="2" strokeLinejoin="round">
                {/* North America */}
                <path d="M18 18 L52 10 L78 10 L98 14 L120 12 L135 12 L142 18 L147 26 L153 34 L168 46 L180 56 L171 62 L165 66 L159 70 L158 76 L152 84 L148 88 L150 96 L150 100 L147 94 L142 90 L135 92 L129 92 L124 98 L124 106 L129 112 L134 112 L140 108 L138 118 L144 126 L152 132 L146 132 L138 124 L132 120 L124 118 L117 114 L112 108 L105 102 L99 92 L94 84 L88 80 L84 66 L84 54 L74 40 L52 30 L33 34 L22 30 Z" />
                {/* South America */}
                <path d="M152 132 L159 128 L171 130 L184 138 L195 150 L204 156 L218 166 L214 176 L212 186 L210 194 L201 202 L192 214 L183 220 L176 228 L172 234 L170 244 L168 254 L166 260 L164 258 L162 244 L160 230 L162 214 L165 198 L165 188 L159 180 L154 172 L150 160 L150 150 L154 142 Z" />
                {/* Africa */}
                <path d="M244 120 L246 108 L249 96 L256 88 L267 80 L274 76 L285 76 L288 82 L300 86 L309 86 L316 88 L321 94 L324 104 L327 110 L332 118 L334 126 L342 128 L346 126 L345 118 L342 138 L336 152 L330 164 L328 178 L326 188 L322 198 L318 206 L312 216 L306 218 L298 220 L296 212 L292 202 L290 188 L288 178 L290 166 L284 152 L284 142 L276 138 L266 140 L258 140 L250 134 Z" />
                {/* Europe + Asia */}
                <path d="M256 76 L256 64 L264 62 L268 58 L262 54 L268 50 L273 48 L279 44 L282 40 L282 36 L288 40 L297 38 L298 30 L306 30 L306 18 L314 10 L327 14 L352 14 L378 8 L402 2 L428 6 L453 6 L480 6 L506 10 L525 16 L537 20 L528 28 L512 36 L504 48 L484 50 L482 62 L478 74 L465 84 L456 88 L452 96 L441 106 L434 114 L434 126 L426 134 L420 138 L417 130 L412 118 L408 108 L404 106 L398 112 L392 120 L387 134 L382 126 L378 110 L372 104 L363 100 L356 98 L348 100 L345 92 L342 90 L346 100 L354 102 L358 106 L354 116 L344 122 L336 126 L333 120 L328 108 L324 94 L321 88 L324 78 L315 78 L310 76 L304 78 L300 70 L292 70 L288 62 L282 62 L276 64 L272 70 L267 76 Z" />
                {/* SE Asia islands + Australia */}
                <path d="M414 146 L428 152 L442 158 L436 164 L420 158 L412 152 Z" />
                <path d="M440 194 L441 208 L444 218 L450 218 L459 214 L466 214 L472 220 L477 222 L482 226 L488 226 L494 224 L498 216 L500 204 L498 194 L494 190 L489 188 L484 176 L483 172 L482 182 L478 184 L474 180 L472 174 L468 172 L462 176 L456 180 L450 186 L444 190 Z" />
              </g>

              {/* Soft dashed links */}
              <path
                d="M150 98 Q268 52 387 108 Q410 128 426 147"
                fill="none"
                stroke="#E2557B"
                strokeWidth="2"
                strokeDasharray="5 5"
              />

              {/* Pins */}
              {locationsPage.locations.map((loc) => {
                const active = selectedId === loc.id;
                return (
                  <g
                    key={loc.id}
                    transform={`translate(${loc.pinX}, ${loc.pinY})`}
                    onClick={() => setSelectedId(loc.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      r={active ? 14 : 9}
                      fill="#FF8FAB"
                      fillOpacity={active ? 0.38 : 0.2}
                    />
                    <circle
                      r={active ? 7 : 5.5}
                      fill={active ? "#E2557B" : "#6FAF5B"}
                      stroke="#2B2230"
                      strokeWidth="2"
                    />
                    <g
                      transform={
                        loc.id === "in"
                          ? "translate(-118, -34)"
                          : loc.id === "sg"
                            ? "translate(-52, 16)"
                            : "translate(12, -14)"
                      }
                    >
                      <rect
                        x="0"
                        y="0"
                        width={loc.city.length * 9.5 + 52}
                        height="28"
                        rx="3"
                        fill="#FBF6EE"
                        stroke="#2B2230"
                        strokeWidth="1.6"
                      />
                      <text
                        x="8"
                        y="19"
                        fill="#2B2230"
                        fontSize="14"
                        fontWeight="800"
                        fontFamily="Shantell Sans, sans-serif"
                      >
                        {loc.city} ({loc.code})
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Location Spotlight */}
          <div className="w-full lg:w-1/3 space-y-4">
            <p className="font-handwriting text-sm font-bold uppercase tracking-wider text-blossom-600">
              click a pin or card
            </p>
            {locationsPage.locations
              .filter((l) => l.id === selectedId)
              .map((loc) => (
                <div key={loc.id} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-blossom-600" aria-hidden="true" />
                    <h2 className="font-display-tight text-3xl text-ink">
                      {loc.city}{" "}
                      <span className="font-pixel text-xl text-blossom-600">
                        ({loc.code})
                      </span>
                    </h2>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                    {loc.regionLabel} · {loc.country}
                  </p>
                  <p className="text-sm text-ink-soft leading-relaxed">{loc.summary}</p>
                  {loc.botInfraNote && (
                    <p className="text-xs font-semibold text-blossom-600">
                      {loc.botInfraNote}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {loc.services.map((srv) => (
                      <span
                        key={srv}
                        className="border border-ink bg-paper-shade px-2.5 py-1 text-xs font-bold rounded-sm text-ink"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </RoughBox>

      {/* Accessible Interactive Location Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
        {locationsPage.locations.map((loc, idx) => {
          const active = loc.id === selectedId;
          return (
            <button
              key={loc.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedId(loc.id)}
              className="relative text-left w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-ink focus-visible:outline-offset-4 rounded-sm"
            >
              <div className="pointer-events-none absolute -top-2.5 left-6 z-20">
                <WashiTape
                  rotation={idx % 2 === 0 ? -4 : 4}
                  length={78}
                  color={active ? "#FF8FAB" : "#FFC9D6"}
                />
              </div>
              <RoughBox
                seed={960 + idx}
                bgClassName={active ? "bg-paper" : "bg-paper-shade"}
                padding="p-6 pt-7"
                className={cn(
                  "h-full shadow-[4px_5px_0_var(--color-ink)] transition-transform hover:-translate-y-1",
                  active && "ring-2 ring-blossom-400/60 ring-offset-4 ring-offset-paper",
                )}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display-tight text-2xl text-ink">{loc.city}</h2>
                  <span className="font-pixel text-xl text-blossom-600">{loc.code}</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink-soft mt-1">
                  {loc.regionLabel}
                </p>
                <p className="mt-3 text-sm text-ink-soft leading-relaxed">{loc.summary}</p>
                <ul className="mt-4 pt-3 border-t border-dashed border-paper-line space-y-1.5 text-xs text-ink">
                  {loc.services.map((srv) => (
                    <li key={srv} className="flex items-center gap-2 font-semibold">
                      <Check className="h-3.5 w-3.5 text-moss shrink-0" aria-hidden="true" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </RoughBox>
            </button>
          );
        })}
      </div>

      {/* Infrastructure & Status */}
      <RoughBox
        seed={980}
        bgClassName="bg-paper-shade"
        padding="p-6 sm:p-8"
        className="shadow-[4px_5px_0_var(--color-ink)]"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display-tight text-2xl text-ink">
              {locationsPage.infraHeading}
            </h2>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed">
              {locationsPage.infraNote}
            </p>
            <p className="mt-2 text-xs font-semibold text-blossom-600 leading-relaxed">
              {locationsPage.botLocationNote}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {locationsPage.infraBadges.map((b) => (
                <span
                  key={b}
                  className="border border-ink/30 bg-paper px-3 py-1 text-xs font-bold rounded-sm text-ink"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <StickerButton href={links.status} external variant="primary" size="md">
              Live Status Page
            </StickerButton>
            <StickerButton to="/plans" variant="outline" size="md">
              Minecraft Plans
            </StickerButton>
            <StickerButton to="/bots" variant="outline" size="md">
              Bot Hosting (Miami)
            </StickerButton>
          </div>
        </div>
      </RoughBox>
    </div>
  );
}
