# GD Ex Machina – Portfolio Website

A modern, responsive portfolio website for a web design & development business.

## Overview

- **Homepage** – Hero section, services overview (Web Design, Web Development, UI/UX)
- **Services** – Expanded service descriptions and feature lists
- **About** – Company story, values, and mission
- **Projects** – Image carousels with project links, arrow and dot navigation
- **Contact** – Contact details and optional form with validation and success message

## Tech Stack

- Plain HTML5, CSS3, JavaScript (no frameworks)
- Mobile-first responsive layout
- Semantic HTML for SEO

## Project Structure

```
GEM Site/
├── index.html          # Homepage
├── services.html       # Services detail page
├── about.html          # About page
├── projects.html       # Projects showcase
├── contact.html        # Contact page
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   └── main.js         # Navigation, carousel, form logic
└── README.md
```

## Customisation

### Project links & images

1. **Projects page** – Update `href` on each `.project-name a` with your live project URLs.
2. **Carousel images** – Replace `https://picsum.photos/...` URLs with your project screenshots (or add images to an `images/` folder and reference them).

### Contact info

Edit `contact.html` with your real email, phone, and social links.

### Form submission

The contact form currently shows a success message only. To send submissions to a backend:

- Add a `form action` and `method` for a server endpoint, or
- Use a form service (e.g. Formspree, Netlify Forms) and update the form attributes.

## Running locally

1. Open the project folder in a terminal.
2. Start a simple HTTP server, for example:
   - **Python 3:** `python -m http.server 8000`
   - **Node (npx):** `npx serve .`
   - **VS Code:** use the Live Server extension.
3. Visit `http://localhost:8000` (or the port shown).

## Deployment

Deploy the folder contents to any static hosting:

- **Netlify** – Drag & drop or connect to Git
- **Vercel** – Connect repo or deploy CLI
- **GitHub Pages** – Enable for the repo and set root to project folder
- **Traditional hosting** – Upload via FTP/SFTP

No build step required.
