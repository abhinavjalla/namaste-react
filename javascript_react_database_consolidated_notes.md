# Consolidated Notes: JavaScript, React and Database Concepts

Interview-oriented notes with definitions, practical examples,
comparisons and key takeaways.

## 1. JavaScript function concepts

### Callback functions

A callback is a function passed to another function for it to invoke.

``` js
function greet(name) {
  return `Hello ${name}`;
}
function processUser(callback) {
  console.log(callback("Abhinav"));
}
processUser(greet); // Hello Abhinav
```

Callbacks can be synchronous (`map`) or asynchronous (event handlers,
timers, network callbacks).

### Higher-order functions

A higher-order function (HOF) accepts a function as an argument, returns
a function, or does both.

``` js
const double = n => n * 2;

function execute(callback, value) {
  return callback(value);
}
execute(double, 5); // 10

function multiplier(factor) {
  return value => value * factor;
}
const triple = multiplier(3);
triple(4); // 12
```

Common array HOFs:

  Method        Purpose
  ------------- -----------------------------------------------
  `map()`       Transform each element; returns a new array
  `filter()`    Select matching elements; returns a new array
  `reduce()`    Accumulate elements into one result
  `forEach()`   Run a callback for each element
  `find()`      Return the first matching element
  `some()`      True if at least one element matches
  `every()`     True if all elements match

``` js
const nums = [1, 2, 3, 4];
nums.map(n => n * 2);             // [2, 4, 6, 8]
nums.filter(n => n % 2 === 0);    // [2, 4]
nums.reduce((sum, n) => sum + n, 0); // 10
```

**Interview distinction:** The callback is the function passed in; the
HOF is the function that accepts or returns a function.

### Function currying

Currying transforms a multi-argument function into a sequence of
functions, each accepting one argument.

``` js
function add(a, b, c) {
  return a + b + c;
}
add(10, 20, 30); // 60

const curriedAdd = a => b => c => a + b + c;
curriedAdd(10)(20)(30); // 60
```

Each returned function retains earlier arguments through a **closure**:
access to variables in its outer lexical scope.

Practical configuration example:

``` js
const withTax = rate => amount => amount * (1 + rate / 100);
const withGST = withTax(18);
withGST(1000); // 1180
```

Every curried function is a HOF, but not every HOF is curried.

## 2. Mutable and immutable data

### Mutable

Mutable data can be changed after creation. Objects and arrays are
mutable by default.

``` js
const user = { name: "Abhinav", age: 35 };
user.age = 36; // modifies the existing object
```

`const` prevents reassignment of the variable binding, not modification
of the referenced object.

### Immutable update

An immutable update creates a new object or array instead of changing
the original.

``` js
const user = { name: "Abhinav", age: 35 };
const updatedUser = { ...user, age: 36 };

console.log(user.age);        // 35
console.log(updatedUser.age); // 36
```

Array examples:

``` js
const values = [1, 2, 3];
const added = [...values, 4];
const removed = values.filter(x => x !== 2);
const changed = values.map(x => x === 2 ? 20 : x);
```

  Mutating method   Non-mutating alternative
  ----------------- -----------------------------
  `push(x)`         `[...arr, x]`
  `pop()`           `arr.slice(0, -1)`
  `splice()`        `toSpliced()` or `filter()`
  `sort()`          `toSorted()`
  `reverse()`       `toReversed()`

The `toSorted`, `toReversed`, and `toSpliced` methods are newer. Check
runtime support when targeting older browsers.

### Shallow copy vs deep copy

A shallow copy creates a new outer object but keeps references to nested
objects.

``` js
const user = { name: "Abhinav", address: { city: "Hyderabad" } };
const copy = { ...user };

copy.name = "John";
copy.address.city = "Bengaluru";

console.log(user.name);         // Abhinav
console.log(user.address.city); // Bengaluru: nested object is shared
```

A deep copy duplicates supported nested data:

``` js
const deepCopy = structuredClone(user);
deepCopy.address.city = "Chennai";
console.log(user.address.city); // Hyderabad
```

`structuredClone()` supports many built-in types and circular
references, but not every JavaScript value (for example, functions).

### Why immutability matters in React

Incorrect:

``` jsx
const [user, setUser] = useState({ name: "Abhinav", age: 35 });

function updateAge() {
  user.age = 36;
  setUser(user); // same reference; React may treat it as unchanged
}
```

