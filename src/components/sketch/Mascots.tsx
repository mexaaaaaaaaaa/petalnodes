import { PetalMark } from "@/components/layout/PetalMark";
import { cn } from "@/lib/utils";

/** Brand mark (formerly a doodle mascot). API kept for existing pages. */
export function Nodey({
  size = 64,
  className,
}: {
  size?: number;
  boil?: boolean;
  holdingSapling?: boolean;
  className?: string;
}) {
  return <PetalMark size={size} className={cn("text-blossom-600", className)} />;
}

export function Sprout({
  size = 64,
  wilted = false,
  className,
}: {
  size?: number;
  wilted?: boolean;
  boil?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", wilted ? "text-ink-soft" : "text-moss", className)}
    >
      <path d="M24 42 V26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M24 26 C 24 17, 18 12, 9 12 C 9 21, 15 26, 24 26 Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M24 22 C 24 13, 30 8, 39 8 C 39 17, 33 22, 24 22 Z"
        fill="currentColor"
      />
    </svg>
  );
}
