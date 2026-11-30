# CLAUDE.md

Project: **TSEMI Chips and Technologies Private Limited** — Next.js 16 website showcasing ESP32 wireless semiconductors, IoT modules, and dev boards (similar to Espressif products). Uses Tailwind CSS v4 with Radix UI primitives for accessible components.

---

## Quick Start
```bash
npm run dev       # Dev server (port 3000)
npm run build     # Production build
npm start         # Run production
npm run typecheck # TypeScript check
```

---

## Architecture Overview

### Core Structure
- **Pages**: `src/app/**/page.tsx` (App Router, dynamic `[slug]` for sections)
- **Components**: Reusable React in `src/components/`
- **Data**: Sections defined in `src/content/navigation.ts` (single source of truth)
- **Styling**: Tailwind v4 + custom CSS variables in `tokens.css`

### Key Components
| File | Purpose |
|------|---------|
| `components/header.tsx` | Mega-menu nav (desktop), drawer (mobile) via Radix UI |
| `components/hero-carousel.tsx` | Animated hero carousel with controls |
| `content/navigation.ts` | Data-driven section configuration |

### Page Pattern (`[slug]/page.tsx`)
1. Fetch section data from `navigation.ts`
2. Render heading + description
3. Map `groups` to display link cards

---

## Tech Stack & Versions

| Tool | Version | Notes |
|------|---------|-------|
| Next.js | 16.0.0 | App Router, server components, static generation |
| React | 19.2.0 | Latest stable |
| Tailwind CSS | 4.1.0 | New `@import` syntax |
| TypeScript | 5.8.0 | Full type coverage |
| Framer Motion | 12.0.0 | Carousel/menu animations |
| Radix UI | v1.1+ | Dialog, NavigationMenu primitives |

---

## Navigation Data Pattern (`navigation.ts`)

```ts
type Section = {
  slug: string
  title: string
  description: string
  groups: Array<{
    title: string
    links: Array<{ title: string; href: string }>
  }>
}
```

All sections (Hardware, Software, Solutions, Developers, Company) follow this schema. Static params enabled via `generateStaticParams()` for pre-rendered pages.

---

## Responsive Behavior

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Desktop | > 1023px | Full mega-menu visible |
| Tablet | 740-1023px | Hero/hero grid = 1 col, cards: 2 per row |
| Mobile | ≤ 740px | Hero = 1 col, cards: 1 per row |

---

## Design Tokens (`tokens.css`)

```css
--primary: #00665F           /* Brand green */
--card: #FFFFFF
--background: #F5F8F7
--font-body: "Instrument Sans", Arial, sans-serif
--font-data: "IBM Plex Mono", Consolas, monospace
```

---

## Accessibility & Best Practices

- Framer Motion `useReducedMotion()` for motion-sensitive users
- Radix UI provides accessible dialog/menu primitives out-of-the-box
- Semantic HTML with proper ARIA where needed
- Mobile-first responsive design
- Loading states and error boundaries on data-fetching components

---

## Git Workflow

```bash
# Branch from main
git checkout main
git pull --rebase
git checkout -b feature-name

# Commit (conventional commits)
git commit -m "feat: add new hardware resources"

# Create PR
git push origin feature-name
```

---

## Notes on Implementation Details

- Tailwind v4 uses `@import "tailwindcss"` instead of plugin require
- All SVGs include viewBox for scalability
- Section pages use Next.js `generateMetadata` for dynamic titles
- Static generation via `getStaticPaths` ensures fast initial loads
