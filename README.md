# portfolio-v2

A minimalist black-and-white portfolio template for a developer with a
technician background. Built with Vite, React and TypeScript.

There is no navigation bar. The site is one vertically scrolling page made of
four full-screen panels — scroll (or swipe) down/up to move between them. Each
panel snaps into place, and the URL anchor, page title and browser theme colour
follow the panel in view. Content fades and rises into view as each panel
appears, and motion is disabled automatically for `prefers-reduced-motion`.

## Pages

| Section      | Content                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------- |
| `#index`     | **Index** — only your name, set in oversized Helvetica on black                              |
| `#about`     | **About** — technician background and move into software development                        |
| `#projects`  | **Projects** — a literal bulleted list of selected work                                      |
| `#contact`   | **Contact** — only an email address and four round social buttons                            |

The site alternates between black and off-white: Index and Contact are dark;
About and Projects are light. Deep links still work (`.../#about`,
`.../#projects`, `.../#contact`).

## Customise

- **Content:** everything editable lives in `src/site.ts` — name, email, social
  links, about copy, facts, timeline and projects.
- **Project links:** every project row is clickable across its full width and
  opens the project's `href` in a new tab (GitHub repo or live website). Swap
  the placeholder URLs in `src/site.ts` for your own; omit `href` to make a row
  static.
- **Placeholders:** social URLs currently point to the platform home pages;
  replace them with your own profile URLs. Project entries are samples.
- **Meta:** update the title, description and theme colour in `index.html`, and
  replace `public/favicon.svg`.
- **Design tokens:** colours, Helvetica font stack and spacing live at the top of
  `src/index.css`.

## Commands

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build
npm run lint     # lint with oxlint
```

## Deployment

The site is fully static, so the production build in `dist/` works on any static
host (Netlify, Cloudflare Pages, cPanel, etc.) without rewrite rules.

### GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and deploys
`dist/` on every push to `main`.

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions** (not
   “Deploy from a branch” — that serves the uncompiled source and gives a blank
   page).
3. Push to `main` and wait for the **Deploy to GitHub Pages** workflow to finish.

Asset paths are relative (`base: './'`), and `public/CNAME` publishes the site at
`rgrobler.co.za`.
