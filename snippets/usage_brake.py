"""Weekly usage pace brake.

delta = share of the weekly limit used minus share of the week elapsed.
GREEN (delta <= 5): everyone GO. YELLOW (5 < delta <= 15) and RED (> 15): overhead agents STOP, output agents GO
(RED caps the sourcing agent). HARD STOP (>= 97% used): everyone STOP except the orchestrator.
Adapted from production: output work is protected; overhead is cut first.
"""
from datetime import datetime, timedelta

OVERHEAD = {"pulse", "sweeps", "dashboard", "eod_summary", "scheduler", "outreach", "research"}
OUTPUT = {"sourcing", "comments", "sender", "intros", "signals", "orchestrator"}


def level(week_used_pct: float, reset_at: datetime, now: datetime) -> tuple[str, float]:
    start = reset_at - timedelta(days=7)
    pace_pct = max(0.0, min(100.0, (now - start) / timedelta(days=7) * 100))
    delta = week_used_pct - pace_pct
    if week_used_pct >= 97:
        return "HARD_STOP", delta
    if delta <= 5:
        return "GREEN", delta
    return ("YELLOW" if delta <= 15 else "RED"), delta


def gate(agent: str, week_used_pct: float, reset_at: datetime, now: datetime) -> tuple[bool, str]:
    lvl, delta = level(week_used_pct, reset_at, now)
    if lvl == "HARD_STOP":
        return agent == "orchestrator", lvl
    if lvl in ("YELLOW", "RED") and agent in OVERHEAD:
        return False, f"{lvl} delta={delta:.1f}: overhead stops first"
    return True, f"{lvl} delta={delta:.1f}"


if __name__ == "__main__":
    reset = datetime(2026, 12, 21, 13, 0)
    mid = reset - timedelta(days=3.5)                   # 50% of the week elapsed
    assert gate("research", 52, reset, mid)[0] is True    # GREEN
    assert gate("research", 60, reset, mid)[0] is False   # YELLOW: overhead stops
    assert gate("sourcing", 70, reset, mid)[0] is True    # RED: output continues
    assert gate("sourcing", 98, reset, mid)[0] is False   # HARD STOP
    print("usage_brake self-check ok")
