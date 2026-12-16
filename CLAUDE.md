# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository purpose

This is a GitHub Pages **user site** repo (`emtioushossain.github.io`) for a personal portfolio/resume website. GitHub Pages serves the root of the `main` branch at `https://emtioushossain.github.io/`, so the homepage must be `index.html` at the repo root (or a Jekyll setup that produces one). Pushing to `main` publishes.

## Source of truth for content

`base_resume/ATS_Emtious_Md_Sazzad_Hossain_Resume.pdf` is the authoritative source for all portfolio content: name, headline, contact links, summary, skills, experience, metrics, education, certifications, and leadership/volunteering. Read it before writing or changing site copy.

- Do not invent roles, projects, metrics, dates, or certifications. Every number on the site (e.g. "50%+ faster", "92% sprint success") must trace back to the PDF.
- Positioning to preserve: **Product Manager / Agile Project Manager focused on AI and analytics SaaS** (CSPO, CSM, PMP), with a career path from full-stack engineer to product leadership. Current work (Streams Tech, client IQVIA) centers on AI analytics, AI assistant, agentic AI and data-service products.
- Keep the PDF in the repo and link it from the site as the downloadable resume.

## Development

The site is built with **Astro** (static output) and uses **pnpm**, which is pinned in `package.json` under `packageManager`. On this machine the global npm install is broken, so run pnpm through corepack:

```
corepack pnpm install     # install dependencies
corepack pnpm dev         # dev server at http://localhost:4321
corepack pnpm build       # static build into dist/
corepack pnpm preview     # serve dist/
```

- **Content:** every piece of copy lives in `src/data/profile.ts`, and pages and components only render it. Edit that file to change content, and keep it in line with the resume PDF.
- **Résumé download:** `public/resume.pdf` is a copy of the base resume. Re-copy it whenever the PDF changes.
- **Pages:** `src/pages/` holds index, about, experience, skills, resume and 404, plus `projects/index.astro` (the product list) and `projects/[slug].astro` (one case study per entry in `products`). `og.png.ts` draws the 1200×630 social image with sharp, and `sitemap.xml.ts` lists every page. The layout is `src/layouts/Base.astro`, which also emits the Open Graph tags and a JSON-LD `Person`.
- **Target roles:** `profile.openTo` (Product Manager, Associate Product Manager, Business Analyst) comes from Emtious directly, not the PDF. It feeds the hero, the ID card, Contact, the assistant and the Worker's fit check.
- **Positioning:** the site leads with **Product Management** and treats **Project Management** as the second discipline. In `profile.ts`, `disciplines` holds the Product × Project split, `productLoop` holds the Discover → Define → Deliver → Measure loop, and `principles` holds the product principles. `gaugeGroups` splits results into product outcomes and delivery outcomes. Each role bullet is a `{ t, lens, product? }` object: `lens` drives the Experience page highlight, `product` links to a case study, and `featured` picks the homepage bullets. `skillEvidence` maps skills to products and roles for `/skills/`.
- **Design:** a modern "Graphite & Iris" theme. The dark base is near-black graphite (`#0e0f13`) and the light base a cool paper white. Both sit under a fine dot grid (the `.backdrop` element in `Base.astro`) whose dots brighten under the pointer, plus slowly drifting violet and aqua glows. The accent is iris violet (`--accent`), with aqua (`--accent-2`) and a violet-to-aqua `--grad`. Hovered cards get a rotating conic border, built from `--r1..3` and `@property --angle`. There is no pure black or white, and text meets WCAG AA. Headings (h1 to h4) are set in Manrope and body text in Geist and Geist Mono (fontsource). Heading sizes come from one fluid scale in `global.css` (`--fs-hero`, `--fs-h1` to `--fs-h4`); use those tokens rather than one-off sizes. The theme follows the visitor's system setting; the toggle or `?theme=light|dark` overrides it. The homepage is split into numbered `.sec-head` sections (Results, Product × Project, Products, How I work, Career, Expertise, Beyond work, Contact).
  - The homepage's interactive pieces are `ImpactDash.astro` (the Results dashboard: KPI tiles, an improvements bar chart with a legend filter, reliability meters, a linked detail panel and a career timeline; violet `--viz-product` and aqua `--viz-delivery` are validated chart colours, so keep that encoding), `DualRole.astro` (Product × Project), `ProductLoop.astro` (How I work, plus principles), `CareerTabs.astro` (the role explorer), `ProductRail.astro` (a horizontal product scroller) and `SkillTabs.astro` (the skill group switcher). The tabs use `src/scripts/tabs.ts`, and all panels stay visible without JS.
  - `src/styles/global.css` holds the tokens, the light/dark themes, the backdrop, and the shared classes `.bento`, `.card`, `.card-label`, `.sec-head`, `.rail`, `.chip`, `.btn` and `.grad-text`.
  - Shared pieces: `Palette.astro` (the ⌘K / `/` command palette), `PageHead.astro` (breadcrumb and title for subpages), `Roadmap.astro` (the career path), `RoleEntry.astro` (an experience card on the timeline) and `Contact.astro`.
