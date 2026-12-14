# Talent-matching lane

**What it is.** Candidate-to-role matching: the mirror image of a talent-acquisition screening funnel. Instead of screening many candidates for one role, it screens many roles for one candidate profile, with the same building blocks: sourcing, eligibility rules, reading the full description, a fit document, submission, and outcome tracking.

**Plainly:** I ran it on my own job search. It is the highest-volume lane in the system, which makes it the best stress test of the guardrails.

## Pipeline

| Step | Owner | Tooling | Output |
|---|---|---|---|
| 1. Source | ATS Dig, Hiring Signals | Public job-board APIs over 5,857 employer boards (48 threads), 17 extra board families, paced platform search, web search sweeps, careers-page digests | Raw openings |
| 2. Dedupe | CLI | Never-requeue by URL/job id, same URL already submitted, one per employer per wave | Unique openings |
| 3. Screen | CLI + LLM | Code: title allowlist, geography, remote/hybrid/on-site, work-authorization walls, agency, language, level, salary floor, freshness. LLM: reads the full description | APPLY / SKIP code / PARK reason |
| 4. Tailor | LLM + CLI | Document from a fact-locked master, coverage of at least 80% of the description's requirement lines, PDF overflow check, standard answer bank | Ready package |
| 5. Submit | ATS Dig (browser) | One session at a time, human pace, stop on any warning; unknown questions park | Submitted |
| 6. Log | CLI | Single dry-run-default writer to the audit trail | Audit row |
| 7. Warm intro | GTM Connections | Intro draft per opportunity, backed by a company research file, sent only after approval | Approved message |
| 8. Outcomes | Orchestrator + CLI | Read-only inbox search, regex classifier, matched to the earlier submission | Outcome rows |
| 9. Report | CLI | End-of-day scoreboard, cohort A/B readout | Daily numbers |

## Numbers (14 Dec 2026)

18,021 openings decided · 91% resolved by rules with no human time · 1.3% parked for a human with a reason code · 379 tailored documents · 5,857 employer boards per sourcing run. Derivations in [METRICS.md](METRICS.md).

## How it maps to a TA team

| TA screening step | Equivalent here |
|---|---|
| Job intake and must-haves | Fit rules in a locked file + title allowlist |
| Sourcing | API sourcing across employer boards |
| Resume screen | Rule triage + LLM reading of the full text |
| Shortlist with rationale | APPLY with the coverage table; PARK with a reason code |
| Candidate communication | Drafts approved by a human |
| Funnel reporting | Audit trail, outcomes, daily scoreboard |

## Lessons
- Volume without targeting does not convert; every document is now tailored to the description's own words and its coverage is measured.
- Most human time goes to what code cannot decide (logins, captchas, unusual questions), so those wait in one queue instead of interrupting the operator.
- APIs are the reliable part; the browser is the fragile part. Push as much as possible to APIs.
