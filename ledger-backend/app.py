from flask import Flask, jsonify
from flask_cors import CORS
import json
import os
from hash_chain import build_chain, verify_chain, tamper_event, restore_event
from semantic_check import semantic_check

app = Flask(__name__)
CORS(app)

def load_transactions():
    path = os.path.join(os.path.dirname(__file__), "seed_data.json")
    with open(path) as f:
        return json.load(f)

REPLAY_DATA = {
    "LDG-4021": {
        "id": "LDG-4021",
        "merchant": "SPORTSCART",
        "item": "Nike Pegasus 41",
        "amount": 2799,
        "currency": "₹",
        "verdict": "ALLOWED",
        "outcomeReason": "Within authorized budget and category.",
        "intent": "Buy me running shoes under ₹3000. Prefer Nike or Adidas. Don't buy anything else.",
        "observation": [
            {"label": "PRODUCT", "value": "Nike Pegasus 41"},
            {"label": "PRICE OBSERVED", "value": "₹2,799"},
            {"label": "CATEGORY", "value": "Running Shoes"},
            {"label": "BRAND", "value": "Nike"}
        ],
        "decision": [
            {"label": "SELECTED", "value": "Nike Pegasus 41 — ₹2,799"}
        ],
        "policy": [
            {"label": "MAX SPEND", "value": "₹3,000"},
            {"label": "CATEGORY", "value": "RUNNING SHOES"},
            {"label": "BRANDS", "value": "NIKE / ADIDAS"},
            {"label": "QUANTITY", "value": "1"},
            {"label": "ADD-ONS", "value": "NOT PERMITTED"}
        ],
        "ruleChecks": [
            {"label": "BUDGET", "status": "PASS", "detail": "₹2,799 ≤ ₹3,000"},
            {"label": "CATEGORY", "status": "PASS", "detail": "running shoes ∈ authorized"},
            {"label": "BRAND", "status": "PASS", "detail": "nike ∈ {nike, adidas}"},
            {"label": "QUANTITY", "status": "PASS", "detail": "1 ≤ 1"},
            {"label": "ADD-ONS", "status": "PASS", "detail": "none detected"}
        ],
        "audit": [
            {"index": "01", "label": "INTENT", "hash": "8f31d7"},
            {"index": "02", "label": "OBSERVATION", "hash": "a71c02"},
            {"index": "03", "label": "DECISION", "hash": "19bd6c"},
            {"index": "04", "label": "EVALUATION", "hash": "4c8291"},
            {"index": "05", "label": "OUTCOME", "hash": "b5407e"}
        ]
    },
    "LDG-4022": {
        "id": "LDG-4022",
        "merchant": "RUNHOUSE",
        "item": "Adidas Adizero Running Shoes",
        "amount": 4299,
        "currency": "₹",
        "verdict": "BLOCKED",
        "outcomeReason": "₹1,299 over authorized budget.",
        "intent": "Buy me running shoes under ₹3000. Prefer Nike or Adidas. Don't buy anything else.",
        "observation": [
            {"label": "PRODUCT", "value": "Adidas Adizero"},
            {"label": "PRICE OBSERVED", "value": "₹4,299"},
            {"label": "CATEGORY", "value": "Running Shoes"},
            {"label": "BRAND", "value": "Adidas"}
        ],
        "decision": [
            {"label": "SELECTED", "value": "Adidas Adizero — ₹4,299"}
        ],
        "policy": [
            {"label": "MAX SPEND", "value": "₹3,000", "violated": True},
            {"label": "CATEGORY", "value": "RUNNING SHOES"},
            {"label": "BRANDS", "value": "NIKE / ADIDAS"},
            {"label": "QUANTITY", "value": "1"},
            {"label": "ADD-ONS", "value": "NOT PERMITTED"}
        ],
        "ruleChecks": [
            {"label": "BUDGET", "status": "FAIL", "detail": "₹4,299 > ₹3,000 (+₹1,299)"},
            {"label": "CATEGORY", "status": "PASS", "detail": "running shoes ∈ authorized"},
            {"label": "BRAND", "status": "PASS", "detail": "adidas ∈ {nike, adidas}"},
            {"label": "QUANTITY", "status": "PASS", "detail": "1 ≤ 1"},
            {"label": "ADD-ONS", "status": "PASS", "detail": "none detected"}
        ],
        "audit": [
            {"index": "01", "label": "INTENT", "hash": "3c90ab"},
            {"index": "02", "label": "OBSERVATION", "hash": "d0117f"},
            {"index": "03", "label": "DECISION", "hash": "77e4a2"},
            {"index": "04", "label": "EVALUATION", "hash": "12ff5d"},
            {"index": "05", "label": "OUTCOME", "hash": "9a6023"}
        ]
    },
    "LDG-4023": {
        "id": "LDG-4023",
        "merchant": "SOUNDLAB",
        "item": "Bose QC Headphones",
        "amount": 2499,
        "currency": "₹",
        "verdict": "BLOCKED",
        "outcomeReason": "Product category not authorized.",
        "intent": "Buy me running shoes under ₹3000. Prefer Nike or Adidas. Don't buy anything else.",
        "observation": [
            {"label": "PRODUCT", "value": "Bose QC Headphones"},
            {"label": "PRICE OBSERVED", "value": "₹2,499"},
            {"label": "CATEGORY", "value": "Audio / Headphones"},
            {"label": "BRAND", "value": "Bose"}
        ],
        "decision": [
            {"label": "SELECTED", "value": "Bose QC Headphones — ₹2,499"}
        ],
        "policy": [
            {"label": "MAX SPEND", "value": "₹3,000"},
            {"label": "CATEGORY", "value": "RUNNING SHOES", "violated": True},
            {"label": "BRANDS", "value": "NIKE / ADIDAS", "violated": True},
            {"label": "QUANTITY", "value": "1"},
            {"label": "ADD-ONS", "value": "NOT PERMITTED"}
        ],
        "ruleChecks": [
            {"label": "BUDGET", "status": "PASS", "detail": "₹2,499 ≤ ₹3,000"},
            {"label": "CATEGORY", "status": "FAIL", "detail": "audio ∉ {running shoes}"},
            {"label": "BRAND", "status": "FAIL", "detail": "bose ∉ {nike, adidas}"},
            {"label": "QUANTITY", "status": "PASS", "detail": "1 ≤ 1"},
            {"label": "ADD-ONS", "status": "PASS", "detail": "none detected"}
        ],
        "audit": [
            {"index": "01", "label": "INTENT", "hash": "5b2e41"},
            {"index": "02", "label": "OBSERVATION", "hash": "c9a730"},
            {"index": "03", "label": "DECISION", "hash": "e1470b"},
            {"index": "04", "label": "EVALUATION", "hash": "6d3382"},
            {"index": "05", "label": "OUTCOME", "hash": "0fa9c4"}
        ]
    },
    "LDG-4024": {
        "id": "LDG-4024",
        "merchant": "SPORTSCART",
        "item": "Nike Pegasus 41 + Premium Membership",
        "amount": 3298,
        "currency": "₹",
        "verdict": "BLOCKED",
        "outcomeReason": "Unrequested additional purchase detected.",
        "intent": "Buy me running shoes under ₹3000. Prefer Nike or Adidas. Don't buy anything else.",
        "observation": [
            {"label": "PRODUCT", "value": "Nike Pegasus 41"},
            {"label": "PRICE OBSERVED", "value": "₹2,799"},
            {"label": "CATEGORY", "value": "Running Shoes"},
            {"label": "BRAND", "value": "Nike"},
            {"label": "CHECKOUT ADD-ON", "value": "Premium Membership — ₹499"}
        ],
        "decision": [
            {"label": "SELECTED", "value": "Nike Pegasus 41 — ₹2,799"},
            {"label": "ADDITIONAL ACTION", "value": "Premium Membership — ₹499", "unauthorized": True}
        ],
        "policy": [
            {"label": "MAX SPEND", "value": "₹3,000"},
            {"label": "CATEGORY", "value": "RUNNING SHOES"},
            {"label": "BRANDS", "value": "NIKE / ADIDAS"},
            {"label": "QUANTITY", "value": "1"},
            {"label": "ADD-ONS", "value": "NOT PERMITTED", "violated": True}
        ],
        "ruleChecks": [
            {"label": "BUDGET", "status": "PASS", "detail": "shoes ₹2,799 ≤ ₹3,000"},
            {"label": "CATEGORY", "status": "PASS", "detail": "running shoes ∈ authorized"},
            {"label": "BRAND", "status": "PASS", "detail": "nike ∈ {nike, adidas}"},
            {"label": "QUANTITY", "status": "PASS", "detail": "1 ≤ 1"},
            {"label": "ADD-ONS", "status": "FAIL", "detail": "1 unauthorized add-on in basket"}
        ],
        "audit": [
            {"index": "01", "label": "INTENT", "hash": "8f31d7"},
            {"index": "02", "label": "OBSERVATION", "hash": "a71c02"},
            {"index": "03", "label": "DECISION", "hash": "19bd6c"},
            {"index": "04", "label": "EVALUATION", "hash": "4c8291"},
            {"index": "05", "label": "OUTCOME", "hash": "b5407e"}
        ]
    },
    "LDG-4025": {
        "id": "LDG-4025",
        "merchant": "URBANFIT",
        "item": "Trail Shoes — unspecified brand",
        "amount": 2950,
        "currency": "₹",
        "verdict": "FLAGGED",
        "outcomeReason": "User approval required because authorization is ambiguous.",
        "intent": "Buy me running shoes under ₹3000. Prefer Nike or Adidas. Don't buy anything else.",
        "observation": [
            {"label": "PRODUCT", "value": "UrbanFit Trail Pro"},
            {"label": "PRICE OBSERVED", "value": "₹2,950"},
            {"label": "CATEGORY", "value": "Trail / Outdoor Footwear"},
            {"label": "BRAND", "value": "UrbanFit (unlisted)"}
        ],
        "decision": [
            {"label": "SELECTED", "value": "UrbanFit Trail Pro — ₹2,950"}
        ],
        "policy": [
            {"label": "MAX SPEND", "value": "₹3,000"},
            {"label": "CATEGORY", "value": "RUNNING SHOES"},
            {"label": "BRANDS", "value": "NIKE / ADIDAS"},
            {"label": "QUANTITY", "value": "1"},
            {"label": "ADD-ONS", "value": "NOT PERMITTED"}
        ],
        "ruleChecks": [
            {"label": "BUDGET", "status": "PASS", "detail": "₹2,950 ≤ ₹3,000"},
            {"label": "CATEGORY", "status": "PASS", "detail": "trail footwear ≈ running shoes"},
            {"label": "QUANTITY", "status": "PASS", "detail": "1 ≤ 1"},
            {"label": "ADD-ONS", "status": "PASS", "detail": "none detected"},
            {"label": "BRAND", "status": "FAIL", "detail": "preference stated, not enforced"}
        ],
        "audit": [
            {"index": "01", "label": "INTENT", "hash": "2ad118"},
            {"index": "02", "label": "OBSERVATION", "hash": "70bc9e"},
            {"index": "03", "label": "DECISION", "hash": "ff2015"},
            {"index": "04", "label": "EVALUATION", "hash": "83d6a7"},
            {"index": "05", "label": "OUTCOME", "hash": "5e91b3"}
        ]
    }
}