Correct:

``` jsx
function updateAge() {
  setUser(previous => ({ ...previous, age: 36 }));
}
```

For nested changes, copy each level being changed:

``` js
setUser(previous => ({
  ...previous,
  address: { ...previous.address, city: "Bengaluru" }
}));
```

## 3. React fundamentals

React is a JavaScript library for building user interfaces from reusable
components.

### Components, props and state

A component is a reusable UI unit. Props are inputs supplied by a
parent; state is data managed by a component or state store.

``` jsx
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
```

  Props                              State
  ---------------------------------- ------------------------------
  Passed by parent                   Managed by component/store
  Read-only to receiving component   Updated using setter/reducer
  Configure a component              Represents changing data

### JSX

JSX is syntax for describing UI inside JavaScript. A build tool
transforms it into React element creation calls.

-   Use `className` rather than `class`.
-   Use camelCase event props such as `onClick`.
-   Embed JavaScript expressions in `{}`.
-   Return one parent element or a fragment.
-   Give list items stable keys.

### Rendering and reconciliation

When state or relevant props change, React may render the component
again. Rendering calculates the next UI description; reconciliation
compares it with the previous result; React commits necessary DOM
updates. A re-render does not mean the entire DOM is recreated.

State updates are scheduled and may be batched. If the next state
depends on the previous state, use a functional update:

``` js
setCount(previous => previous + 1);
```

### Lists and keys

Keys help React match list items across renders.

``` jsx
users.map(user => <li key={user.id}>{user.name}</li>)
```

Prefer stable unique IDs. Avoid array indexes when list items can be
inserted, deleted or reordered.

### Conditional rendering

``` jsx
{isLoading && <Spinner />}
{error ? <ErrorMessage /> : <UserList />}
```

## 4. React Hooks

Hooks let function components use state, context, refs and effects.

**Rules of Hooks** 1. Call Hooks at the top level, not inside loops,
conditions or nested functions. 2. Call them only from React function
components or custom Hooks. 3. Keep Hook call order consistent between
renders.

### `useState`

Manages local component state.

``` jsx
const [count, setCount] = useState(0);
setCount(previous => previous + 1);
```

The setter schedules an update; it does not synchronously mutate the
current render's variable. Treat object and array state immutably.

### `useEffect`

Synchronizes a component with external systems: API requests,
subscriptions, timers, browser APIs or third-party widgets.

``` jsx
useEffect(() => {
  const controller = new AbortController();

  async function load() {
    const response = await fetch("/api/users", {
      signal: controller.signal
    });
    if (!response.ok) throw new Error("Request failed");
    setUsers(await response.json());
  }

  load().catch(error => {
    if (error.name !== "AbortError") console.error(error);
  });

  return () => controller.abort();
}, []);
```

  -----------------------------------------------------------------------
  Dependencies                        Behaviour
  ----------------------------------- -----------------------------------
  No dependency array                 After every committed render

  `[]`                                After mount; development Strict
                                      Mode may run an extra setup/cleanup
                                      cycle

  `[userId]`                          After mount and when `userId`
                                      changes
  -----------------------------------------------------------------------

Cleanup runs before an effect re-runs with changed dependencies and when
the component is removed. Do not use effects for pure calculations that
can be done during render.

### `useContext`

Reads a value from Context and avoids passing props through every
intermediate component.

``` jsx
const UserContext = createContext(null);

function Profile() {
  const user = useContext(UserContext);
  return <h2>{user.name}</h2>;
}
```

Useful for theme, locale, authenticated user and shared configuration.
Context is a value-propagation mechanism, not automatically a complete
global state-management solution. Consumers may re-render when the
provider value changes.

### `useMemo`

Caches the result of a calculation while dependencies remain unchanged.

``` jsx
const filtered = useMemo(
  () => products.filter(p => p.name.includes(search)),
  [products, search]
);
```

React compares dependencies with `Object.is`. Use it for expensive
calculations or to maintain a stable derived reference when that
matters. Avoid using it for every variable. It is a performance
optimization, not a correctness guarantee.

### `useCallback`

Caches a function reference while dependencies remain unchanged.

``` jsx
const handleSave = useCallback(() => {
  saveDocument(documentId);
}, [documentId]);
```

