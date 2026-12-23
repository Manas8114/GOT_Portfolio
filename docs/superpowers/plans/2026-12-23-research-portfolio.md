# Manas Sharma Research Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the existing single-route ronin-scrapbook portfolio as a routed, dark-first research-laboratory portfolio balancing publications and deployed engineering.

**Architecture:** Keep the Next.js App Router application, replace its tabbed shell and single-file content model, and isolate interactive features as lazy-loaded client components. Most content is server-rendered from typed modules; React Flow, Recharts, cmdk, and Radix Dialog load only where used. Accessibility, SEO, reduced-motion behavior, and bundle boundaries are acceptance criteria from the foundation task onward.

**Tech Stack:** Next.js 16.1.1, React 19.2.3, TypeScript 5.9.3, Tailwind CSS 4.1.18, Framer Motion 12.25.0, Lucide React 0.575.0, cmdk 1.1.1, Radix Dialog 1.3.6, @xyflow/react 13.1.0, Recharts 3.11.3, Node 25.1.0, npm 11.6.2.

**Spec:** `docs/superpowers/specs/2026-12-23-research-portfolio-design.md`

## Global Constraints

- The master brief and both supplied CVs are complementary and treated as true.
- Public contact details are manassharma8114@gmail.com, https://linkedin.com/in/manas-sharma-516539407, and https://github.com/Manas8114.
- Download CV links to a newly generated sanitized public CV.
- The audience balance is equal parts research and industry.
- The existing ronin-scrapbook identity is fully replaced.
- No production domain is confirmed. Use NEXT_PUBLIC_SITE_URL with http://localhost:3000 as the local fallback; never claim manas.dev.
- Six featured projects receive full case studies; selected older projects appear in a compact verified archive.
- Add no dependencies beyond the already installed cmdk, Radix Dialog, @xyflow/react, and Recharts without separate user approval.
- Do not add Three.js, React Three Fiber, GSAP, Lenis, Zod, or shadcn/ui.
- Do not invent employment, publications, results, awards, certificates, testimonials, repositories, demos, links, or proficiency.
- Remove all skill proficiency percentages.
- Exclude phone number, registration number, references, and IELTS from public pages and the downloadable CV.
- Omit missing abstracts, DOIs, paper links, repository links, and demo links instead of rendering dead controls.
- Preserve unrelated dirty working-tree changes. Do not reset, stash, commit, push, or deploy without explicit user instruction.
- Every interactive needs a keyboard path, mobile layout, reduced-motion behavior, non-visual equivalent, lazy-loading boundary, and verification step.
- Diagrams and charts need direct labels and list or table equivalents; colour is never the only encoding.
- The RL playground is labelled illustrative. Benchmark charts plot only documented values with baseline, units, hardware, and conditions.

## Current Repository Facts

- Installed hybrid dependencies are already present in package.json and package-lock.json.
- Full npm audit reported 18 vulnerabilities: 1 low, 4 moderate, 11 high, 2 critical.
- Production-only npm audit --omit=dev reported 7 vulnerabilities: 2 moderate, 4 high, 1 critical, centred on Next.js 16.1.1; npm proposes Next.js 16.5.3 via npm audit fix --force, outside the pinned version.
- Do not run npm audit fix or npm audit fix --force during execution without a separate dependency decision. Local implementation may proceed; deployment remains blocked until that decision is made.
- Pandoc 3.14 and pdftotext are available. LibreOffice and ReportLab are unavailable, so CV generation must first check for a Pandoc PDF engine such as XeLaTeX, pdfLaTeX, Typst, wkhtmltopdf, or WeasyPrint.
- The working tree is already dirty with unrelated changes; keep edits scoped and inspect diffs before touching modified files.

## File Map

