import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ReplayData } from "@/data/mockTransactions";
import { verdictToken, VerdictBadge } from "./VerdictBadge";
import { PolicyPanel } from "./PolicyPanel";
import { GuardrailEvaluation } from "./GuardrailEvaluation";

interface Stage {
  index: string;
  title: string;
  summary: string;
  body: ReactNode;
}

function TimelineStage({
  stage,
  active,
  done,
  accent,
  defaultOpen,
}: {
  stage: Stage;
  active: boolean;
  done: boolean;
  accent: string;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  const color = done || active ? accent : "var(--grid)";

  return (
    <div className="relative pb-8 pl-16 last:pb-0">
      {/* node */}
      <span
        className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border font-mono text-[11px]"
        style={{
          borderColor: color,
          color: done || active ? "var(--foreground)" : "var(--muted-foreground)",
          background: "var(--surface)",
          boxShadow: done || active ? `0 0 22px -6px ${color}` : "none",
        }}
      >
        <span
          className="absolute inset-[5px] rounded-full border"
          style={{ borderColor: `color-mix(in oklab, ${color} 45%, transparent)` }}
        />
        {stage.index}
      </span>
      {active && (
        <motion.span
          className="absolute left-0 top-0 block h-11 w-11 rounded-full border"
          style={{ borderColor: accent }}
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{ scale: 1.9, opacity: 0 }}
          transition={{ duration: 1.2, repeat: 1 }}
        />
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full items-start justify-between gap-4 text-left"
      >
        <div>
          <div
            className="font-mono text-sm tracking-[0.22em]"
            style={{ color: done || active ? "var(--foreground)" : "var(--muted-foreground)" }}
          >
            {stage.title}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">{stage.summary}</div>
        </div>
        <span className="mt-1 font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-primary">
          {open ? "−" : "+"}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (done || active) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4">{stage.body}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <div
      className="rounded-sm border border-border/70 bg-surface px-3 py-2"
      style={
        danger
          ? { boxShadow: "inset 2px 0 0 var(--blocked)", background: "color-mix(in oklab, var(--blocked) 8%, var(--surface))" }
          : {}
      }
    >
      <div className="text-mono-label">{label}</div>
      <div
        className="mt-1 font-mono text-sm"
        style={{ color: danger ? "var(--blocked)" : "var(--foreground)" }}
      >
        {value}
      </div>
    </div>
  );
}

export function ReplayTimeline({ replay }: { replay: ReplayData }) {
  const [step, setStep] = useState(-1);
  const accent = verdictToken[replay.verdict];

  useEffect(() => {
    setStep(-1);
    const timers = [0, 1, 2, 3, 4].map((i) =>
      setTimeout(() => setStep(i), 400 + i * 900),
    );
    return () => timers.forEach(clearTimeout);
  }, [replay.id]);

  const stages: Stage[] = [
    {
      index: "01",
      title: "USER INTENT",
      summary: "Natural-language instruction captured",
      body: (
        <div className="panel rounded-md p-5">
          <div className="text-mono-label">SOURCE: HUMAN OPERATOR · VERBATIM</div>
          <p
            className="mt-3 border-l-2 pl-4 text-lg leading-relaxed"
            style={{ borderColor: "var(--signal)" }}
          >
            “{replay.intent}”
          </p>
        </div>
      ),
    },
    {
      index: "02",
      title: "AGENT OBSERVATION",
      summary: "Environment recorded at decision time",
      body: (
        <div className="grid gap-2 sm:grid-cols-2">
          {replay.observation.map((o) => (
            <Field key={o.label} label={o.label} value={o.value} />
          ))}
        </div>
      ),
    },
    {
      index: "03",
      title: "AGENT DECISION",
      summary: "Proposed action prior to authorization",
      body: (
        <div className="grid gap-2 sm:grid-cols-2">
          {replay.decision.map((d) => (
            <Field
              key={d.label}
              label={d.label}
              value={d.value}
              danger={Boolean(d.unauthorized)}
            />
          ))}
        </div>
      ),
    },
    {
      index: "04",
      title: "GUARDRAIL EVALUATION",
      summary: "Deterministic rules + semantic intent check",
      body: (
        <div className="space-y-4">
          <PolicyPanel policy={replay.policy} highlightViolations />
          <GuardrailEvaluation replay={replay} />
        </div>
      ),
    },
    {
      index: "05",
      title: "FINAL OUTCOME",
      summary: "Authorization decision committed to the ledger",
      body: (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="panel rounded-md p-6"
          style={{ boxShadow: `0 0 60px -34px ${accent}, var(--shadow-panel)` }}
        >
          <VerdictBadge verdict={replay.verdict} size="lg" />
          <p className="mt-4 text-base text-foreground/85">{replay.outcomeReason}</p>
        </motion.div>
      ),
    },
  ];

  return (
    <div className="relative">
      {/* connecting line */}
      <div className="absolute bottom-4 left-[21px] top-4 w-px bg-border" />
      <motion.div
        className="absolute left-[21px] top-4 w-px"
        style={{ background: accent, boxShadow: `0 0 12px ${accent}` }}
        initial={{ height: 0 }}
        animate={{ height: `${Math.max(0, (step + 1) / stages.length) * 100}%` }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />
      {stages.map((s, i) => (
        <TimelineStage
          key={s.index}
          stage={s}
          active={step === i}
          done={step > i}
          accent={accent}
          defaultOpen={i === 3 || i === 4}
        />
      ))}
    </div>
  );
}
