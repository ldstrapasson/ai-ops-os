# Guardrails and evaluations

Principle: **the model decides what needs judgment; code decides what must never be wrong; a human decides what is irreversible.**

## 1. Human-in-the-loop gates

| Gate | Behaviour |
|---|---|
| Outbound approval | Every one-to-one message under my name waits in awaiting_yes until I approve the exact text in chat. Silence is a no. |
| Park, never guess | Unknown form question, missing job description, unclear location, login, captcha, video interview: the item is parked with a reason code (dozens of codes) and goes to my queue. 229 items parked so far. |
| Live-mode gate | The browser engine runs dry until an approval file exists; auto-answers need an approved answer bank. |
| Decision rights | Type 1 (irreversible, reputational, credentials, payments, new products) is mine one by one; Type 2 is the agent's inside its lane. |

## 2. Reliability and safety controls

| Control | Behaviour | Snippet |
|---|---|---|
| Single audited writer, dry-run default | The logger prints the row and writes only with --commit; dedupes by URL/job id | [dry_run_logger.py](../snippets/dry_run_logger.py) |
| Dedupe / never-requeue | Same URL or job id is never applied to twice; one application per employer per wave | [dry_run_logger.py](../snippets/dry_run_logger.py) |
| Session lock + priority queue | One agent at a time on the shared browser account; 15-min hold, 45-min max, 15-min gap; refuses on low memory or a stop file | [session_lock.py](../snippets/session_lock.py) |
| Daily platform budget | Every agent checks before a page load | |
| Warning stop | Captcha, checkpoint, "unusual activity", restriction text (two languages) stops the engine for the day; checked against page chrome only, so job-description text cannot false-trigger | [warning_stop.py](../snippets/warning_stop.py) |
| Stop files | A file on disk halts every agent that touches the platform until I remove it | [session_lock.py](../snippets/session_lock.py) |
| Network egress check | The browser must run from the operator's machine, not the server | |
| Precheck silent exit | Exit 20 = nothing to do; the routine ends before loading rules or spending tokens | [precheck_exit_codes.py](../snippets/precheck_exit_codes.py) |
| Usage brake | GREEN / YELLOW / RED / HARD STOP versus weekly usage pace; overhead agents stop first, output agents last | [usage_brake.py](../snippets/usage_brake.py) |
| Health check | Prints only new problems; silent otherwise | |
| Backups before rule edits | Copy-only snapshot with a manifest | |
| Secrets | Only environment variables or a vault; never in files, logs or chat | |
| Redaction before publish | [REDACTION_CHECKLIST.md](../REDACTION_CHECKLIST.md) | |

## 3. Automated evaluations

| Eval | What it checks | Snippet |
|---|---|---|
| Verification harness (53 checks) | Runs the CLI against real files read-only, with network blocked inside every subprocess. Checks dedupe, geography rules, document generation (page count, no overflow, required lines present, forbidden lines absent), form answers, scoreboard numbers. Exit 0 only if every critical check passes. Last run: 51/53, two known failures on one edge case (tracked) | [verify_harness_pattern.py](../snippets/verify_harness_pattern.py) |
| Regression tests (10 files) | One test per incident fix (dedupe key, title/domain gate, pace brake, paused lanes, document template) | |
| Coverage score | Tailored document must cover >= 80% of the job description's requirement lines in its own words; below that it is flagged, never padded with invented text | [jd_coverage.py](../snippets/jd_coverage.py) |
| PDF overflow check | Rejects a PDF if any word's bounding box runs past the page edge | |
| Outcome classifier | Regex classification of outcome emails (ack / rejection / interview), matched to the latest earlier submit for the same employer; unmatched emails are listed, never guessed; flags rejections under 48 h | [outcome_classifier.py](../snippets/outcome_classifier.py) |
| Cohort readout | A/B of submits by arm (remote vs on-site, tailored vs generic) | |

## 4. Incident loop

Incident → short blameless root-cause note → fix in code with a regression test → rule file updated with a banner → lesson promoted to the agent's lessons log. Example: a platform restriction led to the session lock, the daily budget and the warning-stop detector.

## 5. Known limits

- Evals are deterministic; there is no LLM-graded eval suite yet.
- The outcome classifier misses some emails, so the interview count is a floor.
