---
'storybook-addon-vis': minor
---

Add the `tests` option to `addonVis()` to snapshot only the story, not its `story.test()` child tests ([#1065](https://github.com/repobuddy/visual-testing/issues/1065)).

```ts
addonVis({ auto: true, tests: false })
```

A child test that sets `parameters.snapshot.enable: true` still takes its snapshot.
A `snapshot` tag on a child test does not turn it back on, because the child test inherits the `snapshot` tag of its story.
The option relies on the `test-fn` tag that Storybook adds to each child test.

`tests` defaults to `true`, so nothing changes unless you set it.
