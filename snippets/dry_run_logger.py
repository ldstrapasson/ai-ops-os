"""Single audited writer for the application audit trail.

Adapted from the production logger: DRY-RUN by default (prints the row, writes nothing); writes only with commit=True.
Dedupes by normalized URL or job id. Status must come from a closed set; parks need a reason.
"""
import csv
import re
from datetime import datetime
from pathlib import Path

AUDIT = Path("audit.csv")
FIELDS = ["timestamp", "job_id", "company", "title", "url", "source", "status", "notes"]
PARK_CODES = {"CAPTCHA", "LOGIN", "QUESTIONS", "ESSAY", "VIDEO", "OTP", "SALARY", "REGION_UNCLEAR", "OWNER"}
STATUSES = {"SUBMITTED", "SKIP", "PARKED"} | {f"PARKED_{c}" for c in PARK_CODES}


def norm_url(u: str) -> str:
    u = re.sub(r"[?#].*$", "", (u or "").strip().lower())
    return re.sub(r"^https?://(www\.)?", "", u).rstrip("/")


def already_logged(url: str, job_id: str) -> bool:
    if not AUDIT.exists():
        return False
    with AUDIT.open(newline="", encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            if r["status"] == "SUBMITTED" and ((url and norm_url(r["url"]) == norm_url(url)) or (job_id and r["job_id"] == job_id)):
                return True
    return False


def log(status: str, company: str, title: str, url: str = "", job_id: str = "", source: str = "",
        notes: str = "", commit: bool = False) -> dict:
    if status not in STATUSES:
        return dict(ok=False, error=f"unknown status {status!r}")
    if status.startswith("PARKED") and not notes:
        return dict(ok=False, error="a park needs --notes (the reason a human must act)")
    if status == "SUBMITTED" and already_logged(url, job_id):
        return dict(ok=False, error="SKIP_DUPLICATE: same URL/job id already submitted")
    row = dict(timestamp=datetime.now().astimezone().isoformat(timespec="seconds"), job_id=job_id, company=company,
               title=title, url=url, source=source, status=status, notes=notes)
    if not commit:
        return dict(ok=True, dry_run=True, row=row)
    new = not AUDIT.exists()
    with AUDIT.open("a", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=FIELDS)
        if new:
            w.writeheader()
        w.writerow(row)
    return dict(ok=True, dry_run=False, row=row)


if __name__ == "__main__":
    import tempfile, os
    os.chdir(tempfile.mkdtemp())
    assert log("SUBMITTED", "ExampleCo", "Ops Lead", url="https://jobs.example.com/1")["dry_run"]
    assert not AUDIT.exists()
    assert log("SUBMITTED", "ExampleCo", "Ops Lead", url="https://jobs.example.com/1", commit=True)["ok"]
    assert "SKIP_DUPLICATE" in log("SUBMITTED", "ExampleCo", "Ops Lead", url="https://jobs.example.com/1/?ref=x")["error"]
    assert not log("PARKED_CAPTCHA", "ExampleCo", "Ops Lead")["ok"]
    print("dry_run_logger self-check ok")
