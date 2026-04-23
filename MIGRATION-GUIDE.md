# 🔄 Migration Guide

## Switching from Old Design to New Modern Design

This guide will help you safely migrate from your current design to the new modern version.

---

## 📋 Pre-Migration Checklist

Before starting the migration:

- [ ] Backup your current website files
- [ ] Test the current website and note any custom features
- [ ] Install required dependencies
- [ ] Test the new design locally first
- [ ] Inform users of potential downtime (if any)

---

## 🛡️ Step 1: Backup Everything

### Create Backup Directory
```bash
mkdir backup
mkdir backup/templates
mkdir backup/static
```

### Backup Important Files
```bash
# Backup templates
copy templates\*.html backup\templates\

# Backup CSS
copy static\css\*.css backup\static\

# Backup JavaScript (if any exists)
copy static\js\*.js backup\static\

# Backup app.py
copy app.py backup\app.py.backup
```

**Windows PowerShell:**
```powershell
New-Item -ItemType Directory -Path "backup"
Copy-Item -Path "templates\*" -Destination "backup\templates\" -Recurse
Copy-Item -Path "static\css\*" -Destination "backup\static\css\" -Recurse
Copy-Item -Path "app.py" -Destination "backup\app.py.backup"
```

---

## 📦 Step 2: Install New Dependencies

### Update Requirements
```bash
pip install -r requirements.txt
```

This will install:
- `flask-talisman==1.1.0` (Security)
- `python-dotenv==1.0.0` (Environment management)

### Verify Installation
```bash
pip list | grep -E "flask-talisman|python-dotenv"
```

**Windows:**
```powershell
pip list | Select-String -Pattern "flask-talisman|python-dotenv"
```

---

## ⚙️ Step 3: Configure Environment

### Create Environment File
```bash
cp .env.example .env
```

### Edit .env File
Open `.env` and configure:

```env
# Development
FLASK_ENV=development
FLASK_DEBUG=True
FORCE_HTTPS=False

# Your Settings
SECRET_KEY=your-secret-key-here
WHATSAPP_NUMBER=60166363775

# Production (when ready)
# FLASK_ENV=production
# FLASK_DEBUG=False
# FORCE_HTTPS=True
```

---

## 🔄 Step 4: Migration Options

You have three migration options:

### **Option A: Complete Replacement (Recommended)**

Replace old files with new versions:

```bash
# Backup old files
move templates\index.html templates\index-old.html
move templates\menu.html templates\menu-old.html

# Activate new files
move templates\index-new.html templates\index.html
move templates\menu-new.html templates\menu.html
```

**PowerShell:**
```powershell
Move-Item "templates\index.html" "templates\index-old.html"
Move-Item "templates\menu.html" "templates\menu-old.html"
Move-Item "templates\index-new.html" "templates\index.html"
Move-Item "templates\menu-new.html" "templates\menu.html"
```

**Pros:**
- Clean migration
- Full new features
- No dual maintenance

**Cons:**
- Complete change
- Need to test everything

---

### **Option B: Gradual Migration**

Keep both versions and test gradually:

**Step 1:** Add new routes to `app.py`:

```python
@app.route('/new')
def new_index():
    return render_template('index-new.html')

@app.route('/new-menu')
def new_menu():
    return render_template('menu-new.html')
```

**Step 2:** Test new versions at:
- http://localhost:5000/new
- http://localhost:5000/new-menu

**Step 3:** When satisfied, use Option A to replace

**Pros:**
- Safe testing
- Can compare both
- Easy rollback

**Cons:**
- Dual maintenance
- More complex

---

### **Option C: Hybrid Approach**

Use new features selectively:

1. Keep old layout but use new CSS
2. Keep old templates but use new JavaScript
3. Mix and match components

**Update old templates to use new assets:**

```html
<!-- In old templates, add: -->
<link href="{{ url_for('static', filename='css/modern-styles.css') }}" rel="stylesheet" />
<script src="{{ url_for('static', filename='js/app.js') }}"></script>
```

**Pros:**
- Incremental changes
- Less disruptive

**Cons:**
- May have conflicts
- Requires careful integration

