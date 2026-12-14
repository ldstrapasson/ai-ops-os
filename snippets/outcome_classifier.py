"""Classify outcome emails and match them to the earlier application.

The agent runs a read-only inbox search with its connector and passes envelopes ({from, subject, date, snippet}).
This code never reads email itself. Each envelope is classified (ack | rejection | interview | other) and matched
to the most recent application for the same employer BEFORE the email date. Unmatched emails are listed, never
guessed. Rejections under 48 hours after the application are flagged as likely automatic.
"""
import re
from datetime import datetime, timedelta

REJ = re.compile(r"(?i)unfortunately|not (to )?(move|moving) forward|other candidates|not been selected|unsuccessful|"
                 r"regret to inform|not (quite )?the right fit|position (has been|was) filled|decided not to")
INT = re.compile(r"(?i)schedule (a|an|your) (call|interview|chat)|next (step|round)|interview (invitation|availability)|"
                 r"book a time|calendly|would love to (chat|speak)")
ACK = re.compile(r"(?i)thank(s| you) for (applying|your application)|application (received|submitted)")


def classify(env: dict) -> str:
    text = f"{env.get('subject', '')} {env.get('snippet', '')}"
    if REJ.search(text):
        return "rejection"
    if INT.search(text):
        return "interview"
    if ACK.search(text):
        return "ack"
    return "other"


def match(env: dict, applications: list[dict]) -> dict | None:
    hay = f"{env.get('from', '')} {env.get('subject', '')} {env.get('snippet', '')}".lower()
    when = datetime.fromisoformat(env["date"])
    cands = [a for a in applications if a["company"].lower() in hay and datetime.fromisoformat(a["ts"]) < when]
    return max(cands, key=lambda a: a["ts"]) if cands else None


def process(envelopes: list[dict], applications: list[dict]) -> dict:
    out = dict(matched=[], unmatched=[])
    for e in envelopes:
        kind = classify(e)
        if kind in ("ack", "other"):
            continue
        app = match(e, applications)
        if not app:
            out["unmatched"].append((kind, e.get("subject", "")))
            continue
        fast = kind == "rejection" and datetime.fromisoformat(e["date"]) - datetime.fromisoformat(app["ts"]) < timedelta(hours=48)
        out["matched"].append(dict(kind=kind, company=app["company"], auto_reject_suspect=fast))
    return out


if __name__ == "__main__":
    apps = [dict(company="ExampleCo", ts="2026-12-01T10:00:00")]
    envs = [dict(**{"from": "ExampleCo Talent Team"}, subject="Your application", snippet="Unfortunately we will not move forward",
                 date="2026-12-02T09:00:00"),
            dict(**{"from": "Other Corp HR"}, subject="Next steps", snippet="We would love to chat", date="2026-12-03T09:00:00")]
    r = process(envs, apps)
    assert r["matched"][0]["auto_reject_suspect"] and r["unmatched"] == [("interview", "Next steps")], r
    print("outcome_classifier self-check ok")
