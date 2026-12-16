import os
import sys

# Add the project root to the Python path so we can import app.py
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Vercel's Python runtime serves a WSGI app named `app` directly.
# This keeps Flask's real status codes (404/500) and content types
# (text/css, image/jpeg, ...) and the security headers from app.py.
from app import app  # noqa: E402,F401
