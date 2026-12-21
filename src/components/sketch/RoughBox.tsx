import * as React from "react";
import { cn } from "@/lib/utils";

export interface RoughBoxProps {
  seed: number;
  fill?: boolean;
  fillColor?: string;
  bgClassName?: string;
  padding?: string;
  roughness?: number;
  strokeWidth?: number;
  drawIn?: boolean;
  strokeClassName?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Clean card. Kept the historic RoughBox name/API so every page benefits
 * from the redesign without markup changes; the hand-drawn SVG border
 * is gone in favour of a 1px border, soft shadow and generous radius.
 */
export function RoughBox({
  fill = false,
  bgClassName,
  padding = "p-6",
  className,
  children,
}: RoughBoxProps) {
  const bg = fill
    ? "bg-blossom-50"
    : bgClassName && bgClassName !== "bg-paper-shade"
      ? bgClassName
      : "bg-white";
  return (
    <div
      className={cn(
        "atlas-card stitch relative rounded-[4px] border-[1.5px] border-ink/80 shadow-[5px_6px_0_rgba(37,26,48,0.14)]",
        bg,
        padding,
        className,
      )}
    >
      {children}
    </div>
  );
}