- **AI assistant:** `ChatWidget.astro` is the chat panel, loaded on every page by `Base.astro`. Any `data-ask` button opens it (`""` opens, `"fit"` starts the role check, other text is asked), as does an `ask` CustomEvent on `document`. Questions in `askTopics` (`profile.ts`) are answered from that file and must trace to the PDF; every `AskLink` question must have an entry there, or the build fails; anything else goes to the Cloudflare Worker in `worker/`, which accepts requests from the live site and `localhost:4321`. The Worker learns its facts from `/agent-knowledge.txt`, built from `profile.ts` by `src/pages/agent-knowledge.txt.ts`. Pushing to `main` does not deploy the Worker: run `corepack pnpm dlx wrangler@4.60.0 deploy` in `worker/` (npx is broken here and newer wrangler needs Node 22.19+). `AskLink.astro` is the "Ask AI" link on cards. The role check sends a job description to the Worker with `mode: "fit"` and falls back to a keyword match in the browser.
- **Motion:** `src/scripts/motion.ts` (loaded by `Base.astro`) runs scroll reveals (`.reveal`, a fade-and-rise; the hero has none, so it paints at once), the pointer-lit backdrop dots, count-ups (`data-count`), the card spotlight, portrait tilt and touch highlighting. Hover rings and rail washes are in `global.css`; add `.no-glow` to a card to opt out. Content must stay visible without JS, in print and with `prefers-reduced-motion`.
- **Deploy:** `.github/workflows/deploy.yml` builds with `withastro/action` and publishes with `actions/deploy-pages` on every push to `main`. Repo Settings → Pages → Source must be set to "GitHub Actions".
- **Cloudflare Workers (trial):** `wrangler.jsonc` at the repo root serves `dist/` as static assets from the `emtioushossain-portfolio` Worker at `https://emtioushossain-portfolio.emtious16.workers.dev`. Deploy with `corepack pnpm deploy:cf` (build, then wrangler). That origin is in the chat Worker's `ALLOWED_ORIGINS`. `astro.config` `site` still points at GitHub Pages, so canonical and Open Graph URLs stay there.
- **Performance:** keep animations on `transform` and `opacity` only, so they run off the main thread. No `filter: blur` in keyframes, no animated `box-shadow` or `background-position`, and no endlessly animated `--angle` (rotate the element with `transform` instead, as `.id-wrap::before` does). Cards are near-opaque with no `backdrop-filter`, since blurring over the drifting backdrop repaints every frame. Homepage `.bento > .card` sections use `content-visibility: auto`, and `main` has `overflow-x: clip` for glows that spill past the edge. CSS is inlined into each page (`build.inlineStylesheets`), and `Base.astro` preloads the Latin Geist and Manrope fonts. In scripts, read layout (`getBoundingClientRect`, `scrollHeight`) for all elements before writing styles or classes.
- There is no linter or test suite. Use `pnpm build` as the check.
