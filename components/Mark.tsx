import { PETALS } from "@/lib/mark";

export function Mark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="80 90 1140 1020" fill="currentColor" aria-hidden>
      {PETALS.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
