import * as React from "react";
import type { StoryChapterContent } from "@/content";
import { HandIcon, StickerButton, WashiTape, type HandIconName } from "@/components/sketch";
import { ChapterWidget } from "./ChapterWidgets";
import { cn } from "@/lib/utils";

const CHAPTER_ICONS: Record<string, HandIconName> = {
  roots: "cpu",
  shield: "shield",
  build: "wrench",
  neighbors: "chat",
  bloom: "petal",
};

export interface ChapterCardProps {
  chapter: StoryChapterContent;
  side: "left" | "right";
  /** 0..1 content reveal, staggered top → bottom like the singular site. */
  reveal?: number;
  active?: boolean;
  onPickPlanClick?: () => void;
  className?: string;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * One paper card at a time over the full-bleed island canvas:
 * white-cream sheet, 1.5px plum border, stacked sheet behind offset +
 * rotated, pink washi tape on top, live widget, dotted-leader spec rows.
 */
export function ChapterCard({
  chapter,
  side,
  reveal = 1,
  active = false,
  onPickPlanClick,
  className,
}: ChapterCardProps) {
  const block = (i: number): React.CSSProperties => {
    const t = clamp01(reveal * 2.4 - i * 0.1);
    return { opacity: t, transform: `translateY(${(1 - t) * 14}px)` };
  };
  const icon = CHAPTER_ICONS[chapter.id] ?? "sprout";

  return (
    <div data-chapter-card={chapter.id} className={cn("relative", className)}>
      {/* stacked sheet behind */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[4px] border-[1.5px] border-ink/70 bg-[#f3e7d3]"
        style={{ transform: `rotate(${side === "left" ? -2.2 : 2.2}deg) translate(${side === "left" ? -7 : 7}px, 9px)` }}
      />
      <article className="paper-card relative flex max-h-[58svh] flex-col overflow-hidden px-4 pb-4 pt-5 sm:px-6 lg:max-h-none lg:min-h-[540px] lg:px-7 lg:pb-7 lg:pt-8">
        <div aria-hidden="true" className="absolute -top-1 left-1/2 z-20 -translate-x-1/2">
          <WashiTape rotation={side === "left" ? -4 : 4} length={92} color="#f6b8cb" />
        </div>

        <div style={block(0)} className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 lg:h-9 lg:w-9 place-items-center rounded-full border-[1.5px] border-ink/70 bg-blossom-50 text-blossom-600">
            <HandIcon name={icon} size={20} />
          </span>
          <p className="font-handwriting text-[15px] font-bold uppercase tracking-[0.14em] text-blossom-600 sm:text-base">
            {chapter.kicker ?? chapter.vineLabel}
          </p>
        </div>

        <h2
          style={block(1)}
          className="font-display-tight mt-2 text-[24px] leading-[1.05] text-ink sm:text-[34px] lg:mt-4 lg:text-[40px]"
        >
          {chapter.heading}
        </h2>

        <p
          style={block(2)}
          className="mt-2 text-[13.5px] leading-snug text-ink-soft sm:text-[15.5px] lg:mt-3 lg:text-base lg:leading-relaxed"
        >
          {chapter.body}
        </p>

        <div style={block(3)} className="mt-3 lg:mt-5">
          <ChapterWidget id={chapter.id} active={active} />
        </div>

        {chapter.specs && chapter.specs.length > 0 ? (
          <dl style={block(4)} className="mt-3 space-y-1.5 lg:mt-5 lg:space-y-2.5">
            {chapter.specs.map((spec, specIdx) => (
              <div key={spec.label} className={specIdx >= 2 ? "hidden items-baseline gap-2 lg:flex" : "flex items-baseline gap-2"}>
                <dt className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  {spec.label}
                </dt>
                <span aria-hidden="true" className="dotted-leader" />
                <dd className="shrink-0 font-pixel text-[15px] font-bold tabular-nums text-ink lg:text-base">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {chapter.panelLoaders ? (
          <p style={block(4)} className="mt-3 text-[13px] lg:text-sm font-semibold text-ink-soft lg:mt-5">
            {chapter.panelLoaders.join(" · ")}
            {chapter.panelName ? (
              <span className="block font-handwriting text-base text-blossom-600">
                inside {chapter.panelName}
              </span>
            ) : null}
          </p>
        ) : null}

        {chapter.ctaLabel ? (
          <div style={block(5)} className="mt-4 lg:mt-auto lg:pt-6">
            <StickerButton variant="primary" size="lg" onClick={onPickPlanClick} className="w-full sm:w-auto">
              {chapter.ctaLabel}
            </StickerButton>
            <p className="font-fraunces-italic mt-3 text-[15px] text-ink-soft">
              {chapter.polaroidCaption ?? chapter.annotation}
            </p>
          </div>
        ) : null}
      </article>
    </div>
  );
}
