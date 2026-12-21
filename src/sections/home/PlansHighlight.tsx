import * as React from "react";
import { Link } from "react-router-dom";
import { highlightPlanIds, plans, plansSection } from "@/content";
import { PlanCard } from "@/sections/plans/PlanCard";
import { AtlasIsland } from "@/components/layout/AtlasIsland";

/**
 * After the noren wipe you are inside the house: plans hang from one
 * shared wooden rod against shoji glow and a round sunset window.
 */
export function PlansHighlight() {
  const featuredPlans = React.useMemo(
    () =>
      highlightPlanIds
        .map((id) => plans.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [],
  );

  return (
    <section
      id="plans-highlight"
      aria-labelledby="plans-highlight-heading"
      className="interior-bg relative scroll-mt-24 overflow-hidden"
    >
      {/* shoji screen glow, left */}
      <div aria-hidden="true" className="interior-shoji pointer-events-none absolute -left-16 top-0 h-[720px] w-[420px] opacity-50 [mask-image:linear-gradient(180deg,black,transparent)]" />
      {/* round sunset window, right */}
      <div aria-hidden="true" className="interior-window pointer-events-none absolute -right-28 top-10 h-56 w-56 rounded-full opacity-35 sm:-right-10 sm:top-6 sm:h-96 sm:w-96 sm:opacity-70 md:right-16 md:opacity-100" />
      {/* tatami floor lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 opacity-25"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(251,243,228,0.5) 0 2px, transparent 2px 180px), repeating-linear-gradient(0deg, rgba(251,243,228,0.35) 0 2px, transparent 2px 64px)",
          maskImage: "linear-gradient(180deg, transparent, black)",
          WebkitMaskImage: "linear-gradient(180deg, transparent, black)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 md:pb-16 md:pt-20">
        <div className="grid items-end gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="relative z-10 max-w-xl [text-shadow:0_1px_12px_rgba(37,20,32,0.55)]">
            <p className="font-handwriting text-lg font-bold text-[#ffc9d6]">
              inside the house · minecraft hosting
            </p>
            <h2
              id="plans-highlight-heading"
              className="font-display-tight mt-3 text-4xl text-[#fbf3e4] md:text-[56px] md:leading-[1.02]"
            >
              {plansSection.homeHeading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#f3e7d3]/85">
              {plansSection.homeSub}
            </p>
          </div>

          {/* polaroid island on pin + string */}
          <div className="relative mx-auto w-full max-w-[320px] rotate-[-2deg] border-[1.5px] border-ink/80 bg-white p-4 pb-3 shadow-[6px_8px_0_rgba(20,10,18,0.35)] md:mx-0 md:justify-self-end">
            <span aria-hidden="true" className="absolute -top-9 left-1/2 h-9 w-px -translate-x-1/2 bg-[#fbf3e4]/70" />
            <span aria-hidden="true" className="absolute -top-2.5 left-1/2 z-10 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-ink/70 bg-[#e85d8a] shadow" />
            <AtlasIsland progress={1} className="w-full" />
            <p className="font-handwriting mt-1 text-center text-lg font-bold text-ink">
              your world, day 1 of forever
            </p>
          </div>
        </div>

        {/* one shared wooden rod, scrolls hang at staggered heights */}
        <div aria-hidden="true" className="relative mx-1 mt-12 hidden md:block">
          <div className="shared-rod" />
          <span className="absolute -left-2 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e8c476,#b8862f)]" />
          <span className="absolute -right-2 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e8c476,#b8862f)]" />
        </div>
        <div className="grid grid-cols-1 items-start gap-10 pt-8 md:grid-cols-3 md:gap-6 md:pt-0">
          {featuredPlans.map((plan, i) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              variant="compact"
              hangPx={[30, 12, 46][i] ?? 30}
            />
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
          <Link
            to="/plans"
            className="font-display text-lg font-bold text-[#fbf3e4] underline decoration-[#ff8fab] decoration-2 underline-offset-4 transition-colors hover:text-[#ffc9d6]"
          >
            {plansSection.seeAllLabel}
          </Link>
          <Link
            to="/vps"
            className="font-display text-base font-bold text-[#f3e7d3]/85 underline underline-offset-4 transition-colors hover:text-[#fbf3e4]"
          >
            Explore KVM VPS plans →
          </Link>
          <Link
            to="/bots"
            className="font-display text-base font-bold text-[#f3e7d3]/85 underline underline-offset-4 transition-colors hover:text-[#fbf3e4]"
          >
            Preview Bot Hosting (Miami) →
          </Link>
          <Link
            to="/plans#free-rewards"
            className="font-display text-base font-bold text-[#f3e7d3]/85 underline underline-offset-4 transition-colors hover:text-[#fbf3e4]"
          >
            Petal &amp; Bloom Discord rewards →
          </Link>
        </div>
      </div>

      <div aria-hidden="true" className="relative overflow-hidden border-y-[1.5px] border-ink/70 bg-blossom-50 py-3">
        <div className="marquee-track gap-10 pr-10 font-display text-sm font-bold uppercase tracking-[0.18em] text-ink">
          {[0, 1].map((k) => (
            <span key={k} className="flex gap-10">
              {["Paper", "Purpur", "Fabric", "Java & Bedrock", "NVMe", "Daily backups", "DDoS protection", "Singapore", "Miami", "India"].map((w) => (
                <span key={w} className="flex items-center gap-10">
                  {w}
                  <span className="text-blossom-600">✿</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
