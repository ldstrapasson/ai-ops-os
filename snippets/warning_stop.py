"""Platform warning detection -> stop for the day.

Adapted from the production browser engine. The page text is checked WITHOUT job descriptions and job cards,
because job descriptions legitimately contain words like "automation" or "restricted".
"""
import re

WARN_URL = re.compile(r"(?i)/checkpoint/|/authwall|/uas/login|challenge|captcha")
WARN_TEXT = re.compile(
    r"(?i)captcha|security (check|verification)|verifica[cç][aã]o de seguran[cç]a|unusual activity|atividade incomum|"
    r"(account|conta).{0,60}(restrict|restrit|limited|limitad|suspen)|(restricted|limited) your account|"
    r"temporarily (limited|restricted)|temporariamente (limitad|restrit)|"
    r"automated (activity|tools|behaviou?r)|ferramentas automatizadas|third.party (software|extension|tools)|"
    r"sign in to (continue|view)|are you a (human|robot)|high volume of"
)
DAILY_LIMIT_TEXT = re.compile(r"(?i)easy apply limit|reached (today|the daily).*limit")

RC_OK, RC_WARNING_STOP = 0, 20


def check_page(url: str, chrome_text: str) -> tuple[int, str]:
    """Return (exit_code, reason). chrome_text = visible page text minus job descriptions/cards."""
    if WARN_URL.search(url):
        return RC_WARNING_STOP, f"warning url: {url}"
    m = WARN_TEXT.search(chrome_text)
    if m:
        return RC_WARNING_STOP, f"warning text: {m.group(0)!r}"
    if DAILY_LIMIT_TEXT.search(chrome_text):
        return RC_WARNING_STOP, "daily limit reached"
    return RC_OK, "ok"


if __name__ == "__main__":
    assert check_page("https://example.com/jobs/view/1", "Jobs  Messaging  Notifications")[0] == RC_OK
    assert check_page("https://example.com/checkpoint/challenge", "")[0] == RC_WARNING_STOP
    assert check_page("https://example.com/jobs", "We noticed unusual activity on your account")[0] == RC_WARNING_STOP
    print("warning_stop self-check ok")
