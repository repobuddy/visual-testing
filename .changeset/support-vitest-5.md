---
'storybook-addon-vis': minor
'vitest-plugin-vis': minor
---

Support Vitest 5: the `vitest` and `@vitest/browser*` peer dependencies now accept `^4 || ^5`.

`toMatchImageSnapshot()` is now typed through the global `Chai.Assertion` interface instead of `jest.Matchers`. Vitest 5 no longer reads the global `jest` namespace, while both Vitest 4 and 5 build `Assertion` from `Chai.Assertion`.

`fullPage` page snapshots capture the whole page on Vitest 5. Vitest 5 sizes the test iframe itself instead of through its container, so the snapshot was cropped to the viewport.
