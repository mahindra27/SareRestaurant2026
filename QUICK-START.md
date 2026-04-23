# 🚀 Quick Start Guide

## Get Started in 5 Minutes!

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser

---

## 📦 Installation

### Option 1: Automated Setup (Recommended)

**Windows:**
```bash
setup.bat
```

**Linux/Mac:**
```bash
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

1. **Create virtual environment**
   ```bash
   python -m venv venv
   ```

2. **Activate virtual environment**
   - Windows: `venv\Scripts\activate`
   - Linux/Mac: `source venv/bin/activate`

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create environment file**
   ```bash
   cp .env.example .env
   ```

5. **Edit .env** with your settings (optional for development)

---

## ▶️ Running the Application

### Development Mode
```bash
python app.py
```

The site will be available at: **http://localhost:5000**

### Production Mode
```bash
# Set environment variables
export FLASK_ENV=production
export FLASK_DEBUG=False
export FORCE_HTTPS=True
export SECRET_KEY=your-super-secret-key

# Run with gunicorn (production server)
pip install gunicorn
gunicorn app:app
```

---

## 🎨 Using the New Design

### To Use New Templates

1. **Backup old templates** (optional)
   ```bash
   mv templates/index.html templates/index-old.html
   mv templates/menu.html templates/menu-old.html
   ```

2. **Activate new templates**
   ```bash
   mv templates/index-new.html templates/index.html
   mv templates/menu-new.html templates/menu.html
   ```

3. **Restart the server**
   ```bash
   python app.py
   ```

### To Keep Both Versions

You can access both versions by modifying routes in `app.py`:

```python
@app.route('/new')
def new_index():
    return render_template('index-new.html')

@app.route('/menu-new')
def new_menu():
    return render_template('menu-new.html')
```

---

## 🎯 Testing Features

### 1. Test Responsiveness
- Open browser dev tools (F12)
- Click device toolbar icon
- Test different devices:
  - iPhone 12 Pro
  - iPad
  - Desktop (1920x1080)

### 2. Test Animations
- Scroll through pages slowly
- Hover over cards and buttons
- Try filter buttons on menu
- Test carousel navigation

### 3. Test Security Headers
```bash
curl -I http://localhost:5000
```

Look for:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Content-Security-Policy: ...

---

## 🔧 Customization

### Change Colors
Edit `static/css/modern-styles.css`:
```css
:root {
    --primary-color: #e65100;    /* Your main color */
    --secondary-color: #8e2800;  /* Your secondary color */
    --accent-color: #ffd54f;     /* Your accent color */
}
```

### Change WhatsApp Number
Edit `.env`:
```
WHATSAPP_NUMBER=your-number-here
```

### Add Menu Items
Edit `templates/menu-new.html` or `templates/menu.html`

### Change Images
Replace files in:
- `static/images/` - General images
- `static/foods/` - Food images

---

## 📱 Features Overview

### ✅ What Works Out of the Box

1. **Responsive Design**
   - Mobile, tablet, desktop optimized
   - Touch gestures on mobile

2. **Animations**
   - Scroll animations (AOS)
   - Hover effects
   - Page transitions
   - Counter animations

3. **Interactive Elements**
   - Menu filters
   - Image carousels
   - Lightbox gallery
   - Sticky navigation

4. **Security**
   - HTTPS ready
   - Security headers
   - XSS protection
   - Secure cookies

5. **Performance**
   - Lazy loading images
   - Optimized code
   - PWA support
   - Service worker

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000 (Linux/Mac)
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Module Not Found Error
```bash
pip install -r requirements.txt
```

### Static Files Not Loading
Check that Flask is running from the correct directory:
```bash
python app.py
# Should show: Running on http://127.0.0.1:5000
```

### Images Not Showing
Ensure images are in correct folders:
- `static/images/` - Logo, hero images
- `static/foods/` - Food images (food1.jpg, food2.jpg, etc.)

---

## 📊 Performance Testing

### Using Lighthouse (Chrome DevTools)
1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Click "Generate report"
4. Check scores for:
   - Performance
   - Accessibility
   - Best Practices
   - SEO

### Target Scores
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

---

## 🚀 Deployment

### Vercel (Easiest)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Heroku
```bash
# Create Procfile
echo "web: gunicorn app:app" > Procfile

# Deploy
heroku create your-app-name
git push heroku main
```

### Traditional Hosting
1. Upload files via FTP
2. Install Python dependencies on server
3. Configure WSGI
4. Set up HTTPS
5. Configure environment variables

---

## 📚 Documentation

- **Full Guide**: See `IMPLEMENTATION-GUIDE.md`
- **Code Comments**: Check JavaScript files for details
- **Flask Docs**: https://flask.palletsprojects.com/
- **Bootstrap Docs**: https://getbootstrap.com/

---

## ✅ Checklist Before Going Live

- [ ] Updated .env with production settings
- [ ] Changed SECRET_KEY to secure random value
- [ ] Set FORCE_HTTPS=True
- [ ] Set FLASK_DEBUG=False
- [ ] Optimized images (compressed)
- [ ] Tested on multiple devices
- [ ] Checked security headers
- [ ] Set up error monitoring
- [ ] Configured domain
- [ ] Set up HTTPS/SSL certificate
- [ ] Tested all links
- [ ] Verified WhatsApp integration

---

## 🆘 Need Help?

1. **Check Documentation**
   - IMPLEMENTATION-GUIDE.md
   - Code comments
   - README.md

2. **Common Issues**
   - See Troubleshooting section above

3. **Test Your Setup**
   ```bash
   python app.py
   # Should start without errors
   ```

---

## 🎉 You're Ready!

Your modern restaurant website is now set up and ready to go. Visit http://localhost:5000 to see it in action!

### What's Included:
- ✅ Modern, responsive design
- ✅ Smooth animations
- ✅ Interactive menu
- ✅ Security features
- ✅ Performance optimizations
- ✅ Mobile-friendly
- ✅ PWA support

### Next Steps:
1. Customize colors and content
2. Add your images
3. Update WhatsApp number
4. Test thoroughly
5. Deploy to production

**Enjoy your new modern restaurant website! 🍛**
