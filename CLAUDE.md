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
- **Pages:** `src/pages/` holds index, about, experience, projects, skills, resume and 404. The layout is `src/layouts/Base.astro`.
- **Design:** a calm "Cloud & Cobalt" theme. It was chosen because blue is the world's favourite and most trusted colour, and the light base echoes Pantone 2026 Cloud Dancer. Cards are glass, set in a bento grid over a soft aurora and line-grid background. The accent is cobalt (`--accent`), with steel (`--accent-2`) and a subtle blue `--grad`; dark mode uses periwinkle on deep navy. There is no pure black or white, and text meets WCAG AA. Headings are set in Bricolage Grotesque and body text in Geist and Geist Mono (fontsource). The theme follows the visitor's system setting; the toggle or `?theme=light|dark` overrides it.
  - The homepage's interactive pieces are `ImpactDash.astro` (gauges you can select, plus counters), `CareerTabs.astro` (the role explorer), `ProductRail.astro` (a horizontal product scroller) and `SkillTabs.astro` (the skill group switcher). The tabs use `src/scripts/tabs.ts`, and all panels stay visible without JS.
  - `src/styles/global.css` holds the tokens, the light/dark themes, and the shared classes `.bento`, `.card`, `.card-label`, `.rail`, `.chip`, `.btn` and `.grad-text`.
  - Shared pieces: `Palette.astro` (the ⌘K / `/` command palette), `PageHead.astro` (breadcrumb and title for subpages), `Roadmap.astro` (the career path), `RoleEntry.astro` (an experience card on the timeline) and `Contact.astro`.
- **AI assistant:** `ChatWidget.astro` is the chat panel, loaded on every page by `Base.astro`. Any `data-ask` button opens it (`""` opens, `"fit"` starts the role check, other text is asked), as does an `ask` CustomEvent on `document`. Questions in `askTopics` (`profile.ts`) are answered from that file and must trace to the PDF; anything else goes to the Cloudflare Worker in `worker/`, which accepts requests from the live site and `localhost:4321`. The Worker learns its facts from `/agent-knowledge.txt`, built from `profile.ts` by `src/pages/agent-knowledge.txt.ts`. Pushing to `main` does not deploy the Worker: run `corepack pnpm dlx wrangler@4.60.0 deploy` in `worker/` (npx is broken here and newer wrangler needs Node 22.19+). `AskLink.astro` is the "Ask AI" link on cards. The role check sends a job description to the Worker with `mode: "fit"` and falls back to a keyword match in the browser.
- **Motion:** `src/scripts/motion.ts` (loaded by `Base.astro`) runs scroll reveals (`.reveal`), count-ups (`data-count`), the card spotlight, portrait tilt and touch highlighting. Hover rings and rail washes are in `global.css`; add `.no-glow` to a card to opt out. Content must stay visible without JS, in print and with `prefers-reduced-motion`.
- **Deploy:** `.github/workflows/deploy.yml` builds with `withastro/action` and publishes with `actions/deploy-pages` on every push to `main`. Repo Settings → Pages → Source must be set to "GitHub Actions".
- There is no linter or test suite. Use `pnpm build` as the check.
