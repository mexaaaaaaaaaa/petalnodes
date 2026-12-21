import { cn } from "@/lib/utils";

/** Subtle washi strip, kept sparing in the clean redesign. */
export function WashiTape({
  rotation = -3,
  length = 76,
  color = "#f9dce6",
  className,
}: {
  rotation?: number;
  length?: number;
  color?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none h-5 select-none rounded-[2px]", className)}
      style={{
        width: `${length}px`,
        transform: `rotate(${rotation}deg)`,
        backgroundColor: color,
        opacity: 0.85,
      }}
    />
  );
}
