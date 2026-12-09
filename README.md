# Maison Élise: Premium Italian Fine Dining Website

A cinematic, editorial website for **Maison Élise**, a fictional luxury Italian restaurant. It is a fully static Next.js site built for GitHub Pages.

## Screenshots
_Add screenshots here after your first deploy (for example `docs/hero.png`)._

## Features
- Cinematic hero with word-by-word headline reveal and parallax background
- Editorial "Our Story" spread with clip-path image reveal and a drawn gold line
- Working menu: five categories, animated tab switching, hover-linked preview image
- Chef's signature section with parallax and sliding text
- Pinned horizontal gallery on desktop, native swipe gallery on mobile
- Auto-rotating testimonials, pausing on hover
- Reservation form with required-field and email validation (front-end demo only, nothing is stored or sent)
- Responsive navigation with animated mobile menu
- Lenis smooth scrolling integrated with GSAP ScrollTrigger
- Honors `prefers-reduced-motion`

## Tech stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · Framer Motion · GSAP + ScrollTrigger · Lenis · Lucide React. Fonts (Cormorant Garamond, Manrope) are bundled via Fontsource, so no external font requests are needed.

## Folder structure
```
app/              layout.tsx, page.tsx, globals.css
components/       Navbar, Hero, Story, Menu, SignatureDish, Gallery, Testimonials, Reservation, Contact, Footer, + helpers
lib/              data.ts (content + asset paths), animations.ts (GSAP/Lenis helpers)
public/images/    Your image files (see IMAGES.md)
.github/workflows/deploy.yml   GitHub Pages deployment
next.config.ts    Static export + basePath config
```

## Run locally
```bash
npm install        # or: npm ci
npm run dev        # http://localhost:3000
```
Production build and preview:
```bash
npm run build      # creates the static site in ./out
npx serve out      # preview it
```
> If you build locally to preview a repository-subpath deploy, set `NEXT_PUBLIC_BASE_PATH=/your-repo-name` first.

## Deploy to GitHub Pages
1. Create a new GitHub repository (for example `maison-elise`).
2. Push these files to the `main` branch.
3. Open **Settings → Pages**.
4. Set **Source** to **GitHub Actions**.
5. Push to `main` (or re-run the workflow).
6. Open the **Actions** tab and wait for "Deploy Maison Élise to GitHub Pages" to succeed.
7. Open the URL shown on the `deploy` job, normally `https://USERNAME.github.io/REPOSITORY-NAME/`.

### Repository name and basePath
A project site is served from `/REPOSITORY-NAME/`, so Next.js needs a matching `basePath`. You do not have to configure this: the workflow reads your repository name and sets `NEXT_PUBLIC_BASE_PATH` automatically (empty for `USERNAME.github.io` repositories). `next.config.ts` applies it to routes and assets, and `lib/data.ts` exposes an `asset()` helper that prefixes every image path. Pull requests to `main` run the build and checks only, with no deployment.

## Images
No images are bundled. Add your own to `public/images/` using the file names listed in [IMAGES.md](IMAGES.md). Until a file exists, the site shows a labelled empty slot with the expected path, and the layout, animations and menu keep working. Use photos you have the rights to.

## Notes
- The restaurant, address, phone, email and reviews are fictional sample content.
- The reservation form is a demonstration; there is no backend.
