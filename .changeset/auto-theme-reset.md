---
'storybook-addon-vis': minor
'vitest-plugin-vis': minor
---

Add the `reset` option to `addonVis()` and `vis.setup()` ([#1064](https://github.com/repobuddy/visual-testing/issues/1064)).

The theme functions of `auto` leave the last theme applied, so the next test starts in it, and an `afterEach` hook that runs after the snapshots, such as the a11y check of `addonA11y()` listed before `addonVis()`, sees it. `reset` runs once after the last theme of each test that takes auto snapshots, even if a theme fails, and restores the page:

```ts
addonVis({
	auto: {
		light() { document.documentElement.classList.remove('dark') },
		dark() { document.documentElement.classList.add('dark') },
	},
	reset() { document.documentElement.classList.remove('dark') },
})
```

Without `reset`, nothing changes.
