# The Potelee Shop

> A plus-size women's boutique website with an AI-powered personal style assistant — built with HTML, CSS, and JavaScript, powered by the Claude API.

---

## Project Structure

```
The potelee shop/

 index.html # Homepage with hero, shop grid, mission strip
 product1.html # Jeans collection page
 product2.html # Dresses collection page
 product3.html # Tops collection page
 product4.html # Skirts collection page
 about.html # About page with founder bio and values
 contact.html # Contact page with form
 cart.html # Shopping cart page

 potelee.css # Shared stylesheet for all pages
 potelee-ai.js # Posi AI assistant — floating chat bubble

 images/ # Root-level images (hero, category cards, etc.)
 curvysihlouette.png
 plussize.jpeg
 dressps.png
 tops.png
 skirt.png
 contact.jpeg
 aboutphoto.jpeg

 jeansimages/ # Jeans product images (jeans1.png … jeans12.png)
 dressimages/ # Dress product images (dress1.png … dress12.png)
 topimages/ # Tops product images (top1.png … top12.png)
 skirtimage/ # Skirt product images (skirt1.png … skirt12.png)
```

---

## Features

### Shop Pages
- **4 product categories** — Jeans, Dresses, Tops, Skirts
- **Filter buttons** on each product page (e.g. High-rise / Wide-leg / Straight for Jeans)
- **Add to Cart** with toast notification and localStorage persistence
- **Size chips** displayed on every product card
- **Responsive grid** — works on desktop, tablet, and mobile

### Posi — AI Style Assistant
Posi is a floating chat bubble (``) that lives in the bottom-right corner of **every page**. It is powered by the Claude API (claude-sonnet-4-6) and has three modes:

| Mode | Trigger | What it does |
|------|---------|--------------|
| Style chat | Default | Conversational outfit advice based on occasion or vibe |
| Size help | Customer mentions sizing | Recommends the right size (1X–5X) based on measurements |
| Build outfit | "Build me a look" | Assembles a complete outfit from real catalog items |

Posi knows the entire product catalog — every item name, price, size range, fit type, and occasion — so recommendations are always grounded in what the shop actually carries.

### Cart
- Items added across all product pages are stored in `localStorage`
- Cart page displays all saved items with a remove button
- Subtotal calculated automatically
- Checkout button placeholder (ready to connect to a payment provider)

### Contact Form
- First name, last name, email, country, subject, and message fields
- Client-side validation — shows a success message on submit
- No backend required (ready to connect to Formspree, EmailJS, etc.)

---

## Running Locally (VS Code)

1. **Install the Live Server extension**
 - Open VS Code → Extensions (`Ctrl+Shift+X`) → search **Live Server** by Ritwick Dey → Install

2. **Open your project folder**
 - `File → Open Folder` → select the **"The potelee shop"** folder

3. **Launch**
 - Right-click `index.html` in the Explorer panel
 - Click **"Open with Live Server"**
 - Your browser opens at `http://127.0.0.1:5500/index.html`

> Always use Live Server — opening HTML files directly from Finder/Explorer will break the CSS and the AI assistant.

---

## API Key Setup

The Posi AI assistant calls the Anthropic Claude API. For local development, the key is handled by the Claude.ai artifact environment. Before deploying to a live server you should move the API call to a backend to protect your key.

**Recommended approach for deployment:**
1. Create a simple Express.js or Python Flask backend endpoint
2. Store your key in an environment variable (`.env` file, never commit this)
3. Point `potelee-ai.js` to your backend URL instead of the Anthropic API directly

---

## Deploying to GitHub Pages

```bash
# 1. Initialize a git repo inside your project folder
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit — The Potelee Shop"

# 4. Create a repo on GitHub, then push
git remote add origin https://github.com/YOUR_USERNAME/potelee-shop.git
git branch -M main
git push -u origin main

# 5. Enable GitHub Pages
# Go to your repo → Settings → Pages → Source: main branch → Save
# Your site will be live at: https://YOUR_USERNAME.github.io/potelee-shop/
```

---

## Design System

| Token | Value | Used for |
|-------|-------|---------|
| `--blush` | `#F2A7B8` | Accents, active states |
| `--blush-lt` | `#FAE8EE` | Backgrounds, chat bubbles |
| `--blush-dk` | `#C0587A` | Prices, links, hover states |
| `--mauve` | `#8B5E7A` | Brand color, headings |
| `--sage` | `#B5C9B1` | Success states, hero gradient |
| `--ink` | `#2E1B2E` | Body text, buttons, footer |
| `--cream` | `#FDF8F5` | Page background |

**Fonts:**
- `Playfair Display` — headings and display text (editorial, feminine)
- `DM Sans` — body text, buttons, UI (clean, modern)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, CSS Grid, Flexbox) |
| Interactivity | Vanilla JavaScript (ES6+) |
| AI | Anthropic Claude API (`claude-sonnet-4-6`) |
| Icons | Font Awesome 6.5 |
| Fonts | Google Fonts |
| Local storage | Browser `localStorage` (cart persistence) |
| Dev server | VS Code Live Server |

---

## ‍ Author

**Winnie Happi**
MS Data Science — University of Texas at Austin
Body-positive activist & founder of The Potelee Shop

 winniehappi@poteleeshop.com
 682-408-4480

---

*Powered with love by Winnie Happi © 2024*
