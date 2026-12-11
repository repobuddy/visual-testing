---
'storybook-addon-vis': patch
---

Import `visAnnotations` from `storybook-addon-vis` in `.storybook/preview.ts` in the docs and test cases.

`storybook-addon-vis/vitest-setup` imports `vitest`. In `storybook dev`, `storybook/test` has already defined `Symbol.for('matchers-object')`, so Vitest skips defining its Jest matchers object and every story fails with `Cannot read properties of undefined (reading 'customEqualityTesters')`. The main entry exports the same `visAnnotations` without importing `vitest`.
