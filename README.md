# The Unique Arts — Official Website & Admin Portal

Premier Advertising, Signage Fabrication, and Commercial Printing agency in Ranchi, Jharkhand.

---

## 📁 Project Structure

```
unique art website/
├── public/                 # Static assets (images, logos, sample photos, robots.txt, sitemap.xml)
├── src/
│   ├── data/               # Business info, services data, catalogue items, product data
│   ├── js/                 # High-performance UI controllers (navigation, catalogue, hero, modal)
│   ├── styles/             # Modular CSS (main, components, hero, catalogue, printx-theme, responsive)
│   └── main.js             # Main frontend client entrypoint
├── data/
│   └── database.json       # Inquiries, orders, and visitor analytics database
├── dist/                   # Compiled production storefront
├── index.html              # Home page
├── about.html              # About Us & workshop facility
├── services.html           # 12 Signage & Fabrication Services
├── products.html           # Popular product catalogue
├── offers.html             # Seasonal deals & discounts
├── contact.html            # Contact us, map directions, inquiry forms & FAQs
├── privacy.html            # Legal privacy & design confidentiality policy
├── admin.html              # Admin Portal (orders, inquiries, real-time analytics)
├── server.js               # Express backend API & Admin Portal server
├── vite.config.js          # Vite build & proxy configuration
├── validate_site.mjs       # Site validation test suite
├── Start Website.bat       # One-click desktop launcher (starts backend + frontend)
└── Launch Website.url      # Shortcut to open http://localhost:3000
```

---

## 🚀 Quick Start

### 1. One-Click Launcher (Windows)
Double-click **`Start Website.bat`** to start both the Express backend (Port 5000) and the Vite frontend (Port 3000), which automatically launches the site in your browser.

### 2. Manual Commands
```bash
# Start Frontend Dev Server (Port 3000)
npm run dev

# Start Backend API & Admin Server (Port 5000)
npm run server

# Build Production Distribution
npm run build

# Run Rigorous Site Validation Suite
node validate_site.mjs
```

---

## 🌐 URLs
- **Storefront Website**: http://localhost:3000
- **Admin Portal**: http://localhost:5000/admin.html
- **Backend API**: http://localhost:5000/api/health
- **Privacy Policy**: http://localhost:3000/privacy.html

