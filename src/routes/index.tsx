import { createFileRoute } from "@tanstack/react-router";
import { CommandCenter } from "@/components/ledger/CommandCenter";

const TITLE = "Ledger — Agent Authorization Command Center";
const DESCRIPTION =
  "Ledger sits between an autonomous AI agent and a financial transaction: prevent, record and replay every agentic purchase with policy enforcement and a verified hash chain.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return <CommandCenter />;
}
