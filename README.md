# Spring Fest 2027 — IIT Kharagpur

A responsive event website for **Spring Fest, IIT Kharagpur** (The Spring Festival edition, 22–25 January 2027), built as a Kharagpur Blockchain Society Web Team Selection 2027 submission (Task 2: Campus Event Website).

## Features

- **Animated intro preloader:** lantern progress ring, cycling loading messages, floating embers, and split doors that open to a golden flash. Skip with the button or the Esc key. Respects `prefers-reduced-motion`.
- **Navigation bar:** event logo, section links (Home, About, Schedule, Events, Gallery, FAQ, Register), collapsible mobile menu, and highlighting of the section in view.
- **Hero:** event name, tagline, dates and venue, a "Register Now" call-to-action, and a live countdown to 22 January 2027.
- **About the event:** what the fest is, what to expect, and key facts.
- **Event schedule:** four-day tabs with event names, timings, venues and descriptions.
- **Activities:** event cards with genre filters and a 3D tilt effect on hover.
- **Registration form:** validation for name, email, 10-digit mobile number, college and event, with live error messages and a confirmation card with a reference ID.
- **Light / dark mode:** switches the palette and logo/hero images, and is saved in `localStorage`.
- **FAQ:** expandable questions and answers.
- **Footer:** contact email, social links, official site and back-to-top button.
- **Extras:** smooth scrolling, scroll reveal, hero parallax, ember and lantern canvas animation, and a back-to-top button.

## Technologies Used

- **HTML5:** semantic landmarks, ARIA attributes for the progress ring, menu and form errors
- **CSS3:** custom properties for theming, Grid and Flexbox, responsive breakpoints at 900px and 640px
- **Vanilla JavaScript (ES6+):** Canvas 2D animation, DOM rendering, form validation, `localStorage`, IntersectionObserver

No frameworks or build step are needed.

## Project Structure

```
springfest-combined/
├── index.html      # Page structure and sections
├── styles.css      # Theme, layout, animations, responsive rules
├── script.js       # Preloader, theme, countdown, schedule, events, form
├── sf-logo.png         # Logo (light theme)
├── sf-logo-dark.png    # Logo (dark theme)
├── sf-hero-light.png   # Hero wordmark (light theme)
├── sf-hero-dark.png    # Hero wordmark (dark theme)
├── sf-emblem.png       # Preloader emblem
├── moon.jpg            # Hero background
├── stage.png           # About section image
└── README.md
```

To change content, edit the `SCHEDULE_DATA` and `EVENTS` arrays at the top of `script.js`, and the text in `index.html`.

## Running Locally

1. Download or clone the repository:
   ```bash
   git clone <your-public-repo-url>
   cd springfest-combined
   ```
2. Open `index.html` in a browser, or run a local static server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Deployment

1. Push the folder to a public GitHub repository.
2. Go to [vercel.com](https://vercel.com), import the repository, and deploy. No build settings are needed; it is a static site.
3. Share the live URL that Vercel gives you.

## Notes

- The registration form is a demo. It validates inputs in the browser and sends nothing to a server. Register for the real festival at [springfest.in](https://springfest.in/).
- Schedule and event details are sample content based on the official Spring Fest site. Check them against the official programme before publishing.
- Hero, stage and logo artwork come from the Spring Fest official site and an external news site. Check the rights before publishing the site publicly.
