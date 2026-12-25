# Bean Corner — Café Website Demo

A warm, mobile-first, single-page café website built for **Bean Corner**, a fictional boutique café. Designed as a clean, lightweight static site for freelance portfolio demonstration and easy deployment on **GitHub** and **Cloudflare Pages**.

## Features

- **Editorial Café Aesthetic**: Warm cream, beige, espresso-brown, and terracotta palette paired with *Playfair Display* headings and *Inter* body typography.
- **Sticky Navigation & Mobile Menu**: Smooth scrolling, active section highlighting, and an accessible responsive hamburger drawer.
- **Single-File Content Editing**: Update business details, hours, contact links, menu items, prices, and image paths directly in [`js/data.js`](js/data.js).
- **Live Menu Filtering**: Instant category switching across **Coffee**, **Cold Drinks**, **Snacks**, and **Desserts** with zero page reload.
- **Interactive Gallery & Lightbox**: Responsive 6-photo grid with subtle hover zoom, full-screen lightbox modal, keyboard navigation (`Escape`, arrow keys), and graceful fallback handling.
- **Visit Us & Smart Map Placeholder**: Displays opening hours, address, phone, WhatsApp & Get Directions buttons, and shows a styled placeholder card until a real Google Maps embed URL is added.
- **Mobile Quick Actions**: Floating WhatsApp and Click-to-Call buttons on mobile viewports, plus pre-filled WhatsApp inquiry messages.
- **Accessible & Fast**: Semantic HTML5, `IntersectionObserver` scroll reveals respecting `prefers-reduced-motion`, lazy-loaded images in WebP format, SEO metadata, and zero frameworks or build tools.

## Technologies Used

- **HTML5** — Semantic single-page structure and accessibility landmarks
- **CSS3** — Mobile-first Flexbox/Grid layout, CSS custom properties, smooth transitions
- **Vanilla JavaScript (ES6+)** — Dynamic rendering from `js/data.js`, menu filters, lightbox, scroll spy, and reveal animations

No build step, npm packages, backend, or database required.

## Folder Structure

```text
bean-corner/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── main.js
├── assets/
│   └── images/
│       └── *.webp
├── README.md
└── .gitignore
```

## Local Preview

Because the site uses plain static files, you can preview it in seconds with any local HTTP server:

```bash
# Option 1: Python 3
cd bean-corner
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

```bash
# Option 2: VS Code Live Server
# Right-click index.html -> "Open with Live Server"
```

## Customising Café Information (`js/data.js`)

Open `js/data.js` and edit the `window.CAFE_DATA` object:

1. **Brand Details** (`brand`): Update `name`, `tagline`, `heroHeadline`, and `description`.
2. **Contact & Social Links** (`contact`): Replace the bracketed placeholders:
   - `address`: e.g. `"14 MG Road, Indiranagar, Bengaluru, Karnataka"`
   - `phone`: e.g. `"+91 98765 43210"`
   - `whatsapp`: digits with country code, e.g. `"919876543210"`
   - `instagram`: full profile URL, e.g. `"https://instagram.com/beancorner"`
   - `googleReviews`: full Google review URL
   - `googleMapsEmbed`: the `src="..."` URL from Google Maps → *Share → Embed a map*
   - `directionsUrl`: Google Maps directions link
3. **Menu Items** (`menuItems`): Add, remove, or edit items, prices (numeric INR values), categories, descriptions, and image paths.
4. **Gallery** (`gallery`): Replace image paths, `alt` text, and short captions.

> **Note:** Until `googleMapsEmbed` is replaced with a real embed URL, the Visit Us section intentionally displays an elegant fallback card so visitors never see a broken iframe.

## Uploading to GitHub

1. Create a new empty repository on GitHub (e.g. `bean-corner`).
2. Initialize Git inside the `bean-corner/` folder and push:

```bash
cd bean-corner
git init
git add .
git commit -m "Initial commit: Bean Corner café website"
git branch -M main
git remote add origin https://github.com/<your-username>/bean-corner.git
git push -u origin main
```

## Deploying on Cloudflare Pages

1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your `bean-corner` GitHub repository.
3. Configure the build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (or leave empty / project root)
4. Click **Save and Deploy**.

Every push to `main` will automatically deploy an updated live preview on your `*.pages.dev` URL.

## Credits

- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts.
- Photography: Optimised local WebP café photography inside `assets/images/`.

---

© 2026 Bean Corner. Demo website created for portfolio presentation.
