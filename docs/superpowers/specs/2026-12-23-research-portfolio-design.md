# Manas Sharma Research Portfolio Design

Date: 2026-12-23
Status: Approved design, pending user review of this written spec

## Goal

Rebuild the existing single-route portfolio as a premium, dark-first personal research laboratory for Manas Sharma. The site must balance research depth and deployed engineering for research supervisors, research-internship reviewers, and graduate ML/AI hiring managers.

The finished site should communicate three things:

1. Serious research interests and academic depth.
2. Ability to engineer and deploy technically sophisticated systems.
3. Curiosity and creativity beyond conventional software development.

## Locked Decisions

- The master brief and both supplied CVs are complementary and treated as true.
- Public contact details come from the UCD resume: manassharma8114@gmail.com, linkedin.com/in/manas-sharma-516539407, and github.com/Manas8114.
- Download CV links to a newly generated sanitized public CV.
- The audience balance is equal parts research and industry.
- The existing ronin-scrapbook identity is fully replaced.
- No production domain is confirmed yet. The base URL is configurable and must not claim manas.dev.
- Delivery is phased and completed in this session after spec and implementation-plan approval.
- Six featured projects receive full case studies; selected older projects appear in a compact verified archive.
- The stack is hybrid: add cmdk, Radix Dialog, React Flow, and Recharts; do not add Three.js, GSAP, Lenis, Zod, or shadcn/ui.
- No commit, push, or deployment occurs without explicit user instruction.

## Architecture and Stack

Keep Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion, and Lucide React.

Add only:

- cmdk and Radix Dialog for the accessible Ctrl/Cmd+K command palette.
- @xyflow/react for architecture explorers.
- recharts for the CUDA benchmark explorer.

Do not add Three.js or React Three Fiber, GSAP, Lenis, Zod, or shadcn/ui. The hero uses a lightweight Canvas particle/neural field, Motion and CSS handle transitions, and scrolling remains native.

Pages are mostly server-rendered. Interactive features are isolated client components. React Flow loads only where an architecture explorer is used, Recharts only in the CUDA explorer, and cmdk/Radix only with the command palette. The RL playground, terminal, and constellations are also lazy-loaded where practical.

Routes:

- `/` homepage
- `/about`
- `/research`
- `/projects`
- `/projects/[slug]`
- `/achievements`
- `/contact`
- Custom 404
- Sitemap, robots file, favicon, and Open Graph metadata

The canonical base URL comes from `NEXT_PUBLIC_SITE_URL`, with a local-development fallback. The real production domain must be configured before deployment so metadata, Open Graph, robots, and sitemap URLs are correct.

## Content Model and Authenticity

Replace the single large `lib/data.ts` with typed, structured content modules for profile, publications, projects, achievements, skills, and certificates. Entries carry the fields needed for routing, metadata, accessibility text, and source status. Content validation runs during development/build checks without shipping a schema-validation library to the client.

Rules:

- Do not invent employment, publications, results, awards, certificates, testimonials, repositories, demos, links, or proficiency.
- Remove all skill proficiency percentages.
- Exclude phone number, registration number, references, and IELTS from public pages and the downloadable CV.
- Omit missing abstracts, DOIs, paper links, repository links, and demo links instead of rendering dead placeholder controls.
- Show years, venues, statuses, metrics, baselines, units, and conditions only where supported by the brief or CVs.
- Preserve unrelated working-tree changes and keep edits scoped to the portfolio rebuild.

### Publications

1. Intent-Driven AI-Native Network Slicing for Rural Broadcasting over ATSC 3.0/B2X: A Reinforcement Learning Approach — WOCC 2026, oral, accepted.
2. Uncertainty-Aware Spatial Modeling of Electric Vehicle Adoption in India Using Bayesian and Machine Learning Techniques — ICETEA 2026, presented, Best Paper in Section, Paper ID 643.
3. Reevaluating CNN Filter Dimensions: Experimental Findings on CIFAR-10 and Fashion-MNIST for Modern Network Architectures — 7th ICICV 2026, oral, IEEE copyright pending.

### Featured Projects

