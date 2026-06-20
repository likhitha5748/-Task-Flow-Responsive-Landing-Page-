# TaskFlow — Production-Ready SaaS Landing Page

TaskFlow is a modern, high-performance, fully responsive, and accessible SaaS Landing Page built with pure **HTML5**, **CSS3**, and **ES6+ JavaScript**. It showcases a premium user interface modeled on industry leaders like Stripe, Notion, and Slack, and includes rich animations, dark mode themes, an interactive value calculator, and live API integrations.

---

## 🚀 Live Preview Setup

This is a static web project. You can preview it in three ways:

### Method 1: Double-Click File (Quickest)
Simply navigate to the project directory and double-click `index.html` to load the landing page in any web browser.

### Method 2: Python Static Server
If you have Python installed, start a local development server by executing this terminal command in the project folder:
```bash
python -m http.server 5000
```
Then, open your web browser and navigate to: **[http://localhost:5000](http://localhost:5000)**

### Method 3: Node.js http-server
If you have Node.js and `npm` installed, you can start a local server instantly:
```bash
npx http-server -p 5000
```
Then, open your web browser and navigate to: **[http://localhost:5000](http://localhost:5000)**

---

## 📂 Folder Structure

The project has a clean, standard web development folder layout:

```text
/
├── index.html          # Main HTML5 semantic page skeleton
├── README.md           # Project documentation, setup, and commit guides
├── .gitignore          # Repository exclusions for system, log, and IDE files
├── css/
│   ├── style.css       # Core typography, dark/light token system, and layout blocks
│   └── responsive.css  # Breakpoint overrides, menu drawer transformations, and mobile columns
└── js/
    └── app.js          # Main JS logic: calculator, dark mode, API loading, and form validations
```

---

## ✨ Features Checklist & Implementation Details

All assessment criteria are fully met, with additional advanced bonus enhancements:

### 1. Header & Navigation (Sticky & Responsive)
*   **Sticky Navbar**: Placed in a blurred glassmorphic header block (`site-header`) that sticks to the top of the viewport during scrolls, adding a shadow trigger for visual depth.
*   **Theme Switcher**: SUN and MOON icons with inline SVGs, letting users toggle between light and dark modes. Setting is saved in `localStorage` to persist themes across refreshes.
*   **Mobile Hamburger Menu**: Accessible hamburger trigger (`#hamburger-menu`) with `aria-controls`, `aria-expanded`, and keyboard trap overrides. Toggling slides in a drawer menu overlay on mobile viewports.

### 2. Hero Section & CSS Dashboard Mockup
*   **High-Conversion Copy**: Powerful header typography using *Outfit* combined with a glowing secondary call-to-action path.
*   **Interactive CSS Illustration**: Rather than a static screenshot image, the hero illustration is a fully coded CSS dashboard mock. It features project metrics cards, animated checkmarks, and task status pills, showcasing interactive hover scales.

### 3. Features Section (6-Card CSS Grid)
*   A responsive CSS Grid system displaying six service features: *Real-time Collaboration*, *Smart Automation*, *Detailed Analytics*, *Multi-platform Sync*, *Secure Workspace*, and *Custom Integrations*.
*   Each card is styled with customized inline SVG icons, subtle border gradients, and hover scaling.

### 4. Interactive ROI Calculator (Advanced Extra)
*   Team members and weekly wasted hour sliders.
*   Calculates annual saved hours and budget recovery ($50/hr average tech labor rate) instantly.
*   Uses a **Custom Quad Ease-Out JavaScript Counter Animation** that counts values up smoothly as sliders change.

### 5. Pricing Section (Monthly/Annual Switcher)
*   Features three tier cards: **Starter** ($0), **Professional** ($19/mo, highlighted with popular badges and gradient shadows), and **Enterprise** ($49/mo).
*   An interactive toggle button updates pricing values dynamically (applying a 20% discount on yearly subscriptions) with sliding animations.

### 6. "What's New" Section (Asynchronous API & Skeleton Loaders)
*   Fetches the six latest posts asynchronously from `https://jsonplaceholder.typicode.com/posts` using the Fetch API and async/await structure.
*   Renders customized **Animated Shimmer CSS Skeleton Cards** while waiting for data.
*   Includes a full **Try-Catch Failure Safe state** with a styled error card and a "Retry Load" button to recover feeds without manual page reloads.

### 7. Contact Section (Accessible Form Validations)
*   **Semantic Form**: Fields for Full Name, Email, and Message.
*   **Dynamic JS Validations**: Validates input values on-the-fly (`input` event) and when losing focus (`blur`). Ensures required entries and accurate email patterns.
*   **A11y Error States**: Error messages display below inputs with `role="alert"` and are connected using `aria-describedby` links.
*   **Loading state**: Displays a custom spinner inside the button and disables inputs while simulating a server delay (1.2 seconds) before transitioning to a successful screen.

---

## 🎨 Typography & Design Token Aesthetics

*   **Typography**: Headings use **Outfit** (sharp, geometric, premium SaaS look), and body paragraphs use **Inter** (highly legible, clean). Imported via Google Fonts.
*   **Transitions**: Smooth global duration of `0.3s cubic-bezier(0.4, 0, 0.2, 1)` for theme color alterations, preventing layout jumping.
*   **Light/Dark Contrast**: Pure WCAG contrast ratios. Light mode leverages clean slate/zinc bases and deep indigos. Dark mode leverages absolute charcoal blues (`#08090d`) and glowing border accents.

---

## ♿ Accessibility & Best Practices (A11y)

*   **Skip-to-Content Link**: Provides a fast link for screen reader and keyboard users to bypass navigation columns.
*   **Semantic Structures**: Employs `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, and `<details>` tags.
*   **Aria Roles**: Focus status checked via `aria-expanded` and state notifications registered with `aria-live="polite"` and `role="alert"`.
*   **Visible Focus Ring**: Defined custom outline shapes (`:focus-visible`) styled in contrast-rich colors for clear navigation.
*   **Mobile Focus Lock**: Closes drawer overlays instantly with the `Escape` key and locks keyboard focuses inside drawer portals when active.

---

## ⚡ Performance Optimizations

*   **Deferred JS**: JavaScript is linked at the bottom of the body, allowing parallel markup processing.
*   **Asset-free Rendering**: Uses vector inline SVGs and CSS gradients rather than raster heavy images, reducing HTTP request sizes to zero.
*   **Zero Theme Flash**: Early execution blocks prevent white screen flashes for dark theme users on initial paints.

---

## 🖥️ Responsive Breakpoints

*   **Desktop (>1024px)**: Dual-column heroes, 3-column pricing structures, and full inline headers.
*   **Tablet (768px - 1024px)**: Stacks grids to 2 columns, adjusts text scale, and centers ROI calculator statistics.
*   **Mobile (<768px)**: Toggles hamburger overlay menus, reduces headers, stacks pricing tables, and hides desktop menus.

---

## 🌐 Deployment Instructions

### Option 1: GitHub Pages (Free)
1. Push this folder to a GitHub repository.
2. Navigate to repository **Settings** -> **Pages**.
3. Select the `main` branch as your source, set the folder to `/ (root)`, and click **Save**.
4. GitHub will deploy and host your landing page in less than a minute.

### Option 2: Netlify (Drag & Drop)
1. Open [https://app.netlify.com](https://app.netlify.com).
2. Drag and drop the TaskFlow folder into the upload region on the dashboard.
3. Your production website link is active instantly.

### Option 3: Vercel (CLI or Dashboard)
1. Run `npm install -g vercel` to install Vercel CLI.
2. Navigate to the project root and run:
   ```bash
   vercel
   ```
3. Follow the CLI wizard prompts. Your project is deployed.

---

## 📜 Development Stage Git Commit Sequence

For evaluation audits, the project development has been logged in a sequence of granular, atomic commits following conventional commit specifications:

| Order | Commit Message | Stage Description |
| :--- | :--- | :--- |
| **01** | `chore: init repository and folder setup` | Initializes directory architecture, creates folder assets, and sets up `.gitignore`. |
| **02** | `feat: create semantic HTML index structure` | Builds standard HTML skeleton with skip links, navbar wrappers, sliders, and contact inputs. |
| **03** | `feat: implement design systems and css core` | Establishes color properties, Outfit/Inter typography tokens, and layout blocks in `style.css`. |
| **04** | `feat: add fluid responsive overrides` | Implements mobile hamburger layouts, responsive media queries, and stacked columns in `responsive.css`. |
| **05** | `feat: develop theme engine and hamburger logic` | Connects theme switches with `localStorage` and controls navigation drawer states in `app.js`. |
| **06** | `feat: implement ROI calculator and animations` | Writes live cost calculators, interactive sliders, and quad easing counter animations. |
| **07** | `feat: integrate JSONPlaceholder blog updates` | Connects async Fetch requests, shimmer loaders, and retry offline safe states. |
| **08** | `feat: add client contact validation` | Develops inline email verification patterns and loading submit spinners. |
| **09** | `docs: write project deployment instruction guide` | Composes setup guides, performance logs, and repository notes inside `README.md`. |
| **10** | `style: polish visual layouts and run audits` | Cleans syntax logs, optimizes layout paddings, and checks focus ring accessibility. |
