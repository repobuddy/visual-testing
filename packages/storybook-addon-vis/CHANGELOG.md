# CHANGE LOG

## 5.1.1

### Patch Changes

- [#1103](https://github.com/repobuddy/visual-testing/pull/1103) [`d5d1e99`](https://github.com/repobuddy/visual-testing/commit/d5d1e99a3a6d70548896a782666f2a6dc20668aa) Thanks [@bartschriever](https://github.com/bartschriever)! - Show CSF Next `story.test()` snapshots in the Vis panel without colliding with prefix-sharing story ids.

## 5.1.0

### Minor Changes

- [#1082](https://github.com/repobuddy/visual-testing/pull/1082) [`4b4d813`](https://github.com/repobuddy/visual-testing/commit/4b4d813cd77725d28235df1e096702de1db64d27) Thanks [@luizfnascimento](https://github.com/luizfnascimento)! - Support Vitest 5: the `vitest` and `@vitest/browser*` peer dependencies now accept `^4 || ^5`.
  
  `toMatchImageSnapshot()` is now typed through the global `Chai.Assertion` interface instead of `jest.Matchers`. Vitest 5 no longer reads the global `jest` namespace, while both Vitest 4 and 5 build `Assertion` from `Chai.Assertion`.
  
  `fullPage` page snapshots capture the whole page on Vitest 5. Vitest 5 sizes the test iframe itself instead of through its container, so the snapshot was cropped to the viewport.

- [#1083](https://github.com/repobuddy/visual-testing/pull/1083) [`48015b1`](https://github.com/repobuddy/visual-testing/commit/48015b1fc6a9b93a20f1fe47ed533dc4be3901bc) Thanks [@unional](https://github.com/unional)! - A theme function of `auto` can return a cleanup function, like the cleanup of `useEffect`. `vis` calls it after the snapshot of that theme, even if the snapshot fails, so a theme no longer leaves the page changed for the next theme, the next test, or an `afterEach` hook such as the a11y check.
  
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

### Patch Changes

- [#1081](https://github.com/repobuddy/visual-testing/pull/1081) [`6ff1f25`](https://github.com/repobuddy/visual-testing/commit/6ff1f25256834d0514df25da660e1d359503e6ec) Thanks [@luizfnascimento](https://github.com/luizfnascimento)! - Import `visAnnotations` from `storybook-addon-vis` in `.storybook/preview.ts` in the docs and test cases.
  
  `storybook-addon-vis/vitest-setup` imports `vitest`. In `storybook dev`, `storybook/test` has already defined `Symbol.for('matchers-object')`, so Vitest skips defining its Jest matchers object and every story fails with `Cannot read properties of undefined (reading 'customEqualityTesters')`. The main entry exports the same `visAnnotations` without importing `vitest`.
- Updated dependencies [[`4b4d813`](https://github.com/repobuddy/visual-testing/commit/4b4d813cd77725d28235df1e096702de1db64d27), [`48015b1`](https://github.com/repobuddy/visual-testing/commit/48015b1fc6a9b93a20f1fe47ed533dc4be3901bc)]:
  - vitest-plugin-vis@6.1.0

## 5.0.0

### Major Changes

- [#1069](https://github.com/repobuddy/visual-testing/pull/1069) [`a824627`](https://github.com/repobuddy/visual-testing/commit/a824627ffce72bf3c95003f36f6e1e0cc48d0a5b) Thanks [@unional](https://github.com/unional)! - The `snapshot` tag and `parameters.snapshot` now win over the `meta.vis` that a Vitest hook sets before the story runs ([#1063](https://github.com/repobuddy/visual-testing/issues/1063)).
  
  Before, `visAnnotations` spread the Vitest test's `meta.vis` last, so `beforeEach(() => setAutoSnapshotOptions(false))` in `vitest.setup.ts` silently turned off every story tagged `snapshot`.
  Now the options resolve this way:
  
  - `enable` comes from `parameters.snapshot.enable`, then from the `snapshot`/`!snapshot` tags. `meta.vis.enable` applies only to a story that sets neither.
  - Any other option in `meta.vis`, such as `failureThreshold` or `timeout`, still applies unless `parameters.snapshot` sets the same option.
  - `tags` is always the story's tags.
  
  **Migration.** If you call `setAutoSnapshotOptions()` in a Vitest `beforeEach` to force options on story tests:
  
  - To turn off snapshots for a story, tag it `!snapshot` (on the story, the meta, or the preview) or set `parameters.snapshot.enable` to `false`.
  - To force an option that `parameters.snapshot` also sets, call `setAutoSnapshotOptions()` in the story's own `beforeEach` or `play`, which run after `visAnnotations`.

- [#1057](https://github.com/repobuddy/visual-testing/pull/1057) [`9751933`](https://github.com/repobuddy/visual-testing/commit/975193386ac1da8f750e09017ff68a9a329614d2) Thanks [@unional](https://github.com/unional)! - Require Storybook 11. The `storybook` and `@storybook/addon-vitest` peer ranges are now `^11.0.0`; Storybook 10 is no longer supported.
  
  The Vis panel uses Storybook 11's manager APIs (`storybook/theming/emotion`, `ToggleButton`), and `toMatchImageSnapshot()` is typed on the `expect` from `storybook/test`.

- [#1021](https://github.com/repobuddy/visual-testing/pull/1021) [`ddc71f6`](https://github.com/repobuddy/visual-testing/commit/ddc71f69889abe21ed660f53bdeb3a9d0ab5fcd9) Thanks [@unional](https://github.com/unional)! - The Vis panel now reads the snapshot folders the tests write to: the same `snapshotRootDir` and `snapshotSubpath` in `visProjects` resolve to the same folders as in `vis()` or `storybookVis()` ([#1001](https://github.com/repobuddy/visual-testing/issues/1001)).
  
  **Changed in `storybook-addon-vis`. Check your `visProjects` if you set these:**
  
  - A string `snapshotRootDir` now gets `<platform>` (CI) or `local` added, as in the plugin. `'__vis__'` now reads `__vis__/local` on your machine, not `__vis__`. If you listed a full folder such as `'__vis__/linux'`, return it from a function to keep reading it: `snapshotRootDir: () => '__vis__/linux'`.
  - A `snapshotSubpath` function now receives the story path without the leading `./` (`src/button.stories.tsx`, not `./src/button.stories.tsx`), the same value the plugin passes. Remove any `./` handling from it.
  - A `snapshotRootDir` function now receives the same fields as in the plugin. `rootDir` is `'__vis__'`. `projectName`, `browserName`, and `providerName` come from new optional fields of the same names on the `visProjects` entry. `screenshotFailures` and `screenshotDirectory` are `undefined`.
  
  The default config (`visProjects: [{}]`, or no `snapshotRootDir`) reads the same folders as before.
  
  `vitest-plugin-vis/server-utils` now exports `resolveSnapshotRootDirOption()`, `getSnapshotSubpath()`, and the `SnapshotRootDirContext` type, which the addon uses. `getSnapshotSubpath()` removes a leading `./` from the path.

### Minor Changes

- [#1071](https://github.com/repobuddy/visual-testing/pull/1071) [`d15e39d`](https://github.com/repobuddy/visual-testing/commit/d15e39d5a4a148ef78accac36fc58aed33535bf5) Thanks [@unional](https://github.com/unional)! - Add the `tests` option to `addonVis()` to snapshot only the story, not its `story.test()` child tests ([#1065](https://github.com/repobuddy/visual-testing/issues/1065)).
  
  ```ts
  addonVis({ auto: true, tests: false })
  ```
  
  A child test that sets `parameters.snapshot.enable: true` still takes its snapshot.
  A `snapshot` tag on a child test does not turn it back on, because the child test inherits the `snapshot` tag of its story.
  The option relies on the `test-fn` tag that Storybook adds to each child test.
  
  `tests` defaults to `true`, so nothing changes unless you set it.

- [#1070](https://github.com/repobuddy/visual-testing/pull/1070) [`a135aa0`](https://github.com/repobuddy/visual-testing/commit/a135aa0af80db566418cd8cd0ad6f74329a70771) Thanks [@unional](https://github.com/unional)! - Add the `reset` option to `addonVis()` and `vis.setup()` ([#1064](https://github.com/repobuddy/visual-testing/issues/1064)).
  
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

### Patch Changes

- Updated dependencies [[`a135aa0`](https://github.com/repobuddy/visual-testing/commit/a135aa0af80db566418cd8cd0ad6f74329a70771), [`6b83496`](https://github.com/repobuddy/visual-testing/commit/6b834962ced62bbeef603d9c1629d6d2a9eeb54a), [`ddc71f6`](https://github.com/repobuddy/visual-testing/commit/ddc71f69889abe21ed660f53bdeb3a9d0ab5fcd9)]:
  - vitest-plugin-vis@6.0.0

## 4.8.0

### Minor Changes

- [#1037](https://github.com/repobuddy/visual-testing/pull/1037) [`ec0f3c4`](https://github.com/repobuddy/visual-testing/commit/ec0f3c45ee1c830b936ea7b0f506c1a9b37eaa25) Thanks [@unional](https://github.com/unional)! - Add the `storybook-addon-vis prune [--dry-run]` command. It runs the `vitest-plugin-vis prune` command of the `vitest-plugin-vis` the addon depends on, so addon users can run it with their package manager without `npx` or `pnpm dlx` fetching a different version.

- [#1033](https://github.com/repobuddy/visual-testing/pull/1033) [`8660a45`](https://github.com/repobuddy/visual-testing/commit/8660a45a9da43df6bfdfe13e7894eb63026437da) Thanks [@unional](https://github.com/unional)! - Ship the `remove-obsolete-image-snapshots` agent skill. It tells a coding agent to run the full suite, read the obsolete image snapshot list, keep the baselines of tests that run only on some platforms or runs, and remove the rest with `-u` or `vitest-plugin-vis prune`.

### Patch Changes

- Updated dependencies [[`ec0f3c4`](https://github.com/repobuddy/visual-testing/commit/ec0f3c45ee1c830b936ea7b0f506c1a9b37eaa25), [`8660a45`](https://github.com/repobuddy/visual-testing/commit/8660a45a9da43df6bfdfe13e7894eb63026437da), [`b423380`](https://github.com/repobuddy/visual-testing/commit/b4233806626f3aceef39659365627cc7b001125b)]:
  - vitest-plugin-vis@5.7.0

## 4.7.0

### Minor Changes

- [#1028](https://github.com/repobuddy/visual-testing/pull/1028) [`03c1da1`](https://github.com/repobuddy/visual-testing/commit/03c1da151291802d61b93391da01c391af6b84fb) Thanks [@unional](https://github.com/unional)! - Write a whole-image review image when cropping does not help, and add `reviewImage: 'full'`.
  
  When a failed snapshot's review image cannot be cropped to its changed regions
  (the image size changed, more than 5 regions, the regions cover more than half of the image, or no region is found),
  `<name>.review.png` now places the whole baseline, result, and diff side by side instead of being skipped.
  The smaller image is padded to the larger size when the size changed.
  The `Review:` line says `(baseline, result, diff of the whole image; not cropped, <reason>)`.
  
  `reviewImage` also accepts `'full'` to always write the whole-image review, like the composite image of `jest-image-snapshot`.
  In `storybook-addon-vis`, `storybookVis({ reviewImage: 'full' })` takes the same value.

- [#1029](https://github.com/repobuddy/visual-testing/pull/1029) [`5cb6da1`](https://github.com/repobuddy/visual-testing/commit/5cb6da1ee7fc2298aa620dfced2aabc31bf231b4) Thanks [@unional](https://github.com/unional)! - Report obsolete image snapshots at the end of each run, and delete them with `-u`.
  
  The plugin records every baseline a run uses.
  At the end of the run it lists the baselines in the run's snapshot folders that the run did not use,
  like Vitest's `obsolete` count for text snapshots. With `-u`, it deletes them.
  
  It keeps snapshots of skipped, todo, and failed tests, baselines of test files with errors or outside the run,
  and snapshot folders the run did not use, such as other platforms and projects.
  Baselines of test files that are gone are listed only when the run covered the snapshot folder in full.
  
  Snapshots taken in Storybook through `storybook-addon-vis` are tracked the same way.

- [#824](https://github.com/repobuddy/visual-testing/pull/824) [`51f677c`](https://github.com/repobuddy/visual-testing/commit/51f677cd04ffc463f6404037d7bfa72587ae7deb) Thanks [@kohlmannj-nyt](https://github.com/kohlmannj-nyt)! - Re-export Vitest browser's `commands` export (https://vitest.dev/api/browser/commands.html)

### Patch Changes

- [#572](https://github.com/repobuddy/visual-testing/pull/572) [`1bb4cb9`](https://github.com/repobuddy/visual-testing/commit/1bb4cb9675b305a754ed9353472d87072a5ed31d) Thanks [@renovate](https://github.com/apps/renovate)! - Build with `tsdown` 0.22. The emitted JavaScript and type declarations are equivalent; only formatting and import style change.
- Updated dependencies [[`03c1da1`](https://github.com/repobuddy/visual-testing/commit/03c1da151291802d61b93391da01c391af6b84fb), [`5cb6da1`](https://github.com/repobuddy/visual-testing/commit/5cb6da1ee7fc2298aa620dfced2aabc31bf231b4), [`1bb4cb9`](https://github.com/repobuddy/visual-testing/commit/1bb4cb9675b305a754ed9353472d87072a5ed31d)]:
  - vitest-plugin-vis@5.6.0

## 4.6.0

### Minor Changes

- [#1017](https://github.com/repobuddy/visual-testing/pull/1017) [`ae0d477`](https://github.com/repobuddy/visual-testing/commit/ae0d4777ced6884287cd399d3696cf5bf7ca3cda) Thanks [@unional](https://github.com/unional)! - Fix `page.toMatchImageSnapshot({ fullPage: true })` so it captures the whole test page, including content below or to the right of the viewport.
  It works with the `playwright` and `webdriverio` providers.
  
  With `playwright`, `page.toMatchImageSnapshot()` now captures the test iframe instead of the Vitest runner page,
  so the image has the size of the test viewport.
  Existing page snapshot baselines may change size and need to be updated.
  
  Add `fullPage` to auto snapshots.
  Set it for all auto snapshots with `vis.setup({ fullPage: true })`,
  for a test with `setAutoSnapshotOptions({ fullPage: true })`,
  or for a story with `parameters: defineAutoSnapshotParam({ fullPage: true })`.

### Patch Changes

- Updated dependencies [[`ae0d477`](https://github.com/repobuddy/visual-testing/commit/ae0d4777ced6884287cd399d3696cf5bf7ca3cda)]:
  - vitest-plugin-vis@5.5.0

## 4.5.0

### Minor Changes

- [#1002](https://github.com/repobuddy/visual-testing/pull/1002) [`3dd963f`](https://github.com/repobuddy/visual-testing/commit/3dd963fdb902b0dfbecf3fccc9d562287e9ea583) Thanks [@unional](https://github.com/unional)! - Add an `animations` option (`'disabled' | 'allow'`, default `'allow'`) to `toMatchImageSnapshot()`, `page.toMatchImageSnapshot()`, `setAutoSnapshotOptions()` and `vis.setup()`. With `'disabled'`, finite CSS animations and transitions are finished and infinite ones are cancelled before the snapshot, so animated components give stable images with both the Playwright and WebdriverIO providers.

- [#1003](https://github.com/repobuddy/visual-testing/pull/1003) [`09440c3`](https://github.com/repobuddy/visual-testing/commit/09440c3d9a0a21c7fcc0535eb89c96b8d016ce45) Thanks [@unional](https://github.com/unional)! - Add a `mask` option to `toMatchImageSnapshot()` (both `expect(...)` and `page.`), `setAutoSnapshotOptions()` and `vis.setup({ auto })`. It takes selectors, locators or elements and paints them over before the snapshot is taken, so content that changes on every run does not fail the comparison. `maskColor` sets the color. It works with the Playwright and WebdriverIO providers.

### Patch Changes

- [#949](https://github.com/repobuddy/visual-testing/pull/949) [`a4ce784`](https://github.com/repobuddy/visual-testing/commit/a4ce78437d5ff697176b25002f411be2868346ef) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update `glob` to v14.

- [#1005](https://github.com/repobuddy/visual-testing/pull/1005) [`3a7ed6e`](https://github.com/repobuddy/visual-testing/commit/3a7ed6e9c1621af94a8535517b6be000f5b44e3a) Thanks [@unional](https://github.com/unional)! - State on the Compare pages that masking is supported.

- [#993](https://github.com/repobuddy/visual-testing/pull/993) [`67ac628`](https://github.com/repobuddy/visual-testing/commit/67ac628e3d6f41cfc8fdfe77e6153180b9595062) Thanks [@unional](https://github.com/unional)! - List the new Vitest plugin guides, examples, troubleshooting and reference pages in `llms.txt`, and document more of the plugin's public API.

- [#992](https://github.com/repobuddy/visual-testing/pull/992) [`b427b9e`](https://github.com/repobuddy/visual-testing/commit/b427b9eb73f88ebaa6e6eeafdda618e971b9ad58) Thanks [@unional](https://github.com/unional)! - Document `addonVis`, `isSnapshotEnabled` and the preset entry in the overview page, and link the new addon guides from `llms.txt`.

- [#988](https://github.com/repobuddy/visual-testing/pull/988) [`42dc3dd`](https://github.com/repobuddy/visual-testing/commit/42dc3ddfa4b18e171ab1da832000fac5220de65b) Thanks [@unional](https://github.com/unional)! - Update the readme, `llms.txt` and `review-image-snapshot-failures` skill links to the new website page locations.
  The old page URLs still redirect to the new ones.

- [#991](https://github.com/repobuddy/visual-testing/pull/991) [`06d72bf`](https://github.com/repobuddy/visual-testing/commit/06d72bfe7490723e77a75dbeb0d6bdea863468ca) Thanks [@unional](https://github.com/unional)! - List the new Visual testing concept pages of the website in `llms.txt`.
- Updated dependencies [[`a4ce784`](https://github.com/repobuddy/visual-testing/commit/a4ce78437d5ff697176b25002f411be2868346ef), [`3a7ed6e`](https://github.com/repobuddy/visual-testing/commit/3a7ed6e9c1621af94a8535517b6be000f5b44e3a), [`3dd963f`](https://github.com/repobuddy/visual-testing/commit/3dd963fdb902b0dfbecf3fccc9d562287e9ea583), [`09440c3`](https://github.com/repobuddy/visual-testing/commit/09440c3d9a0a21c7fcc0535eb89c96b8d016ce45), [`67ac628`](https://github.com/repobuddy/visual-testing/commit/67ac628e3d6f41cfc8fdfe77e6153180b9595062), [`42dc3dd`](https://github.com/repobuddy/visual-testing/commit/42dc3ddfa4b18e171ab1da832000fac5220de65b), [`06d72bf`](https://github.com/repobuddy/visual-testing/commit/06d72bfe7490723e77a75dbeb0d6bdea863468ca)]:
  - vitest-plugin-vis@5.4.0

## 4.4.0

### Minor Changes

- [#970](https://github.com/repobuddy/visual-testing/pull/970) [`830f5c4`](https://github.com/repobuddy/visual-testing/commit/830f5c448ade9b1d395b6840d618221c62000841) Thanks [@unional](https://github.com/unional)! - The `Vis` panel compares a failed snapshot the way GitHub compares images.
  Pick side by side, swipe, or onion skin to compare the baseline with the result, or pick Diff to see the diff image.
  Snapshots that passed show the baseline as before.
  When a failed snapshot has no result image, such as one from an older run, the panel shows its images one after another as before.

### Patch Changes

- Updated dependencies [[`830f5c4`](https://github.com/repobuddy/visual-testing/commit/830f5c448ade9b1d395b6840d618221c62000841)]:
  - vitest-plugin-vis@5.3.0

## 4.3.5

### Patch Changes

- [#962](https://github.com/repobuddy/visual-testing/pull/962) [`1847b46`](https://github.com/repobuddy/visual-testing/commit/1847b4685a93cc9f402e2944486202b6fc1a2ea3) Thanks [@unional](https://github.com/unional)! - Point the package readmes and the `review-image-snapshot-failures` skill at the documentation website.
  Each readme now has install, minimal configuration, an example, a version compatibility table, and links to the matching website pages.
  The skill links the "Reviewing Failures with Agents" page on the website instead of a source file.
- Updated dependencies [[`1847b46`](https://github.com/repobuddy/visual-testing/commit/1847b4685a93cc9f402e2944486202b6fc1a2ea3)]:
  - vitest-plugin-vis@5.2.2

## 4.3.4

### Patch Changes

- [#947](https://github.com/repobuddy/visual-testing/pull/947) [`25d682c`](https://github.com/repobuddy/visual-testing/commit/25d682c8aa740a93b0e7a38a74d162b59d479b56) Thanks [@unional](https://github.com/unional)! - Include `CHANGELOG.md` in the published package.
- Updated dependencies [[`25d682c`](https://github.com/repobuddy/visual-testing/commit/25d682c8aa740a93b0e7a38a74d162b59d479b56)]:
  - vitest-plugin-vis@5.2.1

## 4.3.3

### Patch Changes

- [#920](https://github.com/repobuddy/visual-testing/pull/920) [`6c2e58e`](https://github.com/repobuddy/visual-testing/commit/6c2e58e33effd2b74b0156677f5520c6e633ba46) Thanks [@unional](https://github.com/unional)! - When an image snapshot mismatches, find the changed regions and write a review image.
  
  The failure message now lists the changed regions (`Changed:`) and points to a review image (`Review:`).
  The review image (`<name>.review.png`, next to the diff) places the baseline, result, and diff crops of each region side by side,
  so a person or a coding agent can see what changed without opening the full images.
  The regions are also written to `<name>.regions.json` next to the diff.
  The review image is skipped, and the message says why, when the image size changed, there are more than 5 regions, or the regions cover more than half of the image.
  
  Set `reviewImage: false` in `vis()` or `toMatchImageSnapshot()` to not write the review image.
  
  The Storybook Vis panel does not list the review image as a diff.

- [#926](https://github.com/repobuddy/visual-testing/pull/926) [`013d9b6`](https://github.com/repobuddy/visual-testing/commit/013d9b619be2263bd44f0b4f10a9f9b6beaaa66b) Thanks [@unional](https://github.com/unional)! - Ship an `llms.txt` in each package so coding agents can find the entry points and documentation pages.
  It points agents to the new "Reviewing Failures with Agents" page, which tells them to open the review image of a failed image snapshot first, and shows what each view costs in tokens.
  
  Each package is also an agent plugin for Claude Code, Cursor, Codex and Copilot CLI.
  It ships the `review-image-snapshot-failures` skill, which tells an agent to read the error message and the review image before it opens a full image.

- [#946](https://github.com/repobuddy/visual-testing/pull/946) [`65e4177`](https://github.com/repobuddy/visual-testing/commit/65e417723162b80d82a807194bd6336d3f575202) Thanks [@dub578](https://github.com/dub578)! - Decode images in `toImageData` with `createImageBitmap` and close the bitmap after reading the pixels.
  
  `new Image()` + `drawImage` left a full-size decode in Chromium's image decode cache for every compared image,
  so renderer memory grew with each image snapshot comparison.
- Updated dependencies [[`6c2e58e`](https://github.com/repobuddy/visual-testing/commit/6c2e58e33effd2b74b0156677f5520c6e633ba46), [`013d9b6`](https://github.com/repobuddy/visual-testing/commit/013d9b619be2263bd44f0b4f10a9f9b6beaaa66b), [`65e4177`](https://github.com/repobuddy/visual-testing/commit/65e417723162b80d82a807194bd6336d3f575202)]:
  - vitest-plugin-vis@5.2.0

## 4.3.2

### Patch Changes

- [#904](https://github.com/repobuddy/visual-testing/pull/904) [`fd37087`](https://github.com/repobuddy/visual-testing/commit/fd37087fea1b43eb6114d05cfda1fc9535dd00d5) Thanks [@unional](https://github.com/unional)! - Update `type-plus` to 8.0.0.
- Updated dependencies [[`fd37087`](https://github.com/repobuddy/visual-testing/commit/fd37087fea1b43eb6114d05cfda1fc9535dd00d5)]:
  - vitest-plugin-vis@5.1.8

## 4.3.1

### Patch Changes

- [#889](https://github.com/repobuddy/visual-testing/pull/889) [`b770cfe`](https://github.com/repobuddy/visual-testing/commit/b770cfe37da3161c393d6414cea202fe33114b34) Thanks [@unional](https://github.com/unional)! - Fix auto snapshots hanging until the test timeout when `subject` matches a hidden element.
  
  The `subject` selector was resolved with `document.querySelector()`, which returns the first match even when it is hidden. In Storybook, a selector such as `button` matched hidden buttons that Storybook adds to the document, so the screenshot waited for that element to become visible until the timeout. Auto snapshots now use the first visible match.
  
  If the selector matches only hidden elements, the snapshot now fails right away with a "not visible" error instead of waiting until the timeout. If it matches nothing, `document.body` is still used.

- [#890](https://github.com/repobuddy/visual-testing/pull/890) [`affac03`](https://github.com/repobuddy/visual-testing/commit/affac0311460f56d3d1c951b6d178445a73fd790) Thanks [@unional](https://github.com/unional)! - Trim leading and trailing whitespace from test and suite names when building the snapshot path ([#847](https://github.com/repobuddy/visual-testing/issues/847)).
  
  Storybook appends two spaces to the `describe` title it generates for a CSF Next story that uses `story.test()`. Those spaces became two dashes in the snapshot folder name, so the snapshots landed under `<story>--/`.
  
  Snapshots of `story.test()` stories now land under `<story>/`. Move or regenerate the existing baselines from `<story>--/` to `<story>/`. Snapshot paths of plain stories and regular tests do not change.
- Updated dependencies [[`b770cfe`](https://github.com/repobuddy/visual-testing/commit/b770cfe37da3161c393d6414cea202fe33114b34), [`affac03`](https://github.com/repobuddy/visual-testing/commit/affac0311460f56d3d1c951b6d178445a73fd790)]:
  - vitest-plugin-vis@5.1.7

## 4.3.0

### Minor Changes

- [#887](https://github.com/repobuddy/visual-testing/pull/887) [`7bc7aee`](https://github.com/repobuddy/visual-testing/commit/7bc7aee0dc9ffc610f7b818898cd00f8031ece37) Thanks [@unional](https://github.com/unional)! - Export `cdp`, a proxy of `cdp()` from `vitest/browser` that is safe to import from stories.
  
  Importing `vitest/browser` directly in a story throws in a plain Storybook preview and blanks the story. `cdp` loads it only during a Vitest browser run, like the existing `page` and `commands` proxies, and session calls made before the import settles wait for it. Calling `cdp()` outside a Vitest browser run throws.
  
  CDP is available only with the Playwright provider on Chromium.

## 4.2.9

### Patch Changes

- [#885](https://github.com/repobuddy/visual-testing/pull/885) [`b674dfe`](https://github.com/repobuddy/visual-testing/commit/b674dfe38412b252f0b6a5a79cbcce4183b17a8f) Thanks [@unional](https://github.com/unional)! - Update `type-plus` to `8.0.0-beta.12`.
  
  `type-plus` 8.0.0-beta.12 no longer exports the distributive `Pick` and `Omit` from its root.
  The public types now use `ObjectPlus.Pick` and `ObjectPlus.Omit`, which behave the same.
- Updated dependencies [[`b674dfe`](https://github.com/repobuddy/visual-testing/commit/b674dfe38412b252f0b6a5a79cbcce4183b17a8f)]:
  - vitest-plugin-vis@5.1.6

## 4.2.8

### Patch Changes

- [#870](https://github.com/repobuddy/visual-testing/pull/870) [`5c2970c`](https://github.com/repobuddy/visual-testing/commit/5c2970c8f2069512dc136ca9e5edd25def39f7db) Thanks [@unional](https://github.com/unional)! - Pin `type-plus` to `8.0.0-beta.10`, exactly.
  
  Both packages already declared `type-plus: ^8.0.0-beta.10` in the last published release
  (`storybook-addon-vis@4.2.7`, `vitest-plugin-vis@5.1.4`), so this is a range tightening,
  not a version move: `type-plus` 8's `typescript >= 5.6.0` peer already reaches consumers
  today, and this change does not alter what a fresh install resolves — it only forecloses
  later `8.0.0-beta.x` prereleases plus `8.0.0` and `8.1.0`.
  
  The version is pinned rather than caret-ranged. `^8.0.0-beta.10` resolves to
  `>=8.0.0-beta.10 <9.0.0-0`, which admits every later 8.0.0 prerelease as well as `8.0.0`
  and `8.1.0` — and 8 is a prerelease line where breaking changes land between betas
  (beta.10 to beta.11 changed `Equal`'s signature and removed `isType.f`). An exact version
  makes each bump a reviewable PR instead of something a lockfile refresh can do silently.
  Move back to a caret when 8.0.0 is stable.
  
  `type-plus` types leak into each package's emitted declarations:
  `storybook-addon-vis`'s `dist/exports/vitest-plugin.d.mts` imports `Omit` from
  `type-plus`; `vitest-plugin-vis`'s `dist/shared/commands.types.d.mts` and
  `dist/server/testing/stubSuite.d.mts` import `Pick` and `RecursivePartial`. None of
  these symbols changed between 7 and 8, so no source change was needed.
- Updated dependencies [[`5c2970c`](https://github.com/repobuddy/visual-testing/commit/5c2970c8f2069512dc136ca9e5edd25def39f7db)]:
  - vitest-plugin-vis@5.1.5

## 4.2.7

### Patch Changes

- [#861](https://github.com/repobuddy/visual-testing/pull/861) [`ee4464a`](https://github.com/repobuddy/visual-testing/commit/ee4464a4ef9e407d8e99c2abcf3387e0e1750b91) Thanks [@unional](https://github.com/unional)! - Depend on `type-plus` `^8.0.0-beta.10` — back on the 8.x line, as a range.
  
  The previous release moved both packages to `^7.6.2`. That was the wrong fix.
  These packages belong on the 8.x line; what was actually broken was that the
  dependency was an *exact* pin (`8.0.0-beta.8`), so it could never resolve
  forward and consumers were stuck on a build with a real CJS packaging defect:
  `8.0.0-beta.8` declares `"type": "module"` but ships a `cjs/` build with no
  `{"type":"commonjs"}` marker, so `require()` of these packages failed with
  `ReferenceError: exports is not defined in ES module scope`.
  
  `type-plus@8.0.0-beta.10` ships that `cjs/package.json` marker and fixes it. The
  dependency is now the range `^8.0.0-beta.10` rather than a pin, so later 8.x
  betas and stable 8.x flow in on their own instead of freezing at one build.
  
  The root barrel of `8.0.0-beta.10` is byte-identical to `8.0.0-beta.8`'s, so
  there is no API change between the two. The local `Merge` alias in
  `vis_server_context.types.ts` stays as-is; it is version-independent.
- Updated dependencies [[`ee4464a`](https://github.com/repobuddy/visual-testing/commit/ee4464a4ef9e407d8e99c2abcf3387e0e1750b91)]:
  - vitest-plugin-vis@5.1.4

## 4.2.6

### Patch Changes

- Updated dependencies [[`62026f5`](https://github.com/repobuddy/visual-testing/commit/62026f5bca4718b34d53495e2934f62645a20d66)]:
  - vitest-plugin-vis@5.1.3

## 4.2.5

### Patch Changes

- [#849](https://github.com/repobuddy/visual-testing/pull/849) [`f450ead`](https://github.com/repobuddy/visual-testing/commit/f450eadb54ea9daf9ce62a227c782b39bf834573) Thanks [@unional](https://github.com/unional)! - Wait for the vitest browser modules before using them.
  
  `commands` and `page` are backed by a dynamic import that nothing awaited, so a
  hook reading `commands.setupVisSuite` before it settled got `undefined` and
  failed with `commands.setupVisSuite is not a function` — inside a genuine vitest
  browser run. Command reads now return a function that waits for the import, and
  the addon's `beforeAll` awaits the module load before touching `page` or the
  current test.

- [`6697a67`](https://github.com/repobuddy/visual-testing/commit/6697a67b874c3943098af77539285f0b92a159ec) Thanks [@unional](https://github.com/unional)! - Raise dependency floors to pull in security fixes.
  
  `glob`, `rimraf`, `pathe`, `dedent`, `is-ci`, and `pixelmatch` move up within
  their existing major, which resolves the advisories reaching the runtime
  dependency tree through `brace-expansion` and `tmp`. No API change.

- [#858](https://github.com/repobuddy/visual-testing/pull/858) [`6f65e20`](https://github.com/repobuddy/visual-testing/commit/6f65e206ab222bbf24f7acdf5e9f4df560d5d442) Thanks [@unional](https://github.com/unional)! - Depend on the stable `type-plus` line instead of an 8.x prerelease.
  
  Both packages carried `"type-plus": "8.0.0-beta.8"` as an exact pin in their
  runtime `dependencies`. `type-plus@latest` is deliberately `7.6.2`; the 8.x line
  is an unfinished major parked in prerelease. The exact pin forced every consumer
  to install that prerelease, and consumers that also depend on something else
  pinning a different 8.x beta resolved two copies of `type-plus`. The pin now
  reads `^7.6.2`.
  
  The only type this needed that 7.x does not export from its root is `Merge`, so
  `Merge` is now declared locally in `vis_server_context.types.ts`. Emitted output
  is otherwise byte-for-byte identical to the build under `8.0.0-beta.8`: the sole
  difference in `dist` is that one alias moving from an import into the file. No
  API change.
- Updated dependencies [[`5364614`](https://github.com/repobuddy/visual-testing/commit/5364614b07e8301250922c190b621300e86ba4fd), [`6697a67`](https://github.com/repobuddy/visual-testing/commit/6697a67b874c3943098af77539285f0b92a159ec), [`6f65e20`](https://github.com/repobuddy/visual-testing/commit/6f65e206ab222bbf24f7acdf5e9f4df560d5d442)]:
  - vitest-plugin-vis@5.1.2

## 4.2.4

### Patch Changes

- [#836](https://github.com/repobuddy/visual-testing/pull/836) [`e135d00`](https://github.com/repobuddy/visual-testing/commit/e135d0086a4e20008edb88f65946f1ab8cc47500) Thanks [@unional](https://github.com/unional)! - Gate the auto-snapshot hooks on the Vitest browser global instead of a general test-environment check.
  
  `beforeAll` and `beforeEach` guarded on `isRunningInTest()` from `@repobuddy/test`, which treats any
  `HeadlessChrome` user agent as a test run. Browsing Storybook with a headless browser — driving it
  with Playwright to debug a story, for example — therefore entered the snapshot setup path, where the
  `vitest/browser` command proxy is empty, and failed with `commands.setupVisSuite is not a function`
  so the preview never rendered.
  
  Both hooks now check `__vitest_browser__`, the same signal the command proxy itself uses, so they
  run exactly when the Vitest commands they depend on are present. This also covers a non-browser
  Vitest run (jsdom or node), which passed the old guard and hit the same empty proxy.
  
  `@repobuddy/test` is no longer a runtime dependency of this package.

## 4.2.3

### Patch Changes

- [`ebdbc5b`](https://github.com/repobuddy/visual-testing/commit/ebdbc5b54b6cf3ba9943230fb074a6415cec3b26) Thanks [@unional](https://github.com/unional)! - Fix `addonVis(options)` type to includes `tags: string[]`.

- [`50d0be7`](https://github.com/repobuddy/visual-testing/commit/50d0be76dbf8e812746bc55abfa7d0cb83840ff2) Thanks [@unional](https://github.com/unional)! - Skip vis suite setup when not running in test

- [`c5d1353`](https://github.com/repobuddy/visual-testing/commit/c5d13531cdc467595688005980ec4e9c4cdf0663) Thanks [@unional](https://github.com/unional)! - Should not add `snapshot` tag if `auto` is not `true`.

- [`f67866f`](https://github.com/repobuddy/visual-testing/commit/f67866f0b43caeeda492d916c8650d6365e273de) Thanks [@unional](https://github.com/unional)! - Fix `defineStorybookVis` returning a `file://` URL instead of a filesystem path.

  `import.meta.resolve` returns a `file://` URL, which `path.join` corrupts when appending `preset` — collapsing `file:///` to `file:/`. Storybook's resolver then silently fails to find `preset.js`, so the addon's `experimental_serverChannel` was never registered and snapshot images never loaded. Wrapping the result with `fileURLToPath` produces a plain filesystem path that resolves correctly.

- [`e4bf5b0`](https://github.com/repobuddy/visual-testing/commit/e4bf5b076f41aea2277aa17d219352cad116aca1) Thanks [@unional](https://github.com/unional)! - Register `toMatchImageSnapshot` at module load time so it is available in Storybook dev mode.

- Updated dependencies [[`581c416`](https://github.com/repobuddy/visual-testing/commit/581c41605e12c06ad0ec4395c3a4f33dc411dc8f)]:
  - vitest-plugin-vis@5.1.1

## 4.2.2

### Patch Changes

- [#739](https://github.com/repobuddy/visual-testing/pull/739) [`66599bc`](https://github.com/repobuddy/visual-testing/commit/66599bc2a3dd3752fe0cb317d9771359cdd8d547) Thanks [@unional](https://github.com/unional)! - Make sure the `visAnnotation.beforeEach` do anything only when it is running in test.

## 4.2.1

### Patch Changes

- [`2370652`](https://github.com/repobuddy/visual-testing/commit/2370652c41be4ddf9dec78a32437e5bf359dceaa) Thanks [@unional](https://github.com/unional)! - Fix manager reference

## 4.2.0

### Minor Changes

- [`4bead0a`](https://github.com/repobuddy/visual-testing/commit/4bead0ac9119f3704a44b3355b4ddc2cd6828dcb) Thanks [@unional](https://github.com/unional)! - Export `visAnnotations` from the main package index and move `expect.extend({ toMatchImageSnapshot })` from a module-level side effect to lazy initialization inside `visAnnotations.beforeEach()`.

  Previously, importing `storybook-addon-vis` or `storybook-addon-vis/vitest-setup` would immediately call `expect.extend` as a side effect. Now the extension is deferred until `visAnnotations.beforeEach()` runs, ensuring it only executes when `storybook/test` is initialized.

## 4.1.0

### Minor Changes

- [#723](https://github.com/repobuddy/visual-testing/pull/723) [`69cde31`](https://github.com/repobuddy/visual-testing/commit/69cde31906e8f4c4ae9a8f7c331ca434e1b7d758) Thanks [@unional](https://github.com/unional)! - Add `createMissingBaseline` for image matchers so a missing baseline can be written without `-u` / `updateSnapshot: 'all'`, and support `vis.setup({ createMissingBaseline: true })` defaults for auto snapshots (overridable per test). Document Storybook Vitest browser limitations for `createMissingBaseline` and the `updateSnapshot` workaround.

- [#723](https://github.com/repobuddy/visual-testing/pull/723) [`fc139fd`](https://github.com/repobuddy/visual-testing/commit/fc139fdca660e203b4126e0d3d791e7ed1eca867) Thanks [@unional](https://github.com/unional)! - Add opt-in `shortenLongSnapshotPaths` to `vis()`: when enabled, if representative **absolute** snapshot paths under `__baselines__` (after `snapshotRootDir` and `snapshotSubpath`) would exceed Windows-safe limits (250 characters or a path segment over 255), keep subpath directories and shorten only the final component to `{firstToken}-{hash12}{ext}` (tersify-style prefix); legacy `taskId-key.png` names are unchanged. Fix `getVisOption` to merge `__default` plugin options with the active Vitest project. Storybook `visProjects` may set `shortenLongSnapshotPaths` for the Vis panel (same semantics as Vitest `vis()`). Export `resolveSnapshotSubpathWithinLimits` from `vitest-plugin-vis/server-utils`. `vitest-plugin-vis/testing` is browser-safe (fixtures only). `getVisOption` and `stubSuite` are available from `vitest-plugin-vis/testing/node` for Node/Vitest project tests.

### Patch Changes

- Updated dependencies [[`69cde31`](https://github.com/repobuddy/visual-testing/commit/69cde31906e8f4c4ae9a8f7c331ca434e1b7d758), [`fc139fd`](https://github.com/repobuddy/visual-testing/commit/fc139fdca660e203b4126e0d3d791e7ed1eca867)]:
  - vitest-plugin-vis@5.1.0

## 4.0.0

### Major Changes

- [#711](https://github.com/repobuddy/visual-testing/pull/711) [`b4c34dc`](https://github.com/repobuddy/visual-testing/commit/b4c34dc9ca71206901811074b92dfd57e7a636ba) Thanks [@unional](https://github.com/unional)! - Remove deprecated setup APIs and align with Vitest 4.

  - **BREAKING:** `createVis` is no longer re-exported from `vitest-plugin-vis/setup`. Import it from `vitest-plugin-vis/setup-api` instead.
  - **BREAKING:** Removed deprecated `vis.presets`, `vis.beforeAll`, and `vis.afterEach` helpers from the object returned by `createVis`. Use `vis.setup()` (and `autoSnapshotMatcher` where you need per-theme snapshots) instead.
  - **BREAKING:** Config preset `none` is renamed to `custom`.
  - **BREAKING:** Removed the `vitest-plugin-vis/presets/enable` entry point; use the `manual` or `auto` preset, or `custom` with your own `vitest.setup.ts`.
  - **BREAKING:** Browser helpers now rely on Vitest 4’s `TestRunner.getCurrentTest` / `getCurrentSuite` (via `vitest` instead of `vitest/suite`). Requires Vitest 4+ in browser projects.

### Patch Changes

- [`397cbe6`](https://github.com/repobuddy/visual-testing/commit/397cbe67219fac3416f8e4113464071c473f217e) Thanks [@unional](https://github.com/unional)! - Remove usage of deprecated `IconButton`.

- Updated dependencies [[`b4c34dc`](https://github.com/repobuddy/visual-testing/commit/b4c34dc9ca71206901811074b92dfd57e7a636ba)]:
  - vitest-plugin-vis@5.0.0

## 3.1.5

### Patch Changes

- Updated dependencies [[`494a8c7`](https://github.com/repobuddy/visual-testing/commit/494a8c70d032c76851d8f6a476480ebaab5a4a76)]:
  - vitest-plugin-vis@4.2.2

## 3.1.4

### Patch Changes

- Updated dependencies [[`76faffe`](https://github.com/repobuddy/visual-testing/commit/76faffefe67cd17bee0f5627f51d71e1fa1322ad)]:
  - vitest-plugin-vis@4.2.1

## 3.1.3

### Patch Changes

- Updated dependencies [[`ad87b83`](https://github.com/repobuddy/visual-testing/commit/ad87b8399a5a5d881aa030e47f4684760b1733a0), [`d0c04d0`](https://github.com/repobuddy/visual-testing/commit/d0c04d0aca1ec6c1deebc0a26d86f1986b1c07d1), [`495d10c`](https://github.com/repobuddy/visual-testing/commit/495d10cfa4c454b351a7c4f8ef33104829a0f560), [`ab4ca8a`](https://github.com/repobuddy/visual-testing/commit/ab4ca8ac669b5d50d1e4d892fa6c5927b77e7f9d), [`7ceb998`](https://github.com/repobuddy/visual-testing/commit/7ceb99899830a48ef99c2c3ea0b6d4b760be9df9), [`1c54a56`](https://github.com/repobuddy/visual-testing/commit/1c54a56baa1136c49eccefe8d7cf0de0332441cf)]:
  - vitest-plugin-vis@4.2.0

## 3.1.2

### Patch Changes

- [#533](https://github.com/repobuddy/visual-testing/pull/533) [`015f203`](https://github.com/repobuddy/visual-testing/commit/015f203377ef62b8a5299ba52c7bd755fcc13ced) Thanks [@unional](https://github.com/unional)! - Move React logic to the panel component.
  This avoids the `invalid hook call` error when using the panel with `@storybook/addon-docs` loaded in the same Storybook instance.

## 3.1.1

### Patch Changes

- [#530](https://github.com/repobuddy/visual-testing/pull/530) [`70b24a5`](https://github.com/repobuddy/visual-testing/commit/70b24a5f3dcec62bd22318a0e0404993e6e8c9ca) Thanks [@unional](https://github.com/unional)! - Downgrade Storybook from 10.2.0 alpha to 10.1.10.
  10.2.0 seems to still take a while to be released.

## 3.1.0

### Minor Changes

- [#496](https://github.com/repobuddy/visual-testing/pull/496) [`bf7fcec`](https://github.com/repobuddy/visual-testing/commit/bf7fcecddbcef502fe71eb2c76217df7c8d037fa) Thanks [@unional](https://github.com/unional)! - Improve support for Storybook CSF Next.
  The setup is now done in `.storybook/preview.ts` instead of `vitest.setup.ts`.

### Patch Changes

- [#496](https://github.com/repobuddy/visual-testing/pull/496) [`557b809`](https://github.com/repobuddy/visual-testing/commit/557b80995320e40a33cf5ca15e6a5705d775b02e) Thanks [@unional](https://github.com/unional)! - Handle case when `storyData` is `undefined`.

- Updated dependencies [[`ea6b3b2`](https://github.com/repobuddy/visual-testing/commit/ea6b3b2d9b343975849fb21b5b39a4f4c97b9b98)]:
  - vitest-plugin-vis@4.1.0

## 3.0.1

### Patch Changes

- [#488](https://github.com/repobuddy/visual-testing/pull/488) [`479e214`](https://github.com/repobuddy/visual-testing/commit/479e21422882109efdb52d0867058ca6ad1855c7) Thanks [@unional](https://github.com/unional)! - Fix crash when running within Storybook.

## 3.0.0

### Major Changes

- [#467](https://github.com/repobuddy/visual-testing/pull/467) [`155fe43`](https://github.com/repobuddy/visual-testing/commit/155fe43b2ca233ab9267099b5f9e7b544827531f) Thanks [@unional](https://github.com/unional)! - Update to Storybook 10

### Minor Changes

- [#467](https://github.com/repobuddy/visual-testing/pull/467) [`6e9ed69`](https://github.com/repobuddy/visual-testing/commit/6e9ed6903e073858c18d4614d598599ce5096f51) Thanks [@unional](https://github.com/unional)! - Add `defineStorybookVis()`

### Patch Changes

- Updated dependencies [[`dcf08aa`](https://github.com/repobuddy/visual-testing/commit/dcf08aa537dd400dab80b642a74e61cfe1366b3b), [`660c153`](https://github.com/repobuddy/visual-testing/commit/660c153c38086773d45b81d529910474a07a6d30)]:
  - vitest-plugin-vis@4.0.0

## 2.1.5

### Patch Changes

- [#476](https://github.com/repobuddy/visual-testing/pull/476) [`e14b67d`](https://github.com/repobuddy/visual-testing/commit/e14b67d8b209678cff57c1a4375160807908b46b) Thanks [@unional](https://github.com/unional)! - Use `jsx: react` instead of `jsx: react-jsx` to fix the `recentlyCreatedOwnerStacks` error when loading the addon panel.

- Updated dependencies [[`0ebfe75`](https://github.com/repobuddy/visual-testing/commit/0ebfe7578794d3f538392c5a20a65a814878f3bc)]:
  - vitest-plugin-vis@3.5.1

## 2.1.4

### Patch Changes

- [#455](https://github.com/repobuddy/visual-testing/pull/455) [`b075e8e`](https://github.com/repobuddy/visual-testing/commit/b075e8e46ed6098f456c2c2ffab482d43f583cba) Thanks [@unional](https://github.com/unional)! - Fix types export for `storybook-addon-vis/vitest-plugin`.

## 2.1.3

### Patch Changes

- Updated dependencies [[`147858a`](https://github.com/repobuddy/visual-testing/commit/147858aff23a1fca22ae2bb3a453c7a8b4eb9e02)]:
  - vitest-plugin-vis@3.5.0

## 2.1.2

### Patch Changes

- Updated dependencies [[`fff3b67`](https://github.com/repobuddy/visual-testing/commit/fff3b67613746f5ca48e3a7bfd988059ae8dd16b)]:
  - vitest-plugin-vis@3.4.1

## 2.1.1

### Patch Changes

- Updated dependencies [[`30026e2`](https://github.com/repobuddy/visual-testing/commit/30026e2a1ac1aceed84cf35b5b13fcc565b39c25)]:
  - vitest-plugin-vis@3.4.0

## 2.1.0

### Minor Changes

- [`05b7ae2`](https://github.com/repobuddy/visual-testing/commit/05b7ae26a604328831f9b3317c99c39bcf73ac93) Thanks [@unional](https://github.com/unional)! - Add CJS support for Storybook `.storybook/main.ts` usage.

## 2.0.7

### Patch Changes

- [`cb735b9`](https://github.com/repobuddy/visual-testing/commit/cb735b93422c254befd37a124785924502b99b5f) Thanks [@unional](https://github.com/unional)! - Revert importing `createVis` from `vitest-plugin-vis/client-api`.
  `createVis` imports `vitest`, which cannot be imported in the client side.
- Updated dependencies [[`cb735b9`](https://github.com/repobuddy/visual-testing/commit/cb735b93422c254befd37a124785924502b99b5f)]:
  - vitest-plugin-vis@3.3.2

## 2.0.6

### Patch Changes

- Updated dependencies [[`5b25658`](https://github.com/repobuddy/visual-testing/commit/5b256581ea5b41816c72bbd25a1271da2c258bd1)]:
  - vitest-plugin-vis@3.3.1

## 2.0.5

### Patch Changes

- [`e1eb154`](https://github.com/repobuddy/visual-testing/commit/e1eb1548c842a3041587bf2f51c54f5d8e83bca4) Thanks [@unional](https://github.com/unional)! - Hide `Vis Panel` on production build

## 2.0.4

### Patch Changes

- [#314](https://github.com/repobuddy/visual-testing/pull/314) [`9bf9224`](https://github.com/repobuddy/visual-testing/commit/9bf9224ff20ed03d378c78be0794a49d3cb9839b) Thanks [@unional](https://github.com/unional)! - Add `@storybook/addon-vitest` as peer dependency.

- Updated dependencies [[`090e613`](https://github.com/repobuddy/visual-testing/commit/090e61305e31c264bfec84a34ca42b702642f37d), [`4fb0a22`](https://github.com/repobuddy/visual-testing/commit/4fb0a22f63ab16e27594598e21e2ab7426727d07), [`150924d`](https://github.com/repobuddy/visual-testing/commit/150924d8ef44fb61002c1b58a1baf14277177a69)]:
  - vitest-plugin-vis@3.3.0

## 2.0.3

### Patch Changes

- [#308](https://github.com/repobuddy/visual-testing/pull/308) [`d6e5979`](https://github.com/repobuddy/visual-testing/commit/d6e597906efcc1c5fa6383b365a0f9fdad4d792f) Thanks [@unional](https://github.com/unional)! - Update `preset.js` to ESM.
  This fix the issue when running in Node 22.12+ where ESM is enabled by default.

## 2.0.2

### Patch Changes

- [#306](https://github.com/repobuddy/visual-testing/pull/306) [`4923c82`](https://github.com/repobuddy/visual-testing/commit/4923c82062bccab2e37863d9c193b96388c8c92d) Thanks [@unional](https://github.com/unional)! - Fix loading snapshots on Vis panel without options.

## 2.0.1

### Patch Changes

- [`a68f517`](https://github.com/repobuddy/visual-testing/commit/a68f517fddfb663dd3b313bcef975fc2393d52be) Thanks [@unional](https://github.com/unional)! - Remove `preview.js`.

## 2.0.0

### Major Changes

- [#297](https://github.com/repobuddy/visual-testing/pull/297) [`e71893a`](https://github.com/repobuddy/visual-testing/commit/e71893afed69d732f61a6daf166ff5a97e3c305e) Thanks [@unional](https://github.com/unional)! - Supports Storybook 9.0.0

## 1.1.0

### Minor Changes

- [#289](https://github.com/repobuddy/visual-testing/pull/289) [`2649ed1`](https://github.com/repobuddy/visual-testing/commit/2649ed17fb8f12870070d093b33a80006885fab9) Thanks [@unional](https://github.com/unional)! - Add `page.toMatchImageSnapshot()`.

### Patch Changes

- Updated dependencies [[`9ba3e59`](https://github.com/repobuddy/visual-testing/commit/9ba3e59dc6ecf4f2943200db6a51a07791ac5c6d)]:
  - vitest-plugin-vis@3.1.0

## 1.0.2

### Patch Changes

- [#286](https://github.com/repobuddy/visual-testing/pull/286) [`b4aebba`](https://github.com/repobuddy/visual-testing/commit/b4aebba9053fe6da5edfaf99ccac407f8391c022) Thanks [@unional](https://github.com/unional)! - Remove `@types/pixelmatch` from peer dependency.

## 1.0.1

### Patch Changes

- [`702f458`](https://github.com/repobuddy/visual-testing/commit/702f45898c2a554bf263f86695b3e1b4c212737a) Thanks [@unional](https://github.com/unional)! - Add refresh button to vis panel.

- Updated dependencies [[`9a25501`](https://github.com/repobuddy/visual-testing/commit/9a255013ee3b5beb319da140648b5f4d44e59c8a)]:
  - vitest-plugin-vis@3.0.1

## 1.0.0

### Major Changes

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`a7c2a49`](https://github.com/repobuddy/visual-testing/commit/a7c2a49891c4b5b1724ff8f2f4a81ec01ae16c2c) Thanks [@unional](https://github.com/unional)! - Move `storybook-addon-vis/preview` into `storybook-addon-vis/vitest-setup`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`d8c2dac`](https://github.com/repobuddy/visual-testing/commit/d8c2dace2fb6f56fe555d122590937029736e713) Thanks [@unional](https://github.com/unional)! - Add `Storybook Vis` panel to show the results of the visual tests.

### Minor Changes

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`36dcd4e`](https://github.com/repobuddy/visual-testing/commit/36dcd4e5ecf00078fbcf6ddf30852fab6e962eff) Thanks [@unional](https://github.com/unional)! - Rename `ImageSnapshotIdOptions` to `ImageSnapshotKeyOptions`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`ccb67af`](https://github.com/repobuddy/visual-testing/commit/ccb67aff835baaefc883004fbada7a811425dbd3) Thanks [@unional](https://github.com/unional)! - Remove `SnapshotMeta` from API.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`ba025cb`](https://github.com/repobuddy/visual-testing/commit/ba025cb9872ac184646b41912d87b4608d5f2b01) Thanks [@unional](https://github.com/unional)! - Add `StorybookVisOptions`

### Patch Changes

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`29ea8dc`](https://github.com/repobuddy/visual-testing/commit/29ea8dc41c1fe64a15f35840617e629b12e4123b) Thanks [@unional](https://github.com/unional)! - Rename `matchImageSnapshot` to `matchImageSnapshotAction` (breaking).

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`fbaa75b`](https://github.com/repobuddy/visual-testing/commit/fbaa75be2421bf70e0a7a7a296f307d8564421e7) Thanks [@unional](https://github.com/unional)! - Use `hasImageSnapshotAction` from `vitest-plugin-vis`.

- [`f19d4c9`](https://github.com/repobuddy/visual-testing/commit/f19d4c931f346b5cf813a3d66131ae92fb6f07c5) - Depends on `vitest-plugin-vis` with version range `^`.

- Updated dependencies [[`1d322c4`](https://github.com/repobuddy/visual-testing/commit/1d322c439db6f6160dbc70a6710e00ed03e3ce19), [`38734c5`](https://github.com/repobuddy/visual-testing/commit/38734c508633168e73d87c264b3dabf44dd617b8), [`14f57c5`](https://github.com/repobuddy/visual-testing/commit/14f57c5be3569d7620d7288b0fc9aba7a3a798b6), [`7ff4a7b`](https://github.com/repobuddy/visual-testing/commit/7ff4a7b22e20c94b554b2c99e406b93343953d0f), [`b68f90a`](https://github.com/repobuddy/visual-testing/commit/b68f90a74899bfed4fca3083696b955f35f5f11b), [`6f74919`](https://github.com/repobuddy/visual-testing/commit/6f74919691ac97dd9759447cc7feab58cf7f24d8), [`29ea8dc`](https://github.com/repobuddy/visual-testing/commit/29ea8dc41c1fe64a15f35840617e629b12e4123b), [`594c9c9`](https://github.com/repobuddy/visual-testing/commit/594c9c9511ea74dde10329eeee64f51a257f92bd), [`34973ca`](https://github.com/repobuddy/visual-testing/commit/34973ca0a017f35e58ce4e706da1a83a693ee6a9), [`4c9bf36`](https://github.com/repobuddy/visual-testing/commit/4c9bf365db466c159395996c56ca76b2112bef09), [`aa957fc`](https://github.com/repobuddy/visual-testing/commit/aa957fc3dcae07a43583e219b33b92a19de31f6b), [`899ce35`](https://github.com/repobuddy/visual-testing/commit/899ce35a89488bc1c00ed3771c2a4d51e042fee2), [`f3ef08c`](https://github.com/repobuddy/visual-testing/commit/f3ef08cc57bdaa3a5d28d0588fde81d115e79150), [`abcedab`](https://github.com/repobuddy/visual-testing/commit/abcedabc46860ddd5fc015be9ccd38e6959cc77a), [`5539f6d`](https://github.com/repobuddy/visual-testing/commit/5539f6d6d0d4d192b1a8318fa5c91543a46abd39), [`eb1eeee`](https://github.com/repobuddy/visual-testing/commit/eb1eeeeab6021ba5d58306519333d5099a173ee0), [`4f9ce14`](https://github.com/repobuddy/visual-testing/commit/4f9ce14214531cd430c14a9e703a9652744864fe), [`fb8603d`](https://github.com/repobuddy/visual-testing/commit/fb8603df43c71303b92f40ddfc6b9d42982b1dd2), [`1b1c13a`](https://github.com/repobuddy/visual-testing/commit/1b1c13a986b708a8e1adc52cf05f52c46e937000), [`11e52da`](https://github.com/repobuddy/visual-testing/commit/11e52da2ebd7dc5d4d5d252942b7edbc40c81713), [`2f57b5b`](https://github.com/repobuddy/visual-testing/commit/2f57b5bf35f149b3058df5fd0b2e663387d26bf3), [`ccb67af`](https://github.com/repobuddy/visual-testing/commit/ccb67aff835baaefc883004fbada7a811425dbd3), [`31d9e29`](https://github.com/repobuddy/visual-testing/commit/31d9e29186a2fb0caa2e4c26be002e248f1160de), [`577e42b`](https://github.com/repobuddy/visual-testing/commit/577e42b5321b50b183a71a23c54dfaa87d5ad7a5), [`c3ec8f8`](https://github.com/repobuddy/visual-testing/commit/c3ec8f8f538f9aa84f17e4749dc46563d1605ed0), [`d7e7802`](https://github.com/repobuddy/visual-testing/commit/d7e780233226f4d6bfea955819789a00687a1fe9), [`033f725`](https://github.com/repobuddy/visual-testing/commit/033f725ca44bb8e213e94b6b001e7d8657fc48d7), [`766c035`](https://github.com/repobuddy/visual-testing/commit/766c035e798334e44e6489de86f05f4809e7fb76), [`51b4855`](https://github.com/repobuddy/visual-testing/commit/51b48557f66447b302ad1a27a9482db42c4dc90d), [`755f18a`](https://github.com/repobuddy/visual-testing/commit/755f18aba217a9d3beca842701b68f85873561e4), [`3c8eee0`](https://github.com/repobuddy/visual-testing/commit/3c8eee04308506040dafede505ab53736545c20d), [`f7ce143`](https://github.com/repobuddy/visual-testing/commit/f7ce1438e435aaaac6449b7f138034bb34b598f3), [`ea3735f`](https://github.com/repobuddy/visual-testing/commit/ea3735fbb88ecf93ef6f1b287871afe44a8185de), [`6978c83`](https://github.com/repobuddy/visual-testing/commit/6978c8371b626e508044f422bbfe9c3694337565)]:
  - vitest-plugin-vis@3.0.0

## 0.19.4

### Patch Changes

- Updated dependencies [[`0b83a6e`](https://github.com/repobuddy/visual-testing/commit/0b83a6e63fe7d7d770277dfd020443972ebbd9ad)]:
  - vitest-plugin-vis@2.4.4

## 0.19.3

### Patch Changes

- Updated dependencies [[`57be521`](https://github.com/repobuddy/visual-testing/commit/57be5217c3c12a7313c724c144c9227a4f227a4c)]:
  - vitest-plugin-vis@2.4.3

## 0.19.2

### Patch Changes

- Updated dependencies [[`349e021`](https://github.com/repobuddy/visual-testing/commit/349e02112ced61af05cc37bfbafa28363485c223)]:
  - vitest-plugin-vis@2.4.2

## 0.19.1

### Patch Changes

- Updated dependencies [[`e877872`](https://github.com/repobuddy/visual-testing/commit/e877872131ef2b14981cd8203b7f85f4141e4dd9)]:
  - vitest-plugin-vis@2.4.1

## 0.19.0

### Minor Changes

- [#238](https://github.com/repobuddy/storybook-addon-vis/pull/238) [`51346e2`](https://github.com/repobuddy/storybook-addon-vis/commit/51346e2c0c13850200b32db39a83d0d68f76cf26) Thanks [@unional](https://github.com/unional)! - Export `setAutoSnapshotOptions` and `SnapshotMeta` which are useful under `storybook-addon-vis/vitest-setup`.

### Patch Changes

- Updated dependencies [[`16c7886`](https://github.com/repobuddy/storybook-addon-vis/commit/16c78862fc5a14e7137fb3c7d3c60c9fe6ff674f), [`2c7afe9`](https://github.com/repobuddy/storybook-addon-vis/commit/2c7afe9778b3ea60b0667b3bae5a0ac066995c65)]:
  - vitest-plugin-vis@2.4.0

## 0.18.8

### Patch Changes

- Updated dependencies [[`4b665f9`](https://github.com/repobuddy/storybook-addon-vis/commit/4b665f940fd8f290de99875d3b0b6332e3aed38a)]:
  - vitest-plugin-vis@2.3.3

## 0.18.7

### Patch Changes

- Updated dependencies [[`2a2b000`](https://github.com/repobuddy/storybook-addon-vis/commit/2a2b000e1e9acc85dd9e81e0c569623ef1eb0724)]:
  - vitest-plugin-vis@2.3.2

## 0.18.6

### Patch Changes

- [#227](https://github.com/repobuddy/storybook-addon-vis/pull/227) [`b74a986`](https://github.com/repobuddy/storybook-addon-vis/commit/b74a9863fdef5227ae9fb5a23927be7b0323148f) Thanks [@unional](https://github.com/unional)! - Adjust `vitest-plugin-vis` usage

- Updated dependencies [[`13ef2a5`](https://github.com/repobuddy/storybook-addon-vis/commit/13ef2a53ca1a5e319b90e2c9d6a8f09945d87c0e)]:
  - vitest-plugin-vis@2.3.1

## 0.18.5

### Patch Changes

- [#225](https://github.com/repobuddy/storybook-addon-vis/pull/225) [`4692f23`](https://github.com/repobuddy/storybook-addon-vis/commit/4692f2360737e03699646a68572f7456badd53b6) Thanks [@unional](https://github.com/unional)! - Workaround a Storybook 8.4 issue where the `preview.beforeEach` is called after test instead of before.
  Because of that, the `setAutoSnapshotOptions()` called within test is not honored.
- Updated dependencies [[`15bbbed`](https://github.com/repobuddy/storybook-addon-vis/commit/15bbbedb717b57d94c334e26d99b59431f1f17e0), [`4692f23`](https://github.com/repobuddy/storybook-addon-vis/commit/4692f2360737e03699646a68572f7456badd53b6)]:
  - vitest-plugin-vis@2.3.0

## 0.18.4

### Patch Changes

- Updated dependencies [[`13601ef`](https://github.com/repobuddy/storybook-addon-vis/commit/13601ef5ecd4260eacf844f71dcf4ca941b88f6b)]:
  - vitest-plugin-vis@2.2.0

## 0.18.3

### Patch Changes

- Updated dependencies [[`bbbc8e8`](https://github.com/repobuddy/storybook-addon-vis/commit/bbbc8e89286c1dd39a67a267d64185ce5dc61908)]:
  - vitest-plugin-vis@2.1.1

## 0.18.2

### Patch Changes

- Updated dependencies [[`472acc9`](https://github.com/repobuddy/storybook-addon-vis/commit/472acc9e5ea0e78b26343fa662fdfc82dc3aaf2a)]:
  - vitest-plugin-vis@2.1.0

## 0.18.1

### Patch Changes

- [`24621e0`](https://github.com/repobuddy/storybook-addon-vis/commit/24621e0683bebc08d112d93c99e58d28e0dffb67) Thanks [@unional](https://github.com/unional)! - Update `type-plus`.

- Updated dependencies [[`a68f5c9`](https://github.com/repobuddy/storybook-addon-vis/commit/a68f5c9ea3786aa70dc03304236a67ef3fb333df), [`24621e0`](https://github.com/repobuddy/storybook-addon-vis/commit/24621e0683bebc08d112d93c99e58d28e0dffb67)]:
  - vitest-plugin-vis@2.0.1

## 0.18.0

### Minor Changes

- [#204](https://github.com/repobuddy/storybook-addon-vis/pull/204) [`020121f`](https://github.com/repobuddy/storybook-addon-vis/commit/020121f04d08feaf071db0beb65236e79feb695d) Thanks [@unional](https://github.com/unional)! - Change the `customizeSnapshotId` to accept `context` object.

  This is a breaking change.
  Feature-wise, it is the same as before.
  We will enable better customization by passing `viewport` to the `customizeSnapshotId` function in the future.

- [#204](https://github.com/repobuddy/storybook-addon-vis/pull/204) [`76b09cc`](https://github.com/repobuddy/storybook-addon-vis/commit/76b09cc00c5fc94026e2a5ab6283300325716675) Thanks [@unional](https://github.com/unional)! - Add support to customize `snapshotRootDir` with a function.
  Deprecate `platform` option.

### Patch Changes

- Updated dependencies [[`020121f`](https://github.com/repobuddy/storybook-addon-vis/commit/020121f04d08feaf071db0beb65236e79feb695d), [`76b09cc`](https://github.com/repobuddy/storybook-addon-vis/commit/76b09cc00c5fc94026e2a5ab6283300325716675)]:
  - vitest-plugin-vis@2.0.0

## 0.17.11

### Patch Changes

- [`caa49e3`](https://github.com/repobuddy/storybook-addon-vis/commit/caa49e34dd4eb6e4a31a88f2c254288ff0b6ccb1) Thanks [@unional](https://github.com/unional)! - Remove extra `vitest-plugin.js` and `vitest-plugin.d.ts`.

- [`e753448`](https://github.com/repobuddy/storybook-addon-vis/commit/e7534484526dc2e4d104076d9f564f47efca6297) Thanks [@unional](https://github.com/unional)! - Remove extra `vitest-setup.js` file.

## 0.17.10

### Patch Changes

- [#195](https://github.com/repobuddy/storybook-addon-vis/pull/195) [`d9ed547`](https://github.com/repobuddy/storybook-addon-vis/commit/d9ed547228ca4f51abd699dc2444aab06cbf0017) Thanks [@unional](https://github.com/unional)! - Add Storybook `tags` to snapshot options.

- Updated dependencies [[`972db1b`](https://github.com/repobuddy/storybook-addon-vis/commit/972db1bb1f511d9073a2600afa030ff9c46e864f)]:
  - vitest-plugin-vis@1.7.0

## 0.17.9

### Patch Changes

- Updated dependencies [[`be483d4`](https://github.com/repobuddy/storybook-addon-vis/commit/be483d412358158c4016eba573bf035252f6cbb5)]:
  - vitest-plugin-vis@1.6.5

## 0.17.8

### Patch Changes

- Updated dependencies [[`78b117f`](https://github.com/repobuddy/storybook-addon-vis/commit/78b117fef0510c993aad33ff92114d9a786b41d8)]:
  - vitest-plugin-vis@1.6.4

## 0.17.7

### Patch Changes

- [`433d0d8`](https://github.com/repobuddy/storybook-addon-vis/commit/433d0d87bcd498a56ce173534595b20563fdfa92) Thanks [@unional](https://github.com/unional)! - Export even more types to fix the inferred type cannot be named error!

## 0.17.6

### Patch Changes

- [#185](https://github.com/repobuddy/storybook-addon-vis/pull/185) [`c5296a1`](https://github.com/repobuddy/storybook-addon-vis/commit/c5296a15933cb26bb1792701c691f7ca67c5a4ee) Thanks [@unional](https://github.com/unional)! - Export more types to fix the inferred type cannot be named error.

- Updated dependencies [[`c5296a1`](https://github.com/repobuddy/storybook-addon-vis/commit/c5296a15933cb26bb1792701c691f7ca67c5a4ee)]:
  - vitest-plugin-vis@1.6.3

## 0.17.5

### Patch Changes

- Updated dependencies [[`49e8fbc`](https://github.com/repobuddy/storybook-addon-vis/commit/49e8fbc60a9e9e07e700a5d61164cf954186ce2d)]:
  - vitest-plugin-vis@1.6.2

## 0.17.4

### Patch Changes

- Updated dependencies [[`537cf83`](https://github.com/repobuddy/storybook-addon-vis/commit/537cf83b7cd6120876f46fc4bd5d51391128cab4)]:
  - vitest-plugin-vis@1.6.1

## 0.17.3

### Patch Changes

- [#171](https://github.com/repobuddy/storybook-addon-vis/pull/171) [`abd1c47`](https://github.com/repobuddy/storybook-addon-vis/commit/abd1c47fb032fc91ae69b10dafc5ab1186f70577) Thanks [@unional](https://github.com/unional)! - Support `subjectDataTestId` in `defineAutoSnapshotParam()`.

- Updated dependencies [[`5335011`](https://github.com/repobuddy/storybook-addon-vis/commit/5335011f32b59604cd0a3b653c04ac690b6ca5fa)]:
  - vitest-plugin-vis@1.6.0

## 0.17.2

### Patch Changes

- Updated dependencies [[`611e0cc`](https://github.com/repobuddy/storybook-addon-vis/commit/611e0cca505bfea0fe67ce10e45af2946a7cc578)]:
  - vitest-plugin-vis@1.5.1

## 0.17.1

### Patch Changes

- [#156](https://github.com/repobuddy/storybook-addon-vis/pull/156) [`72959a6`](https://github.com/repobuddy/storybook-addon-vis/commit/72959a6bd2bea3d9c1cff652b8ff384c10e017f2) Thanks [@unional](https://github.com/unional)! - Add top level `types` field to `package.json` for project not using ESM module resolution.

- [#161](https://github.com/repobuddy/storybook-addon-vis/pull/161) [`43fc2ce`](https://github.com/repobuddy/storybook-addon-vis/commit/43fc2ce3385c0086de567816a1a1328ea4df336f) Thanks [@unional](https://github.com/unional)! - Change default timeout to 30s.
  The initial timeout of 1s was set by Vitest.
  It is causing tests to fail with `TimeoutError`,
  even when getting `Locator` like `getByRole`.

  This timeout will be removed in Vitest 3.

  The underlying provider (`playwright`) does not have a default timeout.

  Setting to 30s should be a good default for most cases.

  It could still be too short for slow CI or when it is running scripts in parallel.
  That was the case for `storybook-test-runner` but could be improved in Vitest browser mode.

  If timeout is still an issue, we can further default it to 60s or even 120s.

- Updated dependencies [[`72959a6`](https://github.com/repobuddy/storybook-addon-vis/commit/72959a6bd2bea3d9c1cff652b8ff384c10e017f2), [`d2fdcbe`](https://github.com/repobuddy/storybook-addon-vis/commit/d2fdcbe023917ea9dc85ac332dfd8b46f6936f20), [`43fc2ce`](https://github.com/repobuddy/storybook-addon-vis/commit/43fc2ce3385c0086de567816a1a1328ea4df336f), [`995140f`](https://github.com/repobuddy/storybook-addon-vis/commit/995140f0bda8c389a24f143f744dabe6d682a8ce), [`a020417`](https://github.com/repobuddy/storybook-addon-vis/commit/a02041770b32ca52baa35326ff77a39fe4b249c2), [`ee4ef14`](https://github.com/repobuddy/storybook-addon-vis/commit/ee4ef1492a0444bf1b24d2614c8365154038b351)]:
  - vitest-plugin-vis@1.5.0

## 0.17.0

### Minor Changes

- [#150](https://github.com/repobuddy/storybook-addon-vis/pull/150) [`e8ffc6b`](https://github.com/repobuddy/storybook-addon-vis/commit/e8ffc6bdc5b6df46e0f854b910db0d8a2691dcd6) Thanks [@unional](https://github.com/unional)! - Add `ssim` support.

### Patch Changes

- Updated dependencies [[`da95b08`](https://github.com/repobuddy/storybook-addon-vis/commit/da95b08e496d1f8a8b1663e55681510803e41082)]:
  - vitest-plugin-vis@1.4.0

## 0.16.4

### Patch Changes

- [`513d95c`](https://github.com/repobuddy/storybook-addon-vis/commit/513d95c9b1313a31589368daa4937e69aa64ee98) Thanks [@unional](https://github.com/unional)! - Add missing `.d.ts` files due to `tsup` set `clean` to `true` by default.

- Updated dependencies [[`1b22d2d`](https://github.com/repobuddy/storybook-addon-vis/commit/1b22d2d290a1fb18156cda3b846a402ad51481a2)]:
  - vitest-plugin-vis@1.3.2

## 0.16.3

### Patch Changes

- Updated dependencies [[`3ebc865`](https://github.com/repobuddy/storybook-addon-vis/commit/3ebc8655f3364a59de1d87930af53554dd9b4faa)]:
  - vitest-plugin-vis@1.3.1

## 0.16.2

### Patch Changes

- [#142](https://github.com/repobuddy/storybook-addon-vis/pull/142) [`9eaf9a8`](https://github.com/repobuddy/storybook-addon-vis/commit/9eaf9a8d887c4e5340150be2367134f0185b6312) Thanks [@unional](https://github.com/unional)! - Add `/matcher`.

- [#143](https://github.com/repobuddy/storybook-addon-vis/pull/143) [`7ebf3ae`](https://github.com/repobuddy/storybook-addon-vis/commit/7ebf3aefd5192e8f8b98a89295c8a328ff742b02) Thanks [@unional](https://github.com/unional)! - Use `ImageSnapshotMatcher` from `vitest-plugin-vis`.

- [#144](https://github.com/repobuddy/storybook-addon-vis/pull/144) [`f642dbf`](https://github.com/repobuddy/storybook-addon-vis/commit/f642dbfbb6a715ef14a944c50e656b79c926b5d4) Thanks [@unional](https://github.com/unional)! - Use `imageSnapshotMatcher` instead of `matchImageSnapshot` to fix storybook loading issue.

- Updated dependencies [[`2d4f1c0`](https://github.com/repobuddy/storybook-addon-vis/commit/2d4f1c02394ca4fd8880452a98399c825e686ee5), [`78cc195`](https://github.com/repobuddy/storybook-addon-vis/commit/78cc195e1ae9afe2fe102e0e916cffff406e0ebd), [`17510d3`](https://github.com/repobuddy/storybook-addon-vis/commit/17510d32272730ebf4677ed2c4b177f636e75cc2), [`f642dbf`](https://github.com/repobuddy/storybook-addon-vis/commit/f642dbfbb6a715ef14a944c50e656b79c926b5d4)]:
  - vitest-plugin-vis@1.3.0

## 0.16.1

### Patch Changes

- Updated dependencies [[`e4bef32`](https://github.com/repobuddy/storybook-addon-vis/commit/e4bef32a897015f5f84407610ef184eb3872f424), [`e0fec8e`](https://github.com/repobuddy/storybook-addon-vis/commit/e0fec8edf7c082bf31b10ea6040b216836740ab2), [`a3e3c89`](https://github.com/repobuddy/storybook-addon-vis/commit/a3e3c89341183a8ced5339290cc74d172b78f82d), [`eaa3bbe`](https://github.com/repobuddy/storybook-addon-vis/commit/eaa3bbe91076d42b7eb8b773c404b2e62d6c4930)]:
  - vitest-plugin-vis@1.2.0

## 0.16.0

### Minor Changes

- [#133](https://github.com/repobuddy/storybook-addon-vis/pull/133) [`badf227`](https://github.com/repobuddy/storybook-addon-vis/commit/badf2273828ad883763e1e328b4e180c07b4960a) Thanks [@unional](https://github.com/unional)! - Update to use `matchImageSnapshot` function from `vitest-plugin-vis/client` which runs image comparison on the client side.

### Patch Changes

- [#133](https://github.com/repobuddy/storybook-addon-vis/pull/133) [`ca68f7f`](https://github.com/repobuddy/storybook-addon-vis/commit/ca68f7fca68d225d495697214f397cbfc1e1cedb) Thanks [@unional](https://github.com/unional)! - Remove extra extend

- Updated dependencies [[`176d28f`](https://github.com/repobuddy/storybook-addon-vis/commit/176d28fc459cb0823f3fda94ad4e3372690dbd8d), [`0360253`](https://github.com/repobuddy/storybook-addon-vis/commit/03602536b5ebf67b7d898f95d6511e5b05da96a9), [`6912ad7`](https://github.com/repobuddy/storybook-addon-vis/commit/6912ad73041f7e46757f0f364dcaa6594a35ce9d), [`badf227`](https://github.com/repobuddy/storybook-addon-vis/commit/badf2273828ad883763e1e328b4e180c07b4960a)]:
  - vitest-plugin-vis@1.1.0

## 0.15.7

### Patch Changes

- Updated dependencies [[`e242444`](https://github.com/repobuddy/storybook-addon-vis/commit/e242444908766274014b5fc94afaf31392627c88)]:
  - vitest-plugin-vis@1.0.5

## 0.15.6

### Patch Changes

- Updated dependencies [[`d695c4f`](https://github.com/repobuddy/storybook-addon-vis/commit/d695c4fb0b0be80ce53e38884fcb7a6340a8e52d)]:
  - vitest-plugin-vis@1.0.4

## 0.15.5

### Patch Changes

- Updated dependencies [[`1068941`](https://github.com/repobuddy/storybook-addon-vis/commit/1068941b1495966cb3ee15a53dd5937e37365373)]:
  - vitest-plugin-vis@1.0.3

## 0.15.4

### Patch Changes

- Updated dependencies [[`a8fcd75`](https://github.com/repobuddy/storybook-addon-vis/commit/a8fcd75a056cb5b16006c52190453f19e41ab182)]:
  - vitest-plugin-vis@1.0.2

## 0.15.3

### Patch Changes

- [`7667feb`](https://github.com/repobuddy/storybook-addon-vis/commit/7667febc8be0ba043d4927a0f76b14cd01b91c48) Thanks [@unional](https://github.com/unional)! - Export `ToMatchImageSnapshotOptions` type to avoid Inferred type can't be named error.

## 0.15.2

### Patch Changes

- [#119](https://github.com/repobuddy/storybook-addon-vis/pull/119) [`3567475`](https://github.com/repobuddy/storybook-addon-vis/commit/35674751157650a6685dd04c0676796bf7baa75d) Thanks [@unional](https://github.com/unional)! - Remove `/manager` and `/preset` should not include `previewAnnotations`.

## 0.15.1

### Patch Changes

- [#115](https://github.com/repobuddy/storybook-addon-vis/pull/115) [`eec65da`](https://github.com/repobuddy/storybook-addon-vis/commit/eec65da0a3f5a3470d262bf7539e7bc4fd80804a) Thanks [@unional](https://github.com/unional)! - Proxy `getCurrentTest()` from `vitest/suite`.

  This is part of the work to fix [#101](https://github.com/repobuddy/storybook-addon-vis/issues/101).

- Updated dependencies [[`ae98ec4`](https://github.com/repobuddy/storybook-addon-vis/commit/ae98ec47df104c80723892345946aebb65cb361c)]:
  - vitest-plugin-vis@1.0.1

## 0.15.0

### Minor Changes

- [#113](https://github.com/repobuddy/storybook-addon-vis/pull/113) [`6283c1d`](https://github.com/repobuddy/storybook-addon-vis/commit/6283c1d2bb3451de6e3f70c467b3a2fe689c2d37) Thanks [@unional](https://github.com/unional)! - Remove `visAnnotations` from `storybook-addon-vis` main export.
  Use `visAnnotations` from `storybook-addon-vis/preview` instead:

  <https://github.com/repobuddy/storybook-addon-vis/blob/main/packages/storybook-addon-vis/readme.md#edit-vitest-setup>

### Patch Changes

- [#113](https://github.com/repobuddy/storybook-addon-vis/pull/113) [`3143283`](https://github.com/repobuddy/storybook-addon-vis/commit/31432831069585792f9dba6eb3b8e83beb87da3e) Thanks [@unional](https://github.com/unional)! - Add `/preview` export for `visAnnotations`.

- [#113](https://github.com/repobuddy/storybook-addon-vis/pull/113) [`79d10d5`](https://github.com/repobuddy/storybook-addon-vis/commit/79d10d5091232e16e5269746438466657a5eefc4) Thanks [@unional](https://github.com/unional)! - Remove `viteFinal` setup in `/preset`.
  You need to configure Vitest in `vitest.config.ts` for Vitest Browser Mode anyway.
  So getting the config to `.storybook/main.ts` is actually worst.

- [#114](https://github.com/repobuddy/storybook-addon-vis/pull/114) [`673b202`](https://github.com/repobuddy/storybook-addon-vis/commit/673b202f4a3c61d68620c061e24fc6903e1774fe) Thanks [@unional](https://github.com/unional)! - Remove extra `visAnnotations.beforeAll()`.
  This is handled by `vitest-plugin-vis` and only need on `vitest.beforeAll`.

- [#113](https://github.com/repobuddy/storybook-addon-vis/pull/113) [`78f2776`](https://github.com/repobuddy/storybook-addon-vis/commit/78f2776e62847240988538f9bf606b491c4ef09b) Thanks [@unional](https://github.com/unional)! - Consolidate preview annotation in one place.

- [`49279f1`](https://github.com/repobuddy/storybook-addon-vis/commit/49279f1b8dc61a8710ca21cd20cfe6841acb8189) Thanks [@unional](https://github.com/unional)! - Remove unused dependencies.

## 0.14.0

### Minor Changes

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`1c6830b`](https://github.com/repobuddy/storybook-addon-vis/commit/1c6830b322881a489a2480467c0961dfeedd35f4) Thanks [@unional](https://github.com/unional)! - export `trimCommonFolder()`.
  This is made available for customizing snapshot subpath.

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`c447676`](https://github.com/repobuddy/storybook-addon-vis/commit/c4476761d8e6e961950433358af336ae2d3b22f1) Thanks [@unional](https://github.com/unional)! - Support `Locator` [#2](https://github.com/repobuddy/storybook-addon-vis/issues/2).

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`c39daf0`](https://github.com/repobuddy/storybook-addon-vis/commit/c39daf057ddc9f3cab8b3a26b69ced66c4d8d560) Thanks [@unional](https://github.com/unional)! - create baseline snapshot on server.

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`03b1e6b`](https://github.com/repobuddy/storybook-addon-vis/commit/03b1e6b5f099cd9fdc8ffdb299e34703cca2d0ac) Thanks [@unional](https://github.com/unional)! - Allow commands to work in `webdriverio`.

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`fa4dd12`](https://github.com/repobuddy/storybook-addon-vis/commit/fa4dd120311ccfee31366fa43243899c4ac46436) Thanks [@unional](https://github.com/unional)! - Rewritten to use [`vitest-plugin-vis`](https://www.npmjs.com/package/vitest-plugin-vis),
  which performs the snapshot on the server side.

  The interface is greatly improved.
  The `page.imageSnapshot()` is removed.
  Now you can perform `expect(...).toMatchImageSnapshot()` on regular element and locator.

  Please check the read me for the new API.

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`f4bda4c`](https://github.com/repobuddy/storybook-addon-vis/commit/f4bda4c7e12763d0d047050146f0a2829840ea61) Thanks [@unional](https://github.com/unional)! - Add `setSnapshotMeta()`.

### Patch Changes

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`03b1e6b`](https://github.com/repobuddy/storybook-addon-vis/commit/03b1e6b5f099cd9fdc8ffdb299e34703cca2d0ac) Thanks [@unional](https://github.com/unional)! - Change to use `ImageData(data, w, h, o)` constructor instead of `ImageData(w, h, o)` as `firefox` does not support it.

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`cbd1b4c`](https://github.com/repobuddy/storybook-addon-vis/commit/cbd1b4c46149855ac9b1d098259f123e9cc0a13e) Thanks [@unional](https://github.com/unional)! - Fix update snapshot for basic afterEach

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`3b09bb1`](https://github.com/repobuddy/storybook-addon-vis/commit/3b09bb1d202cfbcd2081ecf368c50b51e85ae38b) Thanks [@unional](https://github.com/unional)! - Use `console.error()` instead of `console.info()` when using not supported `page` method.

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`9534645`](https://github.com/repobuddy/storybook-addon-vis/commit/9534645972913a2aa1857c0704e6ed48c3dec2cf) Thanks [@unional](https://github.com/unional)! - Plugin should not set browser.

- [`7e63e9e`](https://github.com/repobuddy/storybook-addon-vis/commit/7e63e9e35f516f1e25e18209d81e8f5d6ae26750) Thanks [@unional](https://github.com/unional)! - Fix typo in error message.

- Updated dependencies [[`03893ab`](https://github.com/repobuddy/storybook-addon-vis/commit/03893ab4efae5f2d243bad67f40bc5cb4ad4d623)]:
  - vitest-plugin-vis@1.0.0

## 0.13.0

### Minor Changes

- [#88](https://github.com/repobuddy/storybook-addon-vis/pull/88) [`0fcada9`](https://github.com/repobuddy/storybook-addon-vis/commit/0fcada9b09fe7eb77a121e38410a0c8b4fcabdd0) Thanks [@unional](https://github.com/unional)! - Move the `__results__` and `__diff_output__` directory one level up to reduce nesting.

  ```sh
  # from
  v __vis__
      v darwin # snapshot generated on macos by CI
          ˃ __diff_output__
          ˃ __result__
      ˃ linux # snapshot generated on linux by CI
          ˃ __diff_output__
          ˃ __result__
      v local # snapshot generated on local machine
          ˃ __diff_output__
          ˃ __result__
              v button.stories.tsx
                  snapshot-1.png
                  snapshot-2.png
          v button.stories.tsx
              snapshot-1.png
              snapshot-2.png

  # to
  v __vis__
      ˃ __diff_output__ # where the diff images are stored
          v button.stories.tsx
              snapshot-1.png
              snapshot-2.png
      ˃ __result__ # where the resulting snapshot of the current run are stored
          v button.stories.tsx
              snapshot-1.png
              snapshot-2.png
      ˃ darwin # snapshot generated on macos by CI
      ˃ linux # snapshot generated on linux by CI
      v local # snapshot generated on local machine
          v button.stories.tsx
              snapshot-1.png
              snapshot-2.png
  ```

## 0.12.1

### Patch Changes

- [`a64d076`](https://github.com/repobuddy/storybook-addon-vis/commit/a64d0764a1f2038f0c329290a1796306ed43864b) Thanks [@unional](https://github.com/unional)! - Use `Object.create(null)` instead of `{}` to avoid prototype pollution.

## 0.12.0

### Minor Changes

- [#74](https://github.com/repobuddy/storybook-addon-vis/pull/74) [`6707f9f`](https://github.com/repobuddy/storybook-addon-vis/commit/6707f9fed43c9a01ebd0c280015189401f3d4b00) Thanks [@unional](https://github.com/unional)! - Change default snapshot folder back to `<project root>/__vis__`.
  They are now stored in folder structure mimic the test/story file.

  This makes it much easier to review the snapshot results.

  Also, it avoids the `EISDIR` error when running the tests and running the storybook at the same time.

  The `snapshotDir` option is renamed to `snapshotRootDir`.

  A `customizeSnapshotSubpath` is added to allow customizing the snapshot sub path.

### Patch Changes

- [#77](https://github.com/repobuddy/storybook-addon-vis/pull/77) [`d089502`](https://github.com/repobuddy/storybook-addon-vis/commit/d0895024817c07520a13a8327d377483a0042600) Thanks [@unional](https://github.com/unional)! - Change failure message to use full path.

  This allows the user to easily access the file in their editor.

## 0.11.2

### Patch Changes

- [`21583bf`](https://github.com/repobuddy/storybook-addon-vis/commit/21583bf7a1fc88de7170eb7e403105215090f1dd) Thanks [@unional](https://github.com/unional)! - Comment out logs

## 0.11.1

### Patch Changes

- [`eda2a48`](https://github.com/repobuddy/storybook-addon-vis/commit/eda2a484d233d2d08ef003b9d40d2270e9446cae) Thanks [@unional](https://github.com/unional)! - Update incorrect instruction

## 0.11.0

### Minor Changes

- [`ac4f759`](https://github.com/repobuddy/storybook-addon-vis/commit/ac4f759c5bce01daf57d380147d09db7d68c1b62) Thanks [@unional](https://github.com/unional)! - Change snapshot folder to `__vis__` next to the story/test file.
  This avoids conflict when there are multiple story/test files with the same name in different folder.

  The `createVisConfig({ snapshotPath })` is renamed to `snapshotDir`.

## 0.10.2

### Patch Changes

- [`ca1bf16`](https://github.com/repobuddy/storybook-addon-vis/commit/ca1bf16f7e2f08036a81f702a0c3eababb7a6e14) Thanks [@unional](https://github.com/unional)! - Add missing `beforeAll`, `afterEach`.

## 0.10.1

### Patch Changes

- [`d388c78`](https://github.com/repobuddy/storybook-addon-vis/commit/d388c780f96e49a43c0d8c9d254c58a02f16b4fb) Thanks [@unional](https://github.com/unional)! - Add missing `storybook-addon-vis/preset`.

## 0.10.0

### Minor Changes

- [`7974251`](https://github.com/repobuddy/storybook-addon-vis/commit/797425135fa5e521295555bd20b8bf01660bb563) Thanks [@unional](https://github.com/unional)! - Add global timeout and match options

- [`55439ae`](https://github.com/repobuddy/storybook-addon-vis/commit/55439aedbb22163f575eaeae7e0977c39243f8d6) Thanks [@unional](https://github.com/unional)! - Support global `customizeSnapshotId()` config.

### Patch Changes

- [`7db89b2`](https://github.com/repobuddy/storybook-addon-vis/commit/7db89b2ea69a20ff057865a48d0f2ad5789712a5) Thanks [@unional](https://github.com/unional)! - Change default timeout to 30s

## 0.9.1

### Patch Changes

- [`abd7a7f`](https://github.com/repobuddy/storybook-addon-vis/commit/abd7a7fb8e861e22885f2e1d407f9746314436be) Thanks [@unional](https://github.com/unional)! - Move `expect.extends` to module scope.
  It technically becomes a load time side effect which is not ideal,
  but at the same time avoids doing the extends on every test file.

- [`768396a`](https://github.com/repobuddy/storybook-addon-vis/commit/768396aac341df98639ba13c4a6c109aaf7fceb1) Thanks [@unional](https://github.com/unional)! - Use exact type for `storybookPreviewVis`.

## 0.9.0

### Minor Changes

- [`2db5b77`](https://github.com/repobuddy/storybook-addon-vis/commit/2db5b77009a458d17e5fbb63466ca8afba34bb25) Thanks [@unional](https://github.com/unional)! - Remove the need of taking `ctx` as argument for `shouldTakeSnapshot` and the `afterEach` handler.

- [#55](https://github.com/repobuddy/storybook-addon-vis/pull/55) [`85b9975`](https://github.com/repobuddy/storybook-addon-vis/commit/85b9975957a72cae2b0a2aa3e5f8ad1c2dffaf1b) Thanks [@unional](https://github.com/unional)! - Support `expect(element)`.

- [#59](https://github.com/repobuddy/storybook-addon-vis/pull/59) [`90153d3`](https://github.com/repobuddy/storybook-addon-vis/commit/90153d37234a0bea29f2262ceab90b8ae0b6933b) Thanks [@unional](https://github.com/unional)! - Simplify setup in `vitest.setup.ts` with `createVisConfig()`.

- [#60](https://github.com/repobuddy/storybook-addon-vis/pull/60) [`0eb677b`](https://github.com/repobuddy/storybook-addon-vis/commit/0eb677bed475d21b51527d5ee7a157323e1400a3) Thanks [@unional](https://github.com/unional)! - Internalize `expect.extends()` for `storybook` within `defineVisPreview()`.

- [`5a7777f`](https://github.com/repobuddy/storybook-addon-vis/commit/5a7777f6b080fd81117b8fe72ff6f81cb6855436) Thanks [@unional](https://github.com/unional)! - Rename `visStorybookPreview` to `storybookPreviewVis`

### Patch Changes

- [#60](https://github.com/repobuddy/storybook-addon-vis/pull/60) [`30adcef`](https://github.com/repobuddy/storybook-addon-vis/commit/30adcefcbbacfbae2264b32512ba08999021662b) Thanks [@unional](https://github.com/unional)! - Fix `play()` when running in storybook.

- [`f92a371`](https://github.com/repobuddy/storybook-addon-vis/commit/f92a371cb569f3ef138bc394360846fe6f8396ca) Thanks [@unional](https://github.com/unional)! - Change `shouldTakeSnapshot(ctx)` to accept `any`.
  Check is done at runtime.
  This change allows the user to skip the type parameter in `afterEach` hook.

  ```ts
  // from
  import { StoryContext } from "@storybook/react";
  import { shouldTakeSnapshot } from "storybook-addon-vis/vitest-setup";
  import { afterEach } from "vitest";

  afterEach<{ story?: StoryContext }>(async (ctx) => {
    if (!shouldTakeSnapshot(ctx)) return;
    // ...
  });

  // to
  afterEach(async (ctx) => {
    if (!shouldTakeSnapshot(ctx)) return;
    // ...
  });
  ```

## 0.8.0

### Minor Changes

- [`79ccf83`](https://github.com/repobuddy/storybook-addon-vis/commit/79ccf835fc753319dfe68679926ac3bedb03e01b) Thanks [@unional](https://github.com/unional)! - Refactor `configureSnapshotBeforeAll()` into `setupVitestVis()`.

  ```ts
  // from
  import { configureSnapshotBeforeAll } from "storybook-addon-vis";
  import { beforeAll } from "vitest";

  beforeAll(configureSnapshotBeforeAll);

  // to
  import { setupVitestVis } from "storybook-addon-vis";
  import { beforeAll } from "vitest";

  const vis = setupVitestVis();

  beforeAll(vis.beforeAll);
  ```

- [#50](https://github.com/repobuddy/storybook-addon-vis/pull/50) [`062991d`](https://github.com/repobuddy/storybook-addon-vis/commit/062991d22c4a52208157c78b279235b32950da75) Thanks [@unional](https://github.com/unional)! - Remove `configureSnapshotBeforeEach`, no longer needed.

- [#50](https://github.com/repobuddy/storybook-addon-vis/pull/50) [`180562a`](https://github.com/repobuddy/storybook-addon-vis/commit/180562acbe7b10458175806e0e6d71d2d05a7b70) Thanks [@unional](https://github.com/unional)! - The last `expect().toMatchImageSnapshot()` will be awaited automatically,
  making it easier to write.

## 0.7.0

### Minor Changes

- [`250611e`](https://github.com/repobuddy/storybook-addon-vis/commit/250611e03660e288ef0ed6034e423b9887087517) Thanks [@unional](https://github.com/unional)! - The `parameters.snapshot` is now honored by `expect(...).toMatchImageSnapshot()` automatically.
  This applies to both automatic and manual snapshot testing.

### Patch Changes

- [`b90b970`](https://github.com/repobuddy/storybook-addon-vis/commit/b90b97045a275ac756fb6344bb0ef7d0b8b158c8) Thanks [@unional](https://github.com/unional)! - Create a manual vitest-plugin type definition.

## 0.6.3

### Patch Changes

- [`ebc3054`](https://github.com/repobuddy/storybook-addon-vis/commit/ebc3054e1dd0388f7e56ac9a7d62e61046fa9823) Thanks [@unional](https://github.com/unional)! - Disable minify to make it easier to debug.

## 0.6.2

### Patch Changes

- [#40](https://github.com/repobuddy/storybook-addon-vis/pull/40) [`9e4cfbf`](https://github.com/repobuddy/storybook-addon-vis/commit/9e4cfbf7fa820fba8f27397ff5b65652c3f41efb) Thanks [@unional](https://github.com/unional)! - Fix [#39](https://github.com/repobuddy/storybook-addon-vis/issues/39)

## 0.6.1

### Patch Changes

- [`18ac025`](https://github.com/repobuddy/storybook-addon-vis/commit/18ac025028ad31e6ed499ad4a6c1e5e5580d1006) Thanks [@unional](https://github.com/unional)! - Enable code splitting to share state between `storybook-addon-vis` and `storybook-addon-vis/vitest-setup`.

  We couldn't reproduce the issue locally, but we believe this change will fix it.

## 0.6.0

### Minor Changes

- [`668c6d9`](https://github.com/repobuddy/storybook-addon-vis/commit/668c6d96e06cf587b319f521a122d18566049f64) Thanks [@unional](https://github.com/unional)! - Add `page.hasImageSnapshot()`.

  Rename type `SnapshotCapturer` to `ImageSnapshotAction`.

- [`85e5a7b`](https://github.com/repobuddy/storybook-addon-vis/commit/85e5a7b4203c3f1ffa57e88e5d8ac49b437ae19b) Thanks [@unional](https://github.com/unional)! - Add `options.timeout` and default to 3000

### Patch Changes

- [`620e71a`](https://github.com/repobuddy/storybook-addon-vis/commit/620e71a392ff0e26afd63e9375b6fabd8ab322ff) Thanks [@unional](https://github.com/unional)! - Add `package.json#repository.directory`.

## 0.5.0

### Minor Changes

- [`4fdecf8`](https://github.com/repobuddy/storybook-addon-vis/commit/4fdecf8939559af982fca8aec6b267870eb7a75f) Thanks [@unional](https://github.com/unional)! - Rename `customizeFilename` to `customizeSnapshotId`.

## 0.4.1

### Patch Changes

- [#25](https://github.com/repobuddy/storybook-addon-vis/pull/25) [`e251f43`](https://github.com/repobuddy/storybook-addon-vis/commit/e251f4321bf29c05e540cfd4636612177db4ca7d) Thanks [@unional](https://github.com/unional)! - Update snapshot failure message so that the message `press u to update snapshot` will show.

## 0.4.0

### Minor Changes

- [`20c5bc7`](https://github.com/repobuddy/storybook-addon-vis/commit/20c5bc7efb862b77b5e94de3f3f515b2e598da26) Thanks [@unional](https://github.com/unional)! - Support update snapshot

### Patch Changes

- [`42219eb`](https://github.com/repobuddy/storybook-addon-vis/commit/42219ebb3039b1629cfe0ab08bf9e92e419406e2) Thanks [@unional](https://github.com/unional)! - Fix [#20](https://github.com/repobuddy/storybook-addon-vis/issues/20).
  Serialize the image takes a long time.

## 0.3.0

### Minor Changes

- [`d9be0aa`](https://github.com/repobuddy/storybook-addon-vis/commit/d9be0aa6d393c66ccb93c079b2f4c11e96a3b254) Thanks [@unional](https://github.com/unional)! - Add `page.imageSnapshot({ customizeFilename() {...} })`.

## 0.2.0

### Minor Changes

- [`f55bb95`](https://github.com/repobuddy/storybook-addon-vis/commit/f55bb9560c069388cf3bfdfb0a4df52e99ad121c) Thanks [@unional](https://github.com/unional)! - Change `getSnapshotPlatform()` to return `local` when not on CI.
  This is the best setup I have found so far to make the snapshot test work on both local and CI.

  Set default snapshot path with `getSnapshoPlatform` function.

## 0.1.0

### Minor Changes

- [`1e03ebb`](https://github.com/repobuddy/storybook-addon-vis/commit/1e03ebb3e9c9ab525d489b604cd72e337879adb6) Thanks [@unional](https://github.com/unional)! - Add `commands.getSnapshotPlatform()`.

- [`0f61d50`](https://github.com/repobuddy/storybook-addon-vis/commit/0f61d50b55a581848cce0f9c19fae5a7c13d7ee4) Thanks [@unional](https://github.com/unional)! - Add `commande.isCI` for CI detection during `vitest.setup.ts`

### Patch Changes

- [`18383d9`](https://github.com/repobuddy/storybook-addon-vis/commit/18383d9642ed97789baeee395503641e045a86f6) Thanks [@unional](https://github.com/unional)! - Fix plugin default browser.

- [`840f50d`](https://github.com/repobuddy/storybook-addon-vis/commit/840f50dec81776d2918ed118871bbba17771b1ea) Thanks [@unional](https://github.com/unional)! - Fix clean up during `beforeAll` hook.

#### ⚠️ Pushed to `main`

- test: cover image resizer ([@unional](https://github.com/unional))
- fix: rename vite plugin name ([@unional](https://github.com/unional))
- fix: rename plugin ([@unional](https://github.com/unional))
- chore: remove extra files ([@unional](https://github.com/unional))
- chore: add verify script ([@unional](https://github.com/unional))
- chore: ignore **snapshots**/\*/**results** and diff ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.15 (Tue Oct 29 2024)

#### ⚠️ Pushed to `main`

- test: move tests to per platform ([@unional](https://github.com/unional))
- test: add test for image resizer ([@unional](https://github.com/unional))
- chore: remove prop-types ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.14 (Mon Oct 28 2024)

#### 🐛 Bug Fix

- Add renovate.json [#1](https://github.com/repobuddy/storybook-addon-vis/pull/1) ([@renovate[bot]](https://github.com/renovate[bot]))

#### Authors: 1

- [@renovate[bot]](https://github.com/renovate[bot])

---

# v0.0.13 (Mon Oct 28 2024)

#### ⚠️ Pushed to `main`

- feat: param support ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.12 (Mon Oct 28 2024)

#### ⚠️ Pushed to `main`

- chore: add editorconfig ([@unional](https://github.com/unional))
- feat: add configureSnapshotBeforeAll options ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.11 (Mon Oct 28 2024)

#### ⚠️ Pushed to `main`

- docs: top readme link ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.10 (Mon Oct 28 2024)

#### ⚠️ Pushed to `main`

- docs: update readme ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.9 (Mon Oct 28 2024)

#### ⚠️ Pushed to `main`

- fix: avoid top-level await ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.8 (Mon Oct 28 2024)

#### 🐛 Bug Fix

- Remove-reject [#4](https://github.com/repobuddy/storybook-addon-vis/pull/4) ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.7 (Mon Oct 28 2024)

#### ⚠️ Pushed to `main`

- fix: remove dep on StoryContext ([@unional](https://github.com/unional))
- chore: import link ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.6 (Mon Oct 28 2024)

#### ⚠️ Pushed to `main`

- test: use storybook/test ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.5 (Mon Oct 28 2024)

#### ⚠️ Pushed to `main`

- fix: stub imagesnapshot result and handling in storybook ([@unional](https://github.com/unional))
- feat: invert vitest expect extend ([@unional](https://github.com/unional))
- feat: invert storybook export extend ([@unional](https://github.com/unional))
- chore: remove extra import ([@unional](https://github.com/unional))
- chore: comment out preset ([@unional](https://github.com/unional))
- refactor: move logic file ([@unional](https://github.com/unional))
- feat: invert vitest-setup ([@unional](https://github.com/unional))
- chore: remove building managea, preview, and preset ([@unional](https://github.com/unional))
- test: update filename ([@unional](https://github.com/unional))
- feat: add match options ([@unional](https://github.com/unional))
- feat: take snapshot in lowercase ([@unional](https://github.com/unional))
- feat: basig tag support ([@unional](https://github.com/unional))
- refactor: test image ([@unional](https://github.com/unional))
- fix: extend vitest expect only once ([@unional](https://github.com/unional))
- refactor: move page.extend to context ([@unional](https://github.com/unional))
- refactor: comment out `rootDir` ([@unional](https://github.com/unional))
- refactor: move ([@unional](https://github.com/unional))
- fix: remove extra exports ([@unional](https://github.com/unional))
- fix: create dest folder when not exist ([@unional](https://github.com/unional))
- chore: rename readme ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.4 (Sat Oct 26 2024)

#### ⚠️ Pushed to `main`

- fix: clean up dependencies ([@unional](https://github.com/unional))
- chore: monorepo ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.2 (Fri Oct 25 2024)

#### ⚠️ Pushed to `main`

- feat: handle different size ([@unional](https://github.com/unional))
- feat: take snapshot on element ([@unional](https://github.com/unional))
- feat: add distribution ([@unional](https://github.com/unional))
- docs: misc update ([@unional](https://github.com/unional))
- feat: move default snapshot location ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))

---

# v0.0.1 (Fri Oct 25 2024)

#### ⚠️ Pushed to `main`

- feat: save diff ([@unional](https://github.com/unional))
- chore: remove story examples ([@unional](https://github.com/unional))
- feat: toMatchImageSnapshot ([@unional](https://github.com/unional))
- refactor: clean ([@unional](https://github.com/unional))
- chore: update git-graph config ([@unional](https://github.com/unional))
- feat: page.imageShapshot ([@unional](https://github.com/unional))
- chore: vscode extension ([@unional](https://github.com/unional))
- chore: vscode settings ([@unional](https://github.com/unional))
- chore: removt cjs build ([@unional](https://github.com/unional))
- feat: imageData conversion ([@unional](https://github.com/unional))
- chore: comment example code ([@unional](https://github.com/unional))
- test: indicate unit test ([@unional](https://github.com/unional))
- fix: stop example exports ([@unional](https://github.com/unional))
- chore: delete eject ([@unional](https://github.com/unional))
- chore: audit ([@unional](https://github.com/unional))
- feat: add context proxy ([@unional](https://github.com/unional))
- fix: use esnext and bundler config ([@unional](https://github.com/unional))
- chore: add commitlint and changesets ([@unional](https://github.com/unional))
- refactor: rename file ([@unional](https://github.com/unional))
- refactor: add biome ([@unional](https://github.com/unional))
- docs: add doc for delay ([@unional](https://github.com/unional))
- chore: @storybook/experimental-addon-test ([@unional](https://github.com/unional))
- feat: add params ([@unional](https://github.com/unional))
- add nra2 ([@unional](https://github.com/unional))
- project setup ([@unional](https://github.com/unional))
- Initial commit ([@unional](https://github.com/unional))

#### Authors: 1

- Homa Wong ([@unional](https://github.com/unional))
