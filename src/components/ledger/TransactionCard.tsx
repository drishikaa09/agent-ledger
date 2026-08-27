import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import type { MouseEvent } from "react";
import type { Transaction } from "@/data/mockTransactions";
import { VerdictBadge, verdictToken } from "./VerdictBadge";

export type CardStage = "incoming" | "evaluating" | "settled";

const EVAL_STEPS = ["POLICY MATCH", "RULE CHECK", "SEMANTIC CHECK"];

export function TransactionCard({
  tx,
  stage,
  dimmed,
  onReplay,
}: {
  tx: Transaction;
  stage: CardStage;
  dimmed?: boolean;
  onReplay: (tx: Transaction) => void;
}) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [4, -4]), {
    stiffness: 180,
    damping: 18,
  });
  const ry = useSpring(useTransform(mx, [0, 1], [-5, 5]), {
    stiffness: 180,
    damping: 18,
  });
  const lightX = useTransform(mx, (v) => `${v * 100}%`);
  const lightY = useTransform(my, (v) => `${v * 100}%`);

  const color = stage === "settled" ? verdictToken[tx.verdict] : "var(--signal)";

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -18, filter: "blur(10px)", scale: 0.97 }}
      animate={{
        opacity: dimmed ? 0.25 : 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
      }}
      exit={{ opacity: 0, y: 12, filter: "blur(8px)" }}
      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        onClick={() => stage === "settled" && onReplay(tx)}
        whileHover={{ y: -3 }}
        style={{
          rotateX: rx,
          rotateY: ry,
          transformStyle: "preserve-3d",
          borderColor: `color-mix(in oklab, ${color} 38%, var(--border))`,
          boxShadow: `0 0 0 1px color-mix(in oklab, ${color} 8%, transparent), 0 22px 50px -34px oklch(0 0 0 / .95), 0 0 34px -18px ${color}`,
        }}
        className="group relative cursor-pointer overflow-hidden rounded-md border bg-surface-raised/70 px-5 py-4 backdrop-blur-sm"
      >
        {/* cursor light */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(200px circle at ${lightX.get()} ${lightY.get()}, color-mix(in oklab, ${color} 12%, transparent), transparent 70%)`,
            backgroundPositionX: lightX,
            backgroundPositionY: lightY,
          }}
        />
        {/* verdict edge light */}
        <div
          className="absolute inset-y-0 left-0 w-[2px]"
          style={{
            background: color,
            boxShadow: `0 0 18px ${color}`,
            opacity: stage === "settled" ? 1 : 0.5,
          }}
        />

        {/* scanning line while evaluating */}
        {stage === "evaluating" && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 h-16"
            initial={{ top: "-20%" }}
            animate={{ top: "110%" }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
            style={{
              background:
                "linear-gradient(180deg, transparent, color-mix(in oklab, var(--signal) 16%, transparent), transparent)",
            }}
          />
        )}

        {/* verdict flash */}
        <AnimatePresence>
          {stage === "settled" && (
            <motion.div
              key="flash"
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1 }}
              style={{ background: color, mixBlendMode: "overlay" }}
            />
          )}
        </AnimatePresence>

        <div className="relative flex items-start justify-between gap-6">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
                {tx.merchant}
              </span>
              <span className="h-3 w-px bg-border" />
              <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
                {tx.id}
              </span>
            </div>
            <h3 className="mt-2 truncate text-lg font-medium tracking-tight">
              {tx.item}
            </h3>
            <div className="mt-1 font-mono text-sm text-foreground/80">
              {tx.currency}
              {tx.amount.toLocaleString("en-IN")}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2">
            {stage === "incoming" && (
              <span className="font-mono text-[11px] tracking-[0.2em] text-primary">
                INCOMING AGENT ACTION
              </span>
            )}
            {stage === "evaluating" && (
              <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-primary">
                <span className="animate-ledger-pulse inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                EVALUATING
              </span>
            )}
            {stage === "settled" && <VerdictBadge verdict={tx.verdict} />}
            <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground">
              {new Date(tx.timestamp).toISOString().replace("T", " ").slice(0, 19)}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {stage === "evaluating" && (
            <motion.div
              key="eval"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="relative mt-4 flex flex-wrap items-center gap-3 overflow-hidden"
            >
              {EVAL_STEPS.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: [0.2, 1, 0.55] }}
                  transition={{ delay: i * 0.32, duration: 0.6 }}
                  className="font-mono text-[10px] tracking-[0.2em] text-primary/80"
                >
                  {s}
                  {i < EVAL_STEPS.length - 1 && (
                    <span className="ml-3 text-muted-foreground">→</span>
                  )}
                </motion.span>
              ))}
            </motion.div>
          )}

          {stage === "settled" && (
            <motion.div
              key="settled"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative mt-4 flex items-end justify-between gap-4 border-t border-border/70 pt-3"
            >
              <div>
                <div className="text-mono-label">REASON</div>
                <p className="mt-1 max-w-xl text-sm text-foreground/75">{tx.reason}</p>
                {tx.layer && (
                  <span
                    className="mt-2 inline-block font-mono text-[10px] tracking-[0.2em]"
                    style={{ color }}
                  >
                    CAUGHT BY {tx.layer}
                  </span>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onReplay(tx);
                }}
                className="shrink-0 rounded-sm border border-border px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-foreground/80 transition-colors hover:border-primary/60 hover:text-primary"
              >
                REPLAY ▸
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
