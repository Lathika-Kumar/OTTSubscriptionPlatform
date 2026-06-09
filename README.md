OTT Ultimate
===============

Simple Vite + React demo for browsing and cart management.

Project description
- OTT Ultimate is a small single-page React application built with Vite that demonstrates a minimal storefront for streaming-platform items (movies, shows, subscriptions, etc.).
- Key features: product listing and filtering by platform, a shopping cart powered by Redux Toolkit, a responsive navigation bar, and sample data for quick testing.
- Purpose: serve as a learning/demo project to show how to structure a modern React app with simple state management and routing.

Tech stack
- Vite (dev tooling)
- React
- Redux Toolkit (simple global store for the cart)
- Plain CSS for styles

Prerequisites
- Node.js >= 16

Getting started
1. Clone the repo or copy the source into a local folder.
2. Install dependencies:
```bash
npm install
```
3. Start the development server:
```bash
npm run dev
```
4. Open the local URL shown in the terminal, usually `http://localhost:5173`.

Instructions
- Browse the home page to see featured streaming items.
- Use the platform page to filter and view items by platform.
- Add items to the cart from product listings.
- Open the Cart page to review selected items, update quantities, and see the total.

Build
```bash
npm run build
```

Project structure
- `index.html` — app entry HTML
- `src/main.jsx` — React entry
- `src/App.jsx` — root component
- `src/pages/` — route pages (`Home.jsx`, `Platform.jsx`, `Cart.jsx`)
- `src/components/` — UI components (e.g., `Navbar.jsx`)
- `src/features/cart/` — cart redux slice

Notes
- This project uses Vite. If `npm run dev` fails, check `package.json` scripts.

License
- MIT
