# Discover, Build, Run

Each lane went live the same way: find one wedge, ship the smallest thing that moves its metric, then run it daily and decide by the number.

| Lane | Discover: the wedge | Build: what shipped first | Run: wedge metric | Status |
|---|---|---|---|---|
| **Talent matching** | Manual screening of openings against fit rules | API sourcing over 5,857 employer boards, coded rule triage, LLM reading of the full description, tailored documents with an 80% coverage check | Share of openings decided with no human time: **91%** (16,481 of 18,021 resolved by rules); share routed to a human: **1.3%** | Running daily |
| **Sales and outreach** | Researching and scoring prospects before any message | ICP scoring (1,273 contacts scored), research + draft for approval, queue board tracking sent / replied / call / proposal | Reply rate on approved messages | **Shut down by the number** (under 3%) |
| **Marketing and content** | Showing up in target buyers' conversations without hours of reading | Relevance scoring of posts, first-touch drafts within approved rules, scheduling of approved posts, a quote gate for proof posts | Valid first touches versus a daily target | Reduced, platform-paced |
| **Pipeline and account ops** | Follow-ups and warm intros falling through the cracks | Company research file per account, warm-intro drafts per opportunity, follow-ups-due list, conversation SLA | Items awaiting a decision and their age | Running daily |

## Rules of the method

1. **One wedge per lane.** Not every use case at once.
2. **Inside the tools already in use.** Email, calendar, sheets, existing job boards and public APIs; no new platform for the operator to learn.
3. **Deterministic first, model second.** What must never be wrong is code with tests; reading and writing are the model's job.
4. **A metric I already report.** Every lane writes to the daily scoreboard.
5. **Kill or scale by the number.** A lane that does not move its metric gets shut down, and its rules and lessons are kept for later.
