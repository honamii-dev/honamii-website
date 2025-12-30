# Design Skill

A skill for creating exceptional user experiences with clean, maintainable code.

## When to Use

Invoke this skill when:
- Designing new UI components or pages
- Reviewing existing UI for UX improvements
- Refactoring frontend code for clarity
- Planning user flows and interactions

## Workflow

### 1. Understand Context
- What problem are we solving for the user?
- Who is the target user?
- What is the user's goal/task?

### 2. Apply UX Principles
Reference: `@.claude/skills/design/resources/ux-principles.md`

### 3. Implement with Clean Code
Reference: `@.claude/skills/design/resources/clean-code.md`

### 4. Apply NASA-Level Standards
Reference: `@.claude/skills/design/resources/nasa-clean-code.md`

### 5. Follow Design System
Reference: `@.claude/CLAUDE.md` (Design System section)

### 6. Document Decisions
Reference: `@.claude/skills/design/resources/documentation.md`

---

## Quick Checklist

### UX
- [ ] Clear visual hierarchy
- [ ] Obvious interactive elements
- [ ] Immediate feedback on actions
- [ ] Error prevention & recovery
- [ ] Accessible (keyboard, screen readers)
- [ ] Mobile-first responsive

### UI
- [ ] Consistent with design system
- [ ] Proper spacing and alignment
- [ ] Typography hierarchy
- [ ] Color contrast (WCAG AA minimum)
- [ ] Loading and empty states

### Code
- [ ] Component has single responsibility
- [ ] Props are typed and documented
- [ ] No magic numbers (use design tokens)
- [ ] Semantic HTML elements
- [ ] Accessible attributes (aria-*, role)

### NASA Standards
- [ ] Functions < 60 lines
- [ ] Max 2 levels of nesting
- [ ] No `any` types
- [ ] All loops have fixed bounds
- [ ] All error cases handled explicitly
- [ ] Pure functions where possible
- [ ] No dead/unreachable code
- [ ] Single source of truth for state

### Documentation
- [ ] Component purpose is clear
- [ ] Props/API documented
- [ ] Usage examples if complex
