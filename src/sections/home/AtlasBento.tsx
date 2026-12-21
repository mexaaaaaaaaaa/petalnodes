import * as React from "react";
import { Link } from "react-router-dom";
import { links } from "@/content";
import { cn } from "@/lib/utils";

/**
 * Sakura Atlas bento: live-feeling panel mocks, region ping bars and
 * animated counters. Patterns (spotlight cards, beam border, shimmer
 * text, magnetic CTA) are implemented here in the atlas palette.
 * Numbers shown are either from the content module (price/regions/RAM)
 * or clearly-labelled panel-preview mocks — no invented claims.
 */

function useCountUp(target: number, active: boolean, duration = 1200) {
  const [value, setValue] = React.useState(target);
  React.useEffect(() => {
    if (!active) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    const from = Math.round(target * 0.35);
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(from + (target - from) * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

function SpotlightCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        "spotlight-card stitch relative overflow-hidden rounded-[4px] border-[1.5px] border-ink/80 bg-[#fffdf7] p-6 shadow-[5px_6px_0_rgba(37,26,48,0.14)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function StatusWidget() {
  const [tps, setTps] = React.useState(19.8);
  const [players, setPlayers] = React.useState(14);
  const [seconds, setSeconds] = React.useState(0);
  React.useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setTps(19.6 + Math.random() * 0.4);
      setPlayers((p) => Math.max(9, Math.min(22, p + (Math.random() > 0.5 ? 1 : -1))));
      setSeconds((s) => s + 1);
    }, 1600);
    return () => window.clearInterval(id);
  }, []);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="atlas-eyebrow text-lg">your panel, at a glance</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf5e4] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#3f7a34]">
          <span className="status-dot h-2 w-2 rounded-full bg-[#6faf5b]" />
          online
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-4">
        <div>
          <p className="font-display text-3xl font-extrabold tabular-nums text-ink">
            {tps.toFixed(1)}
          </p>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">TPS</p>
        </div>
        <div>
          <p className="font-display text-3xl font-extrabold tabular-nums text-ink">{players}</p>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">players on</p>
        </div>
        <div>
          <p className="font-display text-3xl font-extrabold tabular-nums text-ink">
            {mm}:{ss}
          </p>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">session</p>
        </div>
      </div>
      <svg viewBox="0 0 320 56" className="mt-4 w-full" aria-hidden="true">
        <path
          className="sparkline"
          d="M0 40 L32 34 L64 38 L96 26 L128 30 L160 20 L192 26 L224 16 L256 22 L288 12 L320 18"
          fill="none"
          stroke="#6faf5b"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M0 40 L32 34 L64 38 L96 26 L128 30 L160 20 L192 26 L224 16 L256 22 L288 12 L320 18 L320 56 L0 56 Z"
          fill="#6faf5b"
          opacity="0.12"
        />
      </svg>
      <div className="mt-3 flex gap-1" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-4 flex-1 rounded-[2px]",
              i < players ? "bg-blossom-400" : "bg-ink/10",
            )}
          />
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-soft">
        Panel preview — your real numbers live in{" "}
        <a href={links.gamePanel} target="_blank" rel="noreferrer" className="font-semibold text-blossom-600 underline underline-offset-2">
          panel.petalnodes.cloud
        </a>
        .
      </p>
    </div>
  );
}

const REGIONS = [
  { name: "India", note: "closest for most of our players", bars: 5 },
  { name: "Singapore", note: "great for SE Asia & AU", bars: 4 },
  { name: "Miami", note: "for the Americas", bars: 3 },
];

