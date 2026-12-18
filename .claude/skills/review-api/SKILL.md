---
name: review-api
description: >
  Review a Felt element's HTML, CSS, JavaScript, CEM documentation, and test
  contract. Use when asked to review an API, audit element quality, or review
  code before a pull request.
tools: Read, Glob, Grep, Bash
---

# Felt Element API Review

Review an element at `elements/felt-{name}/` against the web-platform-first
conventions used by this repository.

## 1. Read the complete surface

Read the main TypeScript file, adjacent CSS, `test/` files, and `demo/` files.
Also search the repository for the tag name and imports. Identify the actual
public contract before commenting on implementation choices.

## 2. API checklist

### Attributes and properties

- [ ] Tag name starts with `felt-`.
- [ ] Boolean attributes use presence/absence, not `"true"` and `"false"`.
- [ ] Multi-word attributes are dash-case and class properties camelCase.
- [ ] Mutually exclusive states use one enum-like attribute rather than many
  booleans.
- [ ] Arrays and objects are not reflected to attributes.
- [ ] Native attributes are not unnecessarily redeclared.
- [ ] Internal state is not public API.
- [ ] Defaults are useful and documented.

### Composition and events

- [ ] Slots are semantic and a default slot is used for primary content.
- [ ] Empty slot containers do not create confusing layout or semantics.
- [ ] Events have stable names and document when they fire.
- [ ] State-changing events are cancelable when consumers need to prevent the
  default action.
- [ ] No public API requires light-DOM classes.

### Styling API

- [ ] Public CSS custom properties and parts have a documented consumer use.
- [ ] Implementation-only custom properties start with `--_`.
- [ ] Public custom-property defaults are used at the point of consumption,
  rather than forcing values on `:host`.
- [ ] CSS uses logical properties and avoids unsupported shadow-DOM selectors.

## 3. Lit and code review

- [ ] Rendering is declarative; `render()` has no side effects.
- [ ] Browser-only APIs are guarded where server rendering could evaluate code.
- [ ] Lifecycle work occurs in the appropriate Lit lifecycle method.
- [ ] The template is semantic and has no unnecessary wrappers.
- [ ] Public members have CEM-friendly JSDoc.
- [ ] CSS custom properties, parts, slots, and events are documented for CEM.

Run targeted checks when appropriate:

```sh
npx eslint 'elements/felt-{name}/**/*.ts'
npx stylelint 'elements/felt-{name}/**/*.css' --allow-empty-input
npm run analyze
```

## 4. Test review

- [ ] Tests cover the public API rather than private implementation details.
- [ ] Keyboard interactions are tested for interactive elements.
- [ ] Form value, validity, and submission are tested for form-associated
  elements.
- [ ] Tests cover cancelled events and disabled states where applicable.
- [ ] Demos and tests cover meaningful states and slot combinations.

## 5. Report

Use this format:

```markdown
## API Review: felt-{name}

### Critical issues

### Warnings

### Suggestions

### Verified behaviour
```

Separate release-blocking compatibility or accessibility defects from optional
style suggestions. Explain the observable impact and a concrete fix.
