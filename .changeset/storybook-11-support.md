---
"storybook-addon-vis": major
---

Require Storybook 11. The `storybook` and `@storybook/addon-vitest` peer ranges are now `^11.0.0`; Storybook 10 is no longer supported.

The Vis panel uses Storybook 11's manager APIs (`storybook/theming/emotion`, `ToggleButton`), and `toMatchImageSnapshot()` is typed on the `expect` from `storybook/test`.
