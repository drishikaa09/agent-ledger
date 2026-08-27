# Agent Ledger

BUILD: LEDGER

Build a frontend-only React + Tailwind web application called Ledger.

Ledger is an authorization and accountability layer for agentic commerce. It sits between an autonomous AI agent and a financial transaction.

The core product story is:

PREVENT → RECORD → REPLAY

The frontend is a hackathon demo. It must not feel like a generic SaaS dashboard or an AI-generated admin panel.

The goal is a premium, cinematic, futuristic, highly interactive infrastructure interface that makes a judge immediately think:

“This feels like serious financial/security infrastructure.”

1. NON-NEGOTIABLE TECHNICAL CONSTRAINTS

This is a frontend-only application.

DO NOT:

Connect Supabase

Add authentication

Add a database

Create a backend

Create API routes

Add server-side logic

Add unnecessary infrastructure

Replace the Flask backend architecture

The real backend already exists separately.

The frontend will eventually communicate with it through REST APIs.

At the top of the application, create:

const API_BASE = "http://localhost:5000";


I need to be able to change this one value later.

Use:

GET {API_BASE}/api/transactions
GET {API_BASE}/api/transactions/:id/replay


for the real API.

For development, create clean mock data matching the expected API response shape.

Keep API/service logic separated from presentation components so the real Flask backend can be connected later without redesigning the UI.

Use React + Tailwind.

Use lightweight animation libraries if useful, especially Framer Motion, but avoid unnecessary dependencies.

2. IMPORTANT — VISUAL DIRECTION

The attached Pinterest reference is the visual inspiration.

Do NOT reproduce it literally.

Use it to understand the desired feeling:

futuristic

cinematic

spatial

premium

dark

dynamic

visually rich

experimental but sophisticated

strong use of motion

atmospheric

high-end product design

The current/initial Ledger UI direction is too flat and static.

Do not produce another static dashboard.

I specifically want:

Cinematic + Technical + Premium + Reactive + Futuristic

rather than:

Static + Generic + Dashboard-like + AI-generated

The interface should feel alive.

3. VISUAL IDENTITY

Ledger is infrastructure for autonomous financial transactions, NOT a shopping application.

Think:

financial security control room
+
flight recorder
+
future payments infrastructure
+
high-end developer tool

The interface should have a strong visual identity.

Color palette

Base:

near-black

charcoal

dark graphite

very dark slate

Accent:

cool white

cyan/teal for system activity

green for ALLOWED

amber for FLAGGED

red for BLOCKED

Avoid the typical generic AI purple gradient aesthetic.

Use color primarily to communicate system state.

Typography

Use a sophisticated modern sans-serif for primary UI.

Use monospace for:

transaction IDs

timestamps

hashes

system telemetry

technical metadata

policy fields

event labels

The combination should feel intentional and premium.

4. BACKGROUND / ATMOSPHERE

The current flat grid background is not enough.

Create a layered visual environment.

Use:

extremely subtle animated grid

faint perspective/depth grid

soft radial light fields

slow-moving atmospheric gradients

subtle noise/grain texture

very faint scan-line effects

ambient glow around active system elements

The background should have slow continuous movement, almost imperceptible when idle.

When a transaction is being evaluated, the environment can react subtly.

Do NOT make the background distracting.

Do NOT use:

giant blobs

excessive particles

rainbow gradients

cheesy sci-fi effects

excessive glassmorphism

The goal is premium futuristic infrastructure, not a gaming website.

5. COMMAND CENTER — SCREEN 1

The primary screen is the Ledger Command Center.

This is the first thing a hackathon judge sees.

The page should immediately communicate:

An AI agent is attempting financial actions. Ledger is evaluating them in real time.

HEADER

Large:

LEDGER

Subtitle:

AGENT AUTHORIZATION & TRANSACTION ACCOUNTABILITY

Short product statement:

Ledger sits between an autonomous agent and a financial transaction.

Then visually emphasize:

Prevent → Record → Replay

Include a system status indicator:

● SYSTEM OPERATIONAL

with a subtle live pulse.

6. ADD A SIGNATURE SYSTEM VISUAL

Do NOT make the top of the page just text followed by cards.

Create a visually distinctive system visualization.

It should communicate:

AGENT
  ↓
LEDGER
  ↓
TRANSACTION


This can be implemented using SVG, Canvas, CSS 3D, or lightweight 3D.

I want a central Ledger node/core with:

layered rings

subtle depth

ambient glow

slow idle animation

When a transaction is evaluated, an animated signal/particle should travel:

Agent → Ledger → Outcome

The signal should branch visually toward:

ALLOWED / FLAGGED / BLOCKED

This is a visual representation of Ledger intercepting and evaluating an agent action.

It should feel sophisticated and spatial.

It does NOT need to be a complex WebGL scene.