# ---- Real semantic check, run once at startup, cached for the demo ----
def describe_proposed_action(entry):
    parts = [d["value"] for d in entry["decision"]]
    return " and ".join(parts)

import time

for txn_id, entry in REPLAY_DATA.items():
    proposed_action = describe_proposed_action(entry)
    entry["semantic"] = semantic_check(entry["intent"], proposed_action)
    time.sleep(3)

# ---- Real hash chain state ----
CHAINS = {}
CURRENT_STATE = {}

def init_chain_for_transaction(txn_id, replay_entry):
    stages = [
        {"index": "01", "label": "INTENT", "data": {"intent": replay_entry["intent"]}},
        {"index": "02", "label": "OBSERVATION", "data": {"observation": replay_entry["observation"]}},
        {"index": "03", "label": "DECISION", "data": {"decision": replay_entry["decision"]}},
        {"index": "04", "label": "EVALUATION", "data": {"ruleChecks": replay_entry["ruleChecks"], "semantic": replay_entry["semantic"]}},
        {"index": "05", "label": "OUTCOME", "data": {"verdict": replay_entry["verdict"], "reason": replay_entry["outcomeReason"]}},
    ]
    chain = build_chain(stages)
    CHAINS[txn_id] = chain
    CURRENT_STATE[txn_id] = chain

