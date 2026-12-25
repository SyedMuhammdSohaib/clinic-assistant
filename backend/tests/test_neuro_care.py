"""Neuro Care client tests. No database and no internet: a tiny fake Neuro Care runs locally."""
import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer

import pytest

from app.ai import neuro_care

ANSWER = {
    "decision": "answer", "language": "Roman Urdu",
    "message": "- Febrile seizure aam taur pe mirgi nahi hota [1].",
    "sources": [{"n": 1, "title": "Febrile seizures", "publisher": "NHS (UK)", "page": 4,
                 "url": "https://www.nhs.uk/conditions/febrile-seizures/"}],
    "attributions": ["Contains public sector information licensed under the Open Government Licence v3.0."],
    "when_to_call": "Foran 1122 pe call karein agar daura 5 minute ya us se zyada chale.",
    "red_flags": [], "first_aid": [], "disclaimer": "Yeh chatbot doctor nahi hai.",
    "english_question": "Is a febrile seizure epilepsy?",
}


class FakeNeuroCare(BaseHTTPRequestHandler):
    reply: tuple = (200, ANSWER)
    requests: list = []

    def log_message(self, *args):
        pass

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        FakeNeuroCare.requests.append({"path": self.path, "key": self.headers.get("X-Service-Key"), "body": body})
        status, obj = FakeNeuroCare.reply
        data = json.dumps(obj).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


@pytest.fixture
def server(monkeypatch):
    httpd = HTTPServer(("127.0.0.1", 0), FakeNeuroCare)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    FakeNeuroCare.reply, FakeNeuroCare.requests = (200, ANSWER), []
    monkeypatch.setenv("NEURO_CARE_URL", f"http://127.0.0.1:{httpd.server_port}/")
    monkeypatch.setenv("NEURO_CARE_KEY", "clinic-secret")
    yield FakeNeuroCare
    httpd.shutdown()


def test_off_without_url(monkeypatch):
    monkeypatch.delenv("NEURO_CARE_URL", raising=False)
    assert not neuro_care.enabled()
    assert neuro_care.ask("Bukhar mein jhatke, kya mirgi hai?") is None


def test_sends_redacted_question_with_service_key(server):
    reply = neuro_care.ask("Ayaan ko bukhar mein jhatke aaye, 03001234567 pe call karein", ["Ayaan Khan"])
    sent = server.requests[0]
    assert sent["path"] == "/ask" and sent["key"] == "clinic-secret"
    assert "Ayaan" not in sent["body"]["question"] and "03001234567" not in sent["body"]["question"]
    assert reply["decision"] == "answer"
    assert reply["sources"][0]["url"].startswith("https://www.nhs.uk/")
    assert "english_question" not in reply  # only what the parent app shows


def test_emergency_reply_keeps_reasons_and_first_aid(server):
    server.reply = (200, {**ANSWER, "decision": "emergency", "sources": [],
                          "red_flags": [{"code": "long_seizure", "reason": "Daura 5 minute ya us se zyada."}],
                          "first_aid": ["Munh mein kuch na daalein."]})
    reply = neuro_care.ask("daura 8 minute se chal raha hai")
    assert reply["decision"] == "emergency"
    assert reply["red_flags"] == ["Daura 5 minute ya us se zyada."]
    assert reply["first_aid"] == ["Munh mein kuch na daalein."]


@pytest.mark.parametrize("status, body", [(429, {"detail": "limit"}), (503, {"detail": "db"}), (200, {"decision": "maybe"}),
                                          (200, {"decision": "answer", "message": ""}), (200, ["not", "a", "dict"])])
def test_errors_and_odd_replies_mean_no_general_answer(server, status, body):
    server.reply = (status, body)
    assert neuro_care.ask("mirgi kya hai?") is None


def test_unreachable_service_means_no_general_answer(monkeypatch):
    monkeypatch.setenv("NEURO_CARE_URL", "http://127.0.0.1:9")  # nothing listens here
    monkeypatch.setenv("NEURO_CARE_TIMEOUT", "2")
    assert neuro_care.ask("mirgi kya hai?") is None


def test_unsafe_links_are_dropped():
    reply = neuro_care.clean_reply({**ANSWER, "sources": [
        {"n": 1, "title": "Bad", "publisher": "x", "page": 1, "url": "javascript:alert(1)"},
        {"n": 2, "title": "Good", "publisher": "CDC", "page": 2, "url": "https://www.cdc.gov/epilepsy/"},
    ]})
    assert [s["title"] for s in reply["sources"]] == ["Good"]


def test_question_that_is_only_a_name_is_not_sent(server):
    assert neuro_care.ask("Ayaan", ["Ayaan"]) is None
    assert server.requests == []
