import { motion } from "framer-motion";
import type { ReplayData } from "@/data/mockTransactions";

function RuleLayer({ checks }: { checks: ReplayData["ruleChecks"] }) {
  return (
    <div className="panel rounded-md p-5">
      <div className="flex items-center justify-between">
        <h4 className="font-mono text-xs tracking-[0.26em]">RULE LAYER</h4>
        <span className="text-mono-label">DETERMINISTIC</span>
      </div>
      <div className="mt-4 space-y-2">
        {checks.map((c, i) => {
          const fail = c.status === "FAIL";
          const color = fail ? "var(--blocked)" : "var(--allowed)";
          return (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.28, duration: 0.35 }}
              className="flex items-center justify-between rounded-sm border border-border/70 px-3 py-2"
              style={{
                background: `color-mix(in oklab, ${color} ${fail ? 10 : 4}%, transparent)`,
              }}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tracking-[0.2em]">
                  {c.label}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {c.detail}
                </span>
              </div>
              <span
                className="font-mono text-[11px] tracking-[0.2em]"
                style={{ color }}
              >
                {fail ? "✕ FAIL" : "✓ PASS"}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function SemanticLayer({ semantic }: { semantic: ReplayData["semantic"] }) {
  const color =
    semantic.status === "PASS"
      ? "var(--allowed)"
      : semantic.status === "AMBIGUOUS"
        ? "var(--flagged)"
        : "var(--blocked)";
  const glyph =
    semantic.status === "PASS" ? "✓ PASS" : semantic.status === "FAIL" ? "✕ FAIL" : "◑ AMBIGUOUS";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.7, duration: 0.5 }}
      className="panel rounded-md p-5"
      style={{ boxShadow: `0 0 40px -26px ${color}, var(--shadow-panel)` }}
    >
      <div className="flex items-center justify-between">
        <h4 className="font-mono text-xs tracking-[0.26em] mr-4">SEMANTIC LAYER</h4>
        <span className="text-mono-label">MODEL-INTERPRETED</span>
      </div>
      <div className="mt-4 flex items-center justify-between rounded-sm border border-border/70 px-3 py-2">
        <span className="font-mono text-[11px] tracking-[0.2em]">INTENT MATCH</span>
        <span className="font-mono text-[11px] tracking-[0.2em]" style={{ color }}>
          {glyph}
        </span>
      </div>
      <div className="mt-4">
        <div className="text-mono-label">REASON</div>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          {semantic.reason}
        </p>
      </div>
      <p className="mt-4 border-t border-border/70 pt-3 font-mono text-[10px] leading-relaxed tracking-[0.14em] text-muted-foreground">
        AI INTERPRETS INTENT · DETERMINISTIC ENFORCEMENT DECIDES AUTHORIZATION
      </p>
    </motion.div>
  );
}

export function GuardrailEvaluation({ replay }: { replay: ReplayData }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <RuleLayer checks={replay.ruleChecks} />
      <SemanticLayer semantic={replay.semantic} />
    </div>
  );
}