- TRUST-RL++ — safe, explainable reinforcement learning for 6G network optimisation, using PPO/MAPPO, a three-tier CBF + Lyapunov + human-in-the-loop safety shield, SHAP/counterfactual/tree explanations, and a five-component trust score.
- BayesOpt-CUDA — GPU-accelerated Bayesian optimisation with a tiled 16x16 RBF covariance kernel documented at 3.26x over baseline PyTorch and FP16 mixed precision documented at 2.21x speed-up on RTX 5080 / Blackwell. Kernel-level and end-to-end claims must remain distinct and labelled with their documented conditions.
- ASTRA — O-RAN xApp for autonomous 5G RAN self-healing, documented as detect, classify, digital-twin simulate, and E2-heal in approximately 11.4 seconds against a 2-3 day manual NOC baseline. Includes Elastic Weight Consolidation and a Kubernetes-deployed CI/CD pipeline.
- CausalML-Prod — production causal-inference platform covering identification, ATE/IPW/DML estimation, refutation, and E-value sensitivity analysis, with Docker, Kubernetes, GitHub Actions, FastAPI, and a Streamlit DAG editor.
- Alpha Evolve v2.0 — privacy-first multi-agent healthcare-provider validator using LangGraph and LangChain; finalist project shipped with Docker and GitHub Actions CI.
- Hate-Speech Detection — end-to-end NLP pipeline using TF-IDF, SVM, and a DistilBERT fine-tune, documented at F1 = 0.85 on an internal benchmark during the Personifwy @ 1stop internship.

Selected older projects may appear in a compact archive only where their descriptions and repository links can be verified. They do not receive the same prominence as the six featured case studies.

### Achievements

- First Place — ITU Build-a-thon 4.0.
- First Place — IIT Delhi Build-a-thon 3.0.
- First Place — ITU Build-a-thon 5.0.
- Second Place — AI Agentic Battle.
- Best Paper in Section — ICETEA 2026.

Years and supporting details are shown only where supported.

## Visual Identity

Design tokens:

- Background: #08090D
- Surface: #10121A
- Primary: #6C8CFF
- Secondary: #A78BFA
- Cyan accent: #55D6E8
- Headings: Space Grotesk
- Body: Inter
- Technical details: JetBrains Mono

Use editorial typography, asymmetric bento layouts, generous negative space, and varied section rhythms. Aurora lighting and glass surfaces are restrained and support depth rather than decoration. Avoid generic template chrome, excessive neon or blur, stock imagery, fake metrics, and repeated identical cards.

Motion is concentrated in one orchestrated hero reveal and purposeful interaction feedback. Non-essential motion is removed under `prefers-reduced-motion`.

## Page Composition

### Homepage

A full-viewport hero presents the supplied headline, Dublin/UCD positioning, and four calls to action over a lightweight Canvas neural-particle field. Headline, copy, and links are real HTML. The canvas is decorative and aria-hidden, caps particle count and device-pixel ratio, pauses offscreen or in a hidden tab, and becomes static under reduced motion or constrained mobile conditions.

Below the hero, selected publications and the six featured projects receive comparable prominence. Research interests, documented achievements, a technology-constellation preview, and a contact close follow without burying the evidence.

### About

Academic timeline for the UCD MSc and SRM B.Tech, research narrative, research-interest constellation, experience, and selected certificates. No proficiency percentages or private CV details.

### Research

Searchable and filterable publication explorer by year, topic, venue, and methodology. Authorship, venue, and status are shown exactly as supported. Missing abstracts and paper links are omitted.

### Projects and Case Studies

Six featured projects lead, followed by the compact verified archive. Each case study follows a consistent structure: problem, approach, architecture, documented results, technology, and available evidence or links.

### Achievements and Contact

The achievement wall presents the confirmed competition and paper awards. The contact page uses the resume email and LinkedIn, GitHub, Dublin/UCD positioning, and the sanitized downloadable CV.

### Navigation

Persistent responsive header, visible keyboard focus, Ctrl/Cmd+K command palette, and ordinary links for every destination. No content depends on the palette, terminal, canvas, hover, or drag interaction.

## Interactive Features

### Phase 3a: Evidence-First Interactives

