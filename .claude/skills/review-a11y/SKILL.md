---
name: review-a11y
description: >
  Audit a Felt element's semantics, keyboard support, and accessible name and
  state. Use when asked to review accessibility, check a11y, audit WCAG,
  screen-reader behaviour, keyboard navigation, or ARIA.
tools: Read, Glob, Grep, Bash
---

# Felt Accessibility Review

Review the computed user experience, not merely the presence of ARIA
attributes. Native semantics and `ElementInternals` can produce correct
accessibility information without matching a particular DOM attribute pattern.

## Prerequisites

- Start `npm run dev` for demo inspection.
- Read the element's source, styles, tests, and all demos.
- Identify applicable [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/)
  guidance before auditing a composite widget.

## 1. Identify states and relationships

List every supported state: default, disabled, focused, expanded, selected,
checked, loading, invalid, read-only, and error where applicable. Also list
relationships such as label, description, controlled content, error message,
or active descendant.

## 2. Semantics and naming

- [ ] Prefer native HTML semantics before adding ARIA roles.
- [ ] Each interactive control has a stable accessible name.
- [ ] Labels and descriptions continue to work when content is provided by a
  slot.
- [ ] Roles, values, and state are exposed accurately.
- [ ] No contradictory or redundant ARIA is applied.
- [ ] Landmark roles are used only when they meaningfully improve navigation.
- [ ] Form-associated elements expose value, validity, labels, and errors as
  expected.

## 3. Keyboard and focus

Exercise the element with the keyboard in a browser:

- [ ] All interactive controls are reachable.
- [ ] Tab order is logical and focus is visible.
- [ ] Arrow-key, Escape, Enter, and Space behaviour follows the native control
  or applicable ARIA pattern.
- [ ] Dialogs manage focus correctly and restore it on close.
- [ ] Disabled controls cannot receive unintended focus or interaction.

## 4. Inspect accessible output

For every meaningful demo and state, inspect the browser accessibility tree in
at least one supported browser. When browser automation is available, compare
Chromium and Firefox because shadow DOM and `ElementInternals` relationships
can differ between engines.

Verify roles, names, values, states, and relationships after real interaction.
Do not mark a state as verified solely because an ARIA attribute exists in the
DOM.

## 5. Check demos and tests

- [ ] Demos model correct labels and instructions.
- [ ] Colour is not the only means of conveying status.
- [ ] Text and component contrast are sufficient for the intended states.
- [ ] Browser tests cover keyboard behaviour and observable accessibility
  behaviour where the current test tooling supports it.

## 6. Report

```markdown
## Accessibility review: felt-{name}

### Critical issues

### Browser differences

### Warnings

### Verified states

### Recommendations
```

For each issue, name the affected user interaction, state the expected outcome,
and give a platform-appropriate fix. Do not prescribe ARIA when native HTML
solves the problem.
