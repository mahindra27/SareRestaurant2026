import sys
import os

# Add parent directory to Python path so we can import app
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app import app
from http.server import BaseHTTPRequestHandler

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()

        # Use Flask's test client to get the response
        with app.test_client() as client:
            response = client.get(self.path)
            self.wfile.write(response.data)

    def do_POST(self):
        self.do_GET()

    def log_message(self, format, *args):
        pass  # Suppress logging
