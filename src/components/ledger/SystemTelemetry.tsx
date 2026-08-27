import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function useCountUp(target: number, run: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    let frame = 0;
    const total = 24;
    const id = setInterval(() => {
      frame += 1;
      setValue(Math.round((target * frame) / total));
      if (frame >= total) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [target, run]);
  return value;
}

interface Cell {
  label: string;
  value: string;
  sub: string;
  tone?: "signal" | "allowed" | "flagged" | "blocked";
}

export function SystemTelemetry({
  policies,
  evaluated,
  blocked,
  flagged,
  integrityOk,
}: {
  policies: number;
  evaluated: number;
  blocked: number;
  flagged: number;
  integrityOk: boolean;
}) {
  const p = useCountUp(policies, true);
  const e = useCountUp(evaluated, true);

  const cells: Cell[] = [
    { label: "ACTIVE POLICIES", value: String(p), sub: "COMPILED", tone: "signal" },
    { label: "EVALUATED", value: String(e), sub: "TRANSACTIONS" },
    {
      label: "INTERVENTIONS",
      value: `${blocked} / ${flagged}`,
      sub: "BLOCKED / FLAGGED",
      tone: "blocked",
    },
    {
      label: "INTEGRITY",
      value: integrityOk ? "OK" : "BROKEN",
      sub: "HASH CHAIN",
      tone: integrityOk ? "allowed" : "blocked",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border md:grid-cols-4">
      {cells.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 * i, duration: 0.5 }}
          className="relative bg-surface px-5 py-4"
        >
          <div className="text-mono-label">{c.label}</div>
          <div
            className="mt-2 font-mono text-2xl tracking-tight"
            style={{
              color: c.tone ? `var(--${c.tone})` : "var(--foreground)",
              textShadow: c.tone
                ? `0 0 22px color-mix(in oklab, var(--${c.tone}) 35%, transparent)`
                : "none",
            }}
          >
            {c.value}
          </div>
          <div className="mt-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
            {c.sub}
          </div>
          <div
            className="absolute inset-x-0 bottom-0 h-px opacity-60"
            style={{
              background: `linear-gradient(90deg, transparent, var(--${c.tone ?? "grid"}), transparent)`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
