# Chennai PVC Works Website

Modular static multi-page website (`Home`, `About Us`, `Services`, `Gallery`, `Contact Us`, `Privacy Policy`, `Terms & Conditions`) arranged for single-workspace editing and automatic deployment via **GitHub + Vercel**.

## Project Structure

```text
chennaipvcworks/
├── index.html             # Home page (served at /)
├── about.html             # About Us page (/about)
├── services.html          # Services page (/services)
├── gallery.html           # Gallery page (/gallery)
├── contact.html           # Contact Us page (/contact)
├── privacy.html           # Privacy Policy page (/privacy)
├── terms.html             # Terms & Conditions page (/terms)
├── vercel.json            # Vercel cleanUrls config
├── css/
│   └── styles.css         # Organized, commented stylesheet
├── js/
│   ├── site-config.js     # Edit business name, phone, WhatsApp, email, address, map, form & testimonials here
│   ├── layout.js          # Shared Header, Navigation, Footer & Floating Call/WhatsApp buttons
│   └── main.js            # Config hydration, mobile menu, gallery filter, image fallbacks & Apps Script form
└── assets/
    └── images/            # Drop your project photos here (see assets/images/README.md)
```

## How to Edit Everything Easily

1. **Business Details, Contact Info, Map, Form & Testimonials:**
   Open `js/site-config.js` to update `businessName`, `phoneDisplay`, `phoneHref`, `whatsappNumber`, `emailDisplay`, `address`, `workingHours`, `googleMapsEmbedUrl`, `formEndpointUrl`, `aboutStory`, and `testimonials` in one place.
2. **Header, Navigation & Footer:**
   Edit `js/layout.js` once — changes appear automatically across all 7 HTML pages.
3. **Individual Page Content:**
   Edit whichever page you want (`index.html`, `about.html`, `services.html`, `gallery.html`, `contact.html`, `privacy.html`, or `terms.html`) without scrolling through a single giant file.
4. **Images:**
   Save your photos into `assets/images/home/`, `assets/images/about/`, `assets/images/services/`, and `assets/images/gallery/` using the filenames in `assets/images/README.md`.
5. **Colors & Styling:**
   Edit the CSS variables at the top of `css/styles.css`.

## Deploying to Vercel via GitHub

1. Copy all files and folders above into the root of your GitHub repository (replacing the old single `index.html`).
2. Commit and push to your `main` branch (`git add .`, `git commit -m "Split website into modular pages"`, `git push` — or push using GitHub Desktop).
3. Vercel automatically detects the push and updates `https://chennaipvcworks.in` (with clean URLs like `/about`, `/services`, `/gallery`, `/contact`).
