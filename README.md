# Monica M. — AI/ML Engineer Portfolio

A premium, responsive personal portfolio built with plain **HTML5, CSS3 and vanilla JavaScript** — no frameworks,
no build step. Dark theme with purple/violet/pink gradients, glassmorphism cards, subtle glow effects, scroll-reveal
animations, and a recruiter-friendly structure covering projects, internship experience, education and certifications.

## Project structure

```
index.html              All page markup (semantic HTML5, SEO meta tags)
style.css               All styling (dark theme, glass cards, responsive layout)
script.js               All behavior (nav, scroll reveal, data-driven cards)
assets/
├── images/
│   ├── monica-portrait-transparent.png  Monica's transparent portrait, used in the hero
│   ├── favicon.svg
│   └── certificates/                    Certificate images shown in Education
│       ├── adobe-university-hackathon.jpg
│       ├── freshers-party-participation.jpg
│       ├── google-cloud-agentic-ai-day.jpg
│       ├── linkedin-machine-learning.jpg
│       ├── linkedin-prompt-engineering.jpg
│       └── microsoft-generative-ai-agents.jpg
└── resume/
    └── README.txt             drop Monica_Resume.pdf here
```

Skills, projects, and certifications are stored as plain JavaScript arrays near the top of `script.js` and rendered
into the page on load — edit those arrays to add, remove or reorder cards without touching any HTML.

## Running locally

Because the page uses `fetch`-free vanilla JS and relative asset paths, you can open `index.html` directly in a
browser by double-clicking it. For the smoothest experience (and to avoid any browser quirks with local file
restrictions), serve it with a tiny local server instead:

```bash
# Python 3 (preinstalled on most systems)
cd monica-vanilla
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

Or, if you have Node.js installed:

```bash
npx serve .
```

Any change to `index.html`, `style.css` or `script.js` just needs a browser refresh — there's no compile step.

## Publishing with GitHub Pages

1. Create a new GitHub repository (e.g. `monica-portfolio`) and push this folder's contents to it:
   ```bash
   cd monica-vanilla
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/moniml/monica-portfolio.git
   git push -u origin main
   ```
2. On GitHub, go to the repository's **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Set the branch to `main` and the folder to `/ (root)`, then **Save**.
5. GitHub will publish the site at:
   ```
   https://moniml.github.io/monica-portfolio/
   ```
   (it can take a minute or two to go live after the first push).

## Personalization checklist

Before sharing this publicly, review these details:

- [ ] **Project links** — in `script.js`, update each project's `github` URL to its repository and its `demo` URL to a live deployment. Leave `demo: "#"` for any project with no live demo yet.
- [ ] **Resume** — replace `assets/resume/Monica_Resume.pdf` when you have an updated version.
- [ ] **Profile photo** — replace `assets/images/monica-portrait-transparent.png` with an updated transparent headshot if you'd like.
- [ ] **Experience dates** — if your role at Ezewag Overseas Pvt. Ltd. changes or ends, update the dates and responsibilities in the Experience timeline in `index.html`.
- [ ] **Favicon** — `assets/images/favicon.svg` is a simple placeholder "M" mark; swap it for a personal logo if you have one.

## Notes

- The Contact section's email link uses `mailto:`, so it opens the visitor's own email client — there is no backend or form service wired up. If you'd like an actual contact form that delivers messages, consider a service like [Formspree](https://formspree.io) or [Getform](https://getform.io) and wire its endpoint into a `<form>` element.
- All animations respect `prefers-reduced-motion` for visitors who have that accessibility setting enabled.