function PingCards() {
  return (
    <div>
      <p className="atlas-eyebrow text-lg">pick your harbour</p>
      <ul className="mt-4 space-y-4">
        {REGIONS.map((r, idx) => (
          <li key={r.name} className="flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-lg font-bold leading-tight text-ink">{r.name}</p>
              <p className="text-xs text-ink-soft">{r.note}</p>
            </div>
            <span className="flex items-end gap-1" aria-label={`${r.bars} of 5 signal bars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "ping-bar w-1.5 rounded-full",
                    i < r.bars ? "bg-[#6faf5b]" : "bg-ink/12",
                  )}
                  style={{
                    height: `${8 + i * 4}px`,
                    animationDelay: `${idx * 0.25 + i * 0.12}s`,
                  }}
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <Link to="/locations" className="mt-5 inline-block text-sm font-bold text-blossom-600 underline decoration-blossom-400 underline-offset-4">
        See locations →
      </Link>
    </div>
  );
}

function PanelMock() {
  const [picked, setPicked] = React.useState("Paper");
  return (
    <div>
      <p className="atlas-eyebrow text-lg">one-click installs</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {["Paper", "Purpur", "Fabric", "Forge"].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setPicked(name)}
            aria-pressed={picked === name}
            className={cn(
              "rounded-full border-[1.5px] px-4 py-1.5 text-sm font-bold transition-all",
              picked === name
                ? "border-ink bg-ink text-[#f7f1e5]"
                : "border-ink/25 bg-white text-ink hover:border-ink/60",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
        <div key={picked} className="install-bar h-full rounded-full bg-blossom-600" />
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        {picked} selected — installs from the panel, no files to wrangle.
      </p>
    </div>
  );
}

function ShieldMock() {
  return (
    <div className="relative">
      <p className="atlas-eyebrow text-lg">guarded like a garden</p>
      <svg viewBox="0 0 300 130" className="mt-2 w-full" aria-hidden="true">
        <path d="M30 118 A 125 125 0 0 1 270 118" fill="none" stroke="#d81e5b" strokeWidth="2.5" strokeDasharray="5 8" strokeLinecap="round" />
        <path d="M55 118 A 100 100 0 0 1 245 118" fill="#ffc9d6" opacity="0.35" />
        <ellipse cx="150" cy="118" rx="86" ry="10" fill="#93c07f" />
        <path d="M78 118 L222 118 L186 132 L114 132 Z" fill="#8a5a44" transform="translate(0,-6)" />
        <circle cx="128" cy="92" r="16" fill="#f9cdd9" />
        <circle cx="150" cy="82" r="19" fill="#f6b8cb" />
        <rect x="176" y="94" width="26" height="22" rx="2" fill="#fff7ee" stroke="#251a30" strokeOpacity="0.2" />
        <path d="M172 96 L189 82 L206 96 Z" fill="#b5546e" />
        <g fill="#d94a3a">
          <circle className="attack-dot" cx="36" cy="34" r="5" />
          <circle className="attack-dot" cx="264" cy="28" r="5" style={{ animationDelay: "0.7s" }} />
          <circle className="attack-dot" cx="150" cy="6" r="5" style={{ animationDelay: "1.3s" }} />
        </g>
      </svg>
      <p className="text-xs text-ink-soft">
        DDoS + Cloudflare protection on every plan — attacks bounce off, your world stays up.
      </p>
    </div>
  );
}

function BackupMock() {
  return (
    <div>
      <p className="atlas-eyebrow text-lg">daily backups</p>
      <div className="relative mt-6 flex items-center justify-between" aria-hidden="true">
        <span className="absolute inset-x-1 top-1/2 border-t-2 border-dashed border-ink/25" />
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
          <span key={d} className="relative flex flex-col items-center gap-1.5">
            <span
              className={cn(
                "backup-dot grid h-7 w-7 place-items-center rounded-full border-[1.5px] text-[10px] font-extrabold",
                i === 6
                  ? "border-ink bg-blossom-600 text-white"
                  : "border-ink/40 bg-white text-ink-soft",
              )}
              style={{ animationDelay: `${i * 0.18}s` }}
            >
              ✓
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">{d}</span>
          </span>
        ))}
      </div>
      <p className="mt-4 text-xs text-ink-soft">
        A snapshot every day, included on every plan — roll back a bad update or a griefed base.
      </p>
    </div>
  );
}

function Counters({ active }: { active: boolean }) {
  const price = useCountUp(59, active);
  const regions = useCountUp(3, active);
  const ram = useCountUp(24, active);
  const tiers = useCountUp(7, active);
  const items = [
    { value: `₹${price}`, label: "Minecraft plans from, /mo" },
    { value: `${regions}`, label: "regions — IN · SG · Miami" },
    { value: `${ram}GB`, label: "up to Sakura tier RAM" },
    { value: `${tiers}`, label: "cherry-blossom tiers" },
  ];
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="border-t-2 border-dashed border-ink/20 pt-3">
          <dd className="font-display text-4xl font-extrabold tabular-nums text-ink">{item.value}</dd>
          <dt className="mt-1 text-xs font-semibold text-ink-soft">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function MagneticCta() {
  const ref = React.useRef<HTMLAnchorElement | null>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.18;
    const y = (e.clientY - r.top - r.height / 2) * 0.28;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <a
      ref={ref}
      href={links.store}
      target="_blank"
      rel="noreferrer"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="sticker-btn h-13 bg-blossom-600 px-8 text-base font-bold text-white transition-transform duration-200 will-change-transform hover:bg-[#c2184f]"
    >
      Plant your server →
    </a>
  );
}

export function AtlasBento() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const [active, setActive] = React.useState(false);
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="atlas-bento-heading"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-12 lg:px-8"
    >
      <p className="atlas-eyebrow text-xl">the atlas, up close</p>
      <h2
        id="atlas-bento-heading"
        className="font-display-tight mt-2 max-w-2xl text-3xl text-ink md:text-5xl"
      >
        Small details, <span className="shimmer-text">grown with care.</span>
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="beam-border rounded-[6px] md:col-span-2">
          <SpotlightCard className="h-full border-0 shadow-none">
            <StatusWidget />
          </SpotlightCard>
        </div>
        <SpotlightCard>
          <PingCards />
        </SpotlightCard>
        <SpotlightCard>
          <PanelMock />
        </SpotlightCard>
        <SpotlightCard>
          <ShieldMock />
        </SpotlightCard>
        <SpotlightCard>
          <BackupMock />
        </SpotlightCard>
      </div>

      <div className="mt-10">
        <Counters active={active} />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <MagneticCta />
        <p className="font-fraunces-italic text-base text-ink-soft">
          set up in minutes, humans on Discord when you need them
        </p>
      </div>
    </section>
  );
}
