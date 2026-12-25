# Portfolio — Manas Sharma

Personal research and engineering portfolio of **Manas Sharma**, an MSc Data and Computational Science researcher at University College Dublin (UCD). Built as a dark-first, lab-styled interactive site around clearly documented claims: research, projects, achievements, and contact.

## Highlights

- **Research console & interactive terminal** — type `help` for commands such as `simulate astra`, `bench cuda`, `projects`, `publications`, `achievements`, `theme`, `sound`, `fortune`, and `sudo hire manas`.
- **Safe RL playground** — a tabular Q-learning grid world with paintable obstacles (mouse or keyboard: arrow keys plus Space/Enter), a safety-shield toggle with intervention counter, learned policy arrows, and a Train 100 burst mode.
- **Engineering notes** — short `/notes` write-ups that unpack one documented detail per project and end with an explicit "what this note does not claim" list.
- **Outbound proof links** — featured project repositories and the WOCC publication DOI link straight to their public source.
- **Architecture explorer** — an interactive node graph of the TRUST-RL++ pipeline with a step-by-step **Run trace** walkthrough.
- **Lab controls** — Brass / Phosphor / Blueprint accent themes, a live Dublin clock, and opt-in Web Audio micro-sound effects (muted by default, zero audio assets).
- **Atmosphere** — a global neural-brain background with subtle pointer parallax and a ruled-paper spotlight, both disabled for touch input and `prefers-reduced-motion`.
- **Content integrity** — every claim lives in `lib/content/*.ts` and is checked by `npm run validate:content` (banned stale facts, placeholders, unresolved links, duplicate slugs).

## Stack

- **Framework**: Next.js 16 (App Router) with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with CSS custom-property theme tokens
- **UI**: `@xyflow/react` (architecture graph), `lucide-react` icons, `cmdk` + Radix Dialog (command palette), Recharts
- **Content**: typed TypeScript data modules in `lib/content/` + `scripts/validate-content.mjs`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Validate content, then build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run validate:content` | Validate all content modules and slugs |

### Production build

`npm run build` requires the site URL. Either set the environment variable or allow localhost during a local build:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
# or, for a local check only:
ALLOW_LOCAL_SITE_URL=1 npm run build
npm run start
```

## Project structure

```
app/                    Next.js App Router pages, OG image route, sitemap, robots
  about/ research/ projects/ projects/[slug]/ notes/ notes/[slug]/ achievements/ contact/
components/
  home/                 LabAtmosphere, NeuralBrainBackground, ResearchConsole
  interactive/          Terminal, RlPlayground, ArchitectureExplorer, ResearchExplorer,
                        CudaBenchmarkExplorer, constellations, command palette, case-study graph
  layout/               SiteHeader, SiteFooter, LabControls (theme switcher + DublinClock)
  seo/                  JsonLd
lib/
  content/              Typed content data: profile, projects, publications, notes,
                        achievements, skills, certificates (validated by scripts/validate-content.mjs)
  lab-theme.ts          Accent theme persistence (Brass / Phosphor / Blueprint)
  lab-sound.ts          Opt-in Web Audio synthesizer (click, key, chime, toggle, shield)
  constellation.ts      Shared graph layout helpers
  site.ts, structured-data.ts
public/                 Manas_Sharma_CV.pdf
scripts/                validate-content.mjs, cv-source.md
```

## Editing content

All site content is data, not markup. Update the relevant file under `lib/content/`, then run:

```bash
npm run validate:content
```

The validator checks required fields, duplicate slugs, unresolved related links, stale facts, and placeholder text before the build is allowed to proceed.

## Notes

- Sound effects are off by default and toggled from the footer or the terminal (`sound on|off`).
- Theme preference and sound preference are stored in `localStorage`.
- Motion respects `prefers-reduced-motion`; parallax and spotlight follow the pointer only on fine-pointer devices.