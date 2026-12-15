# felt-elements
Felt Elements is a reusable library of accessible, standards-based web components that delivers the Felt Design System’s visual language and interaction patterns across applications. It helps teams build consistent, composable, high-quality interfaces faster, regardless of the framework.

## Project layout

- `elements/` — public web components and their unit tests.
- `lib/` — shared component utilities.
- `uxdot/` — internal UX and documentation helpers.
- `docs/` — build-time documentation modules.

Each directory is a TypeScript project reference. `npm run build` compiles the
projects to `dist/`; Wireit coordinates builds, linting, and browser tests.

## Commands

```sh
npm run build
npm run lint
npm run typecheck
npm test
npm run start
npm run new -- felt-example
```

`npm run new` prompts for an element name (or accepts one after `--`). Names
must start with `felt-`, for example `felt-button`.
