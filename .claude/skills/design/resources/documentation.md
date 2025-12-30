# Documentation Standards

## When to Document

### Always Document
- Component public API (props)
- Complex business logic
- Non-obvious decisions ("why", not "what")
- Workarounds and hacks (with links to issues)

### Don't Document
- Self-explanatory code
- Implementation details that may change
- Obvious behavior

---

## Component Documentation

### JSDoc for Props
```tsx
type ButtonProps = {
  /** Visual style variant */
  variant: 'primary' | 'secondary' | 'ghost';

  /** Size preset affecting padding and font */
  size?: 'sm' | 'md' | 'lg';

  /** Disables interaction and applies muted styling */
  disabled?: boolean;

  /** Called when button is clicked (not called if disabled) */
  onClick: () => void;

  /** Button content */
  children: React.ReactNode;
};
```

### Component Header (Optional for Complex Components)
```tsx
/**
 * Primary action button with multiple style variants.
 *
 * @example
 * <Button variant="primary" onClick={handleSubmit}>
 *   Submit Form
 * </Button>
 *
 * @example
 * <Button variant="ghost" size="sm" disabled>
 *   Loading...
 * </Button>
 */
function Button({ variant, size = 'md', disabled, onClick, children }: ButtonProps) {
```

---

## Inline Comments

### Good Comments
Explain WHY, not WHAT.

```tsx
// ✅ Good: Explains reasoning
// Using fixed positioning to escape overflow:hidden on parent modal
<div className="fixed inset-0">

// ✅ Good: Documents workaround
// Safari doesn't support gap in flexbox, using margin instead
// TODO: Remove when Safari 14.1+ adoption is sufficient
<div className="flex [&>*+*]:ml-4">

// ✅ Good: Clarifies business rule
// Users get 3 free projects, then must upgrade
const canCreateProject = projectCount < 3 || isPremium;
```

### Bad Comments
```tsx
// ❌ Bad: Restates the code
// Set loading to true
setLoading(true);

// ❌ Bad: Obvious
// Map over items
items.map(item => ...)

// ❌ Bad: Outdated/misleading
// Returns user name (actually returns full user object now)
function getUser() { ... }
```

---

## File-Level Documentation

### When Useful
- Utility files with multiple exports
- Configuration files
- Complex modules

### Format
```tsx
/**
 * Animation utilities for consistent motion across the app.
 *
 * Uses Framer Motion under the hood. All durations follow
 * the design system timing tokens.
 *
 * @see https://www.framer.com/motion/
 * @see design-guidelines.md#animation
 */

export const fadeIn = { ... };
export const slideUp = { ... };
```

---

## README Documentation

### Component Library README (if applicable)
```markdown
# Components

## Button

Primary action component with multiple variants.

### Usage

\`\`\`tsx
import { Button } from '@/components/Button';

<Button variant="primary" onClick={handleClick}>
  Click Me
</Button>
\`\`\`

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | 'primary' \| 'secondary' \| 'ghost' | required | Visual style |
| size | 'sm' \| 'md' \| 'lg' | 'md' | Size preset |
| disabled | boolean | false | Disable interaction |
| onClick | () => void | required | Click handler |
```

---

## Decision Documentation

### Architecture Decision Records (ADR)
For significant decisions, create brief records.

```markdown
# ADR: Use Tailwind CSS for Styling

## Context
Need a styling solution for the portfolio site.

## Decision
Use Tailwind CSS utility classes.

## Rationale
- Fast development with utility classes
- No context switching to CSS files
- Built-in responsive design
- Small bundle with purging
- Consistent design tokens

## Consequences
- Learning curve for utility-first approach
- Long class strings in JSX
- Requires PostCSS setup
```

---

## Code as Documentation

### Self-Documenting Code
The best documentation is clear code.

```tsx
// ❌ Needs comment to explain
const x = u.p.filter(p => p.a && p.c < 10).length;

// ✅ Self-documenting
const activeAffordableProducts = user.products
  .filter(product => product.isActive && product.cost < MAX_AFFORDABLE_COST);
const affordableCount = activeAffordableProducts.length;
```

### Descriptive Names Over Comments
```tsx
// ❌ Comment needed
// Check if user can edit
if (user.role === 'admin' || user.id === post.authorId) { ... }

// ✅ Self-documenting
const isAdmin = user.role === 'admin';
const isAuthor = user.id === post.authorId;
const canEdit = isAdmin || isAuthor;

if (canEdit) { ... }
```
