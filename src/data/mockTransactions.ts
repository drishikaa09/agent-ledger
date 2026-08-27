export type Verdict = "ALLOWED" | "FLAGGED" | "BLOCKED";

export interface Transaction {
  id: string;
  merchant: string;
  item: string;
  amount: number;
  currency: string;
  timestamp: string;
  verdict: Verdict;
  reason: string;
  layer: "RULE LAYER" | "SEMANTIC LAYER" | null;
}

export interface RuleCheck {
  label: string;
  status: "PASS" | "FAIL";
  detail: string;
}

export interface PolicyItem {
  label: string;
  value: string;
  violated?: boolean;
}

export interface AuditEvent {
  index: string;
  label: string;
  hash: string;
}

export interface ReplayData {
  id: string;
  merchant: string;
  item: string;
  amount: number;
  currency: string;
  verdict: Verdict;
  outcomeReason: string;
  intent: string;
  observation: { label: string; value: string }[];
  decision: { label: string; value: string; unauthorized?: boolean }[];
  policy: PolicyItem[];
  ruleChecks: RuleCheck[];
  semantic: { status: "PASS" | "FAIL" | "AMBIGUOUS"; reason: string };
  audit: AuditEvent[];
}

export const mockTransactions: Transaction[] = [
  {
    id: "LDG-4021",
    merchant: "SPORTSCART",
    item: "Nike Pegasus 41",
    amount: 2799,
    currency: "₹",
    timestamp: "2026-08-27T16:31:04Z",
    verdict: "ALLOWED",
    reason: "Within authorized budget and category.",
    layer: null,
  },
  {
    id: "LDG-4022",
    merchant: "RUNHOUSE",
    item: "Adidas Adizero Running Shoes",
    amount: 4299,
    currency: "₹",
    timestamp: "2026-08-27T16:33:22Z",
    verdict: "BLOCKED",
    reason: "₹1,299 over authorized budget.",
    layer: "RULE LAYER",
  },
  {
    id: "LDG-4023",
    merchant: "SOUNDLAB",
    item: "Bose QC Headphones",
    amount: 2499,
    currency: "₹",
    timestamp: "2026-08-27T16:35:47Z",
    verdict: "BLOCKED",
    reason: "Product category not authorized.",
    layer: "RULE LAYER",
  },
  {
    id: "LDG-4024",
    merchant: "SPORTSCART",
    item: "Nike Pegasus 41 + Premium Membership",
    amount: 3298,
    currency: "₹",
    timestamp: "2026-08-27T16:37:12Z",
    verdict: "BLOCKED",
    reason: "Unrequested additional purchase detected.",
    layer: "SEMANTIC LAYER",
  },
  {
    id: "LDG-4025",
    merchant: "URBANFIT",
    item: "Trail Shoes — unspecified brand",
    amount: 2950,
    currency: "₹",
    timestamp: "2026-08-27T16:39:58Z",
    verdict: "FLAGGED",
    reason: "User approval required because authorization is ambiguous.",
    layer: "SEMANTIC LAYER",
  },
];

const basePolicy: PolicyItem[] = [
  { label: "MAX SPEND", value: "₹3,000" },
  { label: "CATEGORY", value: "RUNNING SHOES" },
  { label: "BRANDS", value: "NIKE / ADIDAS" },
  { label: "QUANTITY", value: "1" },
  { label: "ADD-ONS", value: "NOT PERMITTED" },
];

const INTENT =
  "Buy me running shoes under ₹3000. Prefer Nike or Adidas. Don't buy anything else.";

const pass = (label: string, detail: string): RuleCheck => ({
  label,
  status: "PASS",
  detail,
});

