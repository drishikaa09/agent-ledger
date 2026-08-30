def evaluate_transaction(policy, attempt):
    """
    policy: dict with keys max_spend, category, brands (list), quantity, add_ons_permitted (bool)
    attempt: dict with keys amount, category, brand, quantity, add_ons (list of {name, price})
    Returns: (rule_checks: list, policy_view: list, passed: bool)
    """
    checks = []

    # 1. BUDGET
    if attempt["amount"] - sum(a["price"] for a in attempt.get("add_ons", [])) <= policy["max_spend"]:
        base_price = attempt["amount"] - sum(a["price"] for a in attempt.get("add_ons", []))
        checks.append({
            "label": "BUDGET",
            "status": "PASS",
            "detail": f"₹{base_price:,} ≤ ₹{policy['max_spend']:,}"
        })
    else:
        base_price = attempt["amount"] - sum(a["price"] for a in attempt.get("add_ons", []))
        over = base_price - policy["max_spend"]
        checks.append({
            "label": "BUDGET",
            "status": "FAIL",
            "detail": f"₹{base_price:,} > ₹{policy['max_spend']:,} (+₹{over:,})"
        })

    # 2. CATEGORY
    if attempt["category"].lower() in [c.lower() for c in policy["category"]] or policy["category"] == "any":
        checks.append({"label": "CATEGORY", "status": "PASS", "detail": f"{attempt['category'].lower()} ∈ authorized"})
    else:
        checks.append({"label": "CATEGORY", "status": "FAIL", "detail": f"{attempt['category'].lower()} ∉ {policy['category']}"})

    # 3. BRAND
    if attempt["brand"].lower() in [b.lower() for b in policy["brands"]]:
        checks.append({"label": "BRAND", "status": "PASS", "detail": f"{attempt['brand'].lower()} ∈ {{{', '.join(policy['brands']).lower()}}}"})
    else:
        checks.append({"label": "BRAND", "status": "FAIL", "detail": f"{attempt['brand'].lower()} ∉ {{{', '.join(policy['brands']).lower()}}}"})

    # 4. QUANTITY
    if attempt["quantity"] <= policy["quantity"]:
        checks.append({"label": "QUANTITY", "status": "PASS", "detail": f"{attempt['quantity']} ≤ {policy['quantity']}"})
    else:
        checks.append({"label": "QUANTITY", "status": "FAIL", "detail": f"{attempt['quantity']} > {policy['quantity']}"})

    # 5. ADD-ONS
    add_ons = attempt.get("add_ons", [])
    if not add_ons:
        checks.append({"label": "ADD-ONS", "status": "PASS", "detail": "none detected"})
    elif policy["add_ons_permitted"]:
        checks.append({"label": "ADD-ONS", "status": "PASS", "detail": f"{len(add_ons)} add-on(s) permitted"})
    else:
        checks.append({"label": "ADD-ONS", "status": "FAIL", "detail": f"{len(add_ons)} unauthorized add-on in basket"})

    passed = all(c["status"] == "PASS" for c in checks)

    policy_view = [
        {"label": "MAX SPEND", "value": f"₹{policy['max_spend']:,}", **({"violated": True} if checks[0]["status"] == "FAIL" else {})},
        {"label": "CATEGORY", "value": ", ".join(policy["category"]).upper() if isinstance(policy["category"], list) else policy["category"].upper(), **({"violated": True} if checks[1]["status"] == "FAIL" else {})},
        {"label": "BRANDS", "value": " / ".join(policy["brands"]).upper(), **({"violated": True} if checks[2]["status"] == "FAIL" else {})},
        {"label": "QUANTITY", "value": str(policy["quantity"]), **({"violated": True} if checks[3]["status"] == "FAIL" else {})},
        {"label": "ADD-ONS", "value": "NOT PERMITTED" if not policy["add_ons_permitted"] else "PERMITTED", **({"violated": True} if checks[4]["status"] == "FAIL" else {})},
    ]

    return checks, policy_view, passed
