import { cn } from "@/lib/utils";

/** Minimal five-petal cherry-blossom mark. One shape, no doodle. */
export function PetalMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {petals.map((deg) => (
        <path
          key={deg}
          d="M24 24 C 19 16, 19 8, 24 3 C 29 8, 29 16, 24 24 Z"
          fill="currentColor"
          opacity={deg === 0 ? 1 : 0.72}
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="3.2" fill="#fff7ee" />
    </svg>
  );
}
