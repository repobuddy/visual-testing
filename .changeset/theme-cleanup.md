---
'storybook-addon-vis': minor
'vitest-plugin-vis': minor
---

A theme function of `auto` can return a cleanup function, like the cleanup of `useEffect`. `vis` calls it after the snapshot of that theme, even if the snapshot fails, so a theme no longer leaves the page changed for the next theme, the next test, or an `afterEach` hook such as the a11y check.

```ts
addonVis({
	auto: {
		light() {},
		dark() {
			document.documentElement.classList.add('twds-dark')
			return () => document.documentElement.classList.remove('twds-dark')
		},
	},
})
```

`reset` keeps working and runs once after the last theme and its cleanup.
