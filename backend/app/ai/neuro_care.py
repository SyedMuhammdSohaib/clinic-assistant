"""General information from Neuro Care while the parent waits for the doctor.

Neuro Care is a separate service (its own repository) that answers seizure questions only
from public health pages (CDC, NHS, NINDS), lists its sources, refuses dose questions, and
returns a fixed 1122 message when the text sounds like an emergency. Its answers are written
by an LLM, so they are NOT the doctor's answer:

  - it is asked only when no approved answer matches, and the question still goes to the doctor;
  - the parent app labels it as general information with its sources;
  - names, phone numbers and ID numbers are removed before the question leaves this server.

Optional. Without NEURO_CARE_URL nothing here runs and the app works exactly as before.
Only the Python standard library is used, like app/ai/provider.py.
"""
import json
import os
import re
import urllib.error
import urllib.request

from app.ai.provider import report_fallback
from app.ai.redact import redact

DECISIONS = {"answer", "emergency", "refuse"}
MAX_QUESTION = 500  # Neuro Care accepts 2-500 characters
_PLACEHOLDERS = re.compile(r"\[(?:NAME|PHONE|ID|EMAIL)\]|[\W_]")


def enabled() -> bool:
    return bool(os.environ.get("NEURO_CARE_URL", "").strip())


def ask(question: str, names: list[str] | None = None) -> dict | None:
    """Neuro Care's reply, cleaned for the parent app, or None when it is off or unreachable."""
    base = os.environ.get("NEURO_CARE_URL", "").strip().rstrip("/")
    if not base:
        return None
    clean_q = redact(question, names).strip()[:MAX_QUESTION]
    # Only placeholders left ("[NAME]") or punctuation: nothing worth asking.
    if len(_PLACEHOLDERS.sub("", clean_q)) < 2:
        return None

    headers = {"Content-Type": "application/json"}
    key = os.environ.get("NEURO_CARE_KEY", "").strip()
    if key:
        headers["X-Service-Key"] = key
    req = urllib.request.Request(f"{base}/ask", data=json.dumps({"question": clean_q}).encode(),
                                 headers=headers, method="POST")
    timeout = float(os.environ.get("NEURO_CARE_TIMEOUT", "30"))
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            data = json.loads(resp.read().decode())
    except urllib.error.HTTPError as e:
        report_fallback("general information (Neuro Care)", Exception(f"HTTP {e.code}"))
        return None
    except (urllib.error.URLError, TimeoutError, OSError, ValueError) as e:
        report_fallback("general information (Neuro Care)", e)
        return None
    return clean_reply(data)


def _text(value, limit: int) -> str:
    return value.strip()[:limit] if isinstance(value, str) else ""


def _texts(values, limit: int, count: int) -> list[str]:
    if not isinstance(values, list):
        return []
    return [t for t in (_text(v, limit) for v in values[:count]) if t]


def _safe_url(value) -> str | None:
    """Only web links: the parent app puts this in an <a href>, so no javascript: or data: links."""
    url = _text(value, 500)
    return url if url.startswith(("https://", "http://")) else None


def clean_reply(data) -> dict | None:
    """Keep only the fields the parent app shows, with checked types and lengths.
    Anything unexpected means no general information, never a broken screen."""
    if not isinstance(data, dict) or data.get("decision") not in DECISIONS:
        return None
    message = _text(data.get("message"), 3000)
    if not message:
        return None

    sources = []
    for s in data.get("sources") or []:
        if not isinstance(s, dict):
            continue
        url, title = _safe_url(s.get("url")), _text(s.get("title"), 200)
        n, page = s.get("n"), s.get("page")
        if url and title and isinstance(n, int) and not isinstance(n, bool):
            sources.append({"n": n, "title": title, "publisher": _text(s.get("publisher"), 120),
                            "page": page if isinstance(page, int) and not isinstance(page, bool) else None,
                            "url": url})

    return {
        "decision": data["decision"],
        "message": message,
        "sources": sources[:8],
        "attributions": _texts(data.get("attributions"), 300, 5),
        "when_to_call": _text(data.get("when_to_call"), 400) or None,
        "red_flags": _texts([f.get("reason") for f in data.get("red_flags") or [] if isinstance(f, dict)], 200, 10),
        "first_aid": _texts(data.get("first_aid"), 300, 12),
        "disclaimer": _text(data.get("disclaimer"), 200),
    }
