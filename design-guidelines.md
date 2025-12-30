# Design Guidelines

## Color Palette

The design system relies on a strict monochromatic scale with a single accent color.

### Primary Accent
| Color | Hex | Usage |
|-------|-----|-------|
| **Accent 500** | `#a550bb` | Primary buttons, active states, links, key visual accents |
| **Accent 400** | `#c266d9` | Lighter accents, gradients |
| **Accent 600** | `#8a42a0` | Hover states on primary buttons |

### Neutrals
| Color | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| White | `#fcfcfc` | `neutral-50` | Light mode backgrounds, cards |
| Light Grey | `#f5f5f5` | `neutral-100` | Secondary backgrounds, card backgrounds |
| Border Grey | `#e5e5e5` | `neutral-200` | Borders, dividers |
| Medium Grey | `#d4d4d4` | `neutral-300` | Inactive text, subtle borders |
| Muted Text | `#a3a3a3` | `neutral-400` | Placeholder text, captions |
| Secondary Text | `#737373` | `neutral-500` | Secondary text, descriptions |
| Dark Grey | `#262626` | `neutral-800` | Dark mode cards, headings |
| Black | `#171717` | `neutral-900` | Primary text, dark mode backgrounds |

---

## Typography

### Font Family
- **Primary**: `Google Sans` (Local)
- **Fallback**: `Inter`, `sans-serif`

### Font Sizes
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| Hero H1 | `text-4xl lg:text-5xl xl:text-6xl` | `font-semibold` | `leading-[1.1]` |
| Section H2 | `text-4xl lg:text-5xl` | `font-semibold` | `leading-[1.1]` |
| Card Title | `text-xl lg:text-2xl` | `font-bold` | Default |
| Body Text | `text-lg` | `font-normal` | `leading-relaxed` |
| Small/Caption | `text-sm` | `font-medium` | Default |
| Tags/Labels | `text-xs` | `font-semibold` | Default |

---

## Dark Mode Strategy

