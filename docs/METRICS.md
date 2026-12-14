# Metrics and how they are derived

Counts come from the system's own files **as of 14 Dec 2026**. Hour figures are **estimates**; assumptions are shown. The previous version of this page (16 Oct 2026) is kept in git history.

## Talent-acquisition engine

| Metric | Value | Derived from |
|---|---|---|
| Openings screened and decided | 18,021 | Rows in the audit trail |
| Rejected by rules before any human time | 16,481 | Audit rows with a SKIP code |
| Distinct decision codes | 119 | e.g. SKIP_GEO, SKIP_HYBRID, SKIP_US_AUTH, PARKED_CAPTCHA |
| Parked for a human with a reason code | 229 | PARKED_* rows |
| Automation rate (resolved by rules, no human time) | 91% | 16,481 / 18,021 |
| Human-touch rate | 1.3% | 229 / 18,021 |
| Never-requeue entries (URL / job id) | 1,668 | Dedupe list |
| Tailored PDFs generated | 379 | Generated document folders |
| Employer job boards scanned per dig | 5,857 | Canonical slug list |
| Extra source families | 17 | Source registry in the dig engine |
| Dig sessions, last 30 days | 85 (70 ok, 2 acted, 12 unclosed, 1 error) | Run log |
| Outcome tracking | Rejections and interviews matched from the inbox; the classifier undercounts interviews | Audit trail |

## Outreach engine (paused)

| Metric | Value | Derived from |
|---|---|---|
| Contacts scored against the ICP | 1,273 | ICP audit log |
| Outbound messages drafted for approval | 123 | Queue board |
| Reply rate on approved messages | under 3% | Queue board |

The low reply rate is the reason the engine was paused. Measuring it is what made that decision easy.

## System

| Metric | Value | Derived from |
|---|---|---|
| Agent seats | 17 (1 orchestrator + 16 specialists) | Roster |
| Agents active in the last 30 days | 9 | Run log |
| Scheduled runs logged since 16 Oct | 2,958 | Run log |
| Runs in the last 30 days | 605 | Run log |
| Department rule sets (CANON + WORKFLOW + lessons log) | 12 | Department folders |
| Locked rule files (incl. department cards) | 283 | Files marked LOCKED |
| Daily scoreboards | 22 | Scoreboard folder |
| Stable CLI | 29 Python modules, ~7,200 lines, 20+ subcommands | Source tree |
| Main dig/triage engine | ~3,800 lines | Source tree |
| Verification harness | 53 checks, network blocked; last run 51 pass, 2 known failures on one edge case | Harness report |
| Regression test files | 10 | Test folder |

## Hours estimate (~440 h in ~16 weeks)

| Work handled by the system | Volume | Manual minutes each (assumption) | Hours |
|---|---|---|---|
| Screen an opening and decide to skip | 16,481 | 1 | 275 |
| Read a job description and tailor a document | 379 | 20 | 126 |
| Score a contact against the ICP | 1,273 | 1 | 21 |
| Research + draft an outbound message (sent only after approval) | 123 | 10 | 20 |
| **Total** | | | **~440 h** |

Window 26 Aug to 14 Dec 2026 = ~16 weeks, ~28 h/week. Agent compute time, my approval time, and form filling are excluded; minutes per task are conservative. Platform-activity volumes (submissions, comments, messages sent) are deliberately not published; see the redaction checklist.
