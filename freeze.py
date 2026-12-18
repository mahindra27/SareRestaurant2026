"""Build the website as plain HTML files for GitHub Pages.

GitHub Pages cannot run Python, so this script renders every Flask page
once and saves the result in the `build/` folder.

Run it locally (PowerShell):
    py freeze.py
Then preview the result:
    py -m http.server 8000 --directory build
and open http://localhost:8000 (this simple preview needs the .html
ending, e.g. http://localhost:8000/menu.html; GitHub Pages does not).

SITE_URL sets the address used in the sitemap, robots.txt and social
previews, for example:
    $env:SITE_URL = "https://www.example.com"; py freeze.py
"""
import os
import shutil
import warnings
from pathlib import Path

from flask import render_template
from flask_frozen import Freezer, MimetypeMismatchWarning, MissingURLGeneratorWarning

from app import app

BUILD_DIR = Path(__file__).parent / "build"
SITE_URL = os.environ.get("SITE_URL", "http://localhost:8000/").rstrip("/") + "/"

app.config.update(
    FREEZER_DESTINATION=str(BUILD_DIR),
    FREEZER_BASE_URL=SITE_URL,
    FREEZER_REMOVE_EXTRA_FILES=True,
    FREEZER_DEFAULT_MIMETYPE="text/html",
)

# Only freeze the real pages (not the duplicate /index route) and
# whatever those pages link to with url_for().
freezer = Freezer(app, with_no_argument_rules=False, log_url_for=True)


@freezer.register_generator
def pages():
    for endpoint in ("index", "menu", "gallery", "about", "robots_txt", "sitemap_xml"):
        yield endpoint, {}


def add_html_extensions():
    """Rename `menu` to `menu.html` etc. GitHub Pages serves /menu from
    menu.html, so the page addresses stay exactly the same as before."""
    for path in BUILD_DIR.iterdir():
        if path.is_file() and path.suffix == "":
            path.rename(path.with_suffix(".html"))


def write_404_page():
    """GitHub Pages shows 404.html for any address that does not exist."""
    with app.test_request_context("/404", base_url=SITE_URL):
        html = render_template("404.html")
    (BUILD_DIR / "404.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    warnings.simplefilter("ignore", MimetypeMismatchWarning)
    # /index is a duplicate of the home page and is left out on purpose.
    warnings.simplefilter("ignore", MissingURLGeneratorWarning)
    if BUILD_DIR.exists():
        shutil.rmtree(BUILD_DIR)
    freezer.freeze()
    add_html_extensions()
    write_404_page()
    print(f"Built {sum(1 for _ in BUILD_DIR.rglob('*') if _.is_file())} files in {BUILD_DIR} for {SITE_URL}")
