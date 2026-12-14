# Agent roster

17 agent seats: one orchestrator and 16 specialists. Each specialist has a CANON (best-practice references), a WORKFLOW card (end-to-end steps) and a lessons log. Every one-to-one message that goes out under my name is approved by me first. Status as of 14 Dec 2026, from the run log.

| Agent | Owns | Does NOT own | Hands off to | Status |
|---|---|---|---|---|
| **Orchestrator** | Priorities, rules, approval batches, daily scoreboard, waking specialists | Day-to-day lane work | Everyone (only the orchestrator wakes agents) | Active |
| **ATS Dig** | Sourcing from job-board APIs, rule triage, packaging, submit, audit trail | Messaging people | GTM Connections (each new submit), orchestrator (parked items) | Active, most runs |
| **Hiring Signals** | Careers-page and public-board digests for target roles | Submitting | ATS Dig queue; outreach engine (companies hiring for ops) | Active |
| **GTM Connections** | Warm-intro drafts for each application, backed by a company research file | Sending | Orchestrator approval batch, then LI Pipeline or ICP Hunter | Active |
| **Interview Prep** | Prep notes per interview from the job description and real proof | Scheduling | Operator | On demand |
| **LI Pipeline** | The only agent allowed to send on LinkedIn (approved messages only) | Drafting new outreach | Orchestrator | Active |
| **LI Funnel** | First-touch comments on relevant posts, at human pace | One-to-one messages | LI Pipeline (warm threads) | Active |
| **ICP Hunter** | Prospect scoring against the ICP, all outbound email (absorbed Email Demand) | LinkedIn sending | Sales (replies) | Reduced |
| **Sales** | Live conversations and next-step drafts | Cold outreach | Orchestrator | Paused |
| **Email Demand** | (merged into ICP Hunter) | | | Merged |
| **Market** | Market and competitor research | Building | Product gate | Paused |
| **Marketing** | Content strategy and lessons | Scheduling | Buffer Ops | Paused |
| **Buffer Ops** | Scheduling already-approved posts | Writing posts | Orchestrator | Active, low volume |
| **Ops Delivery** | Client delivery templates | Selling | Operator | Paused until a client signs |
| **Tech Build** | Building approved products and tools | Choosing what to build (product gate) | Orchestrator | On demand |
| **General Assistant** | Personal admin asks | Business lanes | Operator | On demand |
| **Media** | Recording and streaming setup | Business lanes | Operator | On demand |

## Handoff format

One line, file first, plus one run-log line per step: `to | action | person/link | deadline`. No FYI messages.

## Shared resources

- **One browser account, many agents:** a session lock with a fixed priority order (inbound replies first, then sourcing, then comments, then prospecting). See [snippets/session_lock.py](snippets/session_lock.py).
- **One audit trail:** only the logger writes it, dry-run by default. See [snippets/dry_run_logger.py](snippets/dry_run_logger.py).
- **One run log:** fixed vocabulary of results. See [snippets/run_log.py](snippets/run_log.py).

## Why some agents are paused

On 31 Oct I reorganized around the workload that produced results. The outreach engine's reply rate stayed under 3%, so content and research seats were paused and their budget moved to the talent engine. Paused agents keep their rules and lessons and can be restarted.