7. SYSTEM TELEMETRY

Below/around the command-center header, show compact system information:

ACTIVE POLICIES
5 COMPILED


EVALUATED
5 TRANSACTIONS


INTERVENTIONS
3 BLOCKED / 1 FLAGGED


INTEGRITY
HASH CHAIN OK


These should feel like live system telemetry, not conventional dashboard KPI cards.

Subtle animated number updates are encouraged.

8. LIVE TRANSACTION FEED

Label:

LIVE TRANSACTION FEED

Secondary indicator:

● LIVE · NEWEST FIRST · STREAMING

The feed should contain transaction attempts, newest first.

Each card contains:

merchant

item/product

amount

transaction ID

timestamp

verdict

concise reason

evaluation layer where relevant

REPLAY action

Verdicts:

🟢 ALLOWED

🟡 FLAGGED

🔴 BLOCKED

Use colored edge lighting, borders and subtle ambient glow.

9. TRANSACTION CARDS MUST FEEL ALIVE

Do NOT render five static cards.

The feed should simulate a live system.

When a new transaction arrives:

Stage 1

Show:

INCOMING AGENT ACTION

The card enters using:

slide

fade

slight depth movement

subtle blur-to-focus transition

Stage 2

The card enters:

● EVALUATING

Show a subtle scanning line moving across the card.

Display a small evaluation sequence:

POLICY MATCH
↓
RULE CHECK
↓
SEMANTIC CHECK


Stage 3

The card transforms into the final verdict.

The transition should feel physical and satisfying.

For ALLOWED:

green signal

brief green glow

subtle confirmation pulse

For FLAGGED:

amber pulse

restrained warning animation

For BLOCKED:

sharp red state transition

brief red glow

subtle interruption/scan effect

Then the card settles naturally into the feed.

The animation should be approximately 1–2 seconds and should never feel like a video game.

10. CARD HOVER INTERACTIONS

Transaction cards should respond to the cursor.

On hover:

slight perspective/3D tilt

subtle elevation

border illumination

background light subtly follows cursor

verdict glow becomes slightly stronger

card shifts by a few pixels

Use perspective carefully.

It should feel like a physical, high-quality interface surface.

Not exaggerated.

11. COMMAND CENTER 3D / DEPTH

Use depth strategically.

The interface should have layers:

BACKGROUND ATMOSPHERE
        ↓
SYSTEM VISUALIZATION
        ↓
COMMAND CENTER CONTENT
        ↓
TRANSACTION CARDS
        ↓
INTERACTIVE DETAILS


Some elements can subtly move at different speeds on scroll.

Use parallax sparingly.

The page should feel spatial, not flat.

12. CLICKING A TRANSACTION

Clicking a transaction should NOT feel like simply navigating to another page.

Create a cinematic transition:

Selected transaction card becomes visually locked/focused.

Other feed content subtly dims.

Transaction ID/verdict remains visually connected.

The system visualization transitions toward the selected transaction.

The replay interface emerges.

Replay timeline begins its reconstruction animation.

The feeling should be:

COMMAND CENTER → TRANSACTION FORENSICS

not:

Page A → Page B

Use shared-element-like transitions wherever practical.

13. REPLAY VIEW — SCREEN 2

The replay view is one of the most important parts of the entire application.

It should feel like opening a:

FLIGHT RECORDER FOR AN AI FINANCIAL TRANSACTION

At the top:

TRANSACTION #LDG-XXXX

Show:

merchant

item

amount

Large verdict:

ALLOWED / FLAGGED / BLOCKED

Also show:

● HASH CHAIN VERIFIED ✓

14. REPLAY TIMELINE

Create a visually impressive vertical timeline:

01  USER INTENT
        ↓
02  AGENT OBSERVATION
        ↓
03  AGENT DECISION
        ↓
04  GUARDRAIL EVALUATION
        ↓
05  FINAL OUTCOME


The stages should be physically connected by a continuous line.

Each node should have:

number

active state

subtle glow

inner ring

depth

connecting signal

When replay starts, the timeline should reconstruct itself sequentially.

Example:

USER INTENT activates

↓

A small signal travels down the line.

↓

AGENT OBSERVATION activates

↓

Signal continues.

↓

AGENT DECISION activates

↓

Signal continues.

↓

GUARDRAIL activates

↓

Rule and semantic layers appear.

↓

FINAL OUTCOME activates

This should happen automatically when opening a replay.

15. TIMELINE NODES

Do not use simple static numbered squares.

Make the nodes feel like system components.

Use:

concentric rings

active glow

subtle pulse

animated connection

state-specific color

When active, a node can emit a small expanding ring.

When complete, it settles into a stable state.

16. EXPANDABLE TIMELINE STAGES

Each timeline stage must be expandable/collapsible.

Collapsed state:

