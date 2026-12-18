---
name: review-demos
description: >
  Review Felt element demos and documentation for correctness, clarity, and
  visual quality. Use when asked to review demos, audit docs, or check examples.
tools: Read, Glob, Grep, Bash
---

# Felt Demo and Documentation Review

Review demos in `elements/felt-{name}/demo/` as public documentation. They
should communicate correct, accessible usage rather than merely exercise code.

## Prerequisites

Start the local documentation server when visual inspection is required:

```sh
npm run dev
```

The configured CEM server is available on port 8000 unless that port has been
changed locally.

## Review workflow

### 1. Inventory usage

Read every demo, the element source, its tests, and the generated CEM manifest.
List supported public states, slots, attributes, and events. Identify which
ones each demo communicates.

### 2. Demo quality

For each demo, verify:

- [ ] It is valid, complete HTML appropriate for direct browser viewing.
- [ ] It imports the element with a module script and uses the intended public
  API.
- [ ] `index.html` is the simplest useful example.
- [ ] Additional demos focus on one meaningful variant or interaction.
- [ ] It avoids irrelevant wrappers, fake data, and non-functional controls.
- [ ] It models accessible authoring: labels, names, keyboard use, and status
  messages are present where needed.
- [ ] It does not teach unsupported, private, or deprecated APIs.

### 3. Visual and interaction check

Inspect the demos in a browser and test each supported state:

- layout at narrow and wide sizes;
- focus visibility, hover and disabled states;
- light/dark colour behaviour if supported;
- keyboard operation and focus order; and
- console errors and failed network imports.

Check that the demo URL CEM serves corresponds to the source convention:

`/elements/felt-{name}/demo/{demo}.html`.

### 4. Documentation coverage

- [ ] Public API is documented in source so `npm run analyze` includes it.
- [ ] Every documented customization point has an example or clear reason not
  to include one.
- [ ] Element names, imports, and paths match the package's ESM output.
- [ ] Generated `custom-elements.json` includes the element after analysis.

### 5. Report

```markdown
## Demo and docs review: felt-{name}

### Missing coverage

### Incorrect or inaccessible examples

### Visual or interaction issues

### Suggestions
```

Distinguish defects that would teach consumers the wrong usage from optional
examples that would improve discoverability.
