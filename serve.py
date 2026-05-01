import http.server
import socketserver
import os

PORT = 5000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

with socketserver.TCPServer(("0.0.0.0", PORT), Handler) as httpd:
    print(f"Serving Pak eduToll frontend on port {PORT}")
    httpd.serve_forever()
