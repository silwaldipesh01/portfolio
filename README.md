# Dipesh Silwal · Portfolio

Personal site for Dipesh Silwal, a C# / .NET developer in Kathmandu. Live at **https://silwaldipesh01.com.np**.

The page is a maths blackboard: a theorem ("Dipesh Silwal builds real software"), a proof made of four real projects, the skills as sets and a Q.E.D. that leads to contact. Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Features

- One page: Theorem/Proof, Experience, Projects, Skills, About, Contact
- Green chalkboard by default, with a whiteboard (light) toggle that remembers the visitor's choice
- Self-hosted fonts: Kalam for the chalk, Atkinson Hyperlegible for the text
- Chalk writing: the proof chalks itself on at load, and the rest of the page writes on as you scroll (a chalk stick rides each heading); scrolling back rubs it out. Off for `prefers-reduced-motion`
- Accessible: semantic sections, skip link, visible focus, WCAG AA contrast in both themes
- SEO and social preview: meta description, Open Graph image (`assets/og-image.png`), canonical URL
- The old `resume.html`, `skills.html`, `projects.html` and `contact.html` URLs redirect to the matching section

## Files

```
index.html          the page
style.css           all styles; theme colours are the variables at the top
script.js           theme toggle and copy-email button
assets/fonts/       self-hosted woff2 files
assets/projects/    project images (bus-sphere.svg is a placeholder sketch)
assets/favicon.svg
assets/og-image.png social share preview (1200×630)
CNAME               custom domain for GitHub Pages
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Updating content

- **Projects:** edit the proof steps (`.steps`) and the Projects section in `index.html`.
- **Real screenshot for Bus Sphere:** add e.g. `assets/projects/bus-sphere.png` and change the `<img src>` and `alt` in the `#bus-sphere` figure. Update the caption too.
- **Colours:** edit the variables in `:root` (chalkboard) and `:root[data-board="white"]` (whiteboard) at the top of `style.css`.

## Deployment

Pushing to `main` deploys through `.github/workflows/static.yml` (GitHub Pages, uploads the repository root).
