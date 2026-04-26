# 🍛 Segambut Akka Curry House

> Authentic South Indian Restaurant Website - Celebrating 50 Years of Culinary Excellence

[![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-2.3+-green.svg)](https://flask.palletsprojects.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-purple.svg)](https://getbootstrap.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 📖 About

A modern, full-stack website for Segambut Akka Curry House, a heritage South Indian restaurant in Kuala Lumpur since 1975. Features authentic Indian design, dynamic gallery, and mobile-first responsive layout.

## ✨ Features

- 🎨 **Authentic Indian Theme** - Saffron, gold, and maroon color palette
- 📱 **Mobile-First Design** - Fully responsive across all devices
- 🖼️ **Dynamic Gallery** - Auto-slideshow with 20+ food images (Swiper.js)
- 🎥 **YouTube Integration** - Restaurant story video
- 🗺️ **Google Maps** - Interactive location map
- 🔒 **Security** - Flask-Talisman with CSP protection
- ⚡ **Performance** - Optimized loading, lazy images, CDN preconnect
- ♿ **Accessible** - ARIA labels, keyboard navigation

## 🚀 Quick Start

### Prerequisites
- Python 3.10 or higher
- pip (Python package manager)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/noorullah111102/sara-restaurant.git
cd sara-restaurant
```

2. **Create virtual environment** (recommended)
```bash
python -m venv venv
source venv/bin/activate  # On Linux/Mac
# OR
venv\Scripts\activate     # On Windows
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Run the application**
```bash
python app.py
```

5. **Open browser**
```
http://localhost:5000
```

## 📁 Project Structure

```
sara-restaurant/
├── app.py                 # Flask application & routes
├── requirements.txt       # Python dependencies
├── vercel.json           # Deployment configuration
├── .gitignore            # Git ignore rules
├── api/
│   └── index.py          # Vercel serverless function
├── static/
│   ├── css/
│   │   ├── modern-styles.css   # Custom theme styles
│   │   └── site.css            # Base styles
│   ├── js/
│   │   ├── app.js              # Main JavaScript
│   │   ├── gallery.js          # Gallery functionality
│   │   └── menu.js             # Menu interactions
│   ├── images/                 # Logo, backgrounds
│   └── foods/                  # Gallery images (20)
└── templates/
    ├── layout.html        # Base template
    ├── index.html         # Homepage
    ├── menu.html          # Menu page
    ├── gallery.html       # Gallery page
    ├── about.html         # About & Contact page
    ├── 404.html          # Error page
    └── 500.html          # Server error page
```

## 🛠️ Tech Stack

**Backend:**
- Python 3.10+
- Flask 2.3+
- Flask-Talisman (Security)
- Jinja2 (Templating)

**Frontend:**
- HTML5, CSS3, JavaScript
- Bootstrap 5.3.3
- Swiper.js 11 (Slideshow)
- AOS 2.3.4 (Scroll animations)
- Font Awesome 6.5 (Icons)

**Deployment:**
- Vercel (Serverless)
- GitHub (Version control)

## 🎨 Design

- **Color Palette:** Saffron (#FF9933), Gold (#FFD700), Maroon (#800000)
- **Typography:** Baloo 2 (Google Fonts)
- **Layout:** Mobile-first responsive grid
- **Animations:** Smooth scroll effects with AOS

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, story, timeline, specialties |
| Menu | `/menu` | Thosai, curries, beverages categories |
| Gallery | `/gallery` | Auto-slideshow + YouTube video |
| About | `/about` | History, contact, map, developer credit |

## 🔒 Security Features

- Content Security Policy (CSP)
- XSS Protection
- HTTPS Ready
- Secure Headers (X-Frame-Options, etc.)
- Input Validation

## 📊 Performance

- 85/100 average score (UI, Security, Performance, Accessibility)
- Lazy loading images
- CDN preconnect
- Optimized assets
- Hardware-accelerated animations

## 🚢 Deployment

### Vercel (Recommended)

1. Fork/clone this repository
2. Import to Vercel
3. Deploy automatically!

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Traditional Hosting

```bash
# Production mode
gunicorn app:app
```

## 🤝 Contributing

This is a client project. For inquiries, contact the developer.

## 👨‍💻 Developer

**Mahindra Prasad**
- GitHub: [@mahindra27](https://github.com/mahindra27/)
- LinkedIn: [Mahindra Prasad](https://www.linkedin.com/in/mahindra-prasad-4b32b02ba/)

## 📧 Restaurant Contact

**Segambut Akka Curry House**
- 📍 Jalan Batu Estate, Kawasan Perusahaan Segambut, 51200 Kuala Lumpur
- 📞 +60 16-636 3775
- 🕐 Daily: 7:00 AM - 4:00 PM

## 📝 License

MIT License - Feel free to use this as a template for your restaurant website!

---

**⭐ If you like this project, give it a star!**
- **About** (`/about`) - About info, contact, WhatsApp, Google Maps

## Technologies Used
- Python 3.x
- Flask web framework
- Jinja2 templating
- Bootstrap 5
- FontAwesome icons
- AOS (Animate on Scroll)
- GLightbox (for gallery)
