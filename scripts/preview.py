"""Serve the static portfolio locally, including media types missing on some Windows hosts."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class PortfolioHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".webp": "image/webp",
        ".woff2": "font/woff2",
        ".mp4": "video/mp4",
    }


class PortfolioServer(ThreadingHTTPServer):
    # Browsers request many fonts, logos and media files in parallel on first load.
    request_queue_size = 128


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    port = parser.parse_args().port
    root = Path(__file__).resolve().parents[1]
    handler = partial(PortfolioHandler, directory=root)
    with PortfolioServer(("127.0.0.1", port), handler) as server:
        print(f"http://127.0.0.1:{port}/index_ko.html", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
