"""Job-description coverage check for a tailored document.

Splits the JD into requirement lines (boilerplate such as benefits or "about us" is dropped), extracts content terms,
and counts a line as COVERED when >= 50% of its terms appear in the document, PARTIAL when >= 25%.
score = (covered + 0.5 * partial) / lines. Target >= 80%. Below target is FLAGGED; the fix is a true bridge from
real experience, never invented text. Vocabulary proxy for what ATS keyword screens and a fast human scan see.
"""
import re

STOP = set("a an and the of to in for with on at by or as is are be will you your our we us this that from "
           "ability experience strong excellent including across using work working team teams".split())
BOILER = re.compile(r"(?i)^(about (us|the company)|benefits|perks|why join|equal opportunity|how to apply)")


def stem(w: str) -> str:
    for suf in ("ations", "ation", "ing", "ers", "er", "es", "s"):
        if w.endswith(suf) and len(w) - len(suf) >= 4:
            return w[: -len(suf)]
    return w


def terms(text: str) -> list[str]:
    return [stem(w) for w in re.findall(r"[a-z][a-z0-9+#.-]{2,}", text.lower()) if w not in STOP]


def requirement_lines(jd: str) -> list[str]:
    out, skip = [], False
    for ln in (x.strip(" -*\t") for x in jd.splitlines()):
        if not ln:
            continue
        if BOILER.match(ln):
            skip = True
            continue
        if ln.endswith(":") and len(ln) < 60:
            skip = False
            continue
        if not skip and len(terms(ln)) >= 2:
            out.append(ln)
    return out


def score(jd: str, doc: str, min_pct: int = 80) -> dict:
    have = set(terms(doc))
    covered = partial = 0
    rows = []
    for ln in requirement_lines(jd):
        t = set(terms(ln))
        share = len(t & have) / len(t)
        state = "COVERED" if share >= 0.5 else "PARTIAL" if share >= 0.25 else "GAP"
        covered += state == "COVERED"
        partial += state == "PARTIAL"
        rows.append((state, round(share * 100), ln[:80]))
    n = len(rows) or 1
    pct = round((covered + 0.5 * partial) / n * 100)
    return dict(pct=pct, ok=pct >= min_pct, lines=rows)


if __name__ == "__main__":
    jd = "Requirements:\n- Build AI agents and automated workflows\n- Python and API integrations\nBenefits:\n- Free snacks"
    doc = "Built AI agents and automated workflows in Python with API integrations and human approval gates."
    r = score(jd, doc)
    assert r["ok"] and len(r["lines"]) == 2, r
    print("jd_coverage self-check ok", r["pct"])
