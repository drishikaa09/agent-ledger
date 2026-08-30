import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { ReplayData } from "@/data/mockTransactions";
import { fetchReplay } from "@/api/transactions";
import { ReplayTimeline } from "./ReplayTimeline";
import { AuditTrail } from "./AuditTrail";
import { VerdictBadge, verdictToken } from "./VerdictBadge";
import { SystemVisualization } from "./SystemVisualization";

export function ReplayView({
  transactionId,
  onClose,
}: {
  transactionId: string;
  onClose: () => void;
}) {
  const [replay, setReplay] = useState<ReplayData | null>(null);
  const [integrityOk, setIntegrityOk] = useState(true);

  useEffect(() => {
    let live = true;
    fetchReplay(transactionId).then((r) => live && setReplay(r));
    return () => {
      live = false;
    };
  }, [transactionId]);

  if (!replay) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center font-mono text-[11px] tracking-[0.24em] text-muted-foreground">
        RECONSTRUCTING RECORD…
      </div>
    );
  }

  const accent = verdictToken[replay.verdict];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 16, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative"
    >
      <button
        onClick={onClose}
        className="mb-6 rounded-sm border border-border px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
      >
        ◂ RETURN TO COMMAND CENTER
      </button>

      <motion.header
        layoutId={`tx-${replay.id}`}
        className="panel relative overflow-hidden rounded-md p-6"
        style={{ boxShadow: `0 0 80px -50px ${accent}, var(--shadow-panel)` }}
      >
        <div
          className="absolute inset-y-0 left-0 w-[2px]"
          style={{ background: accent, boxShadow: `0 0 20px ${accent}` }}
        />
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="text-mono-label">TRANSACTION FORENSICS</div>
            <h1 className="mt-2 font-mono text-3xl tracking-[0.06em]">
              TRANSACTION #{replay.id}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-sm text-muted-foreground">
              <span>{replay.merchant}</span>
              <span className="h-3 w-px bg-border" />
              <span className="text-foreground/85">{replay.item}</span>
              <span className="h-3 w-px bg-border" />
              <span className="text-foreground/85">
                {replay.currency}
                {replay.amount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-3">
            <VerdictBadge verdict={replay.verdict} size="lg" />
            <span
              className="font-mono text-[10px] tracking-[0.2em]"
              style={{
                color: integrityOk ? "var(--allowed)" : "var(--blocked)",
              }}
            >
              {integrityOk ? "● HASH CHAIN VERIFIED ✓" : "● HASH CHAIN BROKEN ✕"}
            </span>
          </div>
        </div>
      </motion.header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="panel rounded-md p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-mono text-xs tracking-[0.28em]">REPLAY TIMELINE</h2>
            <span className="text-mono-label">FLIGHT RECORDER · SEQUENTIAL</span>
          </div>
          <ReplayTimeline replay={replay} />
        </div>

        <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <div className="panel overflow-hidden rounded-md">
            <SystemVisualization
              activeVerdict={replay.verdict}
              evaluating={false}
              label={`ROUTED · ${replay.id}`}
            />
          </div>
          <AuditTrail events={replay.audit} txnId={replay.id} onIntegrityChange={setIntegrityOk} />
        </div>
      </div>
    </motion.div>
  );
}
