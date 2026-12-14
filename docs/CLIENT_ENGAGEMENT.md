# How this transfers to a client engagement

The same method and components apply to any team that wants an agentic operator in one function.

## Example: a sales team drowning in documentation after a volume spike (illustrative)

| Phase | What I would do | Output |
|---|---|---|
| **Discover** (week 1) | Map the stage where throughput breaks, measure it (tasks per month x minutes x 12 / 60), confirm the data reality (CRM, call notes, email), pick one wedge metric the team already reports | One-page wedge brief with baseline and target |
| **Build** (weeks 2 to 4) | Ship one seat inside the tools the team already uses: a precheck, deterministic gates, the model for drafting, human approval before anything leaves the building, a run log | A working seat in shadow mode, then live |
| **Run** (week 5 onward) | Daily scoreboard line, weekly review, lessons into rules, next use case only when the first one holds its number | A program, not a pilot |

## Build, buy or integrate

| Situation | Choice | Why |
|---|---|---|
| Simple trigger-action flows between SaaS tools the client already owns, owned by a non-technical team | **n8n / Make** (or the client's existing workflow tool) | Fast, visual, the team can own and change it |
| Logic that must never be wrong (dedupe, eligibility, compliance), needs tests, or must run offline for verification | **Python + direct APIs** | Versioned, testable, auditable |
| Judgment over unstructured text (reading, classifying, drafting) | **LLM with tool calling**, behind deterministic gates | The model reasons; the gates decide |
| Answers grounded in the client's documents | **RAG** with tenant-scoped retrieval and access control | Accurate, permission-aware answers |
| A capability the client's platform already has | **Use it** | No new platform, no shadow tooling |

This system uses Python + direct APIs because its gates needed tests and an offline verification harness. I have used n8n, Make and Zapier in earlier operations roles.

## Reusable components I would bring
Precheck / silent exit, budget gate, session lock, single audited writer, run log with fixed vocabulary, warning-stop detector, coverage check, outcome classifier, verification harness, and the seat template. See [../snippets/](../snippets/) and [../templates/new_agent_seat.md](../templates/new_agent_seat.md).
