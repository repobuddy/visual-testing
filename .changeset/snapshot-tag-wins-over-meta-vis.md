---
'storybook-addon-vis': major
---

The `snapshot` tag and `parameters.snapshot` now win over the `meta.vis` that a Vitest hook sets before the story runs ([#1063](https://github.com/repobuddy/visual-testing/issues/1063)).

Before, `visAnnotations` spread the Vitest test's `meta.vis` last, so `beforeEach(() => setAutoSnapshotOptions(false))` in `vitest.setup.ts` silently turned off every story tagged `snapshot`.
Now the options resolve this way:

- `enable` comes from `parameters.snapshot.enable`, then from the `snapshot`/`!snapshot` tags. `meta.vis.enable` applies only to a story that sets neither.
- Any other option in `meta.vis`, such as `failureThreshold` or `timeout`, still applies unless `parameters.snapshot` sets the same option.
- `tags` is always the story's tags.

**Migration.** If you call `setAutoSnapshotOptions()` in a Vitest `beforeEach` to force options on story tests:

- To turn off snapshots for a story, tag it `!snapshot` (on the story, the meta, or the preview) or set `parameters.snapshot.enable` to `false`.
- To force an option that `parameters.snapshot` also sets, call `setAutoSnapshotOptions()` in the story's own `beforeEach` or `play`, which run after `visAnnotations`.
