# Sanjai Kumar — Developer Portfolio

A personal portfolio for **Sanjai Kumar**, Junior Software Developer — built as an interactive 3D site around four real projects rather than a list of technologies.

> Building real-world software, automation, and AI-powered applications.

---

## What's in it

| Section | What it does |
| --- | --- |
| **Hero** | Interactive 3D system core with eight technology nodes orbiting it. Hover any node for how that technology is used. |
| **About** | Split layout with a 3D abstract object representing the data / logic / interface layers of an application. |
| **Engineering Journey** | Scroll-pinned horizontal rail — the timeline advances as you scroll, with the background responding to the active stage. |
| **Experience** | Current role, real responsibilities, and the working stack. |
| **Projects** | Four large cards, each opening a full-screen case study with an interactive 3D architecture diagram. |
| **Tech Stack** | Rotatable 3D technology ecosystem, plus a filterable card wall with per-technology detail modals. |
| **AI / ML** | A neural-network-inspired scene, separating AI already shipped from what's actively being learned. |
| **How I Build** | Five-stage process, cards that tilt toward the cursor. |
| **Contact** | Cinematic close with a 3D object behind the content. |

### The four case studies

1. **Smart IT Asset Circulation System** — FastAPI + React + MongoDB, with InsightFace verifying every handover, HR sync, email reminders and scikit-learn insights.
2. **AI-Powered Assessment Platform** — Django + DRF + React, proctored/unproctored modes, a trained monitoring model, and a locally hosted DeepSeek 32B validating candidate answers.
3. **PDF Processing & Document Tools** — FastAPI backend and a Flutter mobile client, routing document operations across PyMuPDF, pypdf, pikepdf, pdfplumber, pdf2docx, WeasyPrint, OCRmyPDF, OpenCV and more.
4. **Automated Web Data Extraction** — Django + React with Selenium driving real browsers through dynamic official sites, and PaddleOCR / EasyOCR clearing image and CAPTCHA steps.

---

## Tech stack

**Core** — React 18, Vite 5, JavaScript, Tailwind CSS 3
**Animation** — Framer Motion
**3D** — Three.js via React Three Fiber + `@react-three/drei`
**Icons** — Lucide React
**Deploy** — GitHub → Vercel

All 3D is authored with React Three Fiber and drei rather than imperative Three.js scene code.

---

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server (http://localhost:5173)
npm run build   # production build → dist/
npm run preview # serve the production build locally
```

Requires Node 18 or newer.

---

## Making it yours

Everything you need to edit lives in **`src/data/`** — no component changes required.

| File | Contains |
| --- | --- |
| `src/data/site.js` | Name, role, and **all external links** (GitHub, LinkedIn, email, resume). |
| `src/data/projects.js` | The four projects, including the node/edge graphs that drive the 3D architecture diagrams. |
| `src/data/technologies.js` | Every technology, grouped by category, with "how I use it" and which projects it appears in. |
| `src/data/experience.js` | Role, responsibilities, highlights, journey stages, build process, and current learning. |

### Before deploying

1. **Links** — set the real URLs in `src/data/site.js`, then flip `linksArePlaceholders` to `false` to hide the placeholder note under the contact section.
   `links.email` accepts either a bare address or a full `mailto:` URI.
2. **Resume** — drop your PDF at `public/resume.pdf`.
3. **Joining date** — set in `src/data/tenure.js`. Experience is calculated from it on every page load.
4. **Domain** — replace `https://sanjaikumar.dev/` in `index.html` (canonical + `og:url`), `public/robots.txt` and `public/sitemap.xml`.

### Editing an architecture diagram

Each project's `architecture` block holds `nodes` (with an abstract `[x, y, z]` position, a `kind` that picks the 3D geometry, and a `tone` that picks the colour) and `edges` connecting them by id. The scene auto-frames whatever you write, so positions can be moved freely. The same data also drives the CSS flow-diagram fallback and the step list beside the viewport — edit it once and all three stay in sync.

---

## Performance & accessibility

The site is built so the 3D never becomes the cost of entry:

- **Code splitting** — Three.js sits in its own chunk. Every scene is a `React.lazy` import, so nothing WebGL-shaped downloads until a scene scrolls into range.
- **Visibility-gated rendering** — each canvas runs its frame loop only while it's on screen (`frameloop="never"` otherwise), so scrolling past a section costs nothing.
- **Device tiers** — one hook (`useRenderTier`) decides between `full`, `light` (fewer particles, simpler geometry, clamped DPR) and `none`.
- **Graceful fallbacks** — no WebGL, or `prefers-reduced-motion` set, and every scene renders a designed CSS equivalent instead. None of them are placeholders.
- **Accessibility** — semantic landmarks, a skip link, keyboard-reachable controls, visible focus rings, ARIA labels on icon-only buttons, and full `prefers-reduced-motion` support across 3D, scroll and page animation.

---

## Deploying to Vercel

The project builds to static files and needs no environment variables or backend.

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Vite — **Build Command** `npm run build`, **Output Directory** `dist`.
4. Deploy.

```bash
# or from the CLI
npx vercel
npx vercel --prod
```

---

## Project structure

```
src/
├── components/
│   ├── 3d/                  # WebGL scenes — isolated from the UI layer
│   │   ├── Stage.jsx        # canvas wrapper: tiers, lazy mount, frameloop gating
│   │   ├── primitives.jsx   # shared nodes, edges, particles, lighting, camera rig
│   │   ├── lazy.js          # React.lazy entry points for every scene
│   │   ├── Fallbacks.jsx    # CSS equivalents for each scene
│   │   ├── HeroScene.jsx
│   │   ├── AboutObject.jsx
│   │   ├── ArchitectureScene.jsx
│   │   ├── PdfScene.jsx
│   │   ├── ScrapingScene.jsx
│   │   ├── TechUniverse.jsx
│   │   └── NeuralNetwork.jsx
│   ├── caseStudy/           # full-screen case-study surfaces
│   │   ├── CaseStudy.jsx
│   │   ├── parts.jsx        # shared blocks across all three
│   │   ├── AssessmentCaseStudy.jsx
│   │   ├── PdfCaseStudy.jsx
│   │   └── ScrapingCaseStudy.jsx
│   ├── ui/                  # Reveal, SectionHeading, TiltCard, Ambient
│   └── …                    # Navbar, Hero, About, Journey, Experience, Projects, …
├── data/                    # all editable content
├── hooks/                   # mouse, scroll, active section, device tier
├── App.jsx
├── main.jsx
└── index.css                # design tokens, glass surfaces, button system
```

---

## A note on content

Every claim on the site reflects real work. There are no invented metrics, user counts, accuracy figures, performance improvements, certifications or testimonials. Where exact information isn't available yet — company name, dates, links — the site carries a visible placeholder rather than a plausible-looking guess.
