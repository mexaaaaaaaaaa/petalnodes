import * as React from "react";
import { Link } from "react-router-dom";
import { highlightPlanIds, plans, plansSection } from "@/content";
import { PlanCard } from "@/sections/plans/PlanCard";
import { PetalMark } from "@/components/layout/PetalMark";

const STATS = [
  { value: "₹59/mo", label: "Minecraft plans from" },
  { value: "3 regions", label: "Singapore · Miami · India" },
  { value: "Daily", label: "Backups included" },
  { value: "24GB", label: "Up to Sakura tier" },
];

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

        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#241a2b] p-7 text-[#f7efe6]">
          <PetalMark
            size={120}
            className="pointer-events-none absolute -right-6 -top-6 text-blossom-400/25"
          />
          <dl className="relative grid grid-cols-2 gap-x-6 gap-y-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-2xl font-bold">{s.value}</dd>
                <dt className="mt-1 text-[13px] text-[#f7efe6]/60">{s.label}</dt>
              </div>
            ))}
          </dl>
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
    </section>
  );
}
