import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Transaction, Verdict } from "@/data/mockTransactions";
import { TransactionCard, type CardStage } from "./TransactionCard";

interface FeedItem {
  tx: Transaction;
  stage: CardStage;
}

const INCOMING_MS = 900;
const EVAL_MS = 1500;
const GAP_MS = 700;

export function TransactionFeed({
  transactions,
  selectedId,
  onReplay,
  onSystemState,
}: {
  transactions: Transaction[];
  selectedId: string | null;
  onReplay: (tx: Transaction) => void;
  onSystemState: (s: { evaluating: boolean; verdict: Verdict | null }) => void;
}) {
  const [items, setItems] = useState<FeedItem[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stateRef = useRef(onSystemState);
  stateRef.current = onSystemState;

  useEffect(() => {
    if (!transactions.length) return;
    setItems([]);
    const t = timers.current;
    t.forEach(clearTimeout);
    t.length = 0;

    let clock = 400;
    transactions.forEach((tx) => {
      const start = clock;
      t.push(
        setTimeout(() => {
          setItems((prev) => [{ tx, stage: "incoming" }, ...prev]);
          stateRef.current({ evaluating: false, verdict: null });
        }, start),
      );
      t.push(
        setTimeout(() => {
          setItems((prev) =>
            prev.map((i) => (i.tx.id === tx.id ? { ...i, stage: "evaluating" } : i)),
          );
          stateRef.current({ evaluating: true, verdict: null });
        }, start + INCOMING_MS),
      );
      t.push(
        setTimeout(() => {
          setItems((prev) =>
            prev.map((i) => (i.tx.id === tx.id ? { ...i, stage: "settled" } : i)),
          );
          stateRef.current({ evaluating: false, verdict: tx.verdict });
        }, start + INCOMING_MS + EVAL_MS),
      );
      clock = start + INCOMING_MS + EVAL_MS + GAP_MS;
    });

    return () => {
      t.forEach(clearTimeout);
      t.length = 0;
    };
  }, [transactions]);

  return (
    <section className="mt-14">
      <div className="mb-4 flex items-end justify-between border-b border-border pb-3">
        <h2 className="font-mono text-sm tracking-[0.28em] text-foreground/90">
          LIVE TRANSACTION FEED
        </h2>
        <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
          <span className="animate-ledger-pulse inline-block h-1.5 w-1.5 rounded-full bg-primary" />
          LIVE · NEWEST FIRST · STREAMING
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <AnimatePresence initial={false}>
          {items.map((i) => (
            <TransactionCard
              key={i.tx.id}
              tx={i.tx}
              stage={i.stage}
              dimmed={Boolean(selectedId) && selectedId !== i.tx.id}
              onReplay={onReplay}
            />
          ))}
        </AnimatePresence>
        {items.length === 0 && (
          <div className="panel rounded-md px-5 py-10 text-center font-mono text-[11px] tracking-[0.24em] text-muted-foreground">
            AWAITING AGENT ACTIVITY…
          </div>
        )}
      </div>
    </section>
  );
}
