# vitest-plugin-vis

## 6.1.0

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

## 6.0.0

### Major Changes

- [#1009](https://github.com/repobuddy/visual-testing/pull/1009) [`6b83496`](https://github.com/repobuddy/visual-testing/commit/6b834962ced62bbeef603d9c1629d6d2a9eeb54a) Thanks [@renovate](https://github.com/apps/renovate)! - Update `pixelmatch` to v8.
  
  pixelmatch 8 measures color difference with OKLab HyAB instead of YIQ.
  The `diffOptions` API and the `threshold` range (0 to 1, default 0.1) are unchanged,
  but the number of different pixels it counts changes.
  A pixel comparison that passed before can now fail, or the other way around,
  so review your failing snapshots after upgrading and update the baselines if the new result is correct.
  
  `threshold: 1` no longer ignores every change.
  It now means the difference between black and white, and some color pairs (such as black on a saturated color) are further apart than that.

### Minor Changes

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

- [#1021](https://github.com/repobuddy/visual-testing/pull/1021) [`ddc71f6`](https://github.com/repobuddy/visual-testing/commit/ddc71f69889abe21ed660f53bdeb3a9d0ab5fcd9) Thanks [@unional](https://github.com/unional)! - The Vis panel now reads the snapshot folders the tests write to: the same `snapshotRootDir` and `snapshotSubpath` in `visProjects` resolve to the same folders as in `vis()` or `storybookVis()` ([#1001](https://github.com/repobuddy/visual-testing/issues/1001)).
  
  **Changed in `storybook-addon-vis`. Check your `visProjects` if you set these:**
  
  - A string `snapshotRootDir` now gets `<platform>` (CI) or `local` added, as in the plugin. `'__vis__'` now reads `__vis__/local` on your machine, not `__vis__`. If you listed a full folder such as `'__vis__/linux'`, return it from a function to keep reading it: `snapshotRootDir: () => '__vis__/linux'`.
  - A `snapshotSubpath` function now receives the story path without the leading `./` (`src/button.stories.tsx`, not `./src/button.stories.tsx`), the same value the plugin passes. Remove any `./` handling from it.
  - A `snapshotRootDir` function now receives the same fields as in the plugin. `rootDir` is `'__vis__'`. `projectName`, `browserName`, and `providerName` come from new optional fields of the same names on the `visProjects` entry. `screenshotFailures` and `screenshotDirectory` are `undefined`.
  
  The default config (`visProjects: [{}]`, or no `snapshotRootDir`) reads the same folders as before.
  
  `vitest-plugin-vis/server-utils` now exports `resolveSnapshotRootDirOption()`, `getSnapshotSubpath()`, and the `SnapshotRootDirContext` type, which the addon uses. `getSnapshotSubpath()` removes a leading `./` from the path.

## 5.7.0

### Minor Changes

- [#1037](https://github.com/repobuddy/visual-testing/pull/1037) [`ec0f3c4`](https://github.com/repobuddy/visual-testing/commit/ec0f3c45ee1c830b936ea7b0f506c1a9b37eaa25) Thanks [@unional](https://github.com/unional)! - Add the `storybook-addon-vis prune [--dry-run]` command. It runs the `vitest-plugin-vis prune` command of the `vitest-plugin-vis` the addon depends on, so addon users can run it with their package manager without `npx` or `pnpm dlx` fetching a different version.

- [#1033](https://github.com/repobuddy/visual-testing/pull/1033) [`8660a45`](https://github.com/repobuddy/visual-testing/commit/8660a45a9da43df6bfdfe13e7894eb63026437da) Thanks [@unional](https://github.com/unional)! - Ship the `remove-obsolete-image-snapshots` agent skill. It tells a coding agent to run the full suite, read the obsolete image snapshot list, keep the baselines of tests that run only on some platforms or runs, and remove the rest with `-u` or `vitest-plugin-vis prune`.

- [#1034](https://github.com/repobuddy/visual-testing/pull/1034) [`b423380`](https://github.com/repobuddy/visual-testing/commit/b4233806626f3aceef39659365627cc7b001125b) Thanks [@unional](https://github.com/unional)! - Add the `vitest-plugin-vis prune [--dry-run]` command.
  It deletes the baseline folders of test files that were deleted or moved, without running tests, for every platform folder under `__vis__`.
  `--dry-run` lists them instead.
  It refuses and deletes nothing when a config sets `snapshotSubpath`, and keeps folders shortened by `shortenLongSnapshotPaths`.

## 5.6.0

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

### Patch Changes

- [#572](https://github.com/repobuddy/visual-testing/pull/572) [`1bb4cb9`](https://github.com/repobuddy/visual-testing/commit/1bb4cb9675b305a754ed9353472d87072a5ed31d) Thanks [@renovate](https://github.com/apps/renovate)! - Build with `tsdown` 0.22. The emitted JavaScript and type declarations are equivalent; only formatting and import style change.

## 5.5.0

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

## 5.4.0

### Minor Changes

- [#1002](https://github.com/repobuddy/visual-testing/pull/1002) [`3dd963f`](https://github.com/repobuddy/visual-testing/commit/3dd963fdb902b0dfbecf3fccc9d562287e9ea583) Thanks [@unional](https://github.com/unional)! - Add an `animations` option (`'disabled' | 'allow'`, default `'allow'`) to `toMatchImageSnapshot()`, `page.toMatchImageSnapshot()`, `setAutoSnapshotOptions()` and `vis.setup()`. With `'disabled'`, finite CSS animations and transitions are finished and infinite ones are cancelled before the snapshot, so animated components give stable images with both the Playwright and WebdriverIO providers.

- [#1003](https://github.com/repobuddy/visual-testing/pull/1003) [`09440c3`](https://github.com/repobuddy/visual-testing/commit/09440c3d9a0a21c7fcc0535eb89c96b8d016ce45) Thanks [@unional](https://github.com/unional)! - Add a `mask` option to `toMatchImageSnapshot()` (both `expect(...)` and `page.`), `setAutoSnapshotOptions()` and `vis.setup({ auto })`. It takes selectors, locators or elements and paints them over before the snapshot is taken, so content that changes on every run does not fail the comparison. `maskColor` sets the color. It works with the Playwright and WebdriverIO providers.

### Patch Changes

- [#949](https://github.com/repobuddy/visual-testing/pull/949) [`a4ce784`](https://github.com/repobuddy/visual-testing/commit/a4ce78437d5ff697176b25002f411be2868346ef) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update `glob` to v14.

- [#1005](https://github.com/repobuddy/visual-testing/pull/1005) [`3a7ed6e`](https://github.com/repobuddy/visual-testing/commit/3a7ed6e9c1621af94a8535517b6be000f5b44e3a) Thanks [@unional](https://github.com/unional)! - State on the Compare pages that masking is supported.

- [#993](https://github.com/repobuddy/visual-testing/pull/993) [`67ac628`](https://github.com/repobuddy/visual-testing/commit/67ac628e3d6f41cfc8fdfe77e6153180b9595062) Thanks [@unional](https://github.com/unional)! - List the new Vitest plugin guides, examples, troubleshooting and reference pages in `llms.txt`, and document more of the plugin's public API.

- [#988](https://github.com/repobuddy/visual-testing/pull/988) [`42dc3dd`](https://github.com/repobuddy/visual-testing/commit/42dc3ddfa4b18e171ab1da832000fac5220de65b) Thanks [@unional](https://github.com/unional)! - Update the readme, `llms.txt` and `review-image-snapshot-failures` skill links to the new website page locations.
  The old page URLs still redirect to the new ones.

- [#991](https://github.com/repobuddy/visual-testing/pull/991) [`06d72bf`](https://github.com/repobuddy/visual-testing/commit/06d72bfe7490723e77a75dbeb0d6bdea863468ca) Thanks [@unional](https://github.com/unional)! - List the new Visual testing concept pages of the website in `llms.txt`.

## 5.3.0

### Minor Changes

- [#970](https://github.com/repobuddy/visual-testing/pull/970) [`830f5c4`](https://github.com/repobuddy/visual-testing/commit/830f5c448ade9b1d395b6840d618221c62000841) Thanks [@unional](https://github.com/unional)! - Export `RESULT_DIR` from `vitest-plugin-vis/server-utils`, the folder name of the result images (`__results__`).

## 5.2.2

### Patch Changes

- [#962](https://github.com/repobuddy/visual-testing/pull/962) [`1847b46`](https://github.com/repobuddy/visual-testing/commit/1847b4685a93cc9f402e2944486202b6fc1a2ea3) Thanks [@unional](https://github.com/unional)! - Point the package readmes and the `review-image-snapshot-failures` skill at the documentation website.
  Each readme now has install, minimal configuration, an example, a version compatibility table, and links to the matching website pages.
  The skill links the "Reviewing Failures with Agents" page on the website instead of a source file.

## 5.2.1

### Patch Changes

- [#947](https://github.com/repobuddy/visual-testing/pull/947) [`25d682c`](https://github.com/repobuddy/visual-testing/commit/25d682c8aa740a93b0e7a38a74d162b59d479b56) Thanks [@unional](https://github.com/unional)! - Include `CHANGELOG.md` in the published package.

## 5.2.0

### Minor Changes

- [#920](https://github.com/repobuddy/visual-testing/pull/920) [`6c2e58e`](https://github.com/repobuddy/visual-testing/commit/6c2e58e33effd2b74b0156677f5520c6e633ba46) Thanks [@unional](https://github.com/unional)! - When an image snapshot mismatches, find the changed regions and write a review image.
  
  The failure message now lists the changed regions (`Changed:`) and points to a review image (`Review:`).
  The review image (`<name>.review.png`, next to the diff) places the baseline, result, and diff crops of each region side by side,
  so a person or a coding agent can see what changed without opening the full images.
  The regions are also written to `<name>.regions.json` next to the diff.
  The review image is skipped, and the message says why, when the image size changed, there are more than 5 regions, or the regions cover more than half of the image.
  
  Set `reviewImage: false` in `vis()` or `toMatchImageSnapshot()` to not write the review image.
  
  The Storybook Vis panel does not list the review image as a diff.

### Patch Changes

- [#926](https://github.com/repobuddy/visual-testing/pull/926) [`013d9b6`](https://github.com/repobuddy/visual-testing/commit/013d9b619be2263bd44f0b4f10a9f9b6beaaa66b) Thanks [@unional](https://github.com/unional)! - Ship an `llms.txt` in each package so coding agents can find the entry points and documentation pages.
  It points agents to the new "Reviewing Failures with Agents" page, which tells them to open the review image of a failed image snapshot first, and shows what each view costs in tokens.
  
  Each package is also an agent plugin for Claude Code, Cursor, Codex and Copilot CLI.
  It ships the `review-image-snapshot-failures` skill, which tells an agent to read the error message and the review image before it opens a full image.

- [#946](https://github.com/repobuddy/visual-testing/pull/946) [`65e4177`](https://github.com/repobuddy/visual-testing/commit/65e417723162b80d82a807194bd6336d3f575202) Thanks [@dub578](https://github.com/dub578)! - Decode images in `toImageData` with `createImageBitmap` and close the bitmap after reading the pixels.
  
  `new Image()` + `drawImage` left a full-size decode in Chromium's image decode cache for every compared image,
  so renderer memory grew with each image snapshot comparison.

## 5.1.8

### Patch Changes

- [#904](https://github.com/repobuddy/visual-testing/pull/904) [`fd37087`](https://github.com/repobuddy/visual-testing/commit/fd37087fea1b43eb6114d05cfda1fc9535dd00d5) Thanks [@unional](https://github.com/unional)! - Update `type-plus` to 8.0.0.

## 5.1.7

### Patch Changes

- [#889](https://github.com/repobuddy/visual-testing/pull/889) [`b770cfe`](https://github.com/repobuddy/visual-testing/commit/b770cfe37da3161c393d6414cea202fe33114b34) Thanks [@unional](https://github.com/unional)! - Fix auto snapshots hanging until the test timeout when `subject` matches a hidden element.
  
  The `subject` selector was resolved with `document.querySelector()`, which returns the first match even when it is hidden. In Storybook, a selector such as `button` matched hidden buttons that Storybook adds to the document, so the screenshot waited for that element to become visible until the timeout. Auto snapshots now use the first visible match.
  
  If the selector matches only hidden elements, the snapshot now fails right away with a "not visible" error instead of waiting until the timeout. If it matches nothing, `document.body` is still used.

- [#890](https://github.com/repobuddy/visual-testing/pull/890) [`affac03`](https://github.com/repobuddy/visual-testing/commit/affac0311460f56d3d1c951b6d178445a73fd790) Thanks [@unional](https://github.com/unional)! - Trim leading and trailing whitespace from test and suite names when building the snapshot path ([#847](https://github.com/repobuddy/visual-testing/issues/847)).
  
  Storybook appends two spaces to the `describe` title it generates for a CSF Next story that uses `story.test()`. Those spaces became two dashes in the snapshot folder name, so the snapshots landed under `<story>--/`.
  
  Snapshots of `story.test()` stories now land under `<story>/`. Move or regenerate the existing baselines from `<story>--/` to `<story>/`. Snapshot paths of plain stories and regular tests do not change.

## 5.1.6

### Patch Changes

- [#885](https://github.com/repobuddy/visual-testing/pull/885) [`b674dfe`](https://github.com/repobuddy/visual-testing/commit/b674dfe38412b252f0b6a5a79cbcce4183b17a8f) Thanks [@unional](https://github.com/unional)! - Update `type-plus` to `8.0.0-beta.12`.
  
  `type-plus` 8.0.0-beta.12 no longer exports the distributive `Pick` and `Omit` from its root.
  The public types now use `ObjectPlus.Pick` and `ObjectPlus.Omit`, which behave the same.

## 5.1.5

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

## 5.1.4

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

## 5.1.3

### Patch Changes

- [#859](https://github.com/repobuddy/visual-testing/pull/859) [`62026f5`](https://github.com/repobuddy/visual-testing/commit/62026f5bca4718b34d53495e2934f62645a20d66) Thanks [@unional](https://github.com/unional)! - Stop the `server` proxy from throwing before the vitest browser module loads.
  
  `server`'s `get` trap fell back to `(ctx?.server as any)[prop]`. The optional
  chain guards `ctx`, but the property access straight after it does not, so any
  read of `server.<prop>` before the dynamic `import('vitest/browser')` settled —
  or outside a browser run, where it never settles — threw
  `TypeError: Cannot read properties of undefined` instead of returning
  `undefined`. The fallback is now optional too.

## 5.1.2

### Patch Changes

- [#851](https://github.com/repobuddy/visual-testing/pull/851) [`5364614`](https://github.com/repobuddy/visual-testing/commit/5364614b07e8301250922c190b621300e86ba4fd) Thanks [@unional](https://github.com/unional)! - Show snapshot paths in failure messages relative to the project root (`./__vis__/...`) instead of absolute.
  
  Editors and terminals resolve the relative path just as well, and the output no longer leaks the local absolute path when a failure is pasted into a bug report. Paths outside the project root stay absolute. Filesystem operations are unaffected and still resolve to absolute paths.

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

## 5.1.1

### Patch Changes

- [`581c416`](https://github.com/repobuddy/visual-testing/commit/581c41605e12c06ad0ec4395c3a4f33dc411dc8f) Thanks [@unional](https://github.com/unional)! - Fix aggregate errors when multiple themes are used.

## 5.1.0

### Minor Changes

- [#723](https://github.com/repobuddy/visual-testing/pull/723) [`69cde31`](https://github.com/repobuddy/visual-testing/commit/69cde31906e8f4c4ae9a8f7c331ca434e1b7d758) Thanks [@unional](https://github.com/unional)! - Add `createMissingBaseline` for image matchers so a missing baseline can be written without `-u` / `updateSnapshot: 'all'`, and support `vis.setup({ createMissingBaseline: true })` defaults for auto snapshots (overridable per test). Document Storybook Vitest browser limitations for `createMissingBaseline` and the `updateSnapshot` workaround.

- [#723](https://github.com/repobuddy/visual-testing/pull/723) [`fc139fd`](https://github.com/repobuddy/visual-testing/commit/fc139fdca660e203b4126e0d3d791e7ed1eca867) Thanks [@unional](https://github.com/unional)! - Add opt-in `shortenLongSnapshotPaths` to `vis()`: when enabled, if representative **absolute** snapshot paths under `__baselines__` (after `snapshotRootDir` and `snapshotSubpath`) would exceed Windows-safe limits (250 characters or a path segment over 255), keep subpath directories and shorten only the final component to `{firstToken}-{hash12}{ext}` (tersify-style prefix); legacy `taskId-key.png` names are unchanged. Fix `getVisOption` to merge `__default` plugin options with the active Vitest project. Storybook `visProjects` may set `shortenLongSnapshotPaths` for the Vis panel (same semantics as Vitest `vis()`). Export `resolveSnapshotSubpathWithinLimits` from `vitest-plugin-vis/server-utils`. `vitest-plugin-vis/testing` is browser-safe (fixtures only). `getVisOption` and `stubSuite` are available from `vitest-plugin-vis/testing/node` for Node/Vitest project tests.

## 5.0.0

### Major Changes

- [#711](https://github.com/repobuddy/visual-testing/pull/711) [`b4c34dc`](https://github.com/repobuddy/visual-testing/commit/b4c34dc9ca71206901811074b92dfd57e7a636ba) Thanks [@unional](https://github.com/unional)! - Remove deprecated setup APIs and align with Vitest 4.

  - **BREAKING:** `createVis` is no longer re-exported from `vitest-plugin-vis/setup`. Import it from `vitest-plugin-vis/setup-api` instead.
  - **BREAKING:** Removed deprecated `vis.presets`, `vis.beforeAll`, and `vis.afterEach` helpers from the object returned by `createVis`. Use `vis.setup()` (and `autoSnapshotMatcher` where you need per-theme snapshots) instead.
  - **BREAKING:** Config preset `none` is renamed to `custom`.
  - **BREAKING:** Removed the `vitest-plugin-vis/presets/enable` entry point; use the `manual` or `auto` preset, or `custom` with your own `vitest.setup.ts`.
  - **BREAKING:** Browser helpers now rely on Vitest 4’s `TestRunner.getCurrentTest` / `getCurrentSuite` (via `vitest` instead of `vitest/suite`). Requires Vitest 4+ in browser projects.

## 4.2.2

### Patch Changes

- [`494a8c7`](https://github.com/repobuddy/visual-testing/commit/494a8c70d032c76851d8f6a476480ebaab5a4a76) Thanks [@unional](https://github.com/unional)! - Drop an unnecessary Biome suppression from the Jest matcher module augmentation. Update Storybook-related dev dependencies for local development and remove `@storybook/addon-mdx-gfm` from the package Storybook config.

## 4.2.1

### Patch Changes

- [`76faffe`](https://github.com/repobuddy/visual-testing/commit/76faffefe67cd17bee0f5627f51d71e1fa1322ad) Thanks [@unional](https://github.com/unional)! - fix support for multiple browser instances when `test.name` is not set.

## 4.2.0

### Minor Changes

- [#577](https://github.com/repobuddy/visual-testing/pull/577) [`d0c04d0`](https://github.com/repobuddy/visual-testing/commit/d0c04d0aca1ec6c1deebc0a26d86f1986b1c07d1) Thanks [@unional](https://github.com/unional)! - Deprecate `vis.beforeAll.setup()`, `vis.afterEach.matchImageSnapshot()`, `vis.afterEach.matchPerTheme()` in `vitest-plugin-vis/setup`.

  There is no known use case for these methods.
  Reducing the API surface.

- [#672](https://github.com/repobuddy/visual-testing/pull/672) [`ab4ca8a`](https://github.com/repobuddy/visual-testing/commit/ab4ca8ac669b5d50d1e4d892fa6c5927b77e7f9d) Thanks [@unional](https://github.com/unional)! - Add `projectName` to the context of `snapshotRootDir` to allow users to customize the snapshot root directory based on the project name.
  This in useful when you use multiple instances in a Vitest project.

  The `projectName` is generated by Vitest (e.g. `vpv:pw (chromium)` where `vpv:pw` is the project name you defined and `chromium` is the browser name).

  ```ts
  export default defineConfig({
    test: {
      name: "vpv:pw",
      browser: {
        instances: [{ browser: "chromium" }],
      },
    },
  });
  ```

  If you specify the instance name, the `projectName` will be the instance name.

  The `projectName` will be `HD` in the following example.

  ```ts
  export default defineConfig({
    test: {
      name: "vpv:pw",
      browser: {
        instances: [{ browser: "chromium", name: "HD" }],
      },
    },
  });
  ```

  Also added `rootDir` to the context of `snapshotRootDir` to make the snapshot root directory more transparent.

- [#577](https://github.com/repobuddy/visual-testing/pull/577) [`7ceb998`](https://github.com/repobuddy/visual-testing/commit/7ceb99899830a48ef99c2c3ea0b6d4b760be9df9) Thanks [@unional](https://github.com/unional)! - Deprecate `createVis` in `vitest-plugin-vis/setup`.
  Added `vitest-plugin-vis/setup-api`.

- [#551](https://github.com/repobuddy/visual-testing/pull/551) [`1c54a56`](https://github.com/repobuddy/visual-testing/commit/1c54a56baa1136c49eccefe8d7cf0de0332441cf) Thanks [@unional](https://github.com/unional)! - Fail test when no baseline image is found.
  This behavior is closer to the Visual Regression Test from Vitest.

  The difference is that the baseline image is not created automatically.
  You need to create it manually by running the test with the `updateSnapshot` option set to `all`.

  This prevents you from accidentally committing a new snapshot or passing the tests when you running the tests for the second time.

  Closes [#516](https://github.com/repobuddy/visual-testing/issues/516)

  Since this change can break existing tests (even though correctly), we will release it as a minor version.

### Patch Changes

- [#667](https://github.com/repobuddy/visual-testing/pull/667) [`ad87b83`](https://github.com/repobuddy/visual-testing/commit/ad87b8399a5a5d881aa030e47f4684760b1733a0) Thanks [@unional](https://github.com/unional)! - Fix retrying. Reported by @sinled.

- [#551](https://github.com/repobuddy/visual-testing/pull/551) [`495d10c`](https://github.com/repobuddy/visual-testing/commit/495d10cfa4c454b351a7c4f8ef33104829a0f560) Thanks [@unional](https://github.com/unional)! - Publish as unbundle to improve debuggability.

## 4.1.0

### Minor Changes

- [#496](https://github.com/repobuddy/visual-testing/pull/496) [`ea6b3b2`](https://github.com/repobuddy/visual-testing/commit/ea6b3b2d9b343975849fb21b5b39a4f4c97b9b98) Thanks [@unional](https://github.com/unional)! - Provide the `autoSnapshotMatcher` function to create a matcher for auto snapshot in Storybook.

## 4.0.0

### Major Changes

- [#467](https://github.com/repobuddy/visual-testing/pull/467) [`dcf08aa`](https://github.com/repobuddy/visual-testing/commit/dcf08aa537dd400dab80b642a74e61cfe1366b3b) Thanks [@unional](https://github.com/unional)! - Update to Vitest v4

### Patch Changes

- [#467](https://github.com/repobuddy/visual-testing/pull/467) [`660c153`](https://github.com/repobuddy/visual-testing/commit/660c153c38086773d45b81d529910474a07a6d30) Thanks [@unional](https://github.com/unional)! - Build with `tsdown`

## 3.5.1

### Patch Changes

- [#472](https://github.com/repobuddy/visual-testing/pull/472) [`0ebfe75`](https://github.com/repobuddy/visual-testing/commit/0ebfe7578794d3f538392c5a20a65a814878f3bc) Thanks [@unional](https://github.com/unional)! - Replace starting ".." with "\_\_" in `trimCommonFolder` function.

  This allows test project to reference tests in other projects within a monorepo.

## 3.5.0

### Minor Changes

- [#393](https://github.com/repobuddy/visual-testing/pull/393) [`147858a`](https://github.com/repobuddy/visual-testing/commit/147858aff23a1fca22ae2bb3a453c7a8b4eb9e02) Thanks [@unional](https://github.com/unional)! - Adjust types to work with `vite` v7.

## 3.4.1

### Patch Changes

- [`fff3b67`](https://github.com/repobuddy/visual-testing/commit/fff3b67613746f5ca48e3a7bfd988059ae8dd16b) Thanks [@unional](https://github.com/unional)! - Update `failureThreshold` JSDoc.

## 3.4.0

### Minor Changes

- [`30026e2`](https://github.com/repobuddy/visual-testing/commit/30026e2a1ac1aceed84cf35b5b13fcc565b39c25) Thanks [@unional](https://github.com/unional)! - Handle the case where the test config name is an object with a label.
  Vitest 3.2.0 starts doing this when running in workspace/project mode.

## 3.3.2

### Patch Changes

- [`cb735b9`](https://github.com/repobuddy/visual-testing/commit/cb735b93422c254befd37a124785924502b99b5f) Thanks [@unional](https://github.com/unional)! - Revert the change of adding `createVis` from `vitest-plugin-vis/setup` to `vitest-plugin-vis/client-api`.
  `createVis` imports `vitest`, which cannot be imported in the client side.

## 3.3.1

### Patch Changes

- [`5b25658`](https://github.com/repobuddy/visual-testing/commit/5b256581ea5b41816c72bbd25a1271da2c258bd1) Thanks [@unional](https://github.com/unional)! - Fix `vis().setup({ auto: ... })` type to accept sync and async function with no return value.

## 3.3.0

### Minor Changes

- [#314](https://github.com/repobuddy/visual-testing/pull/314) [`090e613`](https://github.com/repobuddy/visual-testing/commit/090e61305e31c264bfec84a34ca42b702642f37d) Thanks [@unional](https://github.com/unional)! - Deprecate `createVis` in `vitest-plugin-vis/setup`.
  It is moved to `/client-api`.

- [#314](https://github.com/repobuddy/visual-testing/pull/314) [`150924d`](https://github.com/repobuddy/visual-testing/commit/150924d8ef44fb61002c1b58a1baf14277177a69) Thanks [@unional](https://github.com/unional)! - Deprecate preset `none`, replace it with `custom`.

### Patch Changes

- [#314](https://github.com/repobuddy/visual-testing/pull/314) [`4fb0a22`](https://github.com/repobuddy/visual-testing/commit/4fb0a22f63ab16e27594598e21e2ab7426727d07) Thanks [@unional](https://github.com/unional)! - Allow `getSnapshotRootDir` to be called without specifying a snapshot root directory.

## 3.2.0

### Minor Changes

- [#303](https://github.com/repobuddy/visual-testing/pull/303) [`b697842`](https://github.com/repobuddy/visual-testing/commit/b6978423c581c97bea8761339a3bc9c50054c511) Thanks [@unional](https://github.com/unional)! - Export `getSnapshotRootDir()` under `/server-utils`

## 3.1.0

### Minor Changes

- [#289](https://github.com/repobuddy/visual-testing/pull/289) [`9ba3e59`](https://github.com/repobuddy/visual-testing/commit/9ba3e59dc6ecf4f2943200db6a51a07791ac5c6d) Thanks [@unional](https://github.com/unional)! - Export `matchPageImageSnapshotAction` and types in `/client-api`

## 3.0.1

### Patch Changes

- [`9a25501`](https://github.com/repobuddy/visual-testing/commit/9a255013ee3b5beb319da140648b5f4d44e59c8a) Thanks [@unional](https://github.com/unional)! - Fix `manual` preset to be the same as `enable` in v2.
  Note `enable` is deprecated and will be removed in v4.

## 3.0.0

### Major Changes

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`1d322c4`](https://github.com/repobuddy/visual-testing/commit/1d322c439db6f6160dbc70a6710e00ed03e3ce19) Thanks [@unional](https://github.com/unional)! - Remove `parseImageSnapshotSubject` from the public API (breaking change).

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`38734c5`](https://github.com/repobuddy/visual-testing/commit/38734c508633168e73d87c264b3dabf44dd617b8) Thanks [@unional](https://github.com/unional)! - Remove the ability to customize `snapshotKey` with function.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`14f57c5`](https://github.com/repobuddy/visual-testing/commit/14f57c5be3569d7620d7288b0fc9aba7a3a798b6) Thanks [@unional](https://github.com/unional)! - Remove `shouldTaeSnapshot()` from API.
  The consumer don't need to know. Tell don't ask.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`b68f90a`](https://github.com/repobuddy/visual-testing/commit/b68f90a74899bfed4fca3083696b955f35f5f11b) Thanks [@unional](https://github.com/unional)! - Update `customizeSnapshotSubpath` to `snapshotSubpath`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`29ea8dc`](https://github.com/repobuddy/visual-testing/commit/29ea8dc41c1fe64a15f35840617e629b12e4123b) Thanks [@unional](https://github.com/unional)! - Rename `matchImageSnapshot` to `matchImageSnapshotAction` (breaking).

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`4c9bf36`](https://github.com/repobuddy/visual-testing/commit/4c9bf365db466c159395996c56ca76b2112bef09) Thanks [@unional](https://github.com/unional)! - Move `/client` to `/client-api` to indicate that it's an API, not meant to be used directly (breaking).

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`899ce35`](https://github.com/repobuddy/visual-testing/commit/899ce35a89488bc1c00ed3771c2a4d51e042fee2) Thanks [@unional](https://github.com/unional)! - Change `imageSnapshotMatcher` to `matchImageSnapshot` (breaking change).

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`abcedab`](https://github.com/repobuddy/visual-testing/commit/abcedabc46860ddd5fc015be9ccd38e6959cc77a) Thanks [@unional](https://github.com/unional)! - Replace `subjectDataTestId` with `subject`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`4f9ce14`](https://github.com/repobuddy/visual-testing/commit/4f9ce14214531cd430c14a9e703a9652744864fe) Thanks [@unional](https://github.com/unional)! - Remove `matchImageSnapshot` command.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`fb8603d`](https://github.com/repobuddy/visual-testing/commit/fb8603df43c71303b92f40ddfc6b9d42982b1dd2) Thanks [@unional](https://github.com/unional)! - Remove extra `/commands` export.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`11e52da`](https://github.com/repobuddy/visual-testing/commit/11e52da2ebd7dc5d4d5d252942b7edbc40c81713) Thanks [@unional](https://github.com/unional)! - Rename `ImageSnapshotIdOptions` to `ImageSnapshotKeyOptions`

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`2f57b5b`](https://github.com/repobuddy/visual-testing/commit/2f57b5bf35f149b3058df5fd0b2e663387d26bf3) Thanks [@unional](https://github.com/unional)! - Improve `vis.presets.theme()` and `vis.afterEach.matchPerTheme()` type params to not depends on `SnapshotMeta`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`ccb67af`](https://github.com/repobuddy/visual-testing/commit/ccb67aff835baaefc883004fbada7a811425dbd3) Thanks [@unional](https://github.com/unional)! - Remove `SnapshotMeta` from API.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`31d9e29`](https://github.com/repobuddy/visual-testing/commit/31d9e29186a2fb0caa2e4c26be002e248f1160de) Thanks [@unional](https://github.com/unional)! - Remove `isAutosnapshot` from commands signature.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`d7e7802`](https://github.com/repobuddy/visual-testing/commit/d7e780233226f4d6bfea955819789a00687a1fe9) Thanks [@unional](https://github.com/unional)! - Remove the first argument from the `setAutoSnapshotOptions` function.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`033f725`](https://github.com/repobuddy/visual-testing/commit/033f725ca44bb8e213e94b6b001e7d8657fc48d7) Thanks [@unional](https://github.com/unional)! - Remove `customizeSnapshotId`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`51b4855`](https://github.com/repobuddy/visual-testing/commit/51b48557f66447b302ad1a27a9482db42c4dc90d) Thanks [@unional](https://github.com/unional)! - Remove `toTaskId` from public API.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`755f18a`](https://github.com/repobuddy/visual-testing/commit/755f18aba217a9d3beca842701b68f85873561e4) Thanks [@unional](https://github.com/unional)! - Remove `platform` support.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`ea3735f`](https://github.com/repobuddy/visual-testing/commit/ea3735fbb88ecf93ef6f1b287871afe44a8185de) Thanks [@unional](https://github.com/unional)! - Remove server context from `/server-api`. It can't be used outside of Vitest.
  Rename `/server-api` to `/server-utils` as it is not an API.

### Minor Changes

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`7ff4a7b`](https://github.com/repobuddy/visual-testing/commit/7ff4a7b22e20c94b554b2c99e406b93343953d0f) Thanks [@unional](https://github.com/unional)! - Change `actions` to take `taskId` instead of `test`.
  This allows the `taskId` to be built from other means, such as from Storybook runtime.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`6f74919`](https://github.com/repobuddy/visual-testing/commit/6f74919691ac97dd9759447cc7feab58cf7f24d8) Thanks [@unional](https://github.com/unional)! - Add `loadImageSnapshotResultsAction`

- [#283](https://github.com/repobuddy/visual-testing/pull/283) [`594c9c9`](https://github.com/repobuddy/visual-testing/commit/594c9c9511ea74dde10329eeee64f51a257f92bd) Thanks [@unional](https://github.com/unional)! - Restrict `snapshotKey` to not accept dash `-`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`34973ca`](https://github.com/repobuddy/visual-testing/commit/34973ca0a017f35e58ce4e706da1a83a693ee6a9) Thanks [@unional](https://github.com/unional)! - Add `page.toMatchImageSnapshot`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`aa957fc`](https://github.com/repobuddy/visual-testing/commit/aa957fc3dcae07a43583e219b33b92a19de31f6b) Thanks [@unional](https://github.com/unional)! - Deprecate `MatchImageSnapshotCommand`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`f3ef08c`](https://github.com/repobuddy/visual-testing/commit/f3ef08cc57bdaa3a5d28d0588fde81d115e79150) Thanks [@unional](https://github.com/unional)! - Add image size diff message

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`5539f6d`](https://github.com/repobuddy/visual-testing/commit/5539f6d6d0d4d192b1a8318fa5c91543a46abd39) Thanks [@unional](https://github.com/unional)! - Support full page screenshots with `playwright`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`1b1c13a`](https://github.com/repobuddy/visual-testing/commit/1b1c13a986b708a8e1adc52cf05f52c46e937000) Thanks [@unional](https://github.com/unional)! - Pass options to page screenshot

- [#283](https://github.com/repobuddy/visual-testing/pull/283) [`577e42b`](https://github.com/repobuddy/visual-testing/commit/577e42b5321b50b183a71a23c54dfaa87d5ad7a5) Thanks [@unional](https://github.com/unional)! - Export `trimCommonFolder` under `/server-utils`

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`766c035`](https://github.com/repobuddy/visual-testing/commit/766c035e798334e44e6489de86f05f4809e7fb76) Thanks [@unional](https://github.com/unional)! - Adjust code to work with latest `webdriverio`.
  It now expect file paths relative to the project root to save screenshots.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`3c8eee0`](https://github.com/repobuddy/visual-testing/commit/3c8eee04308506040dafede505ab53736545c20d) Thanks [@unional](https://github.com/unional)! - Add `vis.setup()`.
  Deprecate `vis.presets.enable()`, `vis.presets.manual()`, `vis.presets.auto()`, and `vis.presets.theme()`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`f7ce143`](https://github.com/repobuddy/visual-testing/commit/f7ce1438e435aaaac6449b7f138034bb34b598f3) Thanks [@unional](https://github.com/unional)! - Export types to `/config`.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`6978c83`](https://github.com/repobuddy/visual-testing/commit/6978c8371b626e508044f422bbfe9c3694337565) Thanks [@unional](https://github.com/unional)! - Add `hasImageSnapshotAction` to contain the business logic.

### Patch Changes

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`eb1eeee`](https://github.com/repobuddy/visual-testing/commit/eb1eeeeab6021ba5d58306519333d5099a173ee0) Thanks [@unional](https://github.com/unional)! - Adjust commands type.

- [#259](https://github.com/repobuddy/visual-testing/pull/259) [`c3ec8f8`](https://github.com/repobuddy/visual-testing/commit/c3ec8f8f538f9aa84f17e4749dc46563d1605ed0) Thanks [@unional](https://github.com/unional)! - Export missing `SnapshotTestMeta` type.

## 2.4.4

### Patch Changes

- [`0b83a6e`](https://github.com/repobuddy/visual-testing/commit/0b83a6e63fe7d7d770277dfd020443972ebbd9ad) - Sanitize suite ID to prevent invalid paths. (#270)
  Thanks @jacob-noble for the contribution 🎉

## 2.4.3

### Patch Changes

- [#265](https://github.com/repobuddy/visual-testing/pull/265) [`57be521`](https://github.com/repobuddy/visual-testing/commit/57be5217c3c12a7313c724c144c9227a4f227a4c) Thanks [@unional](https://github.com/unional)! - Pass down options for `playwright`.

## 2.4.2

### Patch Changes

- [#251](https://github.com/repobuddy/visual-testing/pull/251) [`349e021`](https://github.com/repobuddy/visual-testing/commit/349e02112ced61af05cc37bfbafa28363485c223) Thanks [@unional](https://github.com/unional)! - Fix handling of server options introduced by workspace support.

## 2.4.1

### Patch Changes

- [#246](https://github.com/repobuddy/visual-testing/pull/246) [`e877872`](https://github.com/repobuddy/visual-testing/commit/e877872131ef2b14981cd8203b7f85f4141e4dd9) Thanks [@unional](https://github.com/unional)! - Fix workspace feature to work with multiple browser instances.

## 2.4.0

### Minor Changes

- [#240](https://github.com/repobuddy/storybook-addon-vis/pull/240) [`16c7886`](https://github.com/repobuddy/storybook-addon-vis/commit/16c78862fc5a14e7137fb3c7d3c60c9fe6ff674f) Thanks [@unional](https://github.com/unional)! - Fix relative path issue regarding workspace support.

- [#240](https://github.com/repobuddy/storybook-addon-vis/pull/240) [`2c7afe9`](https://github.com/repobuddy/storybook-addon-vis/commit/2c7afe9778b3ea60b0667b3bae5a0ac066995c65) Thanks [@unional](https://github.com/unional)! - Support monorepo workspace usage.

## 2.3.3

### Patch Changes

- [#230](https://github.com/repobuddy/storybook-addon-vis/pull/230) [`4b665f9`](https://github.com/repobuddy/storybook-addon-vis/commit/4b665f940fd8f290de99875d3b0b6332e3aed38a) Thanks [@unional](https://github.com/unional)! - Fix handling multiple projects running in a workspace.

## 2.3.2

### Patch Changes

- [`2a2b000`](https://github.com/repobuddy/storybook-addon-vis/commit/2a2b000e1e9acc85dd9e81e0c569623ef1eb0724) Thanks [@unional](https://github.com/unional)! - Remove extra import

## 2.3.1

### Patch Changes

- [#227](https://github.com/repobuddy/storybook-addon-vis/pull/227) [`13ef2a5`](https://github.com/repobuddy/storybook-addon-vis/commit/13ef2a53ca1a5e319b90e2c9d6a8f09945d87c0e) Thanks [@unional](https://github.com/unional)! - Fix handling of `isAutoSnapshot` handling on the server side.

## 2.3.0

### Minor Changes

- [#225](https://github.com/repobuddy/storybook-addon-vis/pull/225) [`15bbbed`](https://github.com/repobuddy/storybook-addon-vis/commit/15bbbedb717b57d94c334e26d99b59431f1f17e0) Thanks [@unional](https://github.com/unional)! - Add type param to `vis.presets.theme()` and `vis.afterEach.matchPerTheme()`.

- [#225](https://github.com/repobuddy/storybook-addon-vis/pull/225) [`4692f23`](https://github.com/repobuddy/storybook-addon-vis/commit/4692f2360737e03699646a68572f7456badd53b6) Thanks [@unional](https://github.com/unional)! - Add `isAutoSnapshot` prop to `customizeSnapshotId()`.

## 2.2.0

### Minor Changes

- [#223](https://github.com/repobuddy/storybook-addon-vis/pull/223) [`13601ef`](https://github.com/repobuddy/storybook-addon-vis/commit/13601ef5ecd4260eacf844f71dcf4ca941b88f6b) Thanks [@unional](https://github.com/unional)! - Add `vis.preset.enable()`.

## 2.1.1

### Patch Changes

- [#219](https://github.com/repobuddy/storybook-addon-vis/pull/219) [`bbbc8e8`](https://github.com/repobuddy/storybook-addon-vis/commit/bbbc8e89286c1dd39a67a267d64185ce5dc61908) Thanks [@unional](https://github.com/unional)! - Improve `setAutoSnapshotOptions()` to work in `beforeAll` hook without passing in the `suite` object.

## 2.1.0

### Minor Changes

- [#217](https://github.com/repobuddy/storybook-addon-vis/pull/217) [`472acc9`](https://github.com/repobuddy/storybook-addon-vis/commit/472acc9e5ea0e78b26343fa662fdfc82dc3aaf2a) Thanks [@unional](https://github.com/unional)! - Update `pixelmatch` to `7.1.0`.

## 2.0.1

### Patch Changes

- [#209](https://github.com/repobuddy/storybook-addon-vis/pull/209) [`a68f5c9`](https://github.com/repobuddy/storybook-addon-vis/commit/a68f5c9ea3786aa70dc03304236a67ef3fb333df) Thanks [@unional](https://github.com/unional)! - Avoid setting `setupFiles` in `vitest.config.ts` to undefined,
  as Vite v5 does not support it.

- [`24621e0`](https://github.com/repobuddy/storybook-addon-vis/commit/24621e0683bebc08d112d93c99e58d28e0dffb67) Thanks [@unional](https://github.com/unional)! - Update `type-plus`.

## 2.0.0

### Major Changes

- [#204](https://github.com/repobuddy/storybook-addon-vis/pull/204) [`020121f`](https://github.com/repobuddy/storybook-addon-vis/commit/020121f04d08feaf071db0beb65236e79feb695d) Thanks [@unional](https://github.com/unional)! - Change the `customizeSnapshotId` to accept `context` object.

  This is a breaking change.
  Feature-wise, it is the same as before.
  We will enable better customization by passing `viewport` to the `customizeSnapshotId` function in the future.

- [#204](https://github.com/repobuddy/storybook-addon-vis/pull/204) [`76b09cc`](https://github.com/repobuddy/storybook-addon-vis/commit/76b09cc00c5fc94026e2a5ab6283300325716675) Thanks [@unional](https://github.com/unional)! - Add support to customize `snapshotRootDir` with a function.
  Deprecate `platform` option.

## 1.7.0

### Minor Changes

- [#195](https://github.com/repobuddy/storybook-addon-vis/pull/195) [`972db1b`](https://github.com/repobuddy/storybook-addon-vis/commit/972db1bb1f511d9073a2600afa030ff9c46e864f) Thanks [@unional](https://github.com/unional)! - Allow `setAutoSnapshotOptions` to specify additional properties.
  Each theme in `vis.presets.theme()` and `vis.afterEach.matchPerTheme()` will receive the options.

  ```ts
  vis.presets.theme({
  	theme1(options) { ... }
  })
  ```

## 1.6.5

### Patch Changes

- [#190](https://github.com/repobuddy/storybook-addon-vis/pull/190) [`be483d4`](https://github.com/repobuddy/storybook-addon-vis/commit/be483d412358158c4016eba573bf035252f6cbb5) Thanks [@unional](https://github.com/unional)! - Support `customizeSnapshotId` option during theme auto snapshot.

## 1.6.4

### Patch Changes

- [#188](https://github.com/repobuddy/storybook-addon-vis/pull/188) [`78b117f`](https://github.com/repobuddy/storybook-addon-vis/commit/78b117fef0510c993aad33ff92114d9a786b41d8) Thanks [@unional](https://github.com/unional)! - Use bounded `expect`.

## 1.6.3

### Patch Changes

- [#185](https://github.com/repobuddy/storybook-addon-vis/pull/185) [`c5296a1`](https://github.com/repobuddy/storybook-addon-vis/commit/c5296a15933cb26bb1792701c691f7ca67c5a4ee) Thanks [@unional](https://github.com/unional)! - Export `AutoSnapshotOptions` under `/client`.

## 1.6.2

### Patch Changes

- [#183](https://github.com/repobuddy/storybook-addon-vis/pull/183) [`49e8fbc`](https://github.com/repobuddy/storybook-addon-vis/commit/49e8fbc60a9e9e07e700a5d61164cf954186ce2d) Thanks [@unional](https://github.com/unional)! - Export `AutoSnapshotOptions` to fix the inferred type cannot be named error.

## 1.6.1

### Patch Changes

- [#182](https://github.com/repobuddy/storybook-addon-vis/pull/182) [`537cf83`](https://github.com/repobuddy/storybook-addon-vis/commit/537cf83b7cd6120876f46fc4bd5d51391128cab4) Thanks [@unional](https://github.com/unional)! - Should not take snapshot when the test failed.
  Ensure the theme is awaited before taking the snapshot.

## 1.6.0

### Minor Changes

- [#171](https://github.com/repobuddy/storybook-addon-vis/pull/171) [`5335011`](https://github.com/repobuddy/storybook-addon-vis/commit/5335011f32b59604cd0a3b653c04ac690b6ca5fa) Thanks [@unional](https://github.com/unional)! - Support default subject using `data-testid` attribute.

## 1.5.1

### Patch Changes

- [#166](https://github.com/repobuddy/storybook-addon-vis/pull/166) [`611e0cc`](https://github.com/repobuddy/storybook-addon-vis/commit/611e0cca505bfea0fe67ce10e45af2946a7cc578) Thanks [@unional](https://github.com/unional)! - Use `config.root` instead of `runner.root`.
  `runner.root` is protected in Vitest v3.

## 1.5.0

### Minor Changes

- [#162](https://github.com/repobuddy/storybook-addon-vis/pull/162) [`995140f`](https://github.com/repobuddy/storybook-addon-vis/commit/995140f0bda8c389a24f143f744dabe6d682a8ce) Thanks [@unional](https://github.com/unional)! - Support customizing `platform` by @joekrump.

  For example, with `vis({ platform: 'ci' })`,
  Instead of saving the snapshots to `<root>/__vis__/{local or process.platform}`,
  the snapshots will be saved to `<root>/__vis__/ci`.

### Patch Changes

- [#156](https://github.com/repobuddy/storybook-addon-vis/pull/156) [`72959a6`](https://github.com/repobuddy/storybook-addon-vis/commit/72959a6bd2bea3d9c1cff652b8ff384c10e017f2) Thanks [@unional](https://github.com/unional)! - Add top level `types` field to `package.json` for project not using ESM module resolution.

- [#160](https://github.com/repobuddy/storybook-addon-vis/pull/160) [`d2fdcbe`](https://github.com/repobuddy/storybook-addon-vis/commit/d2fdcbe023917ea9dc85ac332dfd8b46f6936f20) Thanks [@unional](https://github.com/unional)! - Remove `expectToFail` from `VisOptions`.
  It should not have that property.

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

- [#158](https://github.com/repobuddy/storybook-addon-vis/pull/158) [`a020417`](https://github.com/repobuddy/storybook-addon-vis/commit/a02041770b32ca52baa35326ff77a39fe4b249c2) Thanks [@unional](https://github.com/unional)! - Add a blank line to separate the theme error messages.

- [#160](https://github.com/repobuddy/storybook-addon-vis/pull/160) [`ee4ef14`](https://github.com/repobuddy/storybook-addon-vis/commit/ee4ef1492a0444bf1b24d2614c8365154038b351) Thanks [@unional](https://github.com/unional)! - Fix the global setting not being applied.

## 1.4.0

### Minor Changes

- [#150](https://github.com/repobuddy/storybook-addon-vis/pull/150) [`da95b08`](https://github.com/repobuddy/storybook-addon-vis/commit/da95b08e496d1f8a8b1663e55681510803e41082) Thanks [@unional](https://github.com/unional)! - Add `ssim` support.

## 1.3.2

### Patch Changes

- [`1b22d2d`](https://github.com/repobuddy/storybook-addon-vis/commit/1b22d2d290a1fb18156cda3b846a402ad51481a2) Thanks [@unional](https://github.com/unional)! - Misc update to error message

## 1.3.1

### Patch Changes

- [#145](https://github.com/repobuddy/storybook-addon-vis/pull/145) [`3ebc865`](https://github.com/repobuddy/storybook-addon-vis/commit/3ebc8655f3364a59de1d87930af53554dd9b4faa) Thanks [@unional](https://github.com/unional)! - Fix `expectToFail` during snapshot update.

## 1.3.0

### Minor Changes

- [#139](https://github.com/repobuddy/storybook-addon-vis/pull/139) [`17510d3`](https://github.com/repobuddy/storybook-addon-vis/commit/17510d32272730ebf4677ed2c4b177f636e75cc2) Thanks [@unional](https://github.com/unional)! - Add `expectToFail` support.
  This is useful to test where the visual should be changed beyond the threshold.

- [#144](https://github.com/repobuddy/storybook-addon-vis/pull/144) [`f642dbf`](https://github.com/repobuddy/storybook-addon-vis/commit/f642dbfbb6a715ef14a944c50e656b79c926b5d4) Thanks [@unional](https://github.com/unional)! - Change `import { matchImageSnapshot } from 'vitest-plugin-vis/client'` to `import { imageSnapshotMatcher } from 'vitest-plugin-vis/client'`.

  This is a bug in 1.2.0 because `matchImageSnapshot` is hard loading `@vitest/browser/context`, which causes storybook to fail to load.

### Patch Changes

- [#144](https://github.com/repobuddy/storybook-addon-vis/pull/144) [`2d4f1c0`](https://github.com/repobuddy/storybook-addon-vis/commit/2d4f1c02394ca4fd8880452a98399c825e686ee5) Thanks [@unional](https://github.com/unional)! - Extends `expect` and `page` in presets.

- [#144](https://github.com/repobuddy/storybook-addon-vis/pull/144) [`78cc195`](https://github.com/repobuddy/storybook-addon-vis/commit/78cc195e1ae9afe2fe102e0e916cffff406e0ebd) Thanks [@unional](https://github.com/unional)! - Augment `expect` and `page` in main so that consumer can load the types:

  ```json
  {
    "compilerOptions": {
      "types": ["vitest-plugin-vis"]
    }
  }
  ```

## 1.2.0

### Minor Changes

- [#137](https://github.com/repobuddy/storybook-addon-vis/pull/137) [`e4bef32`](https://github.com/repobuddy/storybook-addon-vis/commit/e4bef32a897015f5f84407610ef184eb3872f424) Thanks [@unional](https://github.com/unional)! - Assert `context.testPath` on `setupVisSuite` command.

  Add `stubBrowserCommandContext` to `/testing`.

### Patch Changes

- [#137](https://github.com/repobuddy/storybook-addon-vis/pull/137) [`e0fec8e`](https://github.com/repobuddy/storybook-addon-vis/commit/e0fec8edf7c082bf31b10ea6040b216836740ab2) Thanks [@unional](https://github.com/unional)! - Remove import of `vitest-browser-react` in the presets.
  The plugin is not React specific.

- [#137](https://github.com/repobuddy/storybook-addon-vis/pull/137) [`a3e3c89`](https://github.com/repobuddy/storybook-addon-vis/commit/a3e3c89341183a8ced5339290cc74d172b78f82d) Thanks [@unional](https://github.com/unional)! - Update `writeImageSnapshot` signature.

- [#137](https://github.com/repobuddy/storybook-addon-vis/pull/137) [`eaa3bbe`](https://github.com/repobuddy/storybook-addon-vis/commit/eaa3bbe91076d42b7eb8b773c404b2e62d6c4930) Thanks [@unional](https://github.com/unional)! - Improve `testPath` assertion message.

## 1.1.0

### Minor Changes

- [`0360253`](https://github.com/repobuddy/storybook-addon-vis/commit/03602536b5ebf67b7d898f95d6511e5b05da96a9) Thanks [@unional](https://github.com/unional)! - Deprecate `toTaskId`.

- [#133](https://github.com/repobuddy/storybook-addon-vis/pull/133) [`badf227`](https://github.com/repobuddy/storybook-addon-vis/commit/badf2273828ad883763e1e328b4e180c07b4960a) Thanks [@unional](https://github.com/unional)! - Perform image comparison on the client side.
  This is similar to `storybook-addon-vis@0.13.0`, but the image taking is still done on the server side.

  Try to address the issue of the slower image comparison on the server side.

  Export `matchImageSnapshot` function on the client side.
  Mark `parseImageSnapshotSubject` as deprecated as it is not needed anymore.

### Patch Changes

- [#136](https://github.com/repobuddy/storybook-addon-vis/pull/136) [`176d28f`](https://github.com/repobuddy/storybook-addon-vis/commit/176d28fc459cb0823f3fda94ad4e3372690dbd8d) Thanks [@unional](https://github.com/unional)! - Update error message during threshold conversion.

- [#135](https://github.com/repobuddy/storybook-addon-vis/pull/135) [`6912ad7`](https://github.com/repobuddy/storybook-addon-vis/commit/6912ad73041f7e46757f0f364dcaa6594a35ce9d) Thanks [@unional](https://github.com/unional)! - Improve options message.

## 1.0.5

### Patch Changes

- [#130](https://github.com/repobuddy/storybook-addon-vis/pull/130) [`e242444`](https://github.com/repobuddy/storybook-addon-vis/commit/e242444908766274014b5fc94afaf31392627c88) Thanks [@unional](https://github.com/unional)! - Add update snapshot back to the server implementation.

## 1.0.4

### Patch Changes

- [#128](https://github.com/repobuddy/storybook-addon-vis/pull/128) [`d695c4f`](https://github.com/repobuddy/storybook-addon-vis/commit/d695c4fb0b0be80ce53e38884fcb7a6340a8e52d) Thanks [@unional](https://github.com/unional)! - Avoid buffer conversion.

## 1.0.3

### Patch Changes

- [#125](https://github.com/repobuddy/storybook-addon-vis/pull/125) [`1068941`](https://github.com/repobuddy/storybook-addon-vis/commit/1068941b1495966cb3ee15a53dd5937e37365373) Thanks [@unional](https://github.com/unional)! - Try to improve the performance of the plugin by skipping the rescale step and not checking the CRC of the image.

  This should be safe because the image is generated by the browser, or it is a base64 string (not 100% sure on this), and the CRC is not used for anything.

  If not performance improvement is seen, we can revert this change.

## 1.0.2

### Patch Changes

- [#123](https://github.com/repobuddy/storybook-addon-vis/pull/123) [`a8fcd75`](https://github.com/repobuddy/storybook-addon-vis/commit/a8fcd75a056cb5b16006c52190453f19e41ab182) Thanks [@unional](https://github.com/unional)! - Avoid resizing images when not necessary.

## 1.0.1

### Patch Changes

- [#117](https://github.com/repobuddy/storybook-addon-vis/pull/117) [`ae98ec4`](https://github.com/repobuddy/storybook-addon-vis/commit/ae98ec47df104c80723892345946aebb65cb361c) Thanks [@unional](https://github.com/unional)! - Proxy `vitest/suite`.

  This fix the warning message `Module "util" has been externalized for browser compatibility.` when it is loaded in the browser.

  Fixes [#101](https://github.com/repobuddy/storybook-addon-vis/issues/101).

## 1.0.0

### Major Changes

- [#102](https://github.com/repobuddy/storybook-addon-vis/pull/102) [`03893ab`](https://github.com/repobuddy/storybook-addon-vis/commit/03893ab4efae5f2d243bad67f40bc5cb4ad4d623) Thanks [@unional](https://github.com/unional)! - Initial Release.

  [`vitest-plugin-vis`](https://www.npmjs.com/package/vitest-plugin-vis) is a visual testing plugin for [Vitest](https://vitest.dev/), running on [Vitest Browser Mode](https://vitest.dev/guide/browser/).
