import * as React from "react";
import { cn } from "@/lib/utils";

/** Clean underline accent (formerly a hand-drawn rough stroke). */
export function RoughUnderline({
  children,
  className,
}: {
  children: React.ReactNode;
  seed?: number;
  drawIn?: boolean;
  className?: string;
}) {
  return <span className={cn("clean-underline", className)}>{children}</span>;
}

export function RoughCircle({
  children,
  className,
}: {
  children: React.ReactNode;
  seed?: number;
  drawIn?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 ring-1 ring-inset ring-blossom-400/70",
        className,
      )}
    >
      {children}
    </span>
  );
}
