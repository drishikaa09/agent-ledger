import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fetchTransactions } from "@/api/transactions";
import type { Transaction, Verdict } from "@/data/mockTransactions";
import { Atmosphere } from "./Atmosphere";
import { SystemVisualization } from "./SystemVisualization";
import { SystemTelemetry } from "./SystemTelemetry";
import { TransactionFeed } from "./TransactionFeed";
import { ReplayView } from "./ReplayView";

export function CommandCenter() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selected, setSelected] = useState<Transaction | null>(null);
  const [system, setSystem] = useState<{
    evaluating: boolean;
    verdict: Verdict | null;
  }>({ evaluating: false, verdict: null });

  useEffect(() => {
    let live = true;
    fetchTransactions().then((t) => live && setTransactions(t));
    return () => {
      live = false;
    };
  }, []);

  const handleSystemState = useCallback(
    (s: { evaluating: boolean; verdict: Verdict | null }) => setSystem(s),
    [],
  );

  const blocked = transactions.filter((t) => t.verdict === "BLOCKED").length;
  const flagged = transactions.filter((t) => t.verdict === "FLAGGED").length;

  return (
    <div className="relative min-h-screen">
      <Atmosphere />
      <div className="relative mx-auto w-full max-w-[1240px] px-6 py-10 lg:py-14">
        <AnimatePresence mode="wait">
          {selected ? (
            <ReplayView
              key={`replay-${selected.id}`}
              transactionId={selected.id}
              onClose={() => setSelected(null)}
            />
          ) : (
            <motion.div
              key="command"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: "blur(8px)", scale: 0.99 }}
              transition={{ duration: 0.5 }}
            >
              <header className="flex flex-wrap items-start justify-between gap-6">
                <div>
                  <motion.h1
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-6xl font-semibold tracking-[0.18em] lg:text-7xl"
                    style={{
                      textShadow:
                        "0 0 60px color-mix(in oklab, var(--signal) 30%, transparent)",
                    }}
                  >
                    LEDGER
                  </motion.h1>
                  <p className="mt-3 font-mono text-[11px] tracking-[0.3em] text-muted-foreground">
                    AGENT AUTHORIZATION &amp; TRANSACTION ACCOUNTABILITY
                  </p>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-foreground/70">
                    Ledger sits between an autonomous agent and a financial
                    transaction.
                  </p>
                  <div className="mt-5 flex items-center gap-3 font-mono text-xs tracking-[0.24em]">
                    <span style={{ color: "var(--blocked)" }}>PREVENT</span>
                    <span className="text-muted-foreground">→</span>
                    <span style={{ color: "var(--signal)" }}>RECORD</span>
                    <span className="text-muted-foreground">→</span>
                    <span style={{ color: "var(--allowed)" }}>REPLAY</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-2">
                  <span
                    className="animate-ledger-pulse inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: "var(--allowed)" }}
                  />
                  <span className="font-mono text-[11px] tracking-[0.24em] text-foreground/80">
                    SYSTEM OPERATIONAL
                  </span>
                </div>
              </header>

              <div className="mt-6">
                <SystemVisualization
                  activeVerdict={system.verdict}
                  evaluating={system.evaluating}
                />
              </div>

              <div className="mt-6">
                <SystemTelemetry
                  policies={5}
                  evaluated={transactions.length}
                  blocked={blocked}
                  flagged={flagged}
                  integrityOk
                />
              </div>

              <TransactionFeed
                transactions={transactions}
                selectedId={selected ? selected.id : null}
                onReplay={setSelected}
                onSystemState={handleSystemState}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
