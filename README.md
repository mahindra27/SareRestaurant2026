# Segambut Akka Curry House - Flask Website

A Python Flask version of the original .NET static website.

## Setup Instructions

### 1. Create a Virtual Environment (recommended)
```bash
cd sara
python -m venv venv
source venv/bin/activate  # On Linux/Mac
# or
venv\Scripts\activate     # On Windows
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Run the Application
```bash
python app.py
```

### 4. View in Browser
Open your browser and go to: http://localhost:5000

## Project Structure
```
sara/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── static/
│   ├── css/
│   │   └── site.css       # Custom CSS styles
│   ├── images/            # Logo, spices, and other images
│   └── foods/             # Food gallery images (food1-20.jpg)
└── templates/
    ├── layout.html        # Base template (like Site.Master)
    ├── index.html         # Home page
    ├── menu.html          # Menu page
    ├── gallery.html       # Photo gallery page
    └── about.html         # About/Contact page
```

## Pages
- **Home** (`/`) - Hero section, story timeline, cooking section
- **Menu** (`/menu`) - Sample menu with categories
- **Gallery** (`/gallery`) - 20 food photos with lightbox
- **About** (`/about`) - About info, contact, WhatsApp, Google Maps

## Technologies Used
- Python 3.x
- Flask web framework
- Jinja2 templating
- Bootstrap 5
- FontAwesome icons
- AOS (Animate on Scroll)
- GLightbox (for gallery)
