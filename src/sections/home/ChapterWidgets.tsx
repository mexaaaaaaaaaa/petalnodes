import * as React from "react";

/** Live-feeling paper widgets inside the story cards (singular-site style).
 *  All values are illustrative panel mocks, labelled as previews. */

function useTicker(active: boolean, ms: number, fn: () => void) {
  const ref = React.useRef(fn);
  ref.current = fn;
  React.useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => ref.current(), ms);
    return () => window.clearInterval(id);
  }, [active, ms]);
}

export function TpsWidget({ active }: { active: boolean }) {
  const [points, setPoints] = React.useState<number[]>(() =>
    Array.from({ length: 28 }, () => 19.7 + Math.random() * 0.3),
  );
  useTicker(active, 420, () =>
    setPoints((prev) => [...prev.slice(1), 19.35 + Math.random() * 0.65]),
  );
  const tps = points[points.length - 1];
  const path = points
    .map((v, i) => `${(i / (points.length - 1)) * 260},${44 - (v - 19) * 38}`)
    .join(" ");
  return (
    <div className="widget-box" aria-label="Panel preview: server TPS">
      <div className="flex items-baseline justify-between">
        <span className="widget-label">TPS · panel preview</span>
        <span className="font-pixel text-2xl font-bold tabular-nums text-ink">
          {tps.toFixed(1)}
        </span>
      </div>
      <svg viewBox="0 0 260 48" className="mt-1 h-9 w-full lg:h-12" aria-hidden="true">
        <line x1="0" y1="6" x2="260" y2="6" stroke="#d8c7a8" strokeDasharray="3 5" />
        <polyline points={path} fill="none" stroke="#5f9e52" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <div className="flex justify-between text-[11px] font-semibold text-ink-soft">
        <span>tick time steady</span>
        <span className="text-moss">● online</span>
      </div>
    </div>
  );
}

export function HitsWidget({ active }: { active: boolean }) {
  const [hits, setHits] = React.useState(1284);
  const [burst, setBurst] = React.useState(0);
  useTicker(active, 650, () => {
    setHits((h) => h + 1 + Math.floor(Math.random() * 9));
    setBurst((b) => b + 1);
  });
  return (
    <div className="widget-box" aria-label="Shield preview: attacks bounced">
      <div className="flex items-baseline justify-between">
        <span className="widget-label">hits bounced off</span>
        <span className="font-pixel text-2xl font-bold tabular-nums text-ink">
          {hits.toLocaleString("en-IN")}
        </span>
      </div>
      <svg viewBox="0 0 260 56" className="mt-1 h-10 w-full lg:h-14" aria-hidden="true">
        <path d="M20 52 A 115 115 0 0 1 240 52" fill="none" stroke="#d81e5b" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" opacity="0.75" />
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={`${burst}-${i}`}
            cx={70 + i * 42}
            cy={10 + (i % 2) * 8}
            r="4"
            fill="#d94a3a"
            className="attack-dot"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}
        <path d="M52 52 h156" stroke="#5f9e52" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <p className="text-[11px] font-semibold text-ink-soft">DDoS + Cloudflare, always on</p>
    </div>
  );
}

const LOADERS = ["Paper", "Purpur", "Fabric", "Forge"];
export function PanelWidget({ active }: { active: boolean }) {
  const [sel, setSel] = React.useState(0);
  const [pct, setPct] = React.useState(0);
  useTicker(active, 90, () =>
    setPct((p) => {
      if (p >= 100) {
        setSel((s) => (s + 1) % LOADERS.length);
        return 0;
      }
      return p + 4;
    }),
  );
  return (
    <div className="widget-box" aria-label="Panel preview: one-click install">
      <div className="flex items-center justify-between">
        <span className="widget-label">panel.petalnodes.cloud</span>
        <span className="text-[11px] font-bold text-moss">● ready</span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {LOADERS.map((name, i) => (
          <span
            key={name}
            className={
              i === sel
                ? "rounded-[4px] border-[1.5px] border-dashed border-ink bg-[#e85d8a] px-2.5 py-1 text-xs font-bold text-ink"
                : "rounded-[4px] border-[1.5px] border-ink/25 bg-white px-2.5 py-1 text-xs font-semibold text-ink-soft"
            }
          >
            {name}
          </span>
        ))}
        <span className="rounded-[4px] border-[1.5px] border-ink/25 bg-white px-2.5 py-1 text-xs font-semibold text-ink-soft">
          Modpacks
        </span>
      </div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full border border-ink/30 bg-white">
        <div className="h-full rounded-full bg-[#ff8fab]" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1.5 text-[11px] font-semibold text-ink-soft">
        installing {LOADERS[sel]}… {pct}%
      </p>
    </div>
  );
}