Create typed content modules under lib/content/ (profile, publications, projects, achievements, skills, certificates, index), site helpers under lib/ (site-url, metadata), layout components under components/layout/ (SiteHeader, SiteFooter), home components under components/home/, and interactive components under components/interactive/ (CommandPalette, ResearchExplorer, ArchitectureExplorer, CudaBenchmarkExplorer, Constellation, RlPlayground, Terminal). Create routes app/about, app/research, app/projects, app/projects/[slug], app/achievements, app/contact, app/not-found.tsx, app/sitemap.ts, app/robots.ts, app/opengraph-image.tsx, and app/icon.svg. Create scripts/validate-content.mjs, scripts/generate-cv source content, and public/Manas_Sharma_CV.pdf. Retire TabNav, SoundSystem, Cursor, LoadingScreen, ContactBadge, StickyNoteCTA, components/sections/*, and lib/data.ts only after replacements compile.

---

### Task 1: Content Lock and Validation

**Files:** Create lib/content/*.ts, scripts/validate-content.mjs; modify package.json scripts only.

- [ ] Encode profile, three publications, six featured projects, verified archive projects, achievements including ITU Build-a-thon 5.0, skills without levels, and selected certificates from the brief and CVs.
- [ ] Add validate:content and typecheck scripts; validation fails on duplicate slugs, missing required fields, stale contact details, excluded private terms, proficiency fields, and placeholder markers.
- [ ] Run npm run validate:content and npm run typecheck; both must pass. Checkpoint without committing.

### Task 2: Design Tokens, Shell, and Metadata Foundation

**Files:** Modify app/layout.tsx, app/globals.css; create components/layout/SiteHeader.tsx, SiteFooter.tsx, lib/site.ts.

- [ ] Replace fonts with Space Grotesk, Inter, and JetBrains Mono; define tokens #08090D, #10121A, #6C8CFF, #A78BFA, #55D6E8, focus styles, contrast-safe text colours, and reduced-motion rules.
- [ ] Build persistent responsive navigation with ordinary links, skip link, landmarks, and footer; remove loading screen, cursor, sound, and tab shell from the root layout.
- [ ] Add metadataBase from NEXT_PUBLIC_SITE_URL with localhost fallback, title templates, Open Graph defaults, and theme colour. Verify lint, typecheck, and build.

### Task 3: Homepage and Canvas Hero

**Files:** Modify app/page.tsx; create components/home/* including NeuralCanvas.

- [ ] Build full-viewport hero with supplied headline, Dublin/UCD positioning, four CTAs, and decorative aria-hidden Canvas particle field capped by particle count and devicePixelRatio, paused offscreen or when hidden, static under reduced motion.
- [ ] Add balanced sections: selected publications, six featured projects, research interests, achievements preview, technology preview, and contact close, using asymmetric bento/editorial layouts and restrained aurora/glass.
- [ ] Verify desktop/tablet/mobile, keyboard order, reduced motion, console errors, and homepage bundle size.

### Task 4: Core Routes and Case Studies

**Files:** Create app/about/page.tsx, app/research/page.tsx, app/projects/page.tsx, app/projects/[slug]/page.tsx, app/achievements/page.tsx, app/contact/page.tsx, app/not-found.tsx.

- [ ] About: academic timeline, research narrative, experience, selected certificates.
- [ ] Research: publication list with authorship, venue, status, topics, and methodology exactly as supported.
- [ ] Projects: six featured case studies plus compact verified archive; each slug page covers problem, approach, architecture, documented results, technology, and available evidence, with generateStaticParams and per-project metadata.
- [ ] Achievements and contact pages use locked facts and resume contact details only. Verify every route renders and unknown slugs return the custom 404.

### Task 5: Sanitized Public CV and SEO Files

**Files:** Create CV source and public/Manas_Sharma_CV.pdf; create app/sitemap.ts, app/robots.ts, app/opengraph-image.tsx, app/icon.svg.

- [ ] Check available PDF engines; generate a clean public CV omitting phone, registration number, references, and IELTS. Extract it with pdftotext and scan for excluded terms.
- [ ] Wire Download CV to the new PDF; add sitemap, robots, favicon, and Open Graph image using the configurable base URL. Verify the PDF downloads and metadata URLs contain no unverified domain.

### Task 6: Phase 3a Evidence-First Interactives

**Files:** Create components/interactive/CommandPalette.tsx, ResearchExplorer.tsx, ArchitectureExplorer.tsx, CudaBenchmarkExplorer.tsx; integrate into header, research, and relevant case studies.

- [ ] Command palette with cmdk and Radix Dialog: Ctrl/Cmd+K, combobox semantics, focus trap, Escape, focus return, and ordinary navigation fallback.
- [ ] Research explorer: search and filter by year, topic, venue, and methodology, with results as ordinary HTML and an empty state.
- [ ] React Flow architecture explorers for TRUST-RL++, ASTRA, and CausalML-Prod, lazy-loaded, with labelled nodes and list equivalents.
- [ ] Recharts CUDA explorer using only documented 3.26x kernel and 2.21x FP16 values with baseline, hardware, and kernel-versus-end-to-end distinction, plus a data table.
- [ ] Verify keyboard paths, mobile layouts, reduced motion, and that heavy libraries appear only on their routes.

### Task 7: Phase 3b Showcase Interactives

**Files:** Create components/interactive/Constellation.tsx, RlPlayground.tsx, Terminal.tsx; polish achievement wall.

- [ ] Research-interest and technology constellations connecting topics, tools, publications, and projects without percentages; selection works by keyboard and touch and related content is also listed.
- [ ] Illustrative RL grid-world with agent actions, episode reward, exploration versus exploitation controls, and learning curve; deterministic, pausable, and labelled not research evidence.
- [ ] Terminal supporting help, about, research, projects, publications, skills, achievements, contact, github, linkedin, and clear, with labelled input, history, restrained announcements, and no focus trap.
- [ ] Verify each feature independently; simplify or defer any that fails accessibility or performance checks.

### Task 8: Retire Scrapbook Implementation

**Files:** Delete retired components and lib/data.ts after replacements compile; resolve remaining imports.

- [ ] Search app, components, and lib for TabNav, SoundSystem, LoadingScreen, ContactBadge, StickyNoteCTA, components/sections, lib/data, ronin, parchment, crimson, and kanji; resolve production matches.
- [ ] Compare modified old files against the locked content model before deletion so no supported fact is lost; do not preserve stale contacts or percentages.
- [ ] Delete retired code and public/resume.pdf after confirming no link references it. Rerun validation, typecheck, lint, and build.

### Task 9: Final Verification and Handoff

**Files:** Create scripts/check-links.mjs; modify only files needed to fix verified defects.

- [ ] Run npm run validate:content, npm run typecheck, npm run lint, and npm run build; record route and first-load sizes. Investigate non-interactive routes over 250 kB first-load JS or interactive routes over 450 kB.
- [ ] Start the production build, check all routes, sitemap, robots, Open Graph image, CV download, and custom 404; stop only the verification server.
- [ ] Check internal and selected external links; report external blocks for manual confirmation.
- [ ] Scan production source and extracted CV text for excluded private details, IELTS, stale contacts, manas.dev, skill levels, and placeholder markers; expected result is no matches.
- [ ] Browser-check responsive layouts, keyboard navigation, focus return, filters, diagram and chart equivalents, constellation, RL controls, terminal, reduced motion, Canvas pausing, and console errors.
- [ ] Rerun npm audit --omit=dev and report without changing dependencies. Deployment remains blocked pending the Next.js upgrade decision and production domain for NEXT_PUBLIC_SITE_URL.
- [ ] Hand off with completed routes/features, verification results, bundle observations, omissions, leftover assets, audit status, and remaining deployment decisions. Do not commit, push, or deploy without explicit instruction.
