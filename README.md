<h1>Ledger ⚖️</h1>

![Python](https://img.shields.io/badge/Backend-Flask-black)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-blue)
![AI](https://img.shields.io/badge/Semantic%20Layer-Gemini-orange)
![Security](https://img.shields.io/badge/Audit-SHA--256%20Hash%20Chain-red)
![Track](https://img.shields.io/badge/Razorpay%20Buildathon-Track%201%3A%20Agentic%20Commerce-purple)

> A runtime authorization layer for AI agents spending money on your behalf — enforces policy before the transaction, proves what happened after.

---

## The Problem

Tell an agent "buy running shoes under ₹3,000, nothing else" — it finds the perfect pair, then quietly adds a ₹499 membership at checkout. The payment goes through. You never approved that. There's no way to know why, or prove it after the fact.

## What Ledger Does

**🛡️ The Guardrail** — evaluates every proposed transaction in two layers:
- Deterministic rules (budget, category, brand, quantity) — fast, provable, no AI needed
- A live semantic check (Gemini) for what rules can't catch — like an unrequested add-on bundled into an in-budget purchase

**📼 The Black Box** — every decision is recorded in a SHA-256 hash-chained trail. Tamper with a record, and the chain visibly breaks. Restore it, and it verifies clean again.
Agent proposes → Guardrail evaluates → Allow / Flag / Block → Recorded → Replayable forever


## Architecture

src/ React + TypeScript + Tailwind frontend
ledger-backend/
├── app.py Flask API routes
├── rule_engine.py Deterministic policy checks
├── semantic_check.py Live Gemini intent evaluation
├── hash_chain.py Tamper-evident audit chain
└── seed_data.json Demo transaction scenarios


## Run It

```sh
# Backend
cd ledger-backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
echo "GEMINI_API_KEY=your-key" > .env
python3 app.py

# Frontend
npm install && npm run dev
```

## The Demo, in One Transaction

Nike shoes for ₹2,799 — right budget, right category, right brand. Every rule passes. But a ₹499 "premium membership" got bundled in at checkout, and nobody asked for that.

**The agent was capable of making the purchase. It simply didn't have the authority to make it.**

The semantic layer catches it. Ledger blocks it. The audit trail proves exactly why.

## Future Scope

Voice-based policy input · real payment gateway integration · multi-agent, multi-user policy monitoring