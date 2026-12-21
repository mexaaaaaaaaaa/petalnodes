import * as React from "react";
import { Link } from "react-router-dom";
import { highlightPlanIds, plans, plansSection } from "@/content";
import { PlanCard } from "@/sections/plans/PlanCard";
import { AtlasIsland } from "@/components/layout/AtlasIsland";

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
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mb-12 grid items-end gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blossom-600">
            Minecraft hosting
          </p>
          <h2
            id="plans-highlight-heading"
            className="font-display-tight mt-4 text-4xl text-ink md:text-5xl"
          >
            {plansSection.homeHeading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            {plansSection.homeSub}
          </p>
        </div>

        <div className="relative rotate-[-2deg] border-[1.5px] border-ink/80 bg-white p-4 pb-3 shadow-[6px_8px_0_rgba(37,26,48,0.16)]">
          <AtlasIsland progress={1} className="w-full" />
          <p className="atlas-eyebrow mt-1 text-center text-lg">your world, day 1 of forever</p>
        </div>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {featuredPlans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            variant="compact"
            className={plan.ourPick ? "md:-translate-y-2" : undefined}
          />
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
        <Link
          to="/plans"
          className="font-display text-lg font-bold text-ink underline decoration-blossom-400 underline-offset-4 transition-colors hover:text-blossom-600"
        >
          {plansSection.seeAllLabel}
        </Link>
        <Link
          to="/vps"
          className="font-display text-base font-bold text-ink-soft underline underline-offset-4 transition-colors hover:text-blossom-600"
        >
          Explore KVM VPS plans →
        </Link>
        <Link
          to="/bots"
          className="font-display text-base font-bold text-ink-soft underline underline-offset-4 transition-colors hover:text-blossom-600"
        >
          Preview Bot Hosting (Miami) →
        </Link>
        <Link
          to="/plans#free-rewards"
          className="font-display text-base font-bold text-ink-soft underline underline-offset-4 transition-colors hover:text-blossom-600"
        >
          Petal &amp; Bloom Discord rewards →
        </Link>
      </div>
          <div aria-hidden="true" className="mt-16 overflow-hidden border-y-[1.5px] border-ink/70 bg-blossom-50 py-3">
        <div className="marquee-track gap-10 pr-10 font-display text-sm font-bold uppercase tracking-[0.18em] text-ink">
          {[0,1].map((k)=>(<span key={k} className="flex gap-10">{["Paper","Purpur","Fabric","Java & Bedrock","NVMe","Daily backups","DDoS protection","Singapore","Miami","India"].map((w)=>(<span key={w} className="flex items-center gap-10">{w}<span className="text-blossom-600">✿</span></span>))}</span>))}
        </div>
      </div>
    </section>
  );
}