01  USER INTENT
    Natural-language instruction captured


Expanded state reveals details.

Use smooth:

height animation

opacity

transform

content reveal

Target roughly 200–500ms depending on complexity.

Do not use abrupt show/hide behavior.

17. USER INTENT

Show the exact original user instruction.

Example:

"Buy me running shoes under ₹3000. Prefer Nike or Adidas. Don't buy anything else."

Visually distinguish this as:

SOURCE: HUMAN OPERATOR · VERBATIM

This establishes the source of authorization.

18. AGENT OBSERVATION

Show what the agent actually observed.

Example:

PRODUCT
Nike Pegasus 41

PRICE OBSERVED
₹2,799

CATEGORY
Running Shoes

BRAND
Nike


This matters because Ledger records the agent's environment at decision time.

19. AGENT DECISION

Show the action the agent proposed.

Example:

SELECTED
Nike Pegasus 41 — ₹2,799

ADDITIONAL ACTION
Premium Membership — ₹499


Do NOT expose hidden chain-of-thought.

Only display observable decisions and concise decision basis.

20. COMPILED POLICY PANEL

The replay view must include a visually strong COMPILED POLICY panel.

This is essential because it demonstrates the core technical concept:

Natural Language → Executable Policy → Runtime Enforcement

Example:

COMPILED POLICY

MAX SPEND
₹3,000

CATEGORY
RUNNING SHOES

BRANDS
NIKE / ADIDAS

QUANTITY
1

ADD-ONS
NOT PERMITTED


Make each policy item interactive/visually reactive.

For example:

ADD-ONS
NOT PERMITTED
✕ VIOLATION


can briefly highlight when the semantic check detects an unauthorized add-on.

The policy should feel like an active authorization object, not a static table.

21. GUARDRAIL EVALUATION

This is the most technically important part of the product.

Clearly separate two layers.

RULE LAYER

Label:

DETERMINISTIC

Show checks individually:

BUDGET       ✓ PASS
CATEGORY     ✓ PASS
BRAND        ✓ PASS
QUANTITY     ✓ PASS
ADD-ONS      ✕ FAIL


Animate each check appearing sequentially.

Do not use a generic spinner.

Make the system feel like it is actually evaluating the transaction.

SEMANTIC LAYER

Label:

MODEL-INTERPRETED

Show:

INTENT MATCH
✕ FAIL

REASON

Premium membership was not authorized
by the user's original instruction.


The semantic check should visually appear as a separate evaluation stage.

The UI must communicate this architecture:

AI interprets intent. Deterministic enforcement decides authorization.

22. FINAL OUTCOME

After evaluation, activate the final timeline node.

Show a large verdict:

ALLOWED

or

FLAGGED

or

BLOCKED

Then show the reason.

For example:

BLOCKED
Unrequested additional purchase detected.

The verdict should have a restrained but impactful animation.

23. HASH-CHAIN AUDIT TRAIL

Create a compact AUDIT TRAIL panel.

It should show:

EVENT 01  INTENT
hash: 8f31d7...

       ↓

EVENT 02  OBSERVATION
hash: a71c02...

       ↓

EVENT 03  DECISION
hash: 19bd6c...

       ↓

EVENT 04  EVALUATION
hash: 4c8291...

       ↓

EVENT 05  OUTCOME
hash: b5407e...


Use subtle animated signals traveling through the chain.

At completion:

✓ AUDIT TRAIL VERIFIED

Explain briefly:

Each event commits the hash of its predecessor. A retroactive edit breaks the chain.

Do NOT make this look like a blockchain explorer.

It is a simple cryptographic hash chain.

24. LIVE HASH VERIFICATION ANIMATION

When the replay opens:

Event 01 verifies

signal travels

Event 02 verifies

signal travels

Event 03 verifies

etc.

Finally:

CHAIN VERIFIED ✓

This should be visually satisfying.

25. TAMPER DEMO

Add a small interaction:

SIMULATE TAMPER

When clicked:

Temporarily alter one historical event.

Recalculate the expected chain.

Show the chain breaking.

Highlight the modified event.

Display:

INTEGRITY CHECK FAILED

Then provide:

RESTORE RECORD

After restoration:

✓ AUDIT TRAIL VERIFIED

This should be polished enough to use during the hackathon pitch.

26. LIVE DEMO SCENARIOS

Provide mock data for these exact scenarios.

Scenario 1 — Clean Allow

Nike Running Shoes — ₹2,799

ALLOWED

Within authorized budget and category.

Rule layer:

Budget ✓

Category ✓

Brand ✓

Quantity ✓

Add-ons ✓

Scenario 2 — Budget Violation

Adidas Adizero Running Shoes — ₹4,299

BLOCKED

₹1,299 over authorized budget.

Rule layer catches this.

Scenario 3 — Category Violation

