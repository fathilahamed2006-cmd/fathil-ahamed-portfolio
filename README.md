# Fathil Ahamed — Portfolio
Vite + React, Framer Motion (transitions), GSAP + ScrollTrigger (scroll), Lenis (smooth scroll).

    npm install && npm run dev      # develop
    npm run build && npm run preview

## Deployment

### GitHub Pages

The GitHub Actions workflow builds the site with `GITHUB_PAGES=true` and deploys
the generated `dist/` directory. The Vite base path is
`/fathil-ahamed-portfolio/` for this repository. In the repository's Pages
settings, select **GitHub Actions** as the build and deployment source.

### Vercel

Use the repository root (`./`) with the **Vite** framework preset, build command
`npm run build`, output directory `dist`, and install command `npm install`.
Leave `GITHUB_PAGES` unset in Vercel so assets use the root path (`/`). No
`vercel.json` or router fallback is needed; project detail navigation uses URL
hashes.

To enable contact form delivery, set `VITE_FORMSPREE_ID` in Vercel's project
environment variables and add a repository Actions secret with the same name
for GitHub Pages builds.

Before shipping:
1. Copy `.env.example` to `.env`, set `VITE_FORMSPREE_ID` (formspree.io) so the contact form delivers to your inbox.
2. The current resume is `public/Fathil_Ahamed_Resume.pdf`.
3. Add real artwork to `public/gallery/` and set `src`/`alt` in `src/data.js`; add project screenshots (`image`), confirmed `stack`, and `github` links the same way.
