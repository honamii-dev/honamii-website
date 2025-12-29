# Design Guidelines

## Color Palette

The design system relies on a strict monochromatic scale with a single accent color.

### Primary Accent
- **Turquoise**: `#008e9b`
  - Used for: Primary buttons, active states, links, and key visual accents.
  - Tailwind Class: `turquoise-500`

### Neutrals
- **White**: `#fcfcfc` (Backgrounds, Cards)
- **Grey**: 
  - Light: `#f5f5f5` (Secondary backgrounds)
  - Medium: `#d4d4d4` (Borders, inactive text)
  - Dark: `#262626` (Headings in dark mode, dark cards)
- **Black**: `#171717` (Primary text, Solid backgrounds)

## Typography

### Font Family
- **Primary**: `Google Sans` (Local)
- **Fallback**: `Inter`, `sans-serif`

*Note: Ensure "Google Sans" is installed locally for the best experience.*

## Dark Mode Strategy
- Backgrounds flip from White (`#fcfcfc`) to Black (`#171717`).
- Text flips from Black (`#171717`) to White (`#fcfcfc`).
- Turquoise (`#008e9b`) remains the primary accent in both modes, ensuring high contrast and visibility.