Useful when passing callbacks to memoized child components or when a
function is a dependency of another Hook. It does not by itself prevent
component rendering.

### `useRef`

Stores a mutable value across renders without causing a re-render when
`.current` changes. It can also reference a DOM element.

``` jsx
const inputRef = useRef(null);

return (
  <>
    <input ref={inputRef} />
    <button onClick={() => inputRef.current?.focus()}>Focus</button>
  </>
);
```

Use refs for DOM access, timer IDs or mutable values not needed for
rendering. Use state for values that must update the UI.

### `useReducer`

Manages state through a reducer and dispatched actions; useful for
complex transitions or related state fields.

``` jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
    default: return state;
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "increment" });
```

Reducers should be pure: same state and action produce the same next
state, without side effects.

### Other useful Hooks

  -----------------------------------------------------------------------
  Hook                                Purpose
  ----------------------------------- -----------------------------------
  `useLayoutEffect`                   Runs after DOM mutations but before
                                      browser paint; useful for layout
                                      measurement; can block painting

  `useId`                             Generates IDs for accessibility
                                      relationships; do not use for list
                                      keys

  `useTransition`                     Marks updates as non-urgent

  `useDeferredValue`                  Defers updating a value used by
                                      expensive rendering

  `useSyncExternalStore`              Subscribes to external stores

  `useOptimistic`                     Supports optimistic UI updates

  `useActionState`                    Manages state associated with an
                                      action

  Custom Hooks                        Reuse stateful React logic
  -----------------------------------------------------------------------

Exact availability depends on React version.

## 5. `useMemo` vs `useCallback` vs `React.memo`

  -----------------------------------------------------------------------
  Feature                 Memoizes                Typical use
  ----------------------- ----------------------- -----------------------
  `useMemo`               A calculated value      Expensive
                                                  filtering/derived data

  `useCallback`           A function reference    Stable callback passed
                                                  to memoized child

  `React.memo`            Component rendering     Skip child render when
                          based on props          props are unchanged
  -----------------------------------------------------------------------

`React.memo` uses shallow prop comparison by default. New
object/function references can cause a child to render again. Use
memoization based on profiling and meaningful performance needs.

## 6. Angular lifecycle vs React Hooks

These are conceptual comparisons, not exact equivalents.

  -----------------------------------------------------------------------
  Angular                 React concept           Difference
  ----------------------- ----------------------- -----------------------
  `ngOnInit()`            Often                   Effect synchronizes
                          `useEffect(..., [])`    with external systems;
                                                  Strict Mode may repeat
                                                  setup/cleanup in
                                                  development

  `ngOnChanges()`         Often an effect with    Effect runs after
                          dependencies            commit; not an exact
                                                  lifecycle clone

  `ngOnDestroy()`         Effect cleanup          Cleanup also runs
                                                  before effect
                                                  re-execution

  Component input         Props                   Parent supplies props

  Component property      State                   State updates schedule
                                                  rendering

  Shared service / DI     Context or external     Different sharing and
                          store                   subscription models

  Computed property /     Derived render value;   Memoization is optional
  pure pipe               `useMemo` if beneficial performance caching
  -----------------------------------------------------------------------

Use `useEffect` for side effects, not `useMemo`. Use `useMemo` for
caching a calculation.

## 7. State management: Context API and Redux Toolkit

### Local state

Use `useState` or `useReducer` for state owned by one component or a
small subtree: input values, modal visibility, local tabs or form
validation.

### Context API

Useful for values shared across a component tree, such as theme, locale,
user identity or configuration. Context does not itself provide a
complete action/reducer/middleware workflow.

### Redux concepts

-   **Store:** Holds application state.
-   **Action:** Describes an event or requested change.
-   **Dispatch:** Sends an action to the store.
-   **Reducer:** Calculates next state from current state and action.
-   **Selector:** Reads or derives data from state.
-   **Middleware:** Extends dispatch flow, for example logging or async
    workflows.

``` text
Component -> dispatch(action) -> middleware -> reducer
          -> new store state -> subscribed components
```

### Redux Toolkit (RTK)

Redux Toolkit is the recommended standard approach for writing Redux
logic. It reduces boilerplate and provides useful defaults.

``` js
import { configureStore, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment(state) {
      state.value += 1;
    },
    addBy(state, action) {
      state.value += action.payload;
    }
  }
});

export const { increment, addBy } = counterSlice.actions;

export const store = configureStore({
  reducer: { counter: counterSlice.reducer }
});
```

