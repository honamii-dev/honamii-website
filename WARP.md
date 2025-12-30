# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development commands

- Install dependencies (required before anything else):
  - `npm install`
- Run the local dev server (Vite):
  - `npm run dev`
  - Serves on port 3000 as configured in `vite.config.ts`.
- Build the production bundle:
  - `npm run build`
- Preview the production build locally:
  - `npm run preview`

### Environment configuration

- A `GEMINI_API_KEY` is expected in a local env file and is exposed to the client bundle via Vite's `define` in `vite.config.ts`.
  - Create `.env.local` in the project root and set `GEMINI_API_KEY` there.
  - Vite maps this value to `process.env.API_KEY` and `process.env.GEMINI_API_KEY` at build time.
- The Vite config also defines an alias `@` that points to the project root; imports can use `@/...` instead of long relative paths.

### Testing and linting

- There are currently **no** test or lint commands defined in `package.json` and no testing configuration files in the repo.
- If you introduce a test or lint tool, add corresponding npm scripts (for example, `test`, `lint`) and update this WARP file so future agents know how to run them.

## Architecture and structure

### Overall app structure

- This is a single-page React + TypeScript portfolio site built with Vite.
- Entry points:
  - `index.html` defines the root DOM node (`#root`), Tailwind CSS configuration (via CDN script), custom keyframes/animations, and an `importmap` for React-related ESM imports.
  - `index.tsx` creates the React root and renders `<App />` inside `React.StrictMode`.
  - `App.tsx` composes the main layout: a fixed/sidebar navigation plus a vertically stacked set of content sections.

### Main React composition

- `App.tsx` manages a single piece of UI state: `mobileMenuOpen` to control the sidebar on small screens.
- It renders the following top-level sections in order:
  - `Sidebar` — left-aligned navigation and artist info, including a mobile toggle/overlay.
  - `Hero` — headline, description, CTA, and a primary visual showcase.
  - `FeaturedWork` — featured projects and gallery grid.
  - `Services` — service offering cards.
  - `Pricing` — commission pricing card and supporting details.
  - `Testimonials` — horizontally scrolling testimonial cards.
  - `FAQ` — accordion-based FAQ section.
  - `Contact` — final CTA and social/contact links.
- Each section is a presentational component under `components/` with minimal or no shared state; cross-section coordination is primarily via hash anchors (`#home`, `#work`, etc.) and the sidebar nav.

### Styling and animation

- Styling relies heavily on Tailwind utility classes configured in `index.html`:
  - Custom color palette including a `turquoise` scale and `neutral` shades.
  - Extended animations and keyframes such as `fade-in-up` and `marquee`.
  - A custom timing function `ease-luxury` used across components for consistent motion.
- `design-guidelines.md` documents the intended visual system (color palette, typography, dark mode strategy) and should be treated as the source of truth for design decisions.

### Reveal animation system

- `components/Reveal.tsx` implements a reusable scroll-reveal wrapper using the `IntersectionObserver` API:
  - Accepts `children`, optional `width` (defaults to `fit-content`), optional `delay` (ms), and `className`.
  - Observes its root element and, once a threshold of visibility is met, toggles a boolean `isVisible` state and disconnects the observer (one-time reveal).
  - Applies `reveal-hidden` vs `reveal-visible` classes, which are globally defined in `index.html` to control opacity/translate animations and transitions.
- Several content components (`Hero`, `FeaturedWork`, `Services`, etc.) wrap subtrees in `Reveal` to orchestrate staggered entrance animations via the `delay` prop.

### Content and layout components

- `Sidebar.tsx`
  - Receives `mobileMenuOpen` and `setMobileMenuOpen` from `App`.
  - Renders a mobile hamburger/X toggle, an overlay backdrop, and a left sidebar whose visibility/transform varies by viewport (off-canvas on mobile, sticky on desktop).
  - Navigation links target section IDs and close the mobile menu on click.
- `Hero.tsx`
  - Two-column layout (copy + primary visual) with multiple `Reveal` wrappers for staggered content entrance.
  - Uses locally hosted portfolio images under `/portfolio-images/...` and lucide-react icons.
- `FeaturedWork.tsx`
  - Contains both large project feature blocks and a bento-style gallery that reuses a small set of portfolio images in different compositions.
- `Services.tsx`
  - Purely data-driven: `SERVICES_DATA` describes cards; the component maps over them to render Tailwind-styled service tiles.
- `Pricing.tsx`
  - Presents a primary commission offering, pricing details, and key terms; includes Discord CTA and a TOS button (no TOS modal/route yet).
- `Testimonials.tsx`
  - Maintains a `ref` to a horizontally scrollable container and scrolls it left/right by one card-width on button clicks.
- `FAQ.tsx`
  - Holds local state `openIndex` to track which FAQ item is expanded; renders an accessible accordion.
- `Contact.tsx`
  - Final CTA section with primary Discord contact and placeholder social links; renders the current year dynamically.

### Supporting files

- `tsconfig.json`
  - Configures a modern ESM + React setup (`target` ES2022, `module` ESNext, JSX `react-jsx`, `moduleResolution` `bundler`).
  - Defines the `@/*` path alias used in Vite as well.
- `metadata.json`
  - Describes the app for the external host (name, description, frame permissions). If you rely on deployment tooling that reads this file, keep its structure intact.

## Agent-specific notes

- There are no CLAUDE, Cursor, or Copilot instruction files in this repo; this WARP file is the primary agent guidance.
- When adding significant tooling (tests, linting, routing, data fetching), prefer creating new modules under clear directories (for example, a `tests/` or `hooks/` folder) rather than overloading the existing presentational components, and update this document accordingly.
