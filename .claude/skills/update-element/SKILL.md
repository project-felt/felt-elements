---
name: update-element
description: >
  Update an existing Felt element while preserving its supported public
  contract. Use when asked to update, redesign, rename, or extend an element.
tools: Read, Glob, Grep, Bash
---

# Update a Felt Element

Update an existing `felt-*` element intentionally. Treat its attributes,
properties, slots, events, CSS parts, custom properties, and import paths as
public API.

## Workflow

### 1. Understand the current contract

Read the element source, styles, tests, demos, generated CEM entry, and all
repository references to its tag name. Record:

- current public API and documented defaults;
- accessibility and keyboard behaviour;
- demo coverage and supported states;
- consumer-visible CSS customization points; and
- existing test coverage.

Use `rg 'felt-{name}'` to find dependent elements, documentation, and tests.

### 2. Design the change

Prefer backward-compatible additions. Before renaming or removing any public
surface, explain the breaking change, migration path, and versioning impact to
the user. Do not silently change the meaning of an attribute or event.

For an API redesign, prefer native HTML and platform behaviours over a
framework-shaped API. Keep boolean attributes presence-based, use dash-case
attributes with camelCase properties, and avoid reflecting objects or arrays.

### 3. Implement consistently

- Keep the element directory and primary module named `felt-{name}`.
- Update TypeScript, CSS, tests, demos, JSDoc, and cross-element imports in the
  same change.
- Preserve `.js` import specifiers for TypeScript source imports.
- Add or update tests for every changed public behaviour.
- Add demos for new states or usage patterns so CEM discovers them.

### 4. Verify migration safety

- Search for stale tag names, import paths, and documentation.
- Confirm the generated manifest describes the updated public API:
  `npm run analyze`.
- If a rename is required, provide a migration note and, where feasible, a
  temporary compatibility strategy approved by the user.

### 5. Validate

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Run `review-api`, `review-demos`, and `review-a11y` before considering the
change complete.