- Research explorer with search and filters.
- Command palette using cmdk and Radix Dialog, with combobox semantics, focus trapping, Escape handling, and focus return.
- React Flow architecture explorers for TRUST-RL++, ASTRA, and CausalML-Prod.
- Recharts CUDA benchmark explorer using only documented measurements, with baseline, units, hardware, and kernel-level versus end-to-end speed-up clearly distinguished.

### Phase 3b: Showcase Interactives

- Research-interest and technology constellations connecting topics, tools, publications, and projects without proficiency percentages.
- Illustrative reinforcement-learning grid-world showing agent actions, episode reward, exploration versus exploitation, and a learning curve.
- Terminal supporting help, about, research, projects, publications, skills, achievements, contact, github, linkedin, and clear.
- Achievement-wall polish.

### Fallbacks and Safeguards

- Every publication, project, architecture relationship, benchmark value, skill relationship, award, and contact destination is available as ordinary HTML text, links, lists, or data tables.
- Diagrams and charts include direct labels and non-visual equivalents; colour is never the only encoding.
- All controls are keyboard reachable and operable, focus remains visible, and dialogs return focus to their trigger.
- The terminal has a labelled input, does not trap keyboard focus, and announces output restrainedly.
- Constellations support keyboard and mobile interaction and do not hide related content behind hover.
- The RL playground is labelled illustrative, not research evidence.
- Benchmark charts contain no invented, interpolated, or undocumented comparison series.
- Each interactive ships only with its data model, keyboard path, non-visual equivalent, mobile layout, reduced-motion behaviour, lazy-loading boundary, and verification step. A feature that cannot meet those checks is simplified or deferred.

## SEO, Accessibility, and Performance

SEO, accessibility, and performance are Phase 1 acceptance criteria, not final retrofits.

- Semantic HTML, descriptive titles and descriptions, Open Graph metadata, sitemap, robots file, favicon, and custom 404.
- Configurable canonical base URL; no unverified domain claim.
- Keyboard navigation, visible focus, screen-reader equivalents, proper contrast, alt text where relevant, and reduced-motion support.
- Responsive desktop, tablet, and mobile layouts.
- Server rendering where useful, code splitting, lazy-loaded heavy interactives, optimised images, capped Canvas work, and per-route bundle review.
- No loading screen, custom cursor, sound effects, draggable cards, or tabbed single-route shell.

## Implementation Phases

### Phase 0: Content Lock

Reconcile the brief and both CVs into the typed source of truth. Confirm publications, featured and archive projects, achievements, contact details, and documented metrics. Exclude private details and unsupported claims.

### Phase 1: Foundation and Homepage

Install only cmdk, Radix Dialog, @xyflow/react, and recharts. Establish tokens, typography, routed navigation, responsive homepage, Canvas hero, SEO basics, accessibility rules, reduced-motion behaviour, and bundle boundaries.

### Phase 2: Core Routes and Evidence

Build about, research, projects, project case studies, achievements, contact, custom 404, sitemap, robots, favicon, and Open Graph metadata. Generate and link the sanitized public CV.

### Phase 3a: Evidence-First Interactives

Add the research explorer, command palette, architecture explorers, and CUDA benchmark explorer.

### Phase 3b: Showcase Interactives

Add constellations, RL grid-world, terminal, and achievement-wall polish.

### Phase 4: Verification Only

Run lint, type checking, and the production build. Inspect every route and link; test desktop, tablet, and mobile layouts; check keyboard navigation, focus return, screen-reader equivalents, reduced motion, console errors, loading performance, and bundle sizes. Scan production output for private CV details, unsupported claims, stale contact details, proficiency percentages, and placeholder leakage.

## Completion Criteria

The rebuild is complete only when:

- Every route renders and navigation and calls to action work.
- The sanitized CV downloads correctly and contains no excluded private details.
- Interactive features meet their accessibility, fallback, mobile, reduced-motion, and lazy-loading checks.
- Factual claims trace back to the brief or CVs.
- Lint, type checking, and the production build pass.
- No placeholder controls, stale claims, proficiency percentages, or private-data leakage remain in production output.
- The production domain still needs to be configured before deployment if it has not been supplied by then.