---

## 🧪 Step 5: Test Locally

### Start the Application
```bash
python app.py
```

### Test Checklist

#### Basic Functionality
- [ ] Homepage loads
- [ ] Menu page loads
- [ ] Gallery loads
- [ ] About page loads
- [ ] All navigation links work

#### New Features
- [ ] Animations work
- [ ] Carousel functions
- [ ] Filters work
- [ ] Hover effects visible
- [ ] Mobile menu works
- [ ] WhatsApp button works

#### Responsive Design
- [ ] Test on mobile (Chrome DevTools)
- [ ] Test on tablet
- [ ] Test on desktop
- [ ] Check all breakpoints

#### Security
```bash
# Check security headers
curl -I http://localhost:5000
```

Look for:
- X-Frame-Options
- Content-Security-Policy
- X-Content-Type-Options

---

## 🔍 Step 6: Identify & Fix Issues

### Common Migration Issues

#### Issue 1: Static Files Not Loading

**Symptom:** CSS/JS not applying

**Solution:**
```python
# In app.py, add cache busting
@app.context_processor
def override_url_for():
    return dict(url_for=dated_url_for)

def dated_url_for(endpoint, **values):
    if endpoint == 'static':
        filename = values.get('filename', None)
        if filename:
            file_path = os.path.join(app.root_path, endpoint, filename)
            values['v'] = int(os.stat(file_path).st_mtime)
    return url_for(endpoint, **values)
```

Or simply clear browser cache:
- Ctrl+Shift+Delete (Chrome)
- Hard refresh: Ctrl+F5

---

#### Issue 2: Images Not Displaying

**Symptom:** Broken image icons

**Check:**
1. Images exist in `static/images/` and `static/foods/`
2. Image paths are correct in templates
3. Image names match exactly (case-sensitive)

**Solution:**
```bash
# List images
ls static/images/
ls static/foods/

# Verify paths in templates match actual filenames
```

---

#### Issue 3: Animations Not Working

**Symptom:** No smooth transitions

**Check:**
1. AOS library loaded
2. JavaScript initialized
3. Browser compatibility

**Solution:**
```html
<!-- Verify in layout.html -->
<link href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet" />
<script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>
<script>
    AOS.init();
</script>
```

---

#### Issue 4: Security Headers Not Showing

**Symptom:** Missing security headers

**Solution:**
```python
# Ensure Flask-Talisman is imported and initialized
from flask_talisman import Talisman

talisman = Talisman(app, force_https=False)  # Set True in production
```

---

#### Issue 5: Mobile Menu Not Working

**Symptom:** Menu doesn't open on mobile

**Check:**
1. Bootstrap JS loaded
2. Correct data attributes
3. JavaScript initialized

**Solution:**
```html
<!-- Verify Bootstrap JS is loaded -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

---

## 📝 Step 7: Customize for Your Brand

### Update Content

1. **Replace Images**
   ```bash
   # Add your images to:
   static/images/    # General images
   static/foods/     # Food images (food1.jpg, food2.jpg, etc.)
   ```

2. **Update Text Content**
   - Edit templates to match your restaurant's story
   - Update menu items and prices
   - Customize hero text

3. **Configure WhatsApp**
   ```env
   # In .env
   WHATSAPP_NUMBER=your-number-here
   ```

4. **Customize Colors**
   ```css
   /* In static/css/modern-styles.css */
   :root {
       --primary-color: #your-color;
       --secondary-color: #your-color;
       --accent-color: #your-color;
   }
   ```

---

## 🚀 Step 8: Deploy to Production

### Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Content updated
- [ ] Images optimized
- [ ] Environment variables set for production
- [ ] Security settings configured
- [ ] HTTPS certificate ready
- [ ] Backup of live site created

### Update Production Settings

**In .env (production):**
```env
FLASK_ENV=production
FLASK_DEBUG=False
FORCE_HTTPS=True
SECRET_KEY=your-super-secure-random-key-here
```

### Deploy Methods

#### Method 1: Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
```

