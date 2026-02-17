# NEXORA Suite Website

> **Software that moves at the speed of thought.**

A minimalist, high-performance static website for a modern SaaS product suite. Built with HTML5, CSS3 (Custom Properties), and Vanilla JavaScript.

## 📂 Project Structure

```
/
├── index.html           # Home Page (Hero, Grid, Storytelling)
├── products.html        # Products Page (Search & Filter)
├── product-detail.html  # Dynamic Product Details (Sticky Nav, Pricing)
├── security.html        # Security Page (Trust Center, Compliance)
├── css/
│   ├── variables.css    # Global Design System (Tokens)
│   └── styles.css       # Main Stylesheet (Utilities, Components)
├── js/
│   └── main.js          # Core Logic (Nav, Scroll, Filter, Routing)
└── assets/              # Images and icons
```

## 🚀 How to Run

1.  **Clone or Download** the repository.
2.  **Open `index.html`** in any modern web browser.
    *   No build step required.
    *   No npm install required.
3.  **Local Server (Recommended)**:
    *   If using VS Code, use the "Live Server" extension.
    *   Or run `python -m http.server 8000` in the root directory.

## 🌐 Deployment (GitHub Pages)

This site is ready for GitHub Pages.

1.  Push the code to a GitHub repository.
2.  Go to **Settings > Pages**.
3.  Select the `main` branch as the source.
4.  Save and wait for the deployment URL.

## 🎨 Design System

*   **Typography**: Inter (Google Fonts)
*   **Icons**: Material Symbols Outlined (Google Fonts)
*   **Colors**: Custom palette defined in `css/variables.css`
*   **Animations**: CSS3 Transitions + IntersectionObserver for performant scroll reveals.

## ⚡ Performance Optimization

To ensure a 100 Lighthouse score:
*   [x] **Semantic HTML**: Proper use of `<header>`, `<main>`, `<section>`, `<footer>`.
*   [x] **CSS Separation**: Critical variables separated from main styles.
*   [x] **Native Lazy Loading**: Add `loading="lazy"` to images (when added).
*   [x] **Minimal JS**: No heavy libraries, purely vanilla JS.
*   [x] **Accessible Colors**: High contrast text ratios.

## 🛠 Features Implemented

*   **Live Search & Filtering**: Instant product filtering on the Products page.
*   **Dynamic Routing**: `product-detail.html?product=flow` loads specific content without server-side logic.
*   **Sticky Navigation**: Smooth sticky header and side navigation.
*   **Scroll Progress**: Visual indicator of reading progress.
*   **Mobile Responsive**: Fully adaptive layout for all devices.
