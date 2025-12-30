# Clean Code for Frontend

## Component Principles

### Single Responsibility
Each component does ONE thing well.

```tsx
// ❌ Bad: Component does too much
function UserCard({ user }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);
  // ... 200 lines of mixed display and edit logic
}

// ✅ Good: Separated concerns
function UserCard({ user, onEdit }) {
  return (
    <Card>
      <UserAvatar user={user} />
      <UserInfo user={user} />
      <EditButton onClick={onEdit} />
    </Card>
  );
}
```

### Props Interface
Clear, typed, minimal props.

```tsx
// ❌ Bad: Unclear props
function Button({ c, s, d, onClick }) { ... }

// ✅ Good: Self-documenting
type ButtonProps = {
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

function Button({ variant, size, disabled, onClick, children }: ButtonProps) {
  ...
}
```

### Composition Over Configuration
Build complex UIs from simple pieces.

```tsx
// ❌ Bad: Prop explosion
<Card
  title="..."
  subtitle="..."
  image="..."
  imagePosition="left"
  showBorder
  actions={[...]}
  footerText="..."
/>

// ✅ Good: Composable
<Card>
  <Card.Image src="..." position="left" />
  <Card.Header>
    <Card.Title>...</Card.Title>
    <Card.Subtitle>...</Card.Subtitle>
  </Card.Header>
  <Card.Actions>...</Card.Actions>
  <Card.Footer>...</Card.Footer>
</Card>
```

---

## Naming Conventions

### Components
PascalCase, descriptive nouns.
```
UserProfile, NavigationMenu, PricingCard, ContactForm
```

### Props & Variables
camelCase, intention-revealing.
```tsx
// ❌ Bad
const d = true;
const handleClick = () => {};

// ✅ Good
const isMenuOpen = true;
const handleMenuToggle = () => {};
```

### Event Handlers
`on` prefix for props, `handle` prefix for functions.
```tsx
// In parent
<Button onClick={handleSubmit} />

// In component
function Button({ onClick }) {
  const handleClick = () => {
    // local logic
    onClick();
  };
}
```

### Boolean Props
Use `is`, `has`, `should`, `can` prefixes.
```tsx
isLoading, isDisabled, hasError, shouldAnimate, canEdit
```

---

## File Structure

### Component Files
```
components/
├── Button/
│   ├── Button.tsx       # Component
│   ├── Button.types.ts  # Types (if complex)
│   └── index.ts         # Export
├── Card/
│   └── ...
```

Or flat for simple projects:
```
components/
├── Button.tsx
├── Card.tsx
├── Modal.tsx
```

### Colocation
Keep related code together.
- Types with their component
- Styles with their component
- Tests with their component (if testing)

---

## Code Organization

### Import Order
1. React
2. External libraries
3. Internal modules
4. Relative imports
5. Types
6. Styles

```tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';
import { useUser } from '../hooks/useUser';
import type { User } from '../types';
```

### Component Structure
```tsx
// 1. Types
type Props = { ... };

// 2. Component
function MyComponent({ prop1, prop2 }: Props) {
  // 3. Hooks
  const [state, setState] = useState();

  // 4. Derived state
  const computedValue = useMemo(() => ..., []);

  // 5. Effects
  useEffect(() => { ... }, []);

  // 6. Handlers
  const handleClick = () => { ... };

  // 7. Render helpers (if needed)
  const renderItem = (item) => { ... };

  // 8. Return JSX
  return ( ... );
}

// 9. Export
export default MyComponent;
```

---

## Avoid Anti-Patterns

### No Magic Numbers
```tsx
// ❌ Bad
<div className="p-4 mt-8 rounded-lg">

// ✅ Good: Use design system or explain
<div className="p-4 mt-8 rounded-lg"> {/* Card padding, section spacing */}

// ✅ Better: Design tokens
const SPACING = { section: 'mt-8', card: 'p-4' };
```

### No Inline Logic in JSX
```tsx
// ❌ Bad
<div>
  {items.filter(i => i.active).map(i => (
    <Item key={i.id} data={i} onClick={() => handleSelect(i.id)} />
  ))}
</div>

// ✅ Good
const activeItems = items.filter(item => item.active);

<div>
  {activeItems.map(item => (
    <Item
      key={item.id}
      data={item}
      onSelect={handleSelect}
    />
  ))}
</div>
```

### No Prop Drilling (Beyond 2 Levels)
```tsx
// ❌ Bad: Prop drilling through many layers
<App user={user}>
  <Layout user={user}>
    <Page user={user}>
      <Section user={user}>
        <UserBadge user={user} />

// ✅ Good: Context or composition
<UserProvider user={user}>
  <App>
    <Layout>
      <Page>
        <Section>
          <UserBadge /> {/* Uses useUser() hook */}
```

---

## Performance Basics

### Memoization
Use when computation is expensive OR to prevent re-renders.

```tsx
// Expensive computation
const sortedItems = useMemo(
  () => items.sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);

// Stable callback reference
const handleClick = useCallback(
  () => onSelect(item.id),
  [item.id, onSelect]
);

// Memo component (prevent re-render if props unchanged)
const ExpensiveList = memo(function ExpensiveList({ items }) {
  return items.map(item => <ExpensiveItem key={item.id} {...item} />);
});
```

### Don't Over-Optimize
- Don't memoize everything
- Measure first, optimize second
- React is fast by default
