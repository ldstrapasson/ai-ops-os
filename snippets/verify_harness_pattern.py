"""Offline verification harness pattern.

Runs the real CLI against real files read-only, writes only to a temp dir, and blocks the network inside every
subprocess by injecting a sitecustomize.py that patches socket. Exit 0 only if every CRITICAL check passes.
Production version: 53 checks (dedupe, geography rules, document generation, form answers, scoreboard numbers).
"""
import os
import subprocess
import sys
import tempfile
from pathlib import Path

NONET = 'import socket\ndef _blocked(*a, **k):\n    raise RuntimeError("NETWORK BLOCKED by verify harness")\nsocket.socket.connect = _blocked\nsocket.create_connection = _blocked\n'


def run_offline(code: str) -> subprocess.CompletedProcess:
    d = Path(tempfile.mkdtemp())
    (d / "sitecustomize.py").write_text(NONET)
    env = dict(os.environ, PYTHONPATH=f"{d}{os.pathsep}{os.environ.get('PYTHONPATH', '')}")
    return subprocess.run([sys.executable, "-c", code], capture_output=True, text=True, env=env, timeout=60)


CHECKS = []


def check(cid: str, critical: bool = True):
    def wrap(fn):
        CHECKS.append((cid, critical, fn))
        return fn
    return wrap


@check("N0 network is blocked in subprocesses")
def _n0():
    r = run_offline("import socket; socket.create_connection(('example.com', 80))")
    return "NETWORK BLOCKED" in r.stderr, r.stderr.strip().splitlines()[-1] if r.stderr else ""


@check("A1 a pure function behaves (replace with real CLI calls)")
def _a1():
    r = run_offline("print(sorted({'b', 'a'}))")
    return r.stdout.strip() == "['a', 'b']", r.stdout.strip()


def main() -> int:
    fails = 0
    for cid, critical, fn in CHECKS:
        try:
            ok, detail = fn()
        except Exception as e:  # a crash is a failure, never a pass
            ok, detail = False, repr(e)
        print(f"| {cid} | {'PASS' if ok else 'FAIL'} | {detail} |")
        fails += (not ok) and critical
    print(f"result: {len(CHECKS) - fails}/{len(CHECKS)} critical pass")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