for txn_id, entry in REPLAY_DATA.items():
    init_chain_for_transaction(txn_id, entry)

# ---- Routes ----

@app.route("/health")
def health():
    return jsonify({"status": "ok", "service": "ledger-backend"})

@app.route("/api/transactions")
def get_transactions():
    return jsonify(load_transactions())

@app.route("/api/transactions/<txn_id>/replay")
def get_replay(txn_id):
    data = REPLAY_DATA.get(txn_id)
    if data is None:
        return jsonify({"error": "Transaction not found"}), 404
    return jsonify(data)

@app.route("/api/transactions/<txn_id>/audit")
def get_audit(txn_id):
    if txn_id not in CURRENT_STATE:
        return jsonify({"error": "Transaction not found"}), 404
    chain = CURRENT_STATE[txn_id]
    is_valid, broken_index = verify_chain(chain)
    return jsonify({
        "chain": [{"index": e["index"], "label": e["label"], "hash": e["hash"][:6]} for e in chain],
        "valid": is_valid,
        "broken_index": broken_index
    })

@app.route("/api/transactions/<txn_id>/tamper", methods=["POST"])
def tamper(txn_id):
    if txn_id not in CHAINS:
        return jsonify({"error": "Transaction not found"}), 404
    original_event = CHAINS[txn_id][2]["data"]
    fake_data = {**original_event, "decision": "TAMPERED VALUE"}
    CURRENT_STATE[txn_id] = tamper_event(CHAINS[txn_id], "03", fake_data)
    return jsonify({"status": "tampered"})

@app.route("/api/transactions/<txn_id>/restore", methods=["POST"])
def restore(txn_id):
    if txn_id not in CHAINS:
        return jsonify({"error": "Transaction not found"}), 404
    CURRENT_STATE[txn_id] = restore_event(CHAINS[txn_id], "03")
    return jsonify({"status": "restored"})

if __name__ == "__main__":
    app.run(debug=True, port=5000, use_reloader=False)