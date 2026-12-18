from flask import Flask, Response, render_template, request, url_for
from flask_talisman import Talisman
import secrets
import os
from datetime import datetime

app = Flask(__name__)

# Business links shared by every page. Leave a value empty ('') to hide it.
SITE_LINKS = {
    'tiktok_url': 'https://www.tiktok.com/@akka.curry.house4',
    'facebook_url': '',
    'instagram_url': '',
    # Google Maps listing: used for "Read our Google reviews"
    'google_reviews_url': 'https://www.google.com/maps/search/?api=1&query=Segambut+Akka+Curry+House+Kuala+Lumpur',
    # Paste the "Write a review" link from Google Business Profile here to show that button
    'google_write_review_url': '',
}


# Make current year and business links available to all templates
@app.context_processor
def inject_globals():
    return {'current_year': datetime.now().year, **SITE_LINKS}

# Security Configuration
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY') or secrets.token_hex(32)
app.config['SESSION_COOKIE_SECURE'] = True
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'

# Content Security Policy for enhanced security
csp = {
    'default-src': [
        '\'self\'',
    ],
    'script-src': [
        '\'self\'',
        '\'unsafe-inline\'',  # Allow inline scripts
        'https://cdn.jsdelivr.net',
        'https://cdnjs.cloudflare.com',
        'https://www.youtube.com',
        'https://www.google.com',
    ],
    'style-src': [
        '\'self\'',
        '\'unsafe-inline\'',  # Allow inline styles
        'https://cdn.jsdelivr.net',
        'https://cdnjs.cloudflare.com',
        'https://fonts.googleapis.com',
    ],
    'font-src': [
        '\'self\'',
        'https://fonts.gstatic.com',
        'https://cdnjs.cloudflare.com',
    ],
    'img-src': [
        '\'self\'',
        'data:',
        'https:',
    ],
    'connect-src': [
        '\'self\'',
        'https://cdn.jsdelivr.net',  # Allow CDN connections for source maps
        'https://cdnjs.cloudflare.com',
    ],
    'frame-src': [
        'https://www.youtube.com',
        'https://www.google.com',
    ],
}

# Initialize Talisman for security headers
# Set force_https=False for development; change to True in production
talisman = Talisman(
    app,
    force_https=False,  # Set to True in production
    content_security_policy=csp,
    content_security_policy_nonce_in=[],  # Disable nonces for now
    strict_transport_security=True,
    strict_transport_security_max_age=31536000,
    frame_options='DENY',
    referrer_policy='strict-origin-when-cross-origin',
)

# Security headers middleware
@app.after_request
def add_security_headers(response):
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['X-Frame-Options'] = 'SAMEORIGIN'  # Allow iframes from same origin
    response.headers['X-XSS-Protection'] = '1; mode=block'
    response.headers['Permissions-Policy'] = 'geolocation=(), microphone=(), camera=()'
    return response

# Cache control for static assets (images, CSS, JS) - 7 days.
# The old check looked for 'static' in the Content-Type header, which never matched.
@app.after_request
def add_cache_headers(response):
    if request.path.startswith('/static/') and response.status_code == 200:
        response.headers['Cache-Control'] = 'public, max-age=604800'
    return response

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/index')
def home():
    return render_template('index.html')

@app.route('/menu')
def menu():
    return render_template('menu.html')

@app.route('/gallery')
def gallery():
    return render_template('gallery.html')

@app.route('/about')
def about():
    return render_template('about.html')

# SEO: tell search engines what to index
@app.route('/robots.txt')
def robots_txt():
    body = "User-agent: *\nAllow: /\nSitemap: " + url_for('sitemap_xml', _external=True) + "\n"
    return Response(body, mimetype='text/plain')

@app.route('/sitemap.xml')
def sitemap_xml():
    pages = [url_for(endpoint, _external=True) for endpoint in ('index', 'menu', 'gallery', 'about')]
    urls = ''.join('  <url><loc>' + page + '</loc></url>\n' for page in pages)
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
    return Response(xml, mimetype='application/xml')

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return render_template('404.html'), 404

@app.errorhandler(500)
def internal_error(error):
    return render_template('500.html'), 500

if __name__ == '__main__':
    # Use environment variables for production
    debug_mode = os.environ.get('FLASK_DEBUG', 'True') == 'True'
    app.run(debug=debug_mode, host='0.0.0.0', port=5000)
