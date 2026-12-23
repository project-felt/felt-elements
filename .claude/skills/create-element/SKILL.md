---
name: create-element
description: >
  Create a new Felt web component. Use when asked to create, build, implement,
  or add a new element from scratch.
tools: Read, Glob, Grep, Bash
---

# Create a Felt Element

Build accessible, standards-based Lit web components for the Felt Design
System. Every public element name must start with `felt-`.

## Prerequisites

- Run `npm run dev` when inspecting demos locally.
- When a Figma file, node, or URL is supplied, use Figma MCP to inspect the
  component, variants, states, layout, tokens, and documented interactions.
- Read the relevant Felt API specification, design-system documentation, issue
  tracker ticket, and acceptance criteria before choosing an API.
- Use `npm run new -- felt-{name}` to create the initial file structure.

## Workflow

### 1. Gather the source of truth

Use Figma MCP as the visual-design source of truth when a Figma reference is
available. Record the component's variants, states, spacing, typography,
colours, responsive behaviour, and interaction annotations.

Read the linked API specification and issue-tracking ticket as the behavioural
source of truth. Capture acceptance criteria, compatibility constraints, and
accessibility requirements before designing the element API.

If a Figma reference, API specification, or issue is unavailable, state the
missing input and the assumptions required to proceed. If sources conflict,
surface the conflict to the user rather than silently choosing one.

### 2. Define the element contract

Before writing code, identify the element's purpose, supported states,
keyboard interactions, form-association needs, public properties, attributes,
slots, events, CSS custom properties, and CSS parts. Consult the appropriate
[ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) pattern
for interactive widgets.

Use web-platform APIs where they fit:

- Use a default slot for primary content and named slots for distinct semantic
  regions.
- Prefer native controls, `<dialog>`, `<details>`, and CSS container queries
  over reimplementing their behaviour.
- Use `ElementInternals` and form-associated custom elements only where the
  element genuinely needs form participation or custom accessibility semantics.
- Use attributes for simple declarative values and properties for rich values
  that cannot be represented safely in HTML.

Keep the API small: additions are easy; removals are breaking changes.

### 3. Create the scaffold

Run:

```sh
npm run new -- felt-{name}
```

The generator enforces lowercase, hyphenated names beginning with `felt-` and
creates `elements/felt-{name}/` with source, tests, and an initial demo.

### 4. Implement the element

- Implement the element in `elements/felt-{name}/felt-{name}.ts` with Lit.
- Register exactly the generated custom-element name and declare it in
  `HTMLElementTagNameMap`.
- Import local source files using their `.js` specifiers so built output and
  browser tests resolve consistently.
- Use reactive properties for public state; do not expose implementation state
  as attributes.
- Dispatch native event names when wrapping a native control. Make events that
  can prevent a state-changing action cancelable.
- Document public class members, slots, events, CSS parts, and custom
  properties so CEM can include them in `custom-elements.json`.

### 5. Style deliberately

- Scope styles to the shadow root and keep the template shallow.
- Use logical properties rather than directional `left`/`right` properties.
- Use private `--_` custom properties for implementation details.
- Expose a public custom property or part only when consumers have a concrete,
  supported customization need.
- Do not rely on `:host-context`, `:host(:has())`, or selectors with poor
  cross-browser support.

### 6. Add demos and tests

- Keep demos in `elements/felt-{name}/demo/`; `demo/index.html` should show the
  simplest complete use.
- Add focused demos for meaningful variants, states, slots, and theming.
- Write browser tests in `elements/felt-{name}/test/*.spec.ts` for the public
  contract: rendering, attributes/properties, events, keyboard behaviour, and
  form behaviour where applicable.
- Test observable behaviour rather than private shadow-DOM implementation.

### 7. Validate

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Finish by running the `review-api`, `review-demos`, and `review-a11y` skills
when the element has an API, demo, or accessibility surface to review.
