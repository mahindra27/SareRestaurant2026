# Segambut Akka Curry House

Website for **Segambut Akka Curry House**, a Malaysian Indian (South Indian) restaurant in Segambut, Kuala Lumpur, serving since 1975.

**Live site:** https://akkacurryhouse.com

## Pages

| Page | Address | What is on it |
|------|---------|---------------|
| Home | `/` | Hero, our story, timeline, specialities |
| Menu | `/menu` | Thosai, curries and drinks by category |
| Gallery | `/gallery` | Our story on YouTube, then 20 food photos (tap to view full screen) |
| About | `/about` | History, contact, WhatsApp, Google Maps |

Every page has a sticky Call / WhatsApp / Directions bar on phones.

## How it works

- The site is written in **Python Flask** with Jinja templates (`templates/`).
- **GitHub Pages** can only host plain files, so `freeze.py` (Frozen-Flask) turns each page into ready-made HTML in a `build/` folder.
- A **GitHub Actions** workflow (`.github/workflows/pages.yml`) runs that build and publishes it every time something is pushed to `main`. It also rebuilds once a year on 1 January so the footer year stays current.

```
SareRestaurant2026/
├── app.py                    # Flask app: pages, sitemap.xml, robots.txt, error pages
├── freeze.py                 # Builds the static site into build/ for GitHub Pages
├── requirements.txt          # Python packages
├── .github/workflows/
│   └── pages.yml             # Build + deploy to GitHub Pages
├── templates/
│   ├── layout.html           # Shared header, footer, mobile action bar, SEO tags
│   ├── index.html            # Home
│   ├── menu.html             # Menu
│   ├── gallery.html          # Video + photo gallery
│   ├── about.html            # About & contact
│   ├── 404.html              # Page not found
│   └── 500.html              # Server error (local only)
└── static/
    ├── images/               # Logo and background images
    └── foods/                # Gallery photos (thumbs/ holds the small versions)
```

## Run it on your PC (Windows PowerShell)

One time only, install the packages:

```powershell
cd C:\Users\donlo\source\repos\SareRestaurant2026
```
```powershell
py -m pip install -r requirements.txt
```

Start the site, then open http://localhost:5000 (press Ctrl+C to stop):

```powershell
py app.py
```

Optional: check the exact files GitHub Pages will publish, then open http://localhost:8000 (in this simple preview, add `.html` to page addresses, e.g. `/menu.html`):

```powershell
py freeze.py
```
```powershell
py -m http.server 8000 --directory build
```

## Publish a change

Work on the `claude` branch, push it, then merge it into `main` with a pull request on GitHub. The site updates by itself about a minute after the merge. Check progress in the repo's **Actions** tab (green tick = live).

```powershell
git add -A
```
```powershell
git commit -m "Describe the change"
```
```powershell
git push
```

## Hosting setup (already done, kept for reference)

- **GitHub → Settings → Pages:** Source = *GitHub Actions*, Custom domain = `akkacurryhouse.com`, *Enforce HTTPS* ticked.
- **GitHub → Settings → Secrets and variables → Actions → Variables:** `SITE_URL` = `https://akkacurryhouse.com` (used for the sitemap, robots.txt and social previews).
- **Cloudflare DNS** for `akkacurryhouse.com`, all set to **DNS only** (grey cloud; turning the proxy on breaks GitHub's HTTPS certificate):
  - 4 × `A` records, name `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `CNAME` record, name `www`: `mahindra27.github.io`

Note: GitHub Pages cannot send custom HTTP headers, so the security headers in `app.py` (Flask-Talisman) only apply when running locally.

## Built with

Python 3, Flask 3, Frozen-Flask, Jinja2, Swiper 11 (gallery viewer), Font Awesome 6.5, Google Fonts (Fraunces, Plus Jakarta Sans).

## Restaurant contact

**Segambut Akka Curry House**, +60 16-636 3775

| Branch | Address | Hours |
|--------|---------|-------|
| Segambut | Jalan Batu Estate, Kawasan Perusahaan Segambut, 51200 Kuala Lumpur | Daily, 7:00 AM – 4:00 PM |
| Jalan Ipoh | B-03-13A, Viva Residence, Off Jalan Suppiah Pillay, Jalan Ipoh, 51200 Kuala Lumpur | 7:00 AM – 9:30 PM, closed Tuesday |

Branch details (address, hours, phone) are kept in one place: `BRANCHES` in `app.py`.

## Developer

**Mahindra Prasad**
- GitHub: [@mahindra27](https://github.com/mahindra27/)
- LinkedIn: [Mahindra Prasad](https://www.linkedin.com/in/mahindra-prasad-4b32b02ba/)

## Licence

MIT