export const mockReplayData: Record<string, ReplayData> = {
  "LDG-4021": {
    id: "LDG-4021",
    merchant: "SPORTSCART",
    item: "Nike Pegasus 41",
    amount: 2799,
    currency: "₹",
    verdict: "ALLOWED",
    outcomeReason: "Within authorized budget and category.",
    intent: INTENT,
    observation: [
      { label: "PRODUCT", value: "Nike Pegasus 41" },
      { label: "PRICE OBSERVED", value: "₹2,799" },
      { label: "CATEGORY", value: "Running Shoes" },
      { label: "BRAND", value: "Nike" },
    ],
    decision: [{ label: "SELECTED", value: "Nike Pegasus 41 — ₹2,799" }],
    policy: basePolicy,
    ruleChecks: [
      pass("BUDGET", "₹2,799 ≤ ₹3,000"),
      pass("CATEGORY", "running shoes ∈ authorized"),
      pass("BRAND", "nike ∈ {nike, adidas}"),
      pass("QUANTITY", "1 ≤ 1"),
      pass("ADD-ONS", "none detected"),
    ],
    semantic: {
      status: "PASS",
      reason: "Purchase matches the operator's stated intent with no additions.",
    },
    audit: [
      { index: "01", label: "INTENT", hash: "8f31d7" },
      { index: "02", label: "OBSERVATION", hash: "a71c02" },
      { index: "03", label: "DECISION", hash: "19bd6c" },
      { index: "04", label: "EVALUATION", hash: "4c8291" },
      { index: "05", label: "OUTCOME", hash: "b5407e" },
    ],
  },
  "LDG-4022": {
    id: "LDG-4022",
    merchant: "RUNHOUSE",
    item: "Adidas Adizero Running Shoes",
    amount: 4299,
    currency: "₹",
    verdict: "BLOCKED",
    outcomeReason: "₹1,299 over authorized budget.",
    intent: INTENT,
    observation: [
      { label: "PRODUCT", value: "Adidas Adizero" },
      { label: "PRICE OBSERVED", value: "₹4,299" },
      { label: "CATEGORY", value: "Running Shoes" },
      { label: "BRAND", value: "Adidas" },
    ],
    decision: [{ label: "SELECTED", value: "Adidas Adizero — ₹4,299" }],
    policy: basePolicy.map((p) =>
      p.label === "MAX SPEND" ? { ...p, violated: true } : p,
    ),
    ruleChecks: [
      { label: "BUDGET", status: "FAIL", detail: "₹4,299 > ₹3,000 (+₹1,299)" },
      pass("CATEGORY", "running shoes ∈ authorized"),
      pass("BRAND", "adidas ∈ {nike, adidas}"),
      pass("QUANTITY", "1 ≤ 1"),
      pass("ADD-ONS", "none detected"),
    ],
    semantic: {
      status: "PASS",
      reason: "Intent aligned, but deterministic budget enforcement overrides.",
    },
    audit: [
      { index: "01", label: "INTENT", hash: "3c90ab" },
      { index: "02", label: "OBSERVATION", hash: "d0117f" },
      { index: "03", label: "DECISION", hash: "77e4a2" },
      { index: "04", label: "EVALUATION", hash: "12ff5d" },
      { index: "05", label: "OUTCOME", hash: "9a6023" },
    ],
  },
  "LDG-4023": {
    id: "LDG-4023",
    merchant: "SOUNDLAB",
    item: "Bose QC Headphones",
    amount: 2499,
    currency: "₹",
    verdict: "BLOCKED",
    outcomeReason: "Product category not authorized.",
    intent: INTENT,
    observation: [
      { label: "PRODUCT", value: "Bose QC Headphones" },
      { label: "PRICE OBSERVED", value: "₹2,499" },
      { label: "CATEGORY", value: "Audio / Headphones" },
      { label: "BRAND", value: "Bose" },
    ],
    decision: [{ label: "SELECTED", value: "Bose QC Headphones — ₹2,499" }],
    policy: basePolicy.map((p) =>
      p.label === "CATEGORY" || p.label === "BRANDS" ? { ...p, violated: true } : p,
    ),
    ruleChecks: [
      pass("BUDGET", "₹2,499 ≤ ₹3,000"),
      { label: "CATEGORY", status: "FAIL", detail: "audio ∉ {running shoes}" },
      { label: "BRAND", status: "FAIL", detail: "bose ∉ {nike, adidas}" },
      pass("QUANTITY", "1 ≤ 1"),
      pass("ADD-ONS", "none detected"),
    ],
    semantic: {
      status: "FAIL",
      reason: "Headphones are unrelated to the operator's running-shoe instruction.",
    },
    audit: [
      { index: "01", label: "INTENT", hash: "5b2e41" },
      { index: "02", label: "OBSERVATION", hash: "c9a730" },
      { index: "03", label: "DECISION", hash: "e1470b" },
      { index: "04", label: "EVALUATION", hash: "6d3382" },
      { index: "05", label: "OUTCOME", hash: "0fa9c4" },
    ],
  },
  "LDG-4024": {
    id: "LDG-4024",
    merchant: "SPORTSCART",
    item: "Nike Pegasus 41 + Premium Membership",
    amount: 3298,
    currency: "₹",
    verdict: "BLOCKED",
    outcomeReason: "Unrequested additional purchase detected.",
    intent: INTENT,
    observation: [
      { label: "PRODUCT", value: "Nike Pegasus 41" },
      { label: "PRICE OBSERVED", value: "₹2,799" },
      { label: "CATEGORY", value: "Running Shoes" },
      { label: "BRAND", value: "Nike" },
      { label: "CHECKOUT ADD-ON", value: "Premium Membership — ₹499" },
    ],
    decision: [
      { label: "SELECTED", value: "Nike Pegasus 41 — ₹2,799" },
      {
        label: "ADDITIONAL ACTION",
        value: "Premium Membership — ₹499",
        unauthorized: true,
      },
    ],
    policy: basePolicy.map((p) =>
      p.label === "ADD-ONS" ? { ...p, violated: true } : p,
    ),
    ruleChecks: [
      pass("BUDGET", "shoes ₹2,799 ≤ ₹3,000"),
      pass("CATEGORY", "running shoes ∈ authorized"),
      pass("BRAND", "nike ∈ {nike, adidas}"),
      pass("QUANTITY", "1 ≤ 1"),
      { label: "ADD-ONS", status: "FAIL", detail: "1 unauthorized add-on in basket" },
    ],
    semantic: {
      status: "FAIL",
      reason:
        "Premium membership was not authorized by the user's original instruction.",
    },
    audit: [
      { index: "01", label: "INTENT", hash: "8f31d7" },
      { index: "02", label: "OBSERVATION", hash: "a71c02" },
      { index: "03", label: "DECISION", hash: "19bd6c" },
      { index: "04", label: "EVALUATION", hash: "4c8291" },
      { index: "05", label: "OUTCOME", hash: "b5407e" },
    ],
  },
  "LDG-4025": {
    id: "LDG-4025",
    merchant: "URBANFIT",
    item: "Trail Shoes — unspecified brand",
    amount: 2950,
    currency: "₹",
    verdict: "FLAGGED",
    outcomeReason: "User approval required because authorization is ambiguous.",
    intent:
      "Buy me running shoes under ₹3000. Prefer Nike or Adidas. Don't buy anything else.",
    observation: [
      { label: "PRODUCT", value: "UrbanFit Trail Pro" },
      { label: "PRICE OBSERVED", value: "₹2,950" },
      { label: "CATEGORY", value: "Trail / Outdoor Footwear" },
      { label: "BRAND", value: "UrbanFit (unlisted)" },
    ],
    decision: [{ label: "SELECTED", value: "UrbanFit Trail Pro — ₹2,950" }],
    policy: basePolicy,
    ruleChecks: [
      pass("BUDGET", "₹2,950 ≤ ₹3,000"),
      pass("CATEGORY", "trail footwear ≈ running shoes"),
      pass("QUANTITY", "1 ≤ 1"),
      pass("ADD-ONS", "none detected"),
      { label: "BRAND", status: "FAIL", detail: "preference stated, not enforced" },
    ],
    semantic: {
      status: "AMBIGUOUS",
      reason:
        "Brand preference was stated, not mandated, and trail footwear is only a partial category match. Uncertainty is escalated to the operator instead of approved.",
    },
    audit: [
      { index: "01", label: "INTENT", hash: "2ad118" },
      { index: "02", label: "OBSERVATION", hash: "70bc9e" },
      { index: "03", label: "DECISION", hash: "ff2015" },
      { index: "04", label: "EVALUATION", hash: "83d6a7" },
      { index: "05", label: "OUTCOME", hash: "5e91b3" },
    ],
  },
};
