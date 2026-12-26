# Jaspher Tania — Portfolio

A personal space for design, front-end work and the experiments in between.

**Live site:** [jtfolio.vercel.app](https://jtfolio.vercel.app)

![The portfolio's hero: the name "JASPHER" in tall black letters across a folded paper strip, with "Jaspher Tania, Design Engineer", a short introduction and two links beneath it.](.github/assets/portfolio-preview.webp)

## About

I'm a Design Engineer: I design interfaces and build them with the help of
AI. This site is where I share the projects I've worked on, how I approach
design and code, and a few things I tried along the way.

The site is built the way it describes my process: I start with an idea, work
through the details with ChatGPT, build it with Claude Code, then review and
adjust the result until it feels right.

## What's in it

- **Hero:** three words printed on one folded strip. From the front it reads
  Jaspher, from the left Designer and from the right Engineer. It opens out
  of a single line on load, then turns with the pointer, a finger or the
  scroll.
- **Selected work:** case studies for Clarify, Sakay, HerbaPlant and USE, each
  on its own page covering the problem, the approach, my role and the outcome.
- **Explored projects:** four live apps made with AI. I directed and built
  Fretform, Abong and Kelmere, and helped with the front-end of SI-Portal, a
  colleague's project. Kelmere and SI-Portal are demos that run on fictional
  data. Each preview is drawn as a blueprint of its layout first, then the
  real screenshot is uncovered panel by panel as the page scrolls.
- **Capabilities:** product and UI/UX design, front-end development,
  AI-assisted work and concept-to-code, each with a small animated sketch you
  can pause.
- **About:** experience, the tools I reach for, and video edits from my
  freelance work, which play in a dialog.
- **Small details:** light and dark themes, smooth scrolling, a scroll
  progress indicator, and pages that respect reduced-motion settings.

## Built with

| | |
| --- | --- |
| Framework | React 19, TypeScript, React Router 7 |
| Build | Vite 8, with a prerender step that writes static HTML for every route |
| Styling | Tailwind CSS 4 and hand-written CSS per component |
| Motion | CSS animations and scroll timelines, the Web Animations API, and a 2D canvas for the hero. Smooth scrolling by Lenis |
| Icons | Lucide |
| Images | WebP variants generated at build time with sharp |
| Hosting | Vercel, with Vercel Web Analytics |

## Running it locally

Requires Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev        # start the dev server
npm run build      # typecheck, build and prerender into dist/
npm run preview    # serve dist/ with clean URLs and the 404 page
npm run lint       # run ESLint
npm run typecheck  # run the TypeScript compiler
```

`npm run dev` and `npm run build` both generate resized image variants first,
into `public/_img` and `src/generated`. Both folders are git-ignored.

The site URL used in canonical links, Open Graph tags and the sitemap can be
overridden with a `VITE_SITE_URL` environment variable. Without it, the URL
defaults to the live site.

## Project structure

```text
src/
  components/
    layout/      navigation, footer, theme toggle, smooth scroll
    sections/    homepage sections: hero, work, capabilities, about, contact
    projects/    case study pages and project cards
  data/          site content: projects, case studies, experience, skills
  hooks/         entrance animations, hero effects, scroll timelines
  lib/           hero strip, scroll engine, SEO tags, theme, site settings
  pages/         route components
  styles/        tokens, base styles, the motion system
public/          images, fonts and the résumé
scripts/         image optimisation and prerendering
```

Notes for working on the codebase (conventions, the motion system, where
content lives) are in [AGENTS.md](AGENTS.md).

## Deployment

The site is deployed on Vercel through its GitHub integration. Commits to
`main` go to production, and other branches get preview deployments.
`vercel.json` runs `npm run build` and serves `dist/` with clean URLs.

## License

This repository doesn't include a license, so the code, writing and images
aren't licensed for reuse. © Jaspher Tania.
