# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Purpose

**Honamii Portfolio Website** - A modern, responsive portfolio website built with React 19 and Vite. Features a clean monochromatic design with purple accents, smooth animations, and dark mode support.

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.x | UI Framework |
| Vite | 6.x | Build tool & dev server |
| TypeScript | 5.8.x | Type safety |
| Tailwind CSS | 4.x | Utility-first styling |
| Framer Motion | 12.x | Animations & transitions |
| Lucide React | 0.562.x | Icon library |

## Build/Dev Commands

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run preview  # Preview production build
```

## Project Structure

```
├── App.tsx                 # Main application with sidebar layout
├── index.tsx               # Entry point
├── index.html              # HTML template
├── components/
│   ├── Sidebar.tsx         # Navigation sidebar with brand + theme toggle
│   ├── Hero.tsx            # Hero section with video
│   ├── VideoShowcase.tsx   # Video showcase section
│   ├── FeaturedWork.tsx    # Gallery grid with categories
│   ├── Lightbox.tsx        # Full-screen image viewer
│   ├── Services.tsx        # Services offered
│   ├── Pricing.tsx         # Interactive price calculator
│   ├── Testimonials.tsx    # Client testimonials carousel
│   ├── FAQ.tsx             # Accordion FAQ
│   ├── Contact.tsx         # Contact CTA + social links
│   ├── Reveal.tsx          # Scroll animation wrapper
│   └── MagneticButton.tsx  # Magnetic hover effect button
├── styles/
│   └── globals.css         # Tailwind imports + custom styles
├── public/
│   └── compressedImages/   # Optimized images and videos
└── .claude/                # Claude Code configuration
```

---

## Design System

**CRITICAL: All UI work must adhere to the design guidelines below. Consistency is paramount.**

### Color Palette

The design uses a **strict monochromatic scale** with a single accent color.

#### Primary Accent
| Color | Hex | Usage |
|-------|-----|-------|
| **Purple** | `#a550bb` | Primary buttons, active states, links, key visual accents |

Tailwind class: `accent-500` or custom `text-[#a550bb]`, `bg-[#a550bb]`

#### Neutrals
| Color | Hex | Usage |
|-------|-----|-------|
| White | `#fcfcfc` | Backgrounds, cards |
| Light Grey | `#f5f5f5` | Secondary backgrounds |
| Medium Grey | `#d4d4d4` | Borders, inactive text |
| Dark Grey | `#262626` | Headings (dark mode), dark cards |
| Black | `#171717` | Primary text, solid backgrounds |

#### Tailwind Mappings
```
neutral-50   → #fcfcfc (White)
neutral-100  → #f5f5f5 (Light Grey)
neutral-300  → #d4d4d4 (Medium Grey)
neutral-800  → #262626 (Dark Grey)
neutral-900  → #171717 (Black)
```

### Typography

| Property | Value |
|----------|-------|
| **Primary Font** | `Google Sans` (local) |
| **Fallback** | `Inter`, `sans-serif` |

Font must be installed locally for best experience.

### Dark Mode Strategy

| Element | Light Mode | Dark Mode |
|---------|------------|-----------|
| Background | `#fcfcfc` (white) | `#171717` (black) |
| Text | `#171717` (black) | `#fcfcfc` (white) |
| Accent | `#a550bb` (purple) | `#a550bb` (unchanged) |

The purple accent remains constant across both modes for brand consistency.

### Design Principles

1. **Monochromatic First**: Only use the defined color palette. No additional colors without explicit approval.
2. **Whitespace**: Generous spacing for breathing room. Don't crowd elements.
3. **Hierarchy**: Use size and weight (not color) to establish visual hierarchy within neutrals.
4. **Accent Sparingly**: Purple draws attention—use it intentionally for CTAs and key interactions.
5. **Consistency**: Same spacing, same border-radius, same shadows throughout.

---

## Section Layout Rules

**CRITICAL: All sections MUST follow these consistent layout rules to prevent layout issues.**

### Layout Structure

The app uses a sidebar + main content flex layout:
- **Sidebar**: Fixed 256px (w-64) width on desktop, hidden on mobile
- **Main Content**: `flex-1 min-w-0` fills remaining space, max-width 1800px on 3xl screens

### Section Pattern

Every section component MUST follow this exact pattern:

```tsx
<section className="py-20 lg:py-24 border-t border-neutral-200 dark:border-neutral-800">
  <div className="px-6 lg:px-8 xl:px-12 3xl:px-16">
    {/* Content here */}
  </div>
</section>
```

### Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |
| `2xl` | 1536px | Wide screens |
| `3xl` | 2560px | 2K displays |

### Key Rules

| Rule | Value | Reason |
|------|-------|--------|
| **Section padding** | `py-20 lg:py-24` | Consistent vertical rhythm |
| **Container padding** | `px-6 lg:px-8 xl:px-12 3xl:px-16` | Edge breathing room |
| **NO max-width centering** | Avoid `max-w-* mx-auto` | Prevents layout gaps |
| **Grid system** | `grid-cols-12` for complex layouts | Flexible column layouts |

### Special Cases

- **Hero**: Add `min-h-screen flex items-center` for full-height
- **Contact**: Can use `max-w-5xl mx-auto` for form content only (not section wrapper)
- **Testimonials**: Has `overflow-hidden` for carousel

### DO NOT

- Use `max-w-7xl mx-auto` on section inner containers (creates gaps)
- Add variable sidebar widths (breaks layout consistency)
- Use different padding scales across sections
- Use Framer Motion `motion.div` with opacity animations when CSS hover is needed (conflicts)

---

## Code Style

### React Components

- Functional components only
- Use TypeScript for all components
- Props should be typed with `type` (not `interface` for data)
- Keep components focused and single-purpose

### Tailwind CSS

- Use Tailwind utility classes for styling
- Prefer semantic class groupings (layout → spacing → typography → colors)
- Use custom values sparingly with `[#hex]` notation
- Dark mode: Use `dark:` variants
- Use `group` and `group-hover:` for parent-child hover effects

### File Naming

- Components: `PascalCase.tsx` (e.g., `FeaturedWork.tsx`)
- Utilities: `camelCase.ts`
- Types: Co-locate with components or in `types/` directory

---

## Animation Patterns

### Reveal Animation
Use the `Reveal` component for scroll-triggered fade-in animations:
```tsx
<Reveal delay={100}>
  <h2>Content</h2>
</Reveal>
```

### Hover Effects
For CSS-based hover effects (opacity, transform), use regular `div` instead of `motion.div` to avoid conflicts with Framer Motion's animation overrides.

### MagneticButton
Use for CTAs that need magnetic hover effect:
```tsx
<MagneticButton as="a" href="..." className="...">
  Button Text
</MagneticButton>
```

---

## Quick Reference

**When adding new UI elements:**
1. Use existing components as patterns
2. Maintain consistent spacing (Tailwind's spacing scale)
3. Test in both light and dark modes
4. Ensure responsive behavior (mobile-first, check md: and 3xl: breakpoints)
5. Use `group-hover:` for hover-to-reveal patterns

**Preferred patterns:**
- `useState` for local component state
- Props drilling for shallow hierarchies
- Lucide icons for all iconography
- Tailwind for all styling (no CSS files except globals.css)
- CSS hover for simple show/hide, Framer Motion for complex animations
