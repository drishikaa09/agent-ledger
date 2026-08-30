import hashlib
import json
import copy

def _hash_event(prev_hash, event_data):
    """Compute SHA-256 of prevHash + event content."""
    payload = prev_hash + json.dumps(event_data, sort_keys=True)
    return hashlib.sha256(payload.encode()).hexdigest()

def build_chain(events):
    """
    events: list of dicts, e.g. [{"index": "01", "label": "INTENT", "data": {...}}, ...]
    Returns a new list where each event has its computed hash added.
    """
    chain = []
    prev_hash = "GENESIS"
    for event in events:
        h = _hash_event(prev_hash, event["data"])
        chain.append({**event, "hash": h, "prev_hash": prev_hash})
        prev_hash = h
    return chain

def verify_chain(chain):
    """
    Recomputes hashes from scratch and checks against stored hashes.
    Returns (is_valid: bool, first_broken_index: str or None)
    """
    prev_hash = "GENESIS"
    for event in chain:
        expected = _hash_event(prev_hash, event["data"])
        if expected != event["hash"]:
            return False, event["index"]
        prev_hash = event["hash"]
    return True, None

def tamper_event(chain, index, new_data):
    """
    Returns a NEW chain with one event's data field modified,
    but its stored hash left as-is (simulating an attacker editing a record
    without recomputing the chain) — this is what makes verify_chain() fail.
    """
    tampered = copy.deepcopy(chain)
    for event in tampered:
        if event["index"] == index:
            event["data"] = new_data
    return tampered

def restore_event(original_chain, index):
    """
    Returns the original, untampered chain for that event
    (in practice: just re-fetch/rebuild the real chain).
    """
    return copy.deepcopy(original_chain)