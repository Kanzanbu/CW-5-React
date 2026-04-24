# CW-05 Reflection Responses

---

## Module 1 – HelloWorld + JSX

**What is JSX and why does React use it?**
JSX lets you write HTML inside JavaScript. React uses it so the structure and logic of a component stay in one place and are easier to read.

**What is the role of the `render()` method?**
It returns the JSX that React puts on the screen. React calls it again whenever state or props change.

---

## Module 2 – Counter + State + Button Events

**Why use `setState()` instead of changing `this.state` directly?**
Direct mutation skips React's update system so the screen never refreshes. `setState()` tells React something changed and triggers a re-render.

**What happens in the Virtual DOM when you click Increment?**
React creates a new Virtual DOM snapshot, compares it to the old one, finds only the count text changed, and updates just that one node in the real DOM.

---

## Module 3 – List + Props + `map()`

**What does the `key` prop do?**
It gives React a unique ID for each list item so it knows exactly which item changed, was added, or was removed without re-rendering the whole list.

**Why should a child not mutate props?**
Props belong to the parent. Changing them from the child creates two places controlling the same data, which causes bugs. The child should tell the parent via a callback and let the parent update state.

---

## Module 4 – FilteredList + Search + Dropdown

**How do the search input and dropdown work together?**
Both are tied to state. Every change calls `setState()`, which re-renders the component. The filter function then checks each item against both values at the same time and returns only matches.

**Why derive filtered results instead of storing them in state?**
Storing a separate filtered array means keeping it in sync manually. Deriving it on every render means it is always correct automatically.

---

## Module 5 – App.js Integration

**Why does App own the shared data?**
So there is one source of truth. If each component stored its own copy the data could get out of sync. App holds it and passes it down as props.

**Which elements re-render when the counter increments?**
Only the count value inside Counter. Everything else on the page stays the same because its props and state did not change.

---

## Custom Styling

**Which styling choice gave the biggest readability improvement?**
Spacing and text hierarchy. Consistent padding between sections and a clear accent color for headings made the layout easy to scan without reading everything.

**Why use CSS variables?**
One variable change updates every component at once, keeping the whole app visually consistent with minimal effort.

---

## Virtual DOM Observation (Mini Build)

Clicking "Update Message" only changed the text inside the status span. Every other element on the page stayed untouched. React calculated the smallest possible update and applied only that.