#### Method 2: Heroku
```bash
# Create Procfile
echo "web: gunicorn app:app" > Procfile

# Add to git
git add .
git commit -m "Migrate to modern design"

# Deploy
git push heroku main
```

#### Method 3: Traditional Hosting
```bash
# 1. Upload files via FTP
# 2. Install dependencies on server
pip install -r requirements.txt

# 3. Configure WSGI
# 4. Set environment variables
# 5. Restart server
```

---

## 🔄 Step 9: Rollback Plan (If Needed)

If you need to revert to the old design:

### Quick Rollback
```bash
# Stop the application
# Ctrl+C in terminal

# Restore old files
move templates\index-old.html templates\index.html
move templates\menu-old.html templates\menu.html
copy backup\app.py.backup app.py

# Restart
python app.py
```

### Complete Rollback
```bash
# Restore everything from backup
xcopy /E /Y backup\* .
```

**PowerShell:**
```powershell
Copy-Item -Path "backup\*" -Destination "." -Recurse -Force
```

---

## ✅ Post-Migration Checklist

After migration is complete:

### Functionality
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Forms submit (if any)
- [ ] Links open correctly
- [ ] WhatsApp integration works
- [ ] Gallery lightbox functions
- [ ] Menu filters work
- [ ] Carousel auto-plays

### Performance
- [ ] Page load time acceptable (< 3s)
- [ ] Lighthouse score > 90
- [ ] Images load quickly
- [ ] Animations smooth
- [ ] No console errors

### Mobile
- [ ] Responsive on all devices
- [ ] Touch interactions work
- [ ] Mobile menu functions
- [ ] Text readable
- [ ] Buttons tappable

### Security
- [ ] HTTPS enabled (production)
- [ ] Security headers present
- [ ] No mixed content
- [ ] Cookies secure
- [ ] CSP working

### SEO
- [ ] Title tags present
- [ ] Meta descriptions set
- [ ] Images have alt text
- [ ] Sitemap updated
- [ ] robots.txt present

---

## 📊 Monitoring Post-Migration

### Week 1: Daily Checks
- [ ] Check for errors in logs
- [ ] Monitor page load times
- [ ] Review user feedback
- [ ] Test critical features
- [ ] Check analytics

### Week 2-4: Weekly Checks
- [ ] Review performance metrics
- [ ] Analyze user behavior
- [ ] Check for broken links
- [ ] Monitor uptime
- [ ] Review security logs

### Monthly: Comprehensive Review
- [ ] Full functionality audit
- [ ] Performance optimization
- [ ] Security updates
- [ ] Content updates
- [ ] Feature improvements

---

## 🆘 Troubleshooting

### Can't Access Application

**Check:**
```bash
# Is it running?
netstat -ano | findstr :5000

# Restart
python app.py
```

### Features Not Working

**Check Browser Console:**
- F12 → Console tab
- Look for errors

**Common Fixes:**
- Clear cache
- Hard refresh (Ctrl+F5)
- Check network tab

### Slow Performance

**Check:**
```bash
# Optimize images
# Use compression tools

# Enable caching
# Check .htaccess or nginx config

# Monitor with
python -m cProfile app.py
```

---

## 📞 Need Help?

### Documentation
- `QUICK-START.md` - Quick setup guide
- `IMPLEMENTATION-GUIDE.md` - Full documentation
- `TESTING-CHECKLIST.md` - Testing procedures
- `DESIGN-GUIDE.md` - Design specifications

### Online Resources
- Flask Documentation
- Bootstrap 5 Documentation
- AOS Documentation
- Font Awesome Icons

### Testing Tools
- Lighthouse (Chrome DevTools)
- GTmetrix
- WAVE (Accessibility)
- SecurityHeaders.com

---

## ✨ Congratulations!

You've successfully migrated to the modern design! 🎉

Your restaurant website now features:
- ✅ Modern, responsive design
- ✅ Smooth animations
- ✅ Enhanced security
- ✅ Better performance
- ✅ Improved user experience

**Enjoy your new modern website!** 🍛

---

**Remember to:**
- Keep dependencies updated
- Monitor performance
- Collect user feedback
- Iterate and improve

**Good luck with your modernized restaurant website!** 🚀
