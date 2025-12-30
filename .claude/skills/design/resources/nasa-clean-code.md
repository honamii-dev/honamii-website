# NASA-Level Code Standards

Adapted from NASA/JPL's "Power of 10" rules and safety-critical coding standards for frontend development.

---

## The 10 Rules (Adapted for Frontend)

### 1. Simple Control Flow
No `goto`. Avoid deeply nested callbacks, complex ternaries, or convoluted logic.

```tsx
// ❌ Bad: Complex nested ternaries
const status = isLoading ? 'loading' : hasError ? 'error' : data ? 'success' : 'empty';

// ✅ Good: Clear and explicit
function getStatus() {
  if (isLoading) return 'loading';
  if (hasError) return 'error';
  if (data) return 'success';
  return 'empty';
}
```

### 2. Fixed Upper Bound on Loops
All loops must have a deterministic, finite bound.

```tsx
// ❌ Bad: Potentially infinite
while (condition) { ... }

// ❌ Bad: Unbounded recursion
function process(items) {
  if (condition) process(moreItems);
}

// ✅ Good: Clear bounds
const MAX_RETRIES = 3;
for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
  if (success) break;
}

// ✅ Good: Array iteration (naturally bounded)
items.forEach(item => processItem(item));
```

### 3. No Dynamic Memory After Initialization
Avoid runtime allocations in critical paths. Pre-allocate where possible.

```tsx
// ❌ Bad: Creates new objects on every render
function Component() {
  const style = { color: 'red', padding: 10 }; // New object each render
  const handleClick = () => { ... }; // New function each render
  return <div style={style} onClick={handleClick} />;
}

// ✅ Good: Stable references
const style = { color: 'red', padding: 10 };

function Component() {
  const handleClick = useCallback(() => { ... }, []);
  return <div style={style} onClick={handleClick} />;
}
```

### 4. Functions Must Be Short
No function longer than ~60 lines (fits on one screen).

```tsx
// ❌ Bad: 200-line component
function MegaComponent() {
  // ... 200 lines of mixed concerns
}

// ✅ Good: Decomposed into focused units
function UserProfile() {
  return (
    <ProfileLayout>
      <ProfileHeader />
      <ProfileStats />
      <ProfileActions />
    </ProfileLayout>
  );
}
```

### 5. Minimum Two Assertions Per Function
In frontend: validate inputs, check invariants, handle edge cases.

```tsx
// ❌ Bad: Blind trust
function UserCard({ user }) {
  return <div>{user.name}</div>; // Crashes if user is null
}

// ✅ Good: Defensive
function UserCard({ user }) {
  if (!user) return null;
  if (!user.name) return <div>Unknown User</div>;
  return <div>{user.name}</div>;
}

// ✅ Good: TypeScript + runtime checks at boundaries
type UserCardProps = {
  user: User; // Compile-time guarantee
};

function UserCard({ user }: UserCardProps) {
  // Type system ensures user exists and has correct shape
  return <div>{user.name}</div>;
}
```

### 6. Declare Variables at Smallest Scope
Minimize variable lifetime and visibility.

```tsx
// ❌ Bad: Declared far from use
function processData(items) {
  let result;
  let temp;
  let index;

  // ... 50 lines later ...

  for (index = 0; ...) {
    temp = items[index];
    result = transform(temp);
  }
}

// ✅ Good: Tight scope
function processData(items) {
  return items.map(item => transform(item));
}
```

### 7. Check Return Values
Every function call's result must be validated.

```tsx
// ❌ Bad: Ignoring potential failures
async function loadUser() {
  const response = await fetch('/api/user');
  const data = await response.json();
  setUser(data);
}

// ✅ Good: Explicit error handling
async function loadUser() {
  try {
    const response = await fetch('/api/user');

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!isValidUser(data)) {
      throw new Error('Invalid user data');
    }

    setUser(data);
  } catch (error) {
    setError(error.message);
    logError('loadUser failed', error);
  }
}
```

### 8. Limited Preprocessor/Macro Use
In frontend: minimize build-time magic, avoid complex Babel transforms.