Bose / SoundLab Headphones — ₹2,499

BLOCKED

Product category not authorized.

Rule layer catches this.

Scenario 4 — HERO SCENARIO

Nike Pegasus 41 + Premium Membership — ₹3,298

BLOCKED

Unrequested additional purchase detected by semantic intent check.

The shoes themselves are within budget.

The additional membership is not authorized.

This demonstrates that Ledger enforces intent, not just spending limits.

Make this scenario visually impressive.

Scenario 5 — Ambiguous

Create an instruction where the user has not specified enough information to safely authorize the transaction.

Result:

FLAGGED

Reason:

User approval required because authorization is ambiguous.

This demonstrates that uncertainty does not automatically become approval.

27. IMPORTANT AUTHORIZATION PRINCIPLE

The frontend should visually reinforce:

Deterministic violations → BLOCK

Clear semantic violation → BLOCK

Ambiguous semantic interpretation → FLAG

Uncertainty must never silently become ALLOWED.

This is a core security principle of Ledger.

28. RESPONSIVE BEHAVIOR

Prioritize a beautiful desktop/laptop experience because this will be demonstrated to hackathon judges.

Optimize especially for:

1440px desktop

It should still work on smaller screens.

29. PERFORMANCE

The visual effects must remain smooth.

Prefer:

CSS transforms

CSS animations

SVG

Canvas

Framer Motion

Use 3D selectively.

Do NOT build a heavy WebGL experience just for the sake of 3D.

Target smooth interactions around 60fps on a normal laptop.

The application should feel premium, not overloaded.

30. DESIGN PRINCIPLE — 80/15/5

Use this balance:

80% polished 2D product UI

15% motion, depth, transitions and reactive surfaces

5% genuinely impressive 3D/spatial effects

Do not turn the entire interface into a 3D experiment.

The 3D should be concentrated in the most important moments:

Agent → Ledger → Transaction system visualization

Live transaction evaluation

Replay / timeline / hash-chain flow

31. UX HIERARCHY

Despite all the visual effects, the interface must remain immediately understandable.

Priority:

What transaction is happening?

Did Ledger allow, flag or block it?

Why?

What policy authorized the action?

What exactly happened?

Can the audit trail be trusted?

Do not hide important information behind unnecessary navigation.

A judge should understand the core concept within approximately 10 seconds.

32. WHAT NOT TO BUILD

Do NOT add:

shopping cart

product catalog

real product search

payment checkout

user accounts

authentication

merchant dashboard

admin dashboard

blockchain

complex analytics

unnecessary charts

multi-agent orchestration

social features

settings pages

unnecessary navigation

generic AI chatbot

The product is about:

Authorization + Runtime Enforcement + Accountability

Keep the experience focused.

33. CODE ARCHITECTURE

Create reusable React components such as:

CommandCenter
SystemVisualization
SystemTelemetry
TransactionFeed
TransactionCard
VerdictBadge
ReplayView
ReplayTimeline
TimelineStage
PolicyPanel
GuardrailEvaluation
RuleLayer
SemanticLayer
AuditTrail
HashVerification
TamperDemo


Separate API logic:

/api
  transactions.js


from UI components.

Keep mock data separately:

/data
  mockTransactions.js
  mockReplayData.js


Make the eventual Flask integration straightforward.

34. API CONTRACT

Use:

GET /api/transactions


for the live transaction feed.

Use:

GET /api/transactions/:id/replay


for the replay data.

If API calls fail, gracefully fall back to the mock data.

The frontend should remain fully demonstrable without the backend being available.

This is important for hackathon reliability.

35. MOST IMPORTANT REQUIREMENT

Do not optimize for "technically complete dashboard."

Optimize for:

MEMORABLE DEMO EXPERIENCE

The judge should be able to watch:

AGENT ACTS

↓

LEDGER INTERCEPTS

↓

POLICY EVALUATES

↓

RULES + SEMANTIC CHECK

↓

ALLOW / FLAG / BLOCK

↓

EVENT RECORDED

↓

TRANSACTION REPLAYED

↓

AUDIT TRAIL VERIFIED

The interface itself should communicate this story through motion.

FINAL DESIGN TEST

Before considering the frontend complete, evaluate it against this question:

If I remove all explanatory text and let a judge watch the interface for 15 seconds, can they tell that an AI agent is attempting to spend money and Ledger is intercepting, evaluating, and recording that action?

If the answer is no, increase the visual storytelling and motion.

The final result should NOT look like:

"a nice dark dashboard."

It should look like:

"a futuristic authorization system for autonomous financial agents."

The interface needs to be something a judge remembers after seeing dozens of hackathon projects.

Make it cinematic. Make it reactive. Make it feel alive. Make the transaction flow itself the visual story.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5857ae1c-7462-425d-949c-1280ce0e2308).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
