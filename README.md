# Marketing Agency Homepage

A dark, gold-accented landing page for a (fictional) creative marketing agency, built with **React**, **Tailwind
CSS** and **GSAP**.

![Hero](docs/hero.jpg)

| Services & stats | Selected work |
|---|---|
| ![Services](docs/services.jpg) | ![Work](docs/work.jpg) |

## Features

- **GSAP animations**: a timeline-based hero entrance, a breathing glow, scroll-triggered staggered reveals and
  animated stat counters (`ScrollTrigger`)
- **Clean React lifecycles**: animations are scoped with `gsap.context()` and cleaned up on unmount, so React
  StrictMode leaves no stray tweens or triggers
- **Accessible by default**: respects `prefers-reduced-motion`, has semantic sections, labelled form fields and an
  `aria-expanded` mobile menu
- **Responsive**: a sticky navbar that turns solid on scroll, and a mobile menu
- **No external image dependencies**: project covers are pure CSS gradients
- **Tailwind theme tokens** (`primary-black`, `primary-gold`) for easy rebranding

## Stack

React 18 · Vite 6 · Tailwind CSS 3 · GSAP 3 (ScrollTrigger)

## Run locally

```bash
git clone https://github.com/xxafthxx/marketing-agency-homepage.git
cd marketing-agency-homepage
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Structure

```
src/
  App.jsx              page composition
  gsap.js              plugin registration + revealOnScroll helper
  components/          Navbar, Hero, Services, Stats, Portfolio, Contact, Footer
```

The contact form is a front-end demo. Connect `onSubmit` in `Contact.jsx` to your form backend.

---

© xxafthxx. All rights reserved. The source is published for portfolio purposes.
