import { motion } from "framer-motion";
import type { PolicyItem } from "@/data/mockTransactions";

export function PolicyPanel({
  policy,
  highlightViolations,
}: {
  policy: PolicyItem[];
  highlightViolations: boolean;
}) {
  return (
    <div className="panel rounded-md p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-xs tracking-[0.28em]">COMPILED POLICY</h3>
        <span className="text-mono-label">NL → EXECUTABLE → ENFORCED</span>
      </div>
      <div className="mt-4 grid gap-px bg-border">
        {policy.map((p, i) => {
          const violated = highlightViolations && p.violated;
          return (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.06 * i }}
              className="flex items-center justify-between bg-surface px-4 py-3"
              style={
                violated
                  ? {
                      background:
                        "color-mix(in oklab, var(--blocked) 12%, var(--surface))",
                      boxShadow: "inset 2px 0 0 var(--blocked)",
                    }
                  : {}
              }
            >
              <span className="text-mono-label">{p.label}</span>
              <span
                className="font-mono text-sm"
                style={{ color: violated ? "var(--blocked)" : "var(--foreground)" }}
              >
                {p.value}
                {violated && (
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="ml-3 text-[11px] tracking-[0.2em]"
                  >
                    ✕ VIOLATION
                  </motion.span>
                )}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
