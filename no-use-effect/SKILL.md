---

name: no-use-effect
description: Audit React codebases for unnecessary, avoidable, or misused useEffect calls and refactor them to cleaner primitives. Use when the user asks to review useEffect usage, clean up effects, reduce effect-driven bugs, or enforce a no-useEffect policy.
disable-model-invocation: true
---

# No useEffect

## Why Ban useEffect

Most `useEffect` calls compensate for something React already provides a better primitive for. Direct usage leads to:

- **Brittleness** — dependency arrays hide coupling; unrelated refactors silently break effect behavior.
- **Infinite loops** — `state update → render → effect → state update` cycles, especially when deps are "fixed" one at a time.
- **Dependency hell** — effect chains (A sets state → triggers B) are time-based control flow that is hard to trace and easy to regress.
- **Debugging pain** — "why did this run?" / "why didn't this run?" with no clear entry point like a handler.
- **Agent-generated hazards** — LLMs default to `useEffect` "just in case," planting the seed for the next race condition.

## The Rule

**Never call `useEffect` directly.** For the rare one-time external sync on mount, use a named wrapper:

```typescript
export function useMountEffect(effect: () => void | (() => void)) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(effect, []);
}
```

Everything else has a better alternative.

## Refactoring Playbook

### 1. Derived State — Remove Effects That Compute Values

```tsx
// BAD: Effect syncing derived state
const [fullName, setFullName] = useState("");
useEffect(() => {
  setFullName(`${firstName} ${lastName}`);
}, [firstName, lastName]);

// GOOD: Just compute it
const fullName = `${firstName} ${lastName}`;
```

If the derivation is expensive, wrap it in `useMemo`:

```tsx
const sorted = useMemo(() => items.toSorted(compareFn), [items]);
```

### 2. Data Fetching — Use a Query Library

```tsx
// BAD: Manual fetch + setState + cleanup flag
useEffect(() => {
  let cancelled = false;
  fetch(`/api/users/${id}`)
    .then((r) => r.json())
    .then((data) => {
      if (!cancelled) setUser(data);
    });
  return () => {
    cancelled = true;
  };
}, [id]);

// GOOD: React Query / SWR / RTK Query
const { data: user } = useQuery({
  queryKey: ["user", id],
  queryFn: () => fetch(`/api/users/${id}`).then((r) => r.json()),
});
```

Query libraries handle caching, deduplication, refetching, race conditions, and loading/error states out of the box.

### 3. User Events — Handle in the Handler

```tsx
// BAD: State flag + effect indirection
const [submitted, setSubmitted] = useState(false);
useEffect(() => {
  if (submitted) {
    postForm(data);
    setSubmitted(false);
  }
}, [submitted, data]);

// GOOD: Direct handler
const handleSubmit = () => postForm(data);
```

Clicks, form submissions, keyboard shortcuts — do the work in the event handler, not via a state flag that triggers an effect.

### 4. Reset State on Prop Change — Use `key`

```tsx
// BAD: Effect to reset state when id changes
useEffect(() => {
  setComment("");
  setLiked(false);
}, [postId]);

// GOOD: Let React remount with key
<PostEditor key={postId} postId={postId} />;
```

When a prop change means "start fresh," give the component a `key` so React unmounts and remounts it with clean state.

### 5. One-Time External Sync — Use `useMountEffect`

```tsx
// BAD: Raw useEffect for mount-only logic
useEffect(() => {
  const sub = externalBus.subscribe(handler);
  return () => sub.unsubscribe();
}, []);

// GOOD: Named intent
useMountEffect(() => {
  const sub = externalBus.subscribe(handler);
  return () => sub.unsubscribe();
});
```

The only legitimate mount-only side effect (subscribing to an external system, initializing a third-party SDK) goes through `useMountEffect` so the codebase has zero direct `useEffect` calls to grep for.

### 6. Synchronizing with External Systems — `useSyncExternalStore`

```tsx
// BAD: Effect to subscribe and push into state
useEffect(() => {
  const unsub = store.subscribe(() => setState(store.getSnapshot()));
  return unsub;
}, []);

// GOOD: Built-in React primitive
const value = useSyncExternalStore(store.subscribe, store.getSnapshot);
```

## Audit Workflow

1. **Search** — `grep -rn "useEffect" --include="*.tsx" --include="*.ts"` across the repo.
2. **Classify** — for each hit, identify which category it falls into (derived state, fetch, event, reset, mount sync, external store).
3. **Refactor** — apply the matching pattern from the playbook above.
4. **Verify** — run existing tests; confirm no behavior change.
5. **Report** — summarize each refactored file and the pattern applied.

## Design Goal

Banning `useEffect` forces a cleaner component tree: **parents coordinate, children stay simple.** Logic is declarative and predictable instead of time-based and implicit.
