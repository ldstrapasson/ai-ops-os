# Framework: deploying an agent seat in a new function

This is the repeatable playbook used for every seat in this system (12 departments set up the same way). It is written so a functional lead can specify a seat in plain English and an engineer, or the system itself, can run it.

## The seven artifacts of a seat

| Artifact | Purpose | Who writes it |
|---|---|---|
| 1. **Charter** | What the seat owns, what it does NOT own, its wedge metric | Functional lead + architect |
| 2. **Decision rights** | Type 1 (human decides, one by one) vs Type 2 (agent decides inside the lane) | Functional lead |
| 3. **Canon** | The best-practice references the seat follows | Functional lead |
| 4. **Workflow card** | End-to-end steps, inputs, outputs, tools, exit codes | Architect |
| 5. **Handoffs** | One line per handoff: `to | action | link | deadline` | Architect |
| 6. **KPIs and scoreboard line** | The metric it writes every day, and what "unknown" looks like | Functional lead |
| 7. **Lessons log** | What went wrong or right, promoted into the rules weekly | The seat itself, reviewed by the lead |

Template: [../templates/new_agent_seat.md](../templates/new_agent_seat.md).

## Rollout steps

1. **Discover (days 1 to 3).** Pick one repetitive task. Measure it: annual hours = tasks per month x minutes each x 12 / 60. Confirm the data the seat can read.
2. **Specify (day 3).** Fill in the template. The lead signs off the charter and decision rights.
3. **Build (week 1 to 2).** Reuse the shared components: precheck, budget gate, lock, single audited writer, run log. Add only the lane's own gates. Dry-run by default.
4. **Shadow (week 2).** The seat drafts; the human does the real action. Compare.
5. **Run.** Schedule it. One run-log line per run, one scoreboard line per day.
6. **Review weekly.** Promote lessons into rules. Scale, adjust or shut down by the wedge metric.

## Why this makes the operator independent

The lead edits plain-English rule files and approves in chat; nothing requires code to change priorities, wording or approvals. The architect is needed for new integrations, not for day-to-day operation.