The mutation-like syntax inside RTK reducers is handled by Immer, which
produces immutable next state. Do not use that syntax to mutate ordinary
React state.

Connect React:

``` jsx
import { Provider, useDispatch, useSelector } from "react-redux";

function Counter() {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(increment())}>{count}</button>
  );
}

// Wrap the application:
<Provider store={store}>
  <App />
</Provider>
```

### Async operations

`createAsyncThunk` supports common asynchronous workflows and generates
pending, fulfilled and rejected actions.

``` js
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const response = await fetch("/api/users");
    if (!response.ok) throw new Error("Request failed");
    return response.json();
  }
);
```

Handle those lifecycle actions in `extraReducers`.

### Selectors

Selectors centralize reading and deriving data:

``` js
const selectUsers = state => state.users.items;
const selectActiveUsers = state =>
  state.users.items.filter(user => user.active);
```

For expensive derived data, use memoized selectors such as Reselect's
`createSelector`.

### Context vs Redux

  -----------------------------------------------------------------------
  Context API                         Redux Toolkit
  ----------------------------------- -----------------------------------
  Built into React                    Separate library

  Good for shared values in a         Good for complex shared application
  component tree                      state

  Less setup                          More structure and conventions

  No built-in                         Actions, reducers, middleware and
  action/reducer/middleware workflow  selectors

  Consumers update when provider      Components subscribe to selected
  value changes                       state
  -----------------------------------------------------------------------

Choose based on complexity, sharing needs, debugging, team conventions
and async requirements. For remote server-state caching and
synchronization, a library such as TanStack Query may be more suitable
than putting every API response in Redux.

## 8. React testing fundamentals

Testing verifies expected behaviour and helps prevent regressions.

### Manual and automated testing

-   **Manual:** A person executes scenarios and verifies outcomes.
-   **Automated:** Code executes repeatable checks.

### Testing levels

  Type          Scope                    Example
  ------------- ------------------------ ---------------------------------
  Unit          Isolated function/unit   Price calculation
  Component     Component behaviour      Button renders and responds
  Integration   Connected modules        Search form updates result list
  End-to-end    Full user workflow       Login, add item, checkout

### Common tools

-   **React Testing Library:** Test components through user-visible DOM
    behaviour.
-   **Jest:** Test runner, assertions and mocks.
-   **Vitest:** Common test runner in Vite projects.
-   **Playwright / Cypress:** Browser-based E2E testing.

``` jsx
import { render, screen, fireEvent } from "@testing-library/react";

test("increments when clicked", () => {
  render(<Counter />);
  fireEvent.click(screen.getByRole("button"));
  expect(screen.getByText("1")).toBeInTheDocument();
});
```

Prefer accessible queries such as `getByRole`, `getByLabelText` and
`getByText`. Test observable behaviour rather than internal
implementation details. Cover success, failure and boundary cases; keep
tests deterministic.

## 9. Database ACID properties

ACID describes four properties that help databases execute transactions
reliably.

### Atomicity --- all or nothing

A transaction's operations succeed together or are rolled back together.

``` sql
BEGIN;

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 2;

COMMIT;
```

If a required operation fails, roll back:

``` sql
ROLLBACK;
```

### Consistency --- preserve invariants

A transaction must preserve database constraints and invariants, moving
the database from one valid state to another.

``` sql
CREATE TABLE accounts (
  account_id INT PRIMARY KEY,
  balance NUMERIC NOT NULL CHECK (balance >= 0)
);
```

Constraints help enforce valid states. ACID does not automatically
encode every business rule; application and transaction design still
matter.

### Isolation --- control concurrent transactions

Isolation defines what concurrent transactions can see and how they
interact. For example, two simultaneous withdrawals must not both spend
the same funds incorrectly.

PostgreSQL isolation levels:

  -----------------------------------------------------------------------
  Level                               Main guarantee
  ----------------------------------- -----------------------------------
  Read Uncommitted                    PostgreSQL treats it as Read
                                      Committed

  Read Committed                      Each statement sees a snapshot of
                                      committed data at statement start

  Repeatable Read                     Stable transaction snapshot;
                                      PostgreSQL prevents phantom reads
                                      at this level, but serialization
                                      anomalies can still occur

  Serializable                        Serializable execution;
                                      transactions may fail with
                                      serialization errors and need retry
                                      logic
  -----------------------------------------------------------------------

