import { cn } from "@/lib/utils";
import type { Verdict } from "@/data/mockTransactions";

export const verdictToken: Record<Verdict, string> = {
  ALLOWED: "var(--allowed)",
  FLAGGED: "var(--flagged)",
  BLOCKED: "var(--blocked)",
};

export function VerdictBadge({
  verdict,
  size = "sm",
  className,
}: {
  verdict: Verdict;
  size?: "sm" | "lg";
  className?: string;
}) {
  const color = verdictToken[verdict];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-sm border font-mono uppercase tracking-[0.22em]",
        size === "lg" ? "px-4 py-2 text-base" : "px-2.5 py-1 text-[11px]",
        className,
      )}
      style={{
        color,
        borderColor: `color-mix(in oklab, ${color} 45%, transparent)`,
        background: `color-mix(in oklab, ${color} 10%, transparent)`,
        boxShadow: `0 0 20px color-mix(in oklab, ${color} 18%, transparent)`,
      }}
    >
      <span
        className="inline-block rounded-full"
        style={{
          width: size === "lg" ? 8 : 6,
          height: size === "lg" ? 8 : 6,
          background: color,
          boxShadow: `0 0 10px ${color}`,
        }}
      />
      {verdict}
    </span>
  );
}