const CHAT: { who: string; text: string; me?: boolean }[] = [
  { who: "you", text: "server lag ho raha hai?", me: true },
  { who: "petal support", text: "checking your node now" },
  { who: "petal support", text: "moved you to a fresh Ryzen node — try again" },
  { who: "you", text: "smooth now, thank you!", me: true },
];
export function ChatWidget({ active }: { active: boolean }) {
  // Start with the full conversation visible (never an empty box);
  // the typing loop replays afterwards, keeping >=2 messages on screen.
  const [step, setStep] = React.useState(CHAT.length);
  useTicker(active, 1500, () =>
    setStep((s) => (s >= CHAT.length + 1 ? 2 : s + 1)),
  );
  const shown = CHAT.slice(0, Math.min(step, CHAT.length));
  const typing = step < CHAT.length;
  return (
    <div className="widget-box" aria-label="Support preview: Discord chat">
      <span className="widget-label">real humans on Discord</span>
      <div className="mt-2 flex min-h-[82px] lg:min-h-[104px] flex-col gap-1.5">
        {shown.map((m, i) => (
          <div key={i} className={m.me ? "self-end" : "self-start"}>
            <span
              className={
                m.me
                  ? "inline-block rounded-[10px] rounded-br-[2px] border border-ink/40 bg-[#ffc9d6] px-2.5 py-1 text-xs font-semibold text-ink"
                  : "inline-block rounded-[10px] rounded-bl-[2px] border border-ink/25 bg-white px-2.5 py-1 text-xs font-semibold text-ink"
              }
            >
              {m.text}
            </span>
          </div>
        ))}
        {typing ? (
          <span className="inline-flex gap-1 self-start rounded-[10px] border border-ink/20 bg-white px-2.5 py-2" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="typing-dot" style={{ animationDelay: `${i * 0.18}s` }} />
            ))}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function WorldAgeWidget({ active }: { active: boolean }) {
  const [secs, setSecs] = React.useState(0);
  useTicker(active, 1000, () => setSecs((s) => s + 1));
  const hh = String(Math.floor(secs / 3600)).padStart(2, "0");
  const mm = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  return (
    <div className="widget-box" aria-label="Your world age timer">
      <div className="flex items-baseline justify-between">
        <span className="widget-label whitespace-nowrap">world age</span>
        <span className="font-pixel shrink-0 text-2xl font-bold tabular-nums text-ink">
          {hh}:{mm}:{ss}
        </span>
      </div>
      <div className="mt-2 flex items-end gap-1" aria-hidden="true">
        {[10, 16, 13, 22, 19, 28, 25, 34].map((h, i) => (
          <span
            key={i}
            className="w-full rounded-t-[3px] border border-ink/30"
            style={{
              height: `${h}px`,
              background: i % 2 ? "#ffc9d6" : "#93c07f",
              opacity: 0.45 + (i / 8) * 0.55,
            }}
          />
        ))}
      </div>
      <p className="mt-1.5 text-[11px] font-semibold text-ink-soft">
        daily backups included, from day 1
      </p>
    </div>
  );
}

export function ChapterWidget({ id, active }: { id: string; active: boolean }) {
  switch (id) {
    case "roots":
      return <TpsWidget active={active} />;
    case "shield":
      return <HitsWidget active={active} />;
    case "build":
      return <PanelWidget active={active} />;
    case "neighbors":
      return <ChatWidget active={active} />;
    case "bloom":
      return <WorldAgeWidget active={active} />;
    default:
      return null;
  }
}
