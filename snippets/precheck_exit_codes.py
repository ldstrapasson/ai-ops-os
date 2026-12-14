"""Routine precheck: decide in code whether an LLM routine has anything to do.

Exit 0  = proceed with the routine's real work.
Exit 20 = nothing new; the routine ends silently (no rule files read, no message, no browser, no tokens).
Adapted from production, where every scheduled routine starts with this call.
"""
import hashlib
import json
import sys
from pathlib import Path

RC_GO, RC_SILENT = 0, 20
STATE_DIR = Path("precheck_state")


def fingerprint(paths: list[Path]) -> str:
    h = hashlib.sha256()
    for p in sorted(paths):
        if p.exists():
            h.update(p.name.encode())
            h.update(p.read_bytes())
    return h.hexdigest()


def precheck(routine: str, inputs: list[Path]) -> int:
    STATE_DIR.mkdir(exist_ok=True)
    state = STATE_DIR / f"{routine}.json"
    fp = fingerprint(inputs)
    last = json.loads(state.read_text()).get("fp") if state.exists() else None
    if fp == last:
        return RC_SILENT
    state.write_text(json.dumps({"fp": fp}))
    return RC_GO


if __name__ == "__main__":
    import tempfile, os
    os.chdir(tempfile.mkdtemp())
    inbox = Path("inbox.json"); inbox.write_text("[]")
    assert precheck("signals", [inbox]) == RC_GO
    assert precheck("signals", [inbox]) == RC_SILENT
    inbox.write_text('[{"new": 1}]')
    assert precheck("signals", [inbox]) == RC_GO
    print("precheck self-check ok")
    sys.exit(0)
