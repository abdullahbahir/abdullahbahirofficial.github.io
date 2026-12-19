# Abdullah Bahir — Software Engineer Portfolio

A public, mobile-responsive portfolio website for Abdullah Bahir, Software Engineer.
Built with React, TypeScript, Vite, and Tailwind CSS, and deployed free on GitHub
Pages via GitHub Actions. No backend or database is required.

Live site (once deployed): **https://abdullahbahir.github.io/abdullahbahirofficial.github.io/**

> **Why a subpath, not the root domain?** `abdullahbahir.github.io` (the
> `<username>.github.io` root repo) already hosts a different, unrelated live
> site. This portfolio is deployed instead from the `abdullahbahirofficial.github.io`
> repository as a GitHub Pages *project* site, which GitHub serves at
> `https://abdullahbahir.github.io/abdullahbahirofficial.github.io/`. If the
> root repo is ever freed up or you deploy under a different account, see
> "Deploying at a domain root instead" below.

## Tech stack

| Technology     | Purpose              |
| -------------- | -------------------- |
| React          | UI framework         |
| TypeScript     | Language              |
| Vite           | Build tool            |
| Tailwind CSS   | Styling                |
| React Router   | Client-side routing    |
| Lucide React   | Icons                   |
| Markdown       | Blog content             |
| Playwright     | End-to-end tests          |
| GitHub Actions | CI and deployment          |
| GitHub Pages   | Free static hosting          |

## Getting started

```bash
npm install
npm run dev       # start the local dev server
npm run build     # type-check and produce a production build in dist/
npm run preview   # serve the production build locally
npm test          # build and run the full Playwright test suite
npm run test:ui   # run Playwright in interactive UI mode
npm run lint       # run oxlint
```

## Before you launch: replace the placeholders

This repository ships with clearly marked placeholder content so the site builds,
deploys, and functions correctly out of the box. Replace the following before
treating the site as production-ready:

| What                                | Where                                               |
| ------------------------------------ | ---------------------------------------------------- |
| Email, LinkedIn URL, GitHub URL, location | `src/config/site.ts`                          |
| Resume PDF                             | Replace `public/resume-placeholder.pdf`, then update `resumePath` in `src/config/site.ts` |
| Profile photo                          | Replace `public/profile-placeholder.png`, then update `profilePhoto` in `src/config/site.ts` |
| Education completion dates             | `src/data/education.ts`                        |
| Certifications                         | Add verified certifications to `src/data/education.ts` (`certifications` array) |
| Real project details, screenshots, and repo links | `src/data/projects.ts` and `public/projects/` |
| Open Graph / social preview image      | `public/og-image.png` (1200×630 recommended)   |
| Canonical URLs (if the GitHub username changes) | `index.html`, `public/robots.txt`, `public/sitemap.xml` |

Search the codebase for `REPLACE_ME` to find every remaining placeholder.

## Adding content

- **New project** — add an entry to the `projects` array in `src/data/projects.ts`
  and drop a screenshot in `public/projects/`. No other file needs to change.
- **New blog post** — add a new Markdown file to `src/content/blog/` with
  frontmatter:

  ```markdown
  ---
  title: "Your Article Title"
  date: "2026-05-01"
  category: "Category Name"
  excerpt: "One or two sentence summary shown on the blog listing page."
  ---

  Article content in Markdown goes here.
  ```

  The blog listing, search, filters, and reading-time estimate update
  automatically.
- **Skills, experience, education, learning roadmap** — edit the corresponding
  file in `src/data/`.

## Project structure

```
src/
  config/site.ts       Central place for name, contact links, and asset paths
  data/                 Structured content: experience, education, skills, projects, learning
  content/blog/           Markdown blog posts
  lib/markdown.ts           Loads and parses blog posts at build time
  hooks/ThemeContext.tsx      Light/dark theme state, persisted to localStorage
  components/                Reusable UI, layout, project, and blog components
  pages/                       One component per route
tests/                           Playwright end-to-end tests
public/                            Static assets served as-is (favicon, resume, images, sitemap, robots.txt)
```

## Deployment (GitHub Pages)

This repo is set up to deploy automatically from the `main` branch using GitHub
Actions and the official GitHub Pages deployment action, as a **project site**
served under `https://abdullahbahir.github.io/abdullahbahirofficial.github.io/`.

1. Push this project to the `abdullahbahirofficial.github.io` repository's
   `main` branch.
2. In that repository's settings, go to **Settings → Pages** and set the
   source to **GitHub Actions**.
3. Push to `main` (or merge a PR into it). The `.github/workflows/deploy.yml`
   workflow will:
   - Install dependencies
   - Run the full Playwright test suite (build included, using the local root
     base path)
   - Build the production bundle with `VITE_BASE_PATH=/abdullahbahirofficial.github.io/`
     so all assets and routes resolve under that subpath
   - Deploy it to GitHub Pages over HTTPS
4. On pull requests, the same workflow runs tests and a production build
   (without deploying) so broken changes are caught before merge.

The site is served over HTTPS automatically by GitHub Pages. Client-side routes
(e.g. `/projects`, `/blog/some-post`) work on direct navigation and on refresh via
the `public/404.html` SPA redirect, so deep links and browser refreshes never
produce a broken page.

### Deploying at a domain root instead

If `abdullahbahir.github.io` (the `<username>.github.io` root repo) ever becomes
available for this portfolio, or you deploy under a different account, switch
back to root hosting by:

- Pushing to a repo named exactly `<your-username>.github.io`
- Removing `VITE_BASE_PATH` from `.github/workflows/deploy.yml` (or setting it
  to `/`) so the build uses Vite's default root base
- Updating `siteUrl` in `src/config/site.ts` to the root URL
- Updating the canonical/OG URLs in `index.html` and the URLs in
  `public/robots.txt` and `public/sitemap.xml` to drop the
  `/abdullahbahirofficial.github.io` segment
- Setting `pathSegmentsToKeep = 0` in `public/404.html`

Local dev, build, preview, and tests always run at the root path regardless of
where you deploy — only the CI build sets `VITE_BASE_PATH`.

## Testing

Playwright tests in `tests/` cover: page navigation and 404 handling, direct
navigation to deep routes, dark/light theme switching and persistence, mobile and
desktop responsive navigation, project and blog search/filtering, the resume
download link, broken-link crawling across the main pages, and basic
accessibility checks (skip link, image alt text, accessible button names).

Run them locally with `npm test` (this also runs a production build first).

## Security and privacy notes

- No backend, database, or authentication — nothing to secure beyond static
  hosting.
- No contact form that submits anywhere; contact is via a real `mailto:` link,
  LinkedIn, and GitHub.
- No confidential employer code, credentials, API keys, or private personal
  information is included in this repository.
