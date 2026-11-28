"""Local preview server for the invitation.

Run:   python serve.py          (then open http://localhost:8765/all-invite/vrindavan/demo/)
Serves this folder as the web root, because the site uses absolute /all-invite/... paths.
Sends no-cache headers so edits to wedding.json / JS show up on refresh.
"""
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".webp": "image/webp",
        ".woff2": "font/woff2",
        ".m4a": "audio/mp4",
        ".mp4": "video/mp4",
        ".json": "application/json",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    print(f"Serving {ROOT}\nOpen http://localhost:{PORT}/all-invite/vrindavan/demo/")
    http.server.ThreadingHTTPServer(("", PORT), Handler).serve_forever()
