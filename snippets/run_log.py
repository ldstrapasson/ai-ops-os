"""One writer for the run log, with a fixed vocabulary.

Every scheduled run writes exactly one line: ts, agent, routine, result, detail. Free-text results are rejected,
so missed or failed runs are countable the same day. Adapted from production.
"""
import csv
import re
from datetime import datetime
from pathlib import Path

RUN_LOG = Path("run_log.csv")
AGENTS = ["Orchestrator", "ATS Dig", "Hiring Signals", "GTM Connections", "LI Pipeline", "LI Funnel", "Buffer Ops",
          "ICP Hunter", "Sales", "Market", "Marketing", "Tech Build", "Ops Delivery", "General Assistant"]
RESULTS = ("acted", "noop", "skip", "failed", "blocked", "handoff", "sent", "drafted", "held", "partial")
_CANON = {re.sub(r"[^a-z]", "", a.lower()): a for a in AGENTS}


def canon(agent: str) -> str | None:
    return _CANON.get(re.sub(r"[^a-z]", "", (agent or "").lower()))


def add(agent: str, routine: str, result: str, detail: str = "") -> str:
    a = canon(agent)
    if not a:
        raise ValueError(f"unknown agent {agent!r}")
    if result not in RESULTS:
        raise ValueError(f"result must be one of {RESULTS}")
    new = not RUN_LOG.exists()
    with RUN_LOG.open("a", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        if new:
            w.writerow(["ts", "agent", "routine", "result"])
        w.writerow([datetime.now().astimezone().isoformat(timespec="seconds"), a, routine,
                    f"{result}: {detail}" if detail else result])
    return a


if __name__ == "__main__":
    import tempfile, os
    os.chdir(tempfile.mkdtemp())
    assert add("ats_dig", "harvest-session", "acted", "dig ok, triage ok") == "ATS Dig"
    try:
        add("ATS Dig", "harvest-session", "kinda worked")
        raise SystemExit("should have failed")
    except ValueError:
        pass
    print("run_log self-check ok")
