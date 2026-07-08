# Sai Dhanush AR — Personal Portfolio

A modern, dark-themed, glassmorphic portfolio website built with **pure HTML5, CSS3,
and vanilla JavaScript** — no frameworks, no build tools required.

## 🚀 How to run it

**Option 1 — just open it**
Double-click `index.html` and it will open in your default browser. Every feature
(animations, form validation, resume download) works straight from the file system.

**Option 2 — local server (recommended for the best experience)**
Some browsers restrict a few features when opening files directly (`file://`).
For the smoothest experience, serve the folder locally:

```bash
# Python 3
cd portfolio
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

or, with Node.js installed:

```bash
npx serve portfolio
```

## 📁 Project structure

```
portfolio/
│── index.html          # Single-page site: hero, about, skills, experience,
│                          projects, education, certifications, highlights, contact
├── css/
│     style.css          # Design tokens, layout, components
│     responsive.css      # Breakpoints for tablet & mobile
├── js/
│     script.js           # Navigation, animations, form validation, particles, etc.
├── images/
│     profile.png         # Profile photo
│     project1.png        # Counter X project card image (placeholder)
│     project2.png        # Verify X project card image (placeholder)
│     icons/               # Reserved for extra icon assets (all current icons are inline SVG)
├── assets/
│     resume.pdf          # Downloadable resume
└── README.md
```

## ✨ Features

- Dark theme with animated gradient background and lightweight canvas particles
- Glassmorphism cards, gradient accents, soft shadows, rounded corners
- Sticky navbar with scroll-spy active states + mobile slide-in menu
- Hero section with typing animation and a floating profile portrait
- Animated skill bars and counters, triggered on scroll
- Tabbed skills panel (Frontend / Frameworks / Backend)
- Scroll-reveal animations (fade + slide) via IntersectionObserver
- Timeline layout for experience and education
- Filterable project cards with hover effects
- Contact form with client-side validation (name, email format, message)
- Scroll progress bar, back-to-top button, custom cursor, loading screen
- Fully responsive: desktop, laptop, tablet, and mobile — no horizontal scroll
- Semantic HTML and accessible focus states; respects `prefers-reduced-motion`

## 🎨 Color palette

| Token          | Hex       |
|----------------|-----------|
| Deep background| `#0f172a` |
| Panel background| `#111827`|
| Accent sky     | `#38bdf8` |
| Accent indigo  | `#6366f1` |
| Ink (text)     | `#ffffff` |

## 📝 Notes

- All content is sourced directly from the provided resume. Where the resume didn't
  specify a number (e.g. skill proficiency percentages), a reasonable placeholder
  value was used for visual purposes — feel free to tune these in
  `index.html` under the `#skills` section.
- The contact form validates input in the browser but does not send email yet —
  connect it to a form backend (e.g. Formspree, EmailJS) or your own API endpoint
  inside `js/script.js` (see the `contact-form` submit handler) to make it live.
- Replace `images/project1.png` and `images/project2.png` with real project
  screenshots any time.

Thanks for checking out the project — good luck with the portfolio! 🚀
