import { cn } from "@/lib/utils";

/** Clean pill badge (formerly a rotated rubber stamp). */
export function Stamp({
  text,
  size = "md",
  className,
}: {
  text: string;
  rotation?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "stamp-in inline-flex select-none items-center rounded-[3px] border-2 border-blossom-600/70 bg-blossom-50/80 font-semibold uppercase tracking-[0.12em] text-blossom-600 ring-1 ring-inset ring-blossom-600/25",
        size === "sm" ? "px-2 py-0.5 text-[10px] leading-4" : "px-2.5 py-1 text-[11px] leading-4",
        className,
      )}
    >
      {text}
    </span>
  );
}
