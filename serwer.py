from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import json
import webbrowser
from debata import Model, debata, lista

ROOT = Path(__file__).parent
ORIGIN = "http://127.0.0.1:8765"


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.headers.get("Host") != ORIGIN[7:]:
            return self.send_error(403)
        if self.path == "/modele":
            try:
                payload = {"models": lista()}
            except RuntimeError as err:
                payload = {"error": str(err)}
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(json.dumps(payload).encode())
            return
        if self.path == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return
        mime = {"/": "text/html", "/app.js": "text/javascript", "/style.css": "text/css"}
        if self.path not in mime or self.headers.get("Host") != ORIGIN[7:]:
            return self.send_error(404)
        self.send_response(200)
        self.send_header("Content-Type", mime[self.path]+"; charset=utf-8")
        self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'")
        self.end_headers()
        self.wfile.write((ROOT / (self.path[1:] or "index.html")).read_bytes())

    def do_POST(self):
        if (self.path != "/debata" or self.headers.get("Origin") != ORIGIN
                or self.headers.get("Host") != ORIGIN[7:]
                or self.headers.get_content_type() != "application/json"):
            return self.send_error(403)
        self.send_response(200)
        self.send_header("Content-Type", "application/x-ndjson")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

        def emit(**obj):
            self.wfile.write((json.dumps(obj)+"\n").encode())

        try:
            n = int(self.headers["Content-Length"])
            if not 0 < n <= 65536:
                raise ValueError("Nieprawidłowy rozmiar danych.")
            d = json.loads(self.rfile.read(n))
            demo = d["demo"] is True
            if demo:
                topic = "Miasto powinno sadzić więcej drzew."
                players = [Model("Orion"), Model("Vega")]
                judges = players + [Model("Luna")]
            else:
                topic = d["topic"].strip()
                if not topic:
                    raise ValueError("Podaj tezę.")
                mode = d["mode"]
                extra = {"pair":0,"plus":1,"solo":1,"panel":3}[mode]
                names = lista()
                def model(name):
                    if name not in names:
                        raise ValueError("Model niedostępny. Odśwież listę modeli.")
                    return Model(name)
                players = [model(m) for m in d["models"][:2]]
                judges = (players[:] if mode in ("pair","plus") else [])
                judges.extend(model(d["models"][2+i]) for i in range(extra))
            emit(kind="start", topic=topic, players=[m.nazwa for m in players],
                 judges=[m.nazwa for m in judges], demo=demo)
            score = debata(topic, players, judges, lambda s: emit(kind="line", text=s), demo, emit)
            emit(kind="end", score=score)
        except (BrokenPipeError, ConnectionResetError):
            return
        except (RuntimeError, ValueError) as exc:
            emit(kind="error", message=str(exc))
        except Exception:
            emit(kind="error", message="Sprawdź konfigurację i odpowiedź API.")


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8765), Handler) as server:
        print(ORIGIN, flush=True)
        webbrowser.open(ORIGIN)
        server.serve_forever()
