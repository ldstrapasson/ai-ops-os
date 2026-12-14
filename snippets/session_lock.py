"""One human-paced browser session shared by several agents.

Adapted from the production lock. A hold lasts at most 15 minutes per acquire (refresh = acquire again),
45 minutes in total, with a 15-minute gap between different owners. A higher-priority waiter makes others yield.
While a STOP file exists every owner is refused. Below a memory floor the lock is refused (the browser would crash).

exit codes: 0 ACQUIRED | 11 BUSY | 12 YIELD | 13 LOW_MEM | 14 STOP
"""
import json
import time
from pathlib import Path

STATE = Path("state")
LOCK = STATE / "session.lock"
QUEUE = STATE / "session.queue.json"
STOP_FILES = (STATE / "ENGINE_STOP", STATE / "WARNING_STOP")
PRIORITY = {"inbound_replies": 1, "sourcing": 2, "comments": 3, "prospecting": 4, "research": 5}
GAP_S, HOLD_S, MAX_HOLD_S, FRESH_S, MIN_MEM_GB = 15 * 60, 15 * 60, 45 * 60, 20 * 60, 2.0


def mem_available_gb() -> float:
    try:
        for line in Path("/proc/meminfo").read_text().splitlines():
            if line.startswith("MemAvailable:"):
                return int(line.split()[1]) / 1024 / 1024
    except OSError:
        pass
    return 99.0


def _read(p: Path, default):
    try:
        return json.loads(p.read_text())
    except (OSError, ValueError):
        return default


def acquire(owner: str, now: float | None = None) -> int:
    now = now or time.time()
    if any(f.exists() for f in STOP_FILES):
        return 14
    if mem_available_gb() < MIN_MEM_GB:
        return 13
    lock = _read(LOCK, {})
    if lock and lock.get("owner") != owner:
        if now < lock.get("expires_at", 0):
            return 11                                   # live hold by someone else
        if now - lock.get("released_at", lock.get("expires_at", 0)) < GAP_S:
            return 11                                   # human-like gap between owners
    queue = {o: v for o, v in _read(QUEUE, {}).items() if now - v.get("updated", 0) < FRESH_S}
    mine = PRIORITY.get(owner, 9)
    if any(PRIORITY.get(o, 9) < mine for o in queue if o != owner):
        return 12                                       # someone more important is waiting
    started = lock.get("acquired_at", now) if lock.get("owner") == owner else now
    if now - started > MAX_HOLD_S:
        return 11
    STATE.mkdir(exist_ok=True)
    LOCK.write_text(json.dumps(dict(owner=owner, acquired_at=started, expires_at=now + HOLD_S)))
    return 0


def release(owner: str, now: float | None = None) -> None:
    lock = _read(LOCK, {})
    if lock.get("owner") == owner:
        lock.update(released_at=now or time.time(), expires_at=now or time.time())
        LOCK.write_text(json.dumps(lock))


if __name__ == "__main__":
    import tempfile, os
    os.chdir(tempfile.mkdtemp())
    t = 1_000_000.0
    assert acquire("sourcing", t) == 0
    assert acquire("comments", t + 60) == 11            # busy
    release("sourcing", t + 120)
    assert acquire("comments", t + 300) == 11           # gap not over
    assert acquire("comments", t + 120 + GAP_S + 1) == 0
    print("session_lock self-check ok")
