# Functions covered

| Business function | What the agents do | Human role | Evidence |
|---|---|---|---|
| **Talent acquisition** (talent matching) | Candidate-to-role matching: source openings, screen against fit rules, read the full description, tailor documents, submit, classify outcomes. It is the mirror image of a TA screening funnel. I ran it on my own job search, so the "candidate" was me. | Approves exceptions, answers parked questions | [TALENT_MATCHING.md](TALENT_MATCHING.md) |
| **Sales and outreach** | Score prospects against an ICP, research, draft emails and messages, track replies, calls and proposals | Approves every message; owns conversations | [DISCOVER_BUILD_RUN.md](DISCOVER_BUILD_RUN.md) |
| **Marketing and content** | Find relevant conversations, draft first touches within approved rules, schedule approved posts, block invented social proof with a quote gate | Approves formats and new content | [DISCOVER_BUILD_RUN.md](DISCOVER_BUILD_RUN.md) |
| **Pipeline and account ops** | Company research files, warm-intro drafts, follow-ups due, conversation SLA, daily approval batch | Decides next steps | [../AGENTS.md](../AGENTS.md) |
| **Operations backbone** | Orchestration, run log, health checks, usage brake, end-of-day scoreboard | Sets priorities | [ARCHITECTURE.md](ARCHITECTURE.md) |

The same building blocks (precheck, lock, budget, single audited writer, run log, coverage check) are reused across every function. See [../snippets/](../snippets/).