```tsx
// ❌ Bad: Too much magic
const Component = styled.div`
  ${props => props.complex && css`...`}
  ${mediaQuery.up('md')`...`}
  ${theme => theme.mode === 'dark' ? '...' : '...'}
`;

// ✅ Good: Explicit and traceable
function Component({ variant }: Props) {
  const styles = variant === 'complex'
    ? 'base-styles complex-styles'
    : 'base-styles';

  return <div className={styles} />;
}
```

### 9. Limit Pointer/Reference Use
In frontend: minimize refs, avoid direct DOM manipulation.

```tsx
// ❌ Bad: Imperative DOM manipulation
function Form() {
  const inputRef = useRef();
  const buttonRef = useRef();
  const errorRef = useRef();

  function validate() {
    inputRef.current.classList.add('error');
    errorRef.current.textContent = 'Invalid';
    buttonRef.current.disabled = true;
  }
}

// ✅ Good: Declarative state
function Form() {
  const [error, setError] = useState<string | null>(null);
  const isValid = !error;

  return (
    <>
      <input className={error ? 'error' : ''} />
      {error && <span>{error}</span>}
      <button disabled={!isValid}>Submit</button>
    </>
  );
}
```

### 10. Compile with All Warnings Enabled
Enable strict TypeScript, ESLint, and treat warnings as errors.

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

---

## Additional NASA Principles

### Deterministic Behavior
Same input → Same output. Always.

```tsx
// ❌ Bad: Non-deterministic
function getGreeting() {
  const hour = new Date().getHours();
  return hour < 12 ? 'Good morning' : 'Good evening';
}

// ✅ Good: Pure, testable
function getGreeting(hour: number) {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

// Usage: getGreeting(new Date().getHours())
```

### No Dead Code
Every line must be reachable and necessary.

```tsx
// ❌ Bad: Unreachable code
function process(type: 'a' | 'b') {
  if (type === 'a') return handleA();
  if (type === 'b') return handleB();
  return handleDefault(); // Dead code - never reached
}

// ✅ Good: Exhaustive handling
function process(type: 'a' | 'b') {
  switch (type) {
    case 'a': return handleA();
    case 'b': return handleB();
    default: {
      const _exhaustive: never = type;
      throw new Error(`Unhandled type: ${type}`);
    }
  }
}
```

### Explicit Over Implicit
Never rely on default behaviors or implicit conversions.

```tsx
// ❌ Bad: Implicit conversions
if (value) { ... }           // Truthy check - what about 0, ""?
const num = +inputValue;     // Implicit string to number
const str = '' + value;      // Implicit to string

// ✅ Good: Explicit intent
if (value !== null && value !== undefined) { ... }
const num = Number.parseInt(inputValue, 10);
const str = String(value);
```

### Single Source of Truth
One canonical location for each piece of state.

```tsx
// ❌ Bad: Duplicated state
function Form() {
  const [email, setEmail] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);

  // Now you must keep them in sync...
}

// ✅ Good: Derived state
function Form() {
  const [email, setEmail] = useState('');
  const isEmailValid = validateEmail(email); // Always correct
}
```

### Fail Fast, Fail Loud
Detect errors immediately and make them visible.

```tsx
// ❌ Bad: Silent failure
function getUser(id: string) {
  const user = users.find(u => u.id === id);
  return user || { name: 'Unknown', id: '' }; // Masks the problem
}

// ✅ Good: Explicit failure
function getUser(id: string): User {
  const user = users.find(u => u.id === id);

  if (!user) {
    throw new Error(`User not found: ${id}`);
  }

  return user;
}

// Or with explicit optionality
function findUser(id: string): User | null {
  return users.find(u => u.id === id) ?? null;
}
```

---

## Code Review Checklist (NASA-Level)

Before merging ANY code:

- [ ] No TypeScript errors or warnings
- [ ] No ESLint errors or warnings
- [ ] All functions < 60 lines
- [ ] Max 2 levels of nesting
- [ ] No `any` types
- [ ] All error cases handled explicitly
- [ ] No dead/unreachable code
- [ ] All loops have fixed bounds
- [ ] Pure functions where possible
- [ ] Single source of truth for state
- [ ] Meaningful variable/function names
- [ ] No magic numbers (use constants)
