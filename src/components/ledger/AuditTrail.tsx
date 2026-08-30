import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { AuditEvent } from "@/data/mockTransactions";
import { API_BASE } from "@/api/transactions";

export function AuditTrail({
  events,
  txnId,
  onIntegrityChange,
}: {
  events: AuditEvent[];
  txnId: string;
  onIntegrityChange: (ok: boolean) => void;
}) {
  const [verified, setVerified] = useState(0);
  const [tampered, setTampered] = useState(false);
  const [brokenIndex, setBrokenIndex] = useState<string | null>(null);
  const [liveHashes, setLiveHashes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setVerified(0);
    setTampered(false);
    setBrokenIndex(null);
    const timers = events.map((_, i) =>
      setTimeout(() => setVerified(i + 1), 500 + i * 420),
    );
    return () => timers.forEach(clearTimeout);
  }, [events]);

  useEffect(() => {
    onIntegrityChange(!tampered);
  }, [tampered, onIntegrityChange]);

  const complete = verified >= events.length;

  async function refreshAudit() {
    try {
      const res = await fetch(`${API_BASE}/api/transactions/${txnId}/audit`);
      const data = await res.json();
      setTampered(!data.valid);
      setBrokenIndex(data.broken_index);
      const hashMap: Record<string, string> = {};
      data.chain.forEach((e: { index: string; hash: string }) => {
        hashMap[e.index] = e.hash;
      });
      setLiveHashes(hashMap);
    } catch (err) {
      console.error("Failed to fetch audit state", err);
    }
  }

  async function handleTamper() {
    setLoading(true);
    try {
      await fetch(`${API_BASE}/api/transactions/${txnId}/tamper`, { method: "POST" });
      await refreshAudit();
    } finally {
      setLoading(false);
    }
  }

  async function handleRestore() {
    setLoading(true);
    try {
      await fetch(`${API_BASE}/api/transactions/${txnId}/restore`, { method: "POST" });
      await refreshAudit();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="panel rounded-md p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-xs tracking-[0.28em]">AUDIT TRAIL</h3>
        <span
          className="font-mono text-[10px] tracking-[0.2em]"
          style={{
            color: tampered
              ? "var(--blocked)"
              : complete
                ? "var(--allowed)"
                : "var(--muted-foreground)",
          }}
        >
          {tampered
            ? "INTEGRITY CHECK FAILED"
            : complete
              ? "✓ AUDIT TRAIL VERIFIED"
              : "VERIFYING…"}
        </span>
      </div>

      <div className="relative mt-5 pl-5">
        <div className="absolute bottom-3 left-[7px] top-3 w-px bg-border" />
        {events.map((e, i) => {
          const isVerified = verified > i;
          const brokenAtOrAfter =
            tampered && brokenIndex !== null && e.index >= brokenIndex;
          const isBrokenOrigin = tampered && e.index === brokenIndex;
          const color = brokenAtOrAfter
            ? "var(--blocked)"
            : isVerified
              ? "var(--allowed)"
              : "var(--grid)";
          const displayHash = liveHashes[e.index] ?? e.hash;
          return (
            <div key={e.index} className="relative pb-5 last:pb-0">
              <span
                className="absolute -left-5 top-1.5 block h-[15px] w-[15px] rounded-full border"
                style={{
                  borderColor: color,
                  background: "var(--surface)",
                  boxShadow: isVerified ? `0 0 12px -2px ${color}` : "none",
                }}
              />
              {isVerified && !brokenAtOrAfter && (
                <motion.span
                  className="absolute -left-5 top-1.5 block h-[15px] w-[15px] rounded-full border"
                  style={{ borderColor: color }}
                  initial={{ scale: 1, opacity: 0.7 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 0.8 }}
                />
              )}
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] tracking-[0.2em]">
                  EVENT {e.index} · {e.label}
                </span>
                <span
                  className="font-mono text-[11px]"
                  style={{ color: brokenAtOrAfter ? "var(--blocked)" : "var(--muted-foreground)" }}
                >
                  hash: {displayHash}…
                </span>
              </div>
              {brokenAtOrAfter && (
                <div className="mt-1 font-mono text-[10px] tracking-[0.18em] text-[color:var(--blocked)]">
                  {isBrokenOrigin
                    ? "◆ RECORD MODIFIED — PREDECESSOR COMMITMENT MISMATCH"
                    : "◆ DOWNSTREAM HASH INVALID"}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-4 border-t border-border/70 pt-3 text-xs leading-relaxed text-muted-foreground">
        Each event commits the hash of its predecessor. A retroactive edit breaks the
        chain.
      </p>

      <div className="mt-4 flex gap-2">
        <AnimatePresence mode="wait" initial={false}>
          {!tampered ? (
            <motion.button
              key="tamper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleTamper}
              disabled={!complete || loading}
              className="rounded-sm border border-border px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] transition-colors hover:border-[color:var(--blocked)] hover:text-[color:var(--blocked)] disabled:opacity-40"
            >
              SIMULATE TAMPER
            </motion.button>
          ) : (
            <motion.button
              key="restore"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleRestore}
              disabled={loading}
              className="rounded-sm border px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[color:var(--allowed)] transition-colors"
              style={{ borderColor: "color-mix(in oklab, var(--allowed) 50%, transparent)" }}
            >
              RESTORE RECORD
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}