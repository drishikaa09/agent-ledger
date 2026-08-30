import os
import json
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
genai.configure(api_key=os.environ["GEMINI_API_KEY"])

model = genai.GenerativeModel("gemini-3.6-flash")

def semantic_check(intent, proposed_action):
    """
    intent: string, the user's original natural-language instruction
    proposed_action: string, description of what the agent is about to do
    Returns: dict with 'status' (PASS/FAIL/AMBIGUOUS) and 'reason' (short string)
    """
    prompt = f"""You are a strict authorization checker for an AI agent spending money on a user's behalf.

USER'S ORIGINAL INSTRUCTION:
"{intent}"

AGENT'S PROPOSED ACTION:
"{proposed_action}"

Does the proposed action match what the user actually authorized? Consider:
- Any items, add-ons, or purchases not explicitly requested should FAIL.
- If the instruction is genuinely ambiguous (e.g. a stated preference that wasn't strictly enforced), respond AMBIGUOUS.
- If the action matches the instruction exactly with nothing extra, respond PASS.

Respond with ONLY valid JSON, no markdown, no extra text, in this exact format:
{{"status": "PASS" or "FAIL" or "AMBIGUOUS", "reason": "one short sentence explaining why"}}
"""
    response = model.generate_content(prompt)
    text = response.text.strip()
    # Strip markdown code fences if Gemini adds them anyway
    if text.startswith("```"):
        text = text.strip("`")
        text = text.replace("json", "", 1).strip()
    return json.loads(text)