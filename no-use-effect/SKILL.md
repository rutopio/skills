---

name: no-use-effect
description: Audit React effects and remove those used for derived state, user events, or avoidable state resets. Keep effects that synchronize with external systems. Can also enforce a strict ban on direct useEffect calls with lint and a useMountEffect wrapper. Use when asked to review, refactor, reduce, or ban useEffect usage.
---

# Review React Effects

## Why Review Effects

Effects used for derived state or events often cause:

- **Brittleness** — dependency arrays hide coupling; unrelated refactors silently break effect behavior.
- **Infinite loops** — `state update → render → effect → state update` cycles, especially when deps are "fixed" one at a time.
- **Dependency hell** — effect chains (A sets state → triggers B) are time-based control flow that is hard to trace and easy to regress.
- **Debugging pain** — "why did this run?" / "why didn't this run?" with no clear entry point like a handler.
- **Agent-generated hazards** — LLMs default to `useEffect` "just in case," planting the seed for the next race condition.

## The Rule

Use an Effect when a component must synchronize with an external system, such as a browser API, third-party widget, or subscription. Include every reactive value it reads in the dependency list and clean up the previous synchronization. Do not hide dependencies behind a mount-only wrapper.

If the user or the project wants direct `useEffect` calls banned, follow [Strict Ban](#strict-ban-opt-in) as well.

## Smell Tests

| Sign                                                                | Use instead                        |
| ------------------------------------------------------------------- | ---------------------------------- |
| An effect only sets state computed from props or other state        | Compute it during render (1)       |
| An effect fetches, then sets state, or rebuilds caching and retries | The existing data layer (2)        |
| State is a flag: set it, an effect acts, then the flag resets       | The event handler (3)              |
| An effect only resets local state when an ID changes                | A `key` (4)                        |
| An effect starts with a guard such as `if (!ready) return`          | Mount the component when ready (7) |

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

### 2. Data Fetching — Use the Existing Data Layer

```tsx
// Manual fetches need cleanup and race-condition handling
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

// One option when the project already uses a query library
const { data: user } = useQuery({
  queryKey: ["user", id],
  queryFn: () => fetch(`/api/users/${id}`).then((r) => r.json()),
});
```

A framework loader or the project's existing query layer can handle caching, refetching, and race conditions. Do not add a dependency when the current data-loading approach already handles these needs.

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

### 5. External Synchronization — Keep the Effect

```tsx
useEffect(() => {
  const sub = externalBus.subscribe(handler);
  return () => sub.unsubscribe();
}, [externalBus, handler]);
```

If `handler` changes, the subscription must use the latest one. A stable handler or a purpose-built library hook may simplify this, but never omit a dependency to force mount-only behavior.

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

### 7. Preconditions — Mount When Ready

```tsx
// BAD: Guard inside the effect
function VideoPlayer({ isLoading }) {
  useEffect(() => {
    if (!isLoading) playVideo();
  }, [isLoading]);
}

// GOOD: The parent decides when the child exists
function VideoSection({ isLoading }) {
  return isLoading ? <LoadingScreen /> : <VideoPlayer />;
}
```

The parent owns the lifecycle, and the child can assume its preconditions are met. If a surrounding shell must stay on screen, keep it mounted and mount only the inner part conditionally. Do not use this when remounting would lose state the user needs.

## Strict Ban (Opt-In)

Some teams ban direct `useEffect` calls so that every effect is deliberate, which helps when agents write much of the code. Factory describes this approach in "Why we banned React's useEffect". Apply it only when the user asks or the project already does.

1. Add one wrapper for setup on mount and cleanup on unmount:

   ```tsx
   export function useMountEffect(effect: () => void | (() => void)) {
     // eslint-disable-next-line no-restricted-syntax, react-hooks/exhaustive-deps
     useEffect(effect, []);
   }
   ```

2. Use it only for external systems, such as focus, third-party widgets, or browser subscriptions, and always return cleanup when something was set up.
3. Handle changing values openly. The wrapper turns off dependency checks, so a prop or state value it reads stays at its first value. If a change should start fresh, put that value in the component's `key`. If the connection must stay open while values change, use `useSyncExternalStore`, a library hook, or a small reviewed custom hook with full dependencies.
4. Enforce the ban with lint. Cover `useEffect`, `React.useEffect`, and renamed imports, and decide whether `useLayoutEffect` is included. Allow only the wrapper and reviewed hooks.
5. For existing code, record current violations as a baseline, block new ones, and fix the rest in small groups.
6. Add one line to the project's agent instructions that names the rule and the wrapper. Let lint carry the details.

In development, Strict Mode runs mount effects twice. If that breaks something, fix the cleanup instead of adding a "has run" flag.

## Audit Workflow

1. **Search** — use `rg -n "useEffect" -g "*.tsx" -g "*.ts"` in the requested scope.
2. **Classify** — distinguish derived state, events, resets, fetching, and external synchronization.
3. **Refactor** — remove avoidable effects; keep necessary synchronization with correct dependencies and cleanup. Prefer the project's existing data-fetching approach over adding a new library solely for this audit.
4. **Verify** — run relevant existing checks and test the changed behavior.
5. **Report** — summarize each refactor and each effect intentionally retained.

## Design Goal

Use Effects for external synchronization, and keep render calculations and event handling in their natural places.
