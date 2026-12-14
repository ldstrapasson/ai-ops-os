# Architecture

## Layers

| Layer | What it is | Why |
|---|---|---|
| **Governance** | Locked rule files (280+ including department cards), decision rights, product gate, human-blocker SLA | Agents read rules from files instead of remembering them |
| **Agents** | Orchestrator + specialists on a hosted agent platform, each with scheduled routines | One lane per agent |
| **Gates (deterministic code)** | Triage rules, dedupe, session lock, daily budget, stop files, warning detection, coverage and PDF checks | Rules that must never be wrong are code and tested, not prompts |
| **Approvals** | Drafts wait in an awaiting_yes state; the operator approves in chat | A human decides every outbound message |
| **State** | Audit trail, never-requeue list, run log, queue board, scoreboards, lessons logs, as plain files | Diffable, auditable |
| **Tools** | A stable Python CLI used by every agent, job-board API clients, browser automation, connectors | Same tested commands everywhere |

## How one routine runs

```mermaid
sequenceDiagram
    participant S as Scheduler
    participant A as Agent (LLM)
    participant C as Stable CLI (Python)
    participant X as External system
    participant H as Operator
    S->>A: routine fires
    A->>C: precheck
    C-->>A: exit 20 (nothing new) -> end silently
    C-->>A: exit 0 -> proceed
    A->>C: budget gate / session lock
    C-->>A: GO or STOP (stop file, warning, low memory, busy)
    A->>X: read (APIs, inbox, pages)
    A->>A: judgment: read JD, decide, write draft
    A->>C: triage / coverage / pdf checks
    alt needs a human (unknown question, login, captcha, outbound message)
        A->>H: parked item or draft awaiting yes
    else reversible and inside the lane
        A->>X: act (e.g. submit form)
        A->>C: log --commit (single audited writer)
    end
    A->>C: runlog add (fixed result vocabulary)
```

## Talent engine data flow

```mermaid
flowchart LR
    SRC["Sources<br/>5,857 ATS slugs, 17 extra board families,<br/>LinkedIn (paced), web search, careers pages"] --> DIG["Dig (48 threads)"]
    DIG --> DEDUPE["Dedupe<br/>never-requeue by URL/job id,<br/>same URL already submitted"]
    DEDUPE --> TRIAGE["Rule triage<br/>title, geography, remote/hybrid, auth wall,<br/>agency, language, salary floor, level"]
    TRIAGE -->|SKIP code| AUDIT[("Audit trail")]
    TRIAGE -->|PARK reason| HUMAN["Operator queue"]
    TRIAGE -->|APPLY| PKG["Package<br/>LLM tailors document, coverage >= 80%,<br/>PDF overflow check"]
    PKG --> SUBMIT["Browser submit<br/>one session at a time"]
    SUBMIT --> AUDIT
    INBOX["Outcome emails"] --> CLASS["Regex classifier<br/>match to prior submit"] --> AUDIT
    AUDIT --> EOD["Daily scoreboard"]
```

## Schedules

Routines run on fixed cron times in the operator's time zone. Sourcing runs every few hours; the browser engine runs one search term per 30 minutes at human pace; signals twice a day; a status panel once a day on weekdays; an end-of-day scoreboard every evening. Routines with nothing new exit before loading any rules.

## Design rules

- **Fail closed.** Missing data parks the item; nothing is guessed.
- **Silent when idle.** No message is sent when there is nothing new.
- **One writer per file.** The audit trail and the run log each have exactly one writer.
- **Backups before rule edits.** A copy-only snapshot with a manifest.
- **Consolidate.** One-off scripts that proved useful were folded into the stable CLI with tests.
