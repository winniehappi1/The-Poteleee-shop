# The Potelee Shop

A plus-size women's boutique website with **Posi**, an AI style assistant. Built with HTML, CSS, JavaScript and the Claude API.

## Features

### Shopping
- Four categories: jeans, dresses, tops and skirts
- Filters on each category page, such as high-rise, wide-leg or straight jeans
- Size chips on every product card
- Add to cart with a confirmation message
- Responsive layout for desktop, tablet and mobile

### Posi, the AI Style Assistant
Posi is a floating chat bubble on every page, powered by `claude-sonnet-4-6`. It is given the product catalog, including names, prices, sizes, fits and occasions.

| Mode | When it starts | What it does |
|---|---|---|
| Style chat | By default | Gives outfit advice for an occasion or vibe |
| Size help | A customer asks about sizing | Suggests a size (1X to 5X) from measurements |
| Build an outfit | "Build me a look" | Puts together an outfit from catalog items |

### Cart and Contact
- The cart is saved in the browser with `localStorage`, with item removal and an automatic subtotal
- The contact form validates entries and shows a success message

**Current limits:** Checkout is a placeholder, and the contact form does not send messages yet.

## Tech Stack

| Layer | Technology |
|---|---|
| Structure and styling | HTML5, CSS3 (Grid, Flexbox, custom properties) |
| Interactivity | Vanilla JavaScript (ES6+) |
| AI | Anthropic Claude API |
| Icons and fonts | Font Awesome 6.5, Google Fonts |

## Project Structure

```
The potelee shop/
├── index.html          # Homepage
├── product1.html       # Jeans
├── product2.html       # Dresses
├── product3.html       # Tops
├── product4.html       # Skirts
├── about.html          # Founder story and values
├── contact.html        # Contact form
├── cart.html           # Shopping cart
├── potelee.css         # Shared styles
├── potelee-ai.js       # Posi assistant
├── images/             # Hero, category and About page images
├── jeansimages/        # jeans1.png to jeans12.png
├── dressimages/        # dress1.png to dress12.png
├── topimages/          # top1.png to top12.png
└── skirtimage/         # skirt1.png to skirt12.png
```

## Run Locally

1. Install the **Live Server** extension in VS Code.
2. Open the project folder.
3. Right-click `index.html` and choose **Open with Live Server**.

The site opens at `http://127.0.0.1:5500/index.html`.

## AI Setup

Posi's direct API calls work in the Claude.ai artifact environment. To use it locally or on a live site:

1. Create a small backend, for example with Express or Flask.
2. Store your Anthropic API key in an environment variable. Never commit it or put it in `potelee-ai.js`.
3. Point `potelee-ai.js` to your backend.

GitHub Pages can host the website but not the backend, which needs its own host.

## Design System

| Token | Value | Used for |
|---|---|---|
| `--blush` | `#F2A7B8` | Accents and active states |
| `--blush-lt` | `#FAE8EE` | Backgrounds and chat bubbles |
| `--blush-dk` | `#C0587A` | Prices, links and hover states |
| `--mauve` | `#8B5E7A` | Brand color and headings |
| `--sage` | `#B5C9B1` | Success states and hero gradient |
| `--ink` | `#2E1B2E` | Text, buttons and footer |
| `--cream` | `#FDF8F5` | Page background |

Headings use **Playfair Display**, and body text uses **DM Sans**.

## About Me

I'm **Winnie Happi**, founder of The Potelee Shop, a body-positive activist and a data professional with an MS in Data Science from UT Austin. I built this project to bring personal style help to plus-size shoppers. Connect with me on LinkedIn.

<a href="https://www.linkedin.com/in/winnie-happi-799b96352/"><img src="https://img.icons8.com/color/48/000000/linkedin.png" alt="LinkedIn" width="30"></a>

---

© 2024 Winnie Happi
