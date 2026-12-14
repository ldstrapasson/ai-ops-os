# Snippets

Sanitized excerpts adapted from the production tooling (Python 3.11, standard library only). They are simplified for reading: paths are relative, names are generic, and live data is removed. Each file runs on its own (`python3 <file>` runs a small self-check).

| File | Pattern |
|---|---|
| warning_stop.py | Detect platform warnings (two languages) on page chrome only and stop for the day |
| session_lock.py | One shared browser session for many agents: lock, priority queue, stop files, memory floor |
| dry_run_logger.py | Single audited writer: dry-run by default, dedupe by URL/job id, closed set of status codes |
| precheck_exit_codes.py | Routine precheck: exit 20 means "nothing new, end silently" before any tokens are spent |
| usage_brake.py | Weekly usage pace brake: overhead agents stop first, output agents last |
| run_log.py | One run-log writer with a fixed result vocabulary and canonical agent names |
| jd_coverage.py | Vocabulary coverage of job-description requirement lines by a tailored document |
| outcome_classifier.py | Classify outcome emails and match them to the earlier application, never guessing |
| verify_harness_pattern.py | Offline verification harness: network blocked in every subprocess, critical checks gate exit 0 |