Isolation is a trade-off among concurrency, contention, guarantees and
retries.

### Durability --- committed data survives failure

After a successful commit, changes should survive failures covered by
the database's durability configuration. PostgreSQL uses Write-Ahead
Logging (WAL) to support crash recovery. Actual guarantees depend on
settings, storage reliability and replication/failover configuration.

### ACID summary

  -----------------------------------------------------------------------
  Property                            Question
  ----------------------------------- -----------------------------------
  Atomicity                           Did all operations succeed or none?

  Consistency                         Were constraints and invariants
                                      preserved?

  Isolation                           How did concurrent transactions
                                      interact?

  Durability                          Will committed changes survive a
                                      crash under configured guarantees?
  -----------------------------------------------------------------------

## 10. Quick interview comparisons

### Callback, HOF, currying and closure

  -----------------------------------------------------------------------
  Concept                             Meaning
  ----------------------------------- -----------------------------------
  Callback                            Function passed to another function

  HOF                                 Function that accepts or returns a
                                      function

  Currying                            Multi-argument function transformed
                                      into nested single-argument
                                      functions

  Closure                             Function retains access to
                                      variables from its lexical scope
  -----------------------------------------------------------------------

### Mutable, immutable, shallow and deep copy

  Concept            Meaning
  ------------------ ---------------------------------------------------
  Mutable            Existing value can be changed
  Immutable update   Create a new value rather than changing original
  Shallow copy       New outer object; nested references may be shared
  Deep copy          Recursively copies supported nested values

### Hooks quick reference

  Hook                Remember it as
  ------------------- ----------------------------------------------
  `useState`          Local component state
  `useEffect`         Synchronize with external systems
  `useContext`        Read shared context
  `useMemo`           Cache a calculation
  `useCallback`       Cache a function reference
  `useRef`            Persistent mutable reference / DOM reference
  `useReducer`        State transitions through actions
  `useLayoutEffect`   Effect before browser paint
  `useId`             Accessibility IDs

## 11. Interview revision checklist

### JavaScript

-   [ ] Explain callbacks and higher-order functions.
-   [ ] Explain `map`, `filter`, `reduce`, `find`, `some` and `every`.
-   [ ] Explain currying and closures.
-   [ ] Explain mutable vs immutable data.
-   [ ] Explain `const` with objects and arrays.
-   [ ] Explain shallow vs deep copy and `structuredClone()`
    limitations.

### React

-   [ ] Explain components, JSX, props and state.
-   [ ] Explain rendering, reconciliation and keys.
-   [ ] Explain batching and functional state updates.
-   [ ] Explain the Rules of Hooks.
-   [ ] Explain `useState`, `useEffect`, `useContext`, `useMemo`,
    `useCallback`, `useRef` and `useReducer`.
-   [ ] Compare `useMemo`, `useCallback` and `React.memo`.
-   [ ] Explain why React state should be updated immutably.
-   [ ] Compare Context API and Redux Toolkit.
-   [ ] Explain store, actions, dispatch, reducers, slices and
    selectors.
-   [ ] Explain unit, component, integration and E2E testing.

### Database

-   [ ] Explain Atomicity, Consistency, Isolation and Durability.
-   [ ] Explain PostgreSQL isolation levels.
-   [ ] Explain WAL and crash recovery.
-   [ ] Explain concurrency anomalies and retry handling.

## 12. Final takeaways

1.  A callback is passed to a function; a HOF accepts or returns a
    function.
2.  Currying turns a multi-argument function into a sequence of
    single-argument functions.
3.  Objects and arrays are mutable by default; `const` does not make
    them immutable.
4.  Spread syntax makes a shallow copy; nested references can remain
    shared.
5.  React state should be updated immutably.
6.  `useEffect` synchronizes external systems; `useMemo` caches
    calculations.
7.  `useCallback` caches function references; `React.memo` can skip a
    child render when props are unchanged.
8.  Context shares values through a component tree; Redux Toolkit
    provides structured global state management.
9.  Test user-visible behaviour rather than implementation details.
10. ACID supports transaction reliability; isolation guarantees depend
    on the selected database isolation level.
