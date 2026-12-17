# AI Operations OS: one operator + an AI agent team

**An agentic operator, in production.** One person and a team of AI agents running real operations every day: sourcing and matching, outreach, content, and pipeline follow-up. The agents do the volume; the human makes the decisions; every run is logged and measured.

Designed, built and operated by [Luccas D. Strapasson](https://www.linkedin.com/in/ldstrapasson)

**▶ [Live demo](https://ldstrapasson.github.io/ai-ops-os/)**: a business view for a quick, plain-English tour (with a try-it simulator), and a technical view with the architecture, a step-by-step replay and the guardrails in action.

## The idea in plain English

Most teams try AI as a pilot: a demo that works once and dies in the rollout. This system is the opposite. Since August 2026 it has run my own operations daily, on schedules, against numbers I report every evening.

- **One operator, many agents.** 17 agent seats, each owning one job, coordinated by an orchestrator agent. Agents prepare and execute; I approve anything irreversible or customer-facing.
- **Production, not pilots.** 2,958 scheduled runs logged since mid-October, each with a fixed result code, a daily scoreboard, and a lessons log that feeds back into the rules.
- **Measured outcomes.** 18,021 opportunities screened and decided; 91% resolved by written rules with zero human time; only 1.3% needed a human, routed to one queue with a reason code. An estimated ~440 hours of manual work removed in ~16 weeks (assumptions in [docs/METRICS.md](docs/METRICS.md)).
- **Straight answers.** When a lane did not move its number (outreach reply rate under 3%), I shut it down and moved the capacity to the lane that did.

> This repo is a **redacted proof pack**: architecture, operating rules, guardrails, metrics, a reusable framework and small code excerpts. Live data, contacts, credentials, company names and commercial terms are not included.

---

## What changed on 17 December 2026 (plain English)

*For non-technical readers, executives and recruiters. Full technical write-up: [docs/AUDIT_2026-12-17.md](docs/AUDIT_2026-12-17.md).*

The talent-matching lane now runs as **one small team per market**: five specialist agents (UK, Switzerland, Luxembourg, EU-Remote including Malta and Cyprus, and Brazil/LATAM), plus the LinkedIn specialists, all coordinated by one Chief-of-Staff agent. Each specialist knows its own market's rules. I still approve anything irreversible or ambiguous; the agents do the volume.

On the same day I ran a full system audit and acted on it, the way you would audit a real operations team:

- **Stopped paying for idle work.** Scheduled jobs that were redundant, expired or tied to a paused business line were paused or removed.
- **Moved repetitive work from AI to plain code.** The daily scoreboard, the morning dashboard, the first screening of openings, the document quality check before anything is sent, and the record-keeping now run as ordinary scripts. The AI is kept for judgment, not bookkeeping.
- **Shorter instructions, fewer mistakes.** Each agent used to read about 81 KB of overlapping (and partly contradictory) rules on every run. It now reads one pocket card of about 2 KB for its market (~97% less). 87 outdated documents were archived.
- **Fixed two real bugs.** Records from the market teams were waiting in a queue instead of reaching the central log (now 0 waiting, 0 failures), and an old rule was blocking new openings at a company just because a different role there had been handled before. Now only the exact same opening is blocked.
- **Cleaned house.** About 9 GB of old raw data and leftovers removed, with a backup taken first.
- **Proof it still works.** The automated test suite went from 52/54 to **54/54 passing**.

---

## How it works: Discover, Build, Run

Every lane was rolled out the same way. See [docs/DISCOVER_BUILD_RUN.md](docs/DISCOVER_BUILD_RUN.md).

| Phase | What happens | Example (talent-matching lane) |
|---|---|---|
| **Discover** | Find the wedge: the one repetitive task, the data reality, the metric that proves it | Screening openings by hand; data = public job-board APIs; metric = share of openings decided with no human time |
| **Build** | Ship incrementally inside tools already in use; deterministic gates first, the model for judgment | Rule triage in Python, then LLM reading of the full description, then document tailoring with a coverage check |
| **Run** | Schedules, run log, daily scoreboard, lessons promoted into rules, kill or scale by the number | 91% of decisions now fully automated; the human queue holds only what code cannot decide |

## Read next

| Topic | Document |
|---|---|
| Discover, Build, Run per lane, with each lane's wedge metric | [docs/DISCOVER_BUILD_RUN.md](docs/DISCOVER_BUILD_RUN.md) |
| Functions covered: talent, sales and outreach, marketing, pipeline and account ops | [docs/FUNCTIONS.md](docs/FUNCTIONS.md) |
| Reusable framework: how to deploy an agent seat in a new function | [docs/FRAMEWORK_NEW_AGENT_SEAT.md](docs/FRAMEWORK_NEW_AGENT_SEAT.md) and [templates/new_agent_seat.md](templates/new_agent_seat.md) |
| Human-in-the-loop and guardrails that hold | [docs/GUARDRAILS_AND_EVALS.md](docs/GUARDRAILS_AND_EVALS.md) |
| Security and privacy | [docs/SECURITY_AND_PRIVACY.md](docs/SECURITY_AND_PRIVACY.md) |
| Knowledge capture: from SOP to locked rule to automated step | [docs/KNOWLEDGE_CAPTURE.md](docs/KNOWLEDGE_CAPTURE.md) |
| Measuring operator productivity | [docs/OPERATOR_PRODUCTIVITY.md](docs/OPERATOR_PRODUCTIVITY.md) |
| How this transfers to a client engagement (and where n8n / Make fit) | [docs/CLIENT_ENGAGEMENT.md](docs/CLIENT_ENGAGEMENT.md) |
| Architecture and the agent roster | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [AGENTS.md](AGENTS.md) |
| Talent-matching lane end to end | [docs/TALENT_MATCHING.md](docs/TALENT_MATCHING.md) |
| Metrics and how each number is derived | [docs/METRICS.md](docs/METRICS.md) |
| Multi-market topology and the 17 Dec 2026 system audit (technical) | [docs/AUDIT_2026-12-17.md](docs/AUDIT_2026-12-17.md) |
| Code excerpts (Python, each with a self-check) | [snippets/](snippets/) |
| Operating rules | [sops/](sops/) |

## Architecture at a glance

```mermaid
flowchart TD
    OP["Operator<br/>priorities + approvals"] --> ORCH["Orchestrator agent<br/>rules, handoffs, approval batches, scoreboard"]
    ORCH --> TAL["Talent matching<br/>source, screen, tailor, submit, outcomes"]
    ORCH --> SAL["Sales and outreach<br/>ICP scoring, drafts, follow-up"]
    ORCH --> MKT["Marketing and content<br/>first touches, scheduling"]
    ORCH --> PIP["Pipeline and account ops<br/>warm intros, conversations, follow-ups"]
    TAL --- GATES{{"Deterministic gates<br/>dedupe, rules, locks, budgets, stop files"}}
    SAL --- GATES
    MKT --- GATES
    PIP --- GATES
    GATES --- STATE[("Audit trail, run log, queue board,<br/>locked rules, lessons logs")]
    STATE -. "drafts and parked items awaiting yes" .-> OP
```

## Stack

LLM agents on a hosted agent platform with tool calling and scheduled routines · Python (stable CLI ~7k lines, engines, tests) · REST APIs (Greenhouse, Lever, Ashby, Workable and other public job-board APIs) · email, calendar, drive, sheets and code-hosting connectors · browser automation under human-pace gates · Markdown + CSV as the auditable state layer · built with AI coding agents (Cursor).

Related private work (stack and patterns only): Rust backend, Postgres with row-level security, Flutter client; tenant-scoped pgvector retrieval (RAG), an on-device privacy triage gate, and human confirmation before any write.

## How I build

I find the wedge, design the architecture, write the specifications and rules, and build with AI coding agents. I review, test and run everything myself, every day. The agents do most of the typing; the design, the gates and the decisions are mine.

**Built by Luccas D. Strapasson** · [LinkedIn](https://www.linkedin.com/in/ldstrapasson)
