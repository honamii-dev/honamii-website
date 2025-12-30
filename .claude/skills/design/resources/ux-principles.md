# UX Principles

## Core Laws of UX

### 1. Jakob's Law
Users spend most of their time on OTHER sites. They expect your site to work the same way.
- Use familiar patterns (navigation, forms, buttons)
- Don't reinvent standard interactions
- Consistency reduces cognitive load

### 2. Fitts's Law
The time to reach a target depends on distance and size.
- Make clickable areas large enough (min 44x44px touch targets)
- Place important actions within easy reach
- Group related actions together

### 3. Hick's Law
Decision time increases with the number of choices.
- Limit options (7±2 rule)
- Break complex tasks into steps
- Use progressive disclosure

### 4. Miller's Law
Average person can hold 7±2 items in working memory.
- Chunk information into digestible groups
- Use clear section headings
- Don't overwhelm with options

### 5. Law of Proximity
Objects near each other are perceived as related.
- Group related elements visually
- Use whitespace to separate unrelated items
- Align labels with their inputs

### 6. Law of Common Region
Elements within a boundary are perceived as a group.
- Use cards to group related content
- Clear visual containers
- Consistent padding within regions

---

## Interaction Principles

### Feedback
Every action needs a response.
- Button states: default, hover, active, disabled
- Loading indicators for async operations
- Success/error messages after form submission
- Micro-animations for state changes

### Affordance
Elements should suggest how to use them.
- Buttons look clickable (shadow, color)
- Links are underlined or colored
- Inputs have visible borders
- Drag handles look draggable

### Mapping
Controls should relate to their effect.
- Scrollbar position maps to content position
- Toggle position maps to on/off state
- Slider position maps to value

### Constraints
Prevent errors before they happen.
- Disable invalid options
- Use appropriate input types (email, tel, number)
- Show character limits
- Validate in real-time when possible

---

## Visual Hierarchy

### Size
Larger = more important

### Color
High contrast = attention
Accent color = action items

### Position
Top-left (LTR) gets seen first
Above the fold = priority content

### Whitespace
More space around = more importance
Breathing room = elegance

### Typography
Bold = emphasis
Larger font = headings
Consistent scale = harmony

---

## Responsive Design

### Mobile-First
1. Design for smallest screen first
2. Add complexity as space allows
3. Touch-friendly by default

### Breakpoints (Tailwind)
- `sm`: 640px (large phones)
- `md`: 768px (tablets)
- `lg`: 1024px (laptops)
- `xl`: 1280px (desktops)
- `2xl`: 1536px (large screens)

### Touch Considerations
- 44x44px minimum touch targets
- Adequate spacing between tappable elements
- No hover-only interactions
- Consider thumb zones on mobile

---

## Accessibility (a11y)

### WCAG 2.1 Essentials

**Perceivable**
- Text alternatives for images (alt text)
- Captions for video
- Color contrast 4.5:1 (text), 3:1 (large text)
- Don't rely on color alone

**Operable**
- Full keyboard navigation
- Skip links for main content
- No keyboard traps
- Sufficient time for tasks

**Understandable**
- Clear, simple language
- Consistent navigation
- Error identification and suggestions
- Labels on form inputs

**Robust**
- Valid HTML
- ARIA attributes where needed
- Works with assistive technologies

### Quick Wins
```tsx
// Always include alt text
<img alt="Description of image" />

// Use semantic HTML
<button> not <div onClick>
<nav> for navigation
<main> for main content
<article> for standalone content

// Associate labels with inputs
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// Add aria-labels for icon buttons
<button aria-label="Close menu">
  <XIcon />
</button>
```
