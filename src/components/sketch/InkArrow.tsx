import * as React from "react";
import { cn } from "@/lib/utils";

export interface InkArrowProps {
  from: [number, number];
  to: [number, number];
  curvature?: number;
  seed?: number;
  stroke?: string;
  strokeWidth?: number;
  drawIn?: boolean;
  className?: string;
}

/** Simple curved arrow (formerly a rough hand-drawn stroke). */
export function InkArrow({
  from,
  to,
  curvature = 0.24,
  stroke = "#e2557b",
  strokeWidth = 2,
  className,
}: InkArrowProps) {
  const pad = 16;
  const minX = Math.min(from[0], to[0]) - pad;
  const minY = Math.min(from[1], to[1]) - pad;
  const w = Math.max(30, Math.max(from[0], to[0]) + pad - minX);
  const h = Math.max(30, Math.max(from[1], to[1]) + pad - minY);
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2 - Math.abs(to[0] - from[0]) * curvature;
  const angle = Math.atan2(to[1] - my, to[0] - mx);
  const head = 9;
  const hx1 = to[0] - head * Math.cos(angle - 0.45);
  const hy1 = to[1] - head * Math.sin(angle - 0.45);
  const hx2 = to[0] - head * Math.cos(angle + 0.45);
  const hy2 = to[1] - head * Math.sin(angle + 0.45);
  return (
    <svg
      aria-hidden="true"
      viewBox={`${minX} ${minY} ${w} ${h}`}
      className={cn("pointer-events-none overflow-visible", className)}
    >
      <path
        d={`M ${from[0]} ${from[1]} Q ${mx} ${my} ${to[0]} ${to[1]}`}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M ${hx1} ${hy1} L ${to[0]} ${to[1]} L ${hx2} ${hy2}`}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