| Element | Light Mode | Dark Mode |
|---------|------------|-----------|
| Background | `neutral-50` (#fcfcfc) | `neutral-900` (#171717) |
| Cards | `neutral-100` (#f5f5f5) | `neutral-800` (#262626) |
| Primary Text | `neutral-900` (#171717) | `neutral-50` (#fcfcfc) |
| Secondary Text | `neutral-500` (#737373) | `neutral-400` (#a3a3a3) |
| Borders | `neutral-200` (#e5e5e5) | `neutral-800` (#262626) |
| Accent | `accent-500` (unchanged) | `accent-500` (unchanged) |

---

## Spacing System

### Section Spacing
- **Vertical padding**: `py-20 lg:py-24`
- **Horizontal padding**: `px-6 lg:px-8 xl:px-12`
- **Section separator**: `border-t border-neutral-200 dark:border-neutral-800`

### Component Spacing
| Element | Spacing |
|---------|---------|
| Section title to content | `mb-12` |
| Card padding | `p-6` or `p-8` |
| Grid gaps | `gap-4` (bento), `gap-6` (gallery) |
| Button padding | `px-8 py-4` (large), `px-6 py-3` (medium), `px-4 py-2` (small) |
| Tag padding | `px-4 py-2` |

---

## Border Radius

| Element | Radius |
|---------|--------|
| Cards | `rounded-3xl` (24px) |
| Buttons | `rounded-full` |
| Tags/Badges | `rounded-full` |
| Images | `rounded-2xl` (16px) or `rounded-3xl` |
| Icons containers | `rounded-xl` (12px) or `rounded-2xl` |

---

## Component Patterns

### Cards
```tsx
// Standard Card
className="bg-neutral-100 dark:bg-neutral-800 rounded-3xl p-6 lg:p-8"

// With hover effect
whileHover={{ scale: 1.01 }}
transition={{ duration: 0.3 }}
```

### Buttons

#### Primary Button (CTA)
```tsx
className="inline-flex items-center gap-3 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white font-medium rounded-full transition-all duration-300 shadow-xl shadow-accent-500/25"
```

#### Secondary Button
```tsx
className="inline-flex items-center gap-2 px-6 py-4 bg-transparent border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 font-medium rounded-full transition-all duration-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
```

### Tags
```tsx
className="px-4 py-2 bg-neutral-200 dark:bg-neutral-700 rounded-full text-neutral-700 dark:text-neutral-300 text-sm font-medium"
```

### Section Headers
```tsx
// With accent subheading
<div className="flex items-center gap-2 text-accent-500 mb-4">
  <Icon size={18} />
  <span className="text-sm font-semibold">Label</span>
</div>
```

---

## Layout Patterns

### Section Structure
```tsx
<section className="py-20 lg:py-24 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-12">
  <div className="px-6 lg:px-8 xl:px-12">
    {/* Content */}
  </div>
</section>
```

### Bento Grid
```tsx
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4" style={{ gridTemplateRows: 'repeat(2, minmax(180px, auto))' }}>
  {/* Large card: col-span-2 row-span-2 */}
  {/* Standard card: col-span-1 or col-span-2 */}
</div>
```

### Two-Column Layout
```tsx
<div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
  <div className="lg:col-span-5">/* Left content */</div>
  <div className="lg:col-span-7">/* Right content */</div>
</div>
```

### Gallery Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {/* Image cards with aspect-[4/3] */}
</div>
```

---

## Animation Patterns

### Reveal Animation (scroll-triggered)
```tsx
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.5 }}
```

### Hover Animations
```tsx
// Card lift
whileHover={{ scale: 1.01 }}
transition={{ duration: 0.3 }}

// Button scale
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}

// Link slide
whileHover={{ x: 5 }}
// or
whileHover={{ y: -2 }}
```

### Staggered Animations
```tsx
transition={{ duration: 0.5, delay: index * 0.1 }}
```

---

## Interactive States

### Links
```tsx
className="text-neutral-500 dark:text-neutral-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors"
```

### Focus States
```tsx
className="focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
```

---

## Shadows & Effects

### Button Shadows
```tsx
// Primary button glow
shadow-xl shadow-accent-500/25

// Card shadow
shadow-sm
shadow-2xl (hero image)
```

### Gradients
```tsx
// Image overlay
bg-gradient-to-t from-black/60 to-transparent

// Dark gradient overlay
bg-gradient-to-t from-black/80 via-black/20 to-transparent
```

---

## Custom Cursor

The site features a custom cursor on hover-capable devices:
- **Dot**: 8px white circle, grows to 12px on hover
- **Ring**: 40px border ring, grows to 60px on hover with accent color
- **Blend mode**: `mix-blend-difference`

Default cursor is hidden on desktop via:
```css
@media (hover: hover) {
  *, *::before, *::after {
    cursor: none !important;
  }
}
```

---

## Responsive Breakpoints

Following Tailwind defaults:
| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| `sm` | 640px | Small tablets |
| `md` | 768px | Tablets |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |

### Mobile-First Approach
- Default styles target mobile
- Progressive enhancement with `md:`, `lg:`, `xl:` prefixes
- Sidebar: Hidden on mobile, sticky on `lg:`
- Grid columns: 1-2 on mobile, 4 on desktop

---

## File Structure Reference

```
components/
├── Hero.tsx          # Landing section
├── FeaturedWork.tsx  # Portfolio gallery (2-col grid)
├── Services.tsx      # Bento grid expertise section
├── Pricing.tsx       # Commission rates
├── Contact.tsx       # Discord CTA + footer
├── Sidebar.tsx       # Navigation
├── Lightbox.tsx      # Image viewer modal
├── CustomCursor.tsx  # Custom cursor
├── MagneticButton.tsx # Hover effect button
├── Reveal.tsx        # Scroll animation wrapper
├── ThemeToggle.tsx   # Dark mode switch
└── PageTransition.tsx # Page animations
```
