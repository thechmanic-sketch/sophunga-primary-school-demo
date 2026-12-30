"""Local preview: python serve.py [port], then open http://localhost:4173"""
import functools, http.server, os, sys

class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128  # the default of 5 drops files when a page asks for many at once

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

here = os.path.dirname(os.path.abspath(__file__))
Server(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 4173), functools.partial(Handler, directory=here)).serve_forever()
