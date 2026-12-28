import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,C as n,b as r,w as i,y as a}from"./iframe-BQo8CHX8.js";function o(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Overview`}),`
`,c.jsx(t.h1,{id:`storybook-visual-testing-addon`,children:`Storybook Visual Testing addon`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),` allows you to perform self contained Visual Testing for `,c.jsx(t.a,{href:`https://storybook.js.org`,rel:`nofollow`,children:`Storybook`}),`.`]}),`
`,c.jsx(t.p,{children:`The image snapshots are stored locally and are used to detect visual regressions.`}),`
`,c.jsx(t.h2,{id:`features`,children:`Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`You can capture and compare image snapshot both automatically and manually.`}),`
`,c.jsx(t.li,{children:`You can take a snapshot of the whole page or a specific component.`}),`
`,c.jsx(t.li,{children:`You can take snapshots in different environments, platform, browser, screen size and themes.`}),`
`,c.jsx(t.li,{children:`You can enable, disable, and customize how the snapshots are taken and compared.`}),`
`,c.jsx(t.li,{children:`The snapshots are stored locally.`}),`
`]}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsxs(t.p,{children:[`You can install `,c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),` with your package manager of choice:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`npm install --save-dev storybook-addon-vis

pnpm add --save-dev storybook-addon-vis

yarn add --save-dev storybook-addon-vis
`})}),`
`,c.jsxs(t.p,{children:[`This addon requires `,c.jsx(t.a,{href:`https://storybook.js.org/docs/writing-tests/integrations/vitest-addon`,rel:`nofollow`,children:`Storybook Vitest addon`}),` to work.
Please refer to its documentation for installation and setup instructions.`]}),`
`,c.jsx(t.h2,{id:`setup`,children:`Setup`}),`
`,c.jsxs(t.p,{children:[`To setup `,c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),`, you need to do the following:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Add the `,c.jsx(t.code,{children:`storybookVis`}),` plugin in `,c.jsx(t.a,{href:`https://vitest.dev/`,rel:`nofollow`,children:`Vitest`}),` along with the `,c.jsx(t.code,{children:`storybookTest`}),` plugin.`]}),`
`,c.jsxs(t.li,{children:[`Merge `,c.jsx(t.code,{children:`visAnnotations`}),` in `,c.jsx(t.code,{children:`.storybook/preview.ts`}),` and enable visual testing in `,c.jsx(t.code,{children:`vitest.setup.ts`}),` (see `,c.jsx(t.a,{href:`#storybook-11-and-vitest-project-annotations`,children:`Storybook 11 and Vitest project annotations`}),`; with CSF Next, see `,c.jsx(t.a,{href:`#basic-setup-for-csf-next`,children:`Basic Setup for CSF Next`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Add `,c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),` addon to your `,c.jsx(t.a,{href:`https://storybook.js.org`,rel:`nofollow`,children:`Storybook`}),` configuration in `,c.jsx(t.code,{children:`.storybook/main.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ignore snapshot folders in your `,c.jsx(t.code,{children:`.gitignore`}),` file.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Also, if you are using TypeScript, you need to add the `,c.jsx(t.code,{children:`storybook-addon-vis/matcher`}),` type to your `,c.jsx(t.code,{children:`tsconfig.json`}),`.`]}),`
`,c.jsx(t.h3,{id:`basic-setup`,children:`Basic Setup`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),` provides sensible default setup for both `,c.jsx(t.a,{href:`https://storybook.js.org`,rel:`nofollow`,children:`Storybook`}),` and `,c.jsx(t.a,{href:`https://vitest.dev/`,rel:`nofollow`,children:`Vitest`}),`.
So setting it up is pretty straightforward.`]}),`
`,c.jsx(t.p,{children:`The basic setup will:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Use `,c.jsx(t.code,{children:`pixelmatch`}),` as the diffing algorithm.`]}),`
`,c.jsxs(t.li,{children:[`Set config to compare image snapshot with a failure threshold of `,c.jsx(t.code,{children:`0 pixels`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Timeout for image comparison is set to `,c.jsx(t.code,{children:`30000 ms`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Local (non-CI) image snapshots are saved in the `,c.jsx(t.code,{children:`<root>/__vis__/local`}),` directory.`]}),`
`,c.jsxs(t.li,{children:[`CI image snapshots are saved in the `,c.jsx(t.code,{children:`<root>/__vis__/<process.platform>`}),` directory.`]}),`
`,c.jsxs(t.li,{children:[`Baseline images are saved in the `,c.jsx(t.code,{children:`<root>/__vis__/*/__baselines__`}),` directory.`]}),`
`,c.jsxs(t.li,{children:[`Image snapshots of the current test run are saved in the `,c.jsx(t.code,{children:`<root>/__vis__/*/__results__`}),` directory.`]}),`
`,c.jsxs(t.li,{children:[`Diff images are saved in the `,c.jsx(t.code,{children:`<root>/__vis__/*/__diffs__`}),` directory.`]}),`
`,c.jsxs(t.li,{children:[`You can review snapshots in the addon `,c.jsx(t.code,{children:`Vis`}),` panel. For a failed snapshot, compare the baseline with the result side by side, with a swipe divider, or as an onion skin, or view the diff image.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`This setup assumes that you are writing your stories in CSF 3.
If you are writing your stories in CSF Next, check out `,c.jsx(t.a,{href:`#basic-setup-for-csf-next`,children:`Basic Setup for CSF Next`}),`.`]}),`
`,c.jsxs(t.p,{children:[`For `,c.jsx(t.a,{href:`https://vitest.dev/`,rel:`nofollow`,children:`Vitest`}),`, you need to do two things:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Add the `,c.jsx(t.code,{children:`storybookVis`}),` plugin in `,c.jsx(t.code,{children:`vitest.config.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Enable visual testing in `,c.jsx(t.code,{children:`vitest.setup.ts`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// vitest.config.ts
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { storybookVis } from 'storybook-addon-vis/vitest-plugin'
import { defineConfig } from 'vitest/config'

export default defineConfig({
	plugins: [
		storybookTest(),
		storybookVis() // ADD THIS
	],
	test: {
		browser: { ... }, // your Vitest Browser Mode configuration
		setupFiles: ['./vitest.setup.ts'], // ADD THIS
	}
})
`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// vitest.setup.ts
import { vis } from 'storybook-addon-vis/vitest-setup'

// ADD THIS to enable visual testing
vis.setup()
`})}),`
`,c.jsx(`a`,{id:`storybook-11-and-vitest-project-annotations`}),`
`,c.jsx(t.h3,{id:`storybook-11-and-vitest-project-annotations`,children:`Storybook 11 and Vitest project annotations`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.a,{href:`https://storybook.js.org/docs/writing-tests/integrations/vitest-addon`,rel:`nofollow`,children:c.jsx(t.code,{children:`@storybook/addon-vitest`})}),` 11 applies the project annotations itself, from `,c.jsx(t.code,{children:`.storybook/preview`}),` and the previews of the addons registered in `,c.jsx(t.code,{children:`.storybook/main`}),`. A Vitest setup file must not call `,c.jsx(t.code,{children:`setProjectAnnotations()`}),`: Storybook 11 throws `,c.jsx(t.code,{children:`SB_ADDON_VITEST_0002`}),` (`,c.jsx(t.code,{children:`ProjectAnnotationsAlreadyAppliedError`}),`). See the `,c.jsx(t.a,{href:`https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#vitest-addon-setprojectannotations-must-not-be-called-in-setup-files`,rel:`nofollow`,children:`Storybook migration note`}),`.`]}),`
`,c.jsxs(t.p,{children:[`So merge `,c.jsx(t.code,{children:`visAnnotations`}),` into `,c.jsx(t.code,{children:`.storybook/preview.ts`}),`, and keep only `,c.jsx(t.code,{children:`vis.setup()`}),` in the setup file. Do not call `,c.jsx(t.code,{children:`beforeAll(annotations.beforeAll)`}),` or import addon previews there.`]}),`
`,c.jsx(t.p,{children:`You can do that in either of these ways:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recommended:`}),` use `,c.jsx(t.code,{children:`definePreview({ addons: [addonVis({ auto: true })] })`}),` in `,c.jsx(t.code,{children:`preview.ts`}),` even while your stories stay CSF 3. The pattern is the same as in `,c.jsx(t.a,{href:`#basic-setup-for-csf-next`,children:`Basic Setup for CSF Next`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Minimal:`}),` import `,c.jsx(t.code,{children:`visAnnotations`}),` from `,c.jsx(t.code,{children:`storybook-addon-vis`}),` (not from `,c.jsx(t.code,{children:`storybook-addon-vis/vitest-setup`}),`, which imports `,c.jsx(t.code,{children:`vitest`}),` and breaks `,c.jsx(t.code,{children:`storybook dev`}),`) and spread it into a classic preview export, for example `,c.jsx(t.code,{children:`export default { ...visAnnotations, tags: ['snapshot'] }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`For `,c.jsx(t.a,{href:`https://storybook.js.org`,rel:`nofollow`,children:`Storybook`}),`, you need to add the addon to your `,c.jsx(t.code,{children:`.storybook/main.ts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// .storybook/main.ts

const config: StorybookConfig = {
	addons: [
		'storybook-addon-vis' // ADD THIS
	]
}
`})}),`
`,c.jsxs(t.p,{children:[`In monorepo, you need to use the `,c.jsx(t.code,{children:`getAbsolutePath`}),` helper function to resolve the absolute path of the addon.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// .storybook/main.ts
import { defineStorybookVis } from '#storybook-addon-vis/node'
import type { StorybookConfig } from '@storybook/<your-framework>'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
	return dirname(fileURLToPath(import.meta.resolve(\`\${value}/package.json\`)))
}

const config: StorybookConfig = {
	addons: [
		getAbsolutePath('storybook-addon-vis') // ADD THIS
	]
}

export default config
`})}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`getAbsolutePath`}),` function is a helper function typically added by `,c.jsx(t.a,{href:`https://storybook.js.org`,rel:`nofollow`,children:`Storybook`}),` automatically.`]}),`
`,c.jsxs(t.p,{children:[`In `,c.jsx(t.code,{children:`.storybook/preview.ts`}),`, you can enable automatic snapshot by adding the `,c.jsx(t.code,{children:`addonVis`}),` addon and setting `,c.jsx(t.code,{children:`auto`}),` to `,c.jsx(t.code,{children:`true`}),`.
This will enable automatic snapshot taking at the end of each test.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// .storybook/preview.ts
export default {
	tags: ['snapshot'],
}
`})}),`
`,c.jsx(t.h3,{id:`ignore-snapshot-folders`,children:`Ignore snapshot folders`}),`
`,c.jsxs(t.p,{children:[`Since `,c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),` will save snapshot on your file system,
you need to tell your version control system to ignore the snapshot directory.`]}),`
`,c.jsxs(t.p,{children:[`With the basic setup, add this to your `,c.jsx(t.code,{children:`.gitignore`}),` (or your version control system's ignore file):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ini`,children:`# .gitignore
**/__vis__/**/__diffs__
**/__vis__/**/__results__
**/__vis__/local
`})}),`
`,c.jsxs(t.p,{children:[`Note that the `,c.jsx(t.code,{children:`__vis__/*/__baselines__`}),` should not be ignored,
as it is used to store the baseline images.
They should be committed to your repository.`]}),`
`,c.jsxs(t.h3,{id:`first-run-baselines-createmissingbaseline-vs-updatesnapshot`,children:[`First-run baselines (`,c.jsx(t.code,{children:`createMissingBaseline`}),` vs `,c.jsx(t.code,{children:`updateSnapshot`}),`)`]}),`
`,c.jsxs(t.p,{children:[`In `,c.jsx(t.strong,{children:`vitest-plugin-vis`}),` (and when using the same client APIs outside Storybook’s Vitest bridge), `,c.jsx(t.code,{children:`createMissingBaseline: true`}),` on `,c.jsx(t.code,{children:`toMatchImageSnapshot`}),` / `,c.jsx(t.code,{children:`page.toMatchImageSnapshot`}),`, or `,c.jsx(t.code,{children:`vis.setup({ createMissingBaseline: true, ... })`}),`, can create a missing baseline without passing `,c.jsx(t.code,{children:`-u`}),`.`]}),`
`,c.jsxs(t.p,{children:[`When running `,c.jsx(t.strong,{children:`Storybook + Vitest browser mode`}),` through this addon, matcher options are serialized over RPC; custom fields such as `,c.jsx(t.code,{children:`createMissingBaseline`}),` may not reach the server. In that setup, use Vitest’s snapshot update mode instead (for example temporarily set `,c.jsx(t.code,{children:`server.config.snapshotOptions.updateSnapshot = 'all'`}),` around the first run, or run with `,c.jsx(t.code,{children:`-u`}),`) to write new baselines—the same mechanism as a normal snapshot update.`]}),`
`,c.jsx(t.h3,{id:`typescript-configuration`,children:`TypeScript Configuration`}),`
`,c.jsx(t.p,{children:`If you want to do manual snapshot testing, you need to tell TypeScript about the matcher.`}),`
`,c.jsxs(t.p,{children:[`You can add the following to your `,c.jsx(t.code,{children:`tsconfig.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
	"compilerOptions": {
		"types": ["storybook-addon-vis/matcher"]
	}
}
`})}),`
`,c.jsx(t.p,{children:`Or use the triple-slash reference:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
	"includes": [..., "types"]
}

`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// types/storybook-addon-vis.d.ts
/// <reference types="storybook-addon-vis/matcher" />
`})}),`
`,c.jsx(t.h3,{id:`disable-vitest-global-api`,children:`Disable Vitest global API`}),`
`,c.jsxs(t.p,{children:[`We recommend to set `,c.jsx(t.code,{children:`globals`}),` to `,c.jsx(t.code,{children:`false`}),` (which is the default).
Setting `,c.jsx(t.code,{children:`globals`}),` to `,c.jsx(t.code,{children:`true`}),` actually works ok during test.
But they don't exist in the story files:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`// some.stories.tsx
export const Story = {
	async play() {
		// does not work
		expect(true).toBeTruthy()
	}
}
`})}),`
`,c.jsxs(t.p,{children:[`This is obvious because the story files are executed on the browser.
In fact, you need to import the functions from `,c.jsx(t.code,{children:`@storybook/test`}),` instead:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// some.test.ts
import { expect } from 'vitest'

// some.stories.ts
import { expect } from '@storybook/test'
`})}),`
`,c.jsxs(t.p,{children:[`Setting `,c.jsx(t.code,{children:`globals: true`}),` (and adding `,c.jsx(t.code,{children:`types: ["vitest/globals"]`}),` in your `,c.jsx(t.code,{children:`tsconfig.json`}),`)
causes inconsistency and confuses both the editor and you.`]}),`
`,c.jsx(t.h3,{id:`basic-setup-for-csf-next`,children:`Basic Setup for CSF Next`}),`
`,c.jsxs(t.p,{children:[`If you are writing your stories in CSF Next,
You don't need to setup the visual testing in `,c.jsx(t.code,{children:`vitest.setup.ts`}),`.
Instead, you should setup the visual testing in `,c.jsx(t.code,{children:`.storybook/preview.ts`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// vitest.config.ts
// vitest.config.ts
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { storybookVis } from 'storybook-addon-vis/vitest-plugin'
import { defineConfig } from 'vitest/config'

export default defineConfig({
	plugins: [
		storybookTest(),
		storybookVis() // ADD THIS
	],
	test: {
		browser: { ... }, // your Vitest Browser Mode configuration
		// setupFiles: ['./vitest.setup.ts'], // REMOVE THIS
	}
})

// .storybook/preview.ts
import addonVis from 'storybook-addon-vis'
import { definePreview } from '@storybook/your-framework/node'

export default definePreview({
	addons: [
		// Enable automatic snapshot taking at the end of each test
		addonVis({ auto: true })
	]
})
`})}),`
`,c.jsx(t.h3,{id:`advanced-setup`,children:`Advanced Setup`}),`
`,c.jsx(t.p,{children:`If you need more control over the visual testing, you can customize the addon configuration.`}),`
`,c.jsxs(t.p,{children:[`In `,c.jsx(t.code,{children:`vitest.config.ts`}),`, you can customize where the snapshots are saved and how they are compared.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// vitest.config.ts
import { storybookVis } from 'storybook-addon-vis/vitest-plugin'
import { defineConfig } from 'vitest/config'

export default defineConfig({
	plugins: [
		storybookVis({
			snapshotRootDir: ({
				ci, // true if running on CI
				platform, // process.platform
				providerName, // 'playwright' or 'webdriverio'
				browserName,
				screenshotFailures, // from \`browser\` config
				screenshotDirectory, // from \`browser\` config
			}) => \`__vis__/\${ci ? platform : 'local'}\`,
			snapshotSubpath: ({ subpath }) => trimCommonFolder(subpath),
			// Alphanumeric characters, and underscore are allowed. Dash is not allowed.
			snapshotKey: 'auto',
			// set a default subject selector (e.g. \`[data-testid="subject"]\`) to capture image snapshot
			subject: undefined,
			comparisonMethod: 'pixel', // or 'ssim'
			// pixelmatch or ssim.js options, depending on \`comparisonMethod\`.
			diffOptions: undefined,
			timeout: 30000,
			failureThresholdType: 'pixel',
			failureThreshold: 0,
		})
	]
})
`})}),`
`,c.jsxs(t.p,{children:[`The options are the same as the options in [`,c.jsx(t.code,{children:`vitest-plugin-vis`}),`][vitest-plugin-vis] minus the `,c.jsx(t.code,{children:`preset`}),`.`]}),`
`,c.jsxs(t.p,{children:[`For more details, please refer to the `,c.jsx(t.a,{href:`https://github.com/repobuddy/visual-testing/tree/main/packages/vitest-plugin-vis`,rel:`nofollow`,children:`vitest-plugin-vis documentation`}),`.`]}),`
`,c.jsxs(t.p,{children:[`In `,c.jsx(t.code,{children:`vitest.setup.ts`}),`, you can customize how the automatic snapshots are taken.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// vitest.setup.ts
import { vis } from 'storybook-addon-vis/setup'

vis.setup({
	// With automatic snapshot taking at the end of each test
	auto: true,

	// Control when automatic snapshot taking occurs
	auto: async ({ tags }) => tags.includes('presentation'),


	// Capture image snapshot at the end of each test for multiple themes (light and dark in this example).
	//
	// Note that this changes the theme in the \`afterEach\` hook.
	// If you want to capture manual snapshots in different themes,
	// configure Vitest to run the tests in different themes.
	auto: {
		async dark() { document.body.classList.add('dark') },
		async light() { document.body.classList.remove('dark') },
	},
	// Restore the page after the last theme, so the next test,
	// and any \`afterEach\` hook that runs later, does not see it.
	reset() { document.body.classList.remove('dark') },
})
`})}),`
`,c.jsx(t.h4,{id:`multiple-vitest-projects-or-custom-snapshot-paths`,children:`Multiple vitest projects or custom snapshot paths`}),`
`,c.jsxs(t.p,{children:[`If your setup uses multiple vitest projects or custom paths,
you need to tell the addon where to load the snapshot so it can show them in the `,c.jsx(t.code,{children:`Vis`}),` panel.`]}),`
`,c.jsx(t.p,{children:`For example,`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// vitest.config.ts

export default defineConfig({
	test: {
		projects: [{
			plugins: [
				storybookVis({
					snapshotRootDir: '__vis__/chromium',
					snapshotSubpath: '...'
				}),
			],
		}, {
			plugins: [
				storybookVis({
					snapshotRootDir: '__vis__/firefox',
					snapshotSubpath: '...'
				}),
			],
		}],
	}
})
`})}),`
`,c.jsxs(t.p,{children:[`Update your `,c.jsx(t.code,{children:`.storybook/main.ts`}),` to specify the correct paths:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// .storybook/main.ts

export default {
  addons: [
		{
			name: 'storybook-addon-vis',
			options: {
				visProjects: [{
					snapshotRootDir: '__vis__/chromium',
					snapshotSubpath: '...'
				},{
					snapshotRootDir: '__vis__/firefox',
					snapshotSubpath: '...'
				}]
			}
		}
	]
}
`})}),`
`,c.jsxs(t.p,{children:[`You can also use the `,c.jsx(t.code,{children:`defineStorybookVis`}),` helper function to configure the addon:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// .storybook/main.ts
import { defineStorybookVis } from 'storybook-addon-vis/node'

export default {
	addons: [
		defineStorybookVis({
			visProjects: [{
				snapshotRootDir: '__vis__/chromium',
			}]
		})
	]
}
`})}),`
`,c.jsx(t.h2,{id:`usage---automatic-snapshot`,children:`Usage - automatic snapshot`}),`
`,c.jsxs(t.p,{children:[`With visual testing enabled, `,c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),` automatically captures image snapshot for stories with `,c.jsx(t.code,{children:`snapshot`}),` tag.`]}),`
`,c.jsxs(t.p,{children:[`As how tags work in `,c.jsx(t.a,{href:`https://storybook.js.org`,rel:`nofollow`,children:`Storybook`}),`, you can add the tag globally, per story file, or per story.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`// .storybook/preview.tsx
export default {
	// Enable image snapshot for all stories
	// For CSF Next, this is added automatically by the addon.
	tags: ['snapshot']
}
`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`// some.stories.tsx
export default {
	// Enable image snapshot for all stories in this file
	tags: ['snapshot']
}
`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const MyStory = {
	// Enable image snapshot for this story
	tags: ['snapshot'],
	// ...
}
`})}),`
`,c.jsxs(t.p,{children:[`You can disable snapshot with the `,c.jsx(t.code,{children:`!snapshot`}),` tag, much like `,c.jsx(t.code,{children:`!test`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const MyStory = {
	// Disable image snapshot for this story
	tags: ['!snapshot'],
	// ...
}
`})}),`
`,c.jsxs(t.p,{children:[`Note that since they are captured during test,
if you set `,c.jsx(t.code,{children:`tags: ['!test']`}),` to disable testing,
no snapshot will be taken either.`]}),`
`,c.jsx(t.p,{children:`You can also provide additional tags, which you will receive when you use the theme preset:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const MyStory = {
	tags: ['snapshot', 'skip-dark'],
	// ...
}

// in vitest.setup.ts
vis.setup({
	auto: {
		async dark({ tags }) {
			if (tags.includes('skip-dark')) return false
			document.body.classList.add('dark')
		}
	}
})
`})}),`
`,c.jsxs(t.p,{children:[`If you want to customize the snapshot options for the automatic snapshot,
you can provide options using Storybook parameters.
`,c.jsx(t.code,{children:`defineAutoSnapshotParam()`}),` is a helper function to provide autocompletion:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { defineAutoSnapshotParam } from 'storybook-addon-vis'

export const MyStory = {
	parameters: defineAutoSnapshotParam({
		failureThreshold: 70,
	})
	// ...
}
`})}),`
`,c.jsx(t.h2,{id:`usage---manual-snapshot`,children:`Usage - manual snapshot`}),`
`,c.jsx(t.p,{children:`Besides automatic snapshot, you can capture image snapshot manually.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { expect } from '@storybook/test'

// \`page\` and the like are proxies of \`@vitest/browser/context\` to work within storybook
import { page } from 'storybook-addon-vis'

export const PageSnapshot = {
	// typically you want to disable automatic snapshot when using manual snapshot
	// but you can use both at the same time.
	tags: ['!snapshot'],
	async play({ canvasElement }) {
		await expect(canvasElement).toMatchImageSnapshot(/* options */)
	}
}

export const ElementSnapshot = {
	// typically you want to disable automatic snapshot when using manual snapshot
	// but you can use both at the same time.
	tags: ['!snapshot'],
	async play({ canvas }) {
		const element = await canvas.getByTestid('subject')
		await expect(element).toMatchImageSnapshot(/* options */)
	}
}
`})}),`
`,c.jsx(t.h2,{id:`usage---has-image-snapshot`,children:`Usage - has image snapshot`}),`
`,c.jsx(t.p,{children:`While less common, you can also check if a snapshot exists:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { hasImageSnapshot } from 'storybook-addon-vis'

export const HasImageSnapshot = {
	tags: ['!snapshot'],
	loaders: [async () => ({ hasImageSnapshot: await hasImageSnapshot(/* options */) })],
	render(_, { loaded: { hasImageSnapshot } }) {
		return <div data-testid="subject">Has snapshot: {String(hasImageSnapshot)}</div>
	},
	async play({ canvas, loaded: { hasImageSnapshot } }) {
		const subject = canvas.getByTestId('subject')
		if (!hasImageSnapshot) {
			await expect(subject).toMatchImageSnapshot()
			return
		}

		// This will only execute in Vitest
		await expect(subject)
			.toMatchImageSnapshot()
			.then(
				() => {
					throw new Error('Should not reach')
				},
				(error) => {
					expect(error.message).toMatch(/Expected image to match but was differ by \\d+ pixels./)
				},
			)
	},
}
`})}),`
`,c.jsx(t.p,{children:`This is useful when you are performing some negative test.`}),`
`,c.jsx(t.h2,{id:`usage---csf-next-preview-addon`,children:`Usage - CSF Next preview addon`}),`
`,c.jsxs(t.p,{children:[`The default export of `,c.jsx(t.code,{children:`storybook-addon-vis`}),`, `,c.jsx(t.code,{children:`addonVis()`}),`, is the preview addon for CSF Next.
Pass it to `,c.jsx(t.code,{children:`definePreview({ addons: [addonVis({ auto: true })] })`}),`.
Its options, `,c.jsx(t.code,{children:`AddonVisOptions`}),`, are those of `,c.jsx(t.code,{children:`vis.setup()`}),` plus `,c.jsx(t.code,{children:`tests`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Each child test that `,c.jsx(t.code,{children:`story.test()`}),` adds takes its own snapshot.
To snapshot only the story, pass `,c.jsx(t.code,{children:`tests: false`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`addonVis({ auto: true, tests: false })
`})}),`
`,c.jsxs(t.p,{children:[`A child test that sets `,c.jsx(t.code,{children:`parameters.snapshot.enable: true`}),` still takes its snapshot.
A `,c.jsx(t.code,{children:`snapshot`}),` tag on the child test does not, because the child test already inherits the `,c.jsx(t.code,{children:`snapshot`}),` tag of its story.
`,c.jsx(t.code,{children:`tests: false`}),` relies on the `,c.jsx(t.code,{children:`test-fn`}),` tag that Storybook adds to each child test.`]}),`
`,c.jsx(t.h2,{id:`usage---tag-helper`,children:`Usage - tag helper`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isSnapshotEnabled(tags)`}),` applies the tag rule: the last of `,c.jsx(t.code,{children:`snapshot`}),` and `,c.jsx(t.code,{children:`!snapshot`}),` wins, and no tag means no snapshot.`]}),`
`,c.jsx(t.h2,{id:`usage---vis-panel-server-hook`,children:`Usage - Vis panel server hook`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`storybook-addon-vis/preset`}),` exports `,c.jsx(t.code,{children:`experimental_serverChannel`}),`, which Storybook calls so that the Vis panel can read the snapshot images.
You do not call it yourself.`]}),`
`,c.jsx(t.h2,{id:`usage---custom-browser-commands`,children:`Usage - custom browser commands`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`commands`}),` is a proxy of `,c.jsx(t.code,{children:`commands`}),` from `,c.jsx(t.code,{children:`vitest/browser`}),`.
Use it to call `,c.jsx(t.a,{href:`https://vitest.dev/api/browser/commands.html`,rel:`nofollow`,children:`custom browser commands`}),` from a story.
Like `,c.jsx(t.code,{children:`page`}),`, it is safe to import in a plain Storybook preview, where its commands are `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { commands } from 'storybook-addon-vis'

export const WithCommand = {
	async play() {
		await commands.myCommand?.()
	}
}
`})}),`
`,c.jsx(t.h2,{id:`usage---chrome-devtools-protocol`,children:`Usage - Chrome DevTools Protocol`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`cdp`}),` is a proxy of `,c.jsx(t.code,{children:`cdp()`}),` from `,c.jsx(t.code,{children:`vitest/browser`}),`.
Importing `,c.jsx(t.code,{children:`vitest/browser`}),` directly in a story breaks the story in a plain Storybook preview,
where the module throws on import; the proxy loads it only during a Vitest browser run.`]}),`
`,c.jsx(t.p,{children:`Use it to read what the browser computes, such as the accessible name and description Chromium exposes to screen readers:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { cdp } from 'storybook-addon-vis'

export const AccessibleName = {
	async play() {
		const session = cdp()
		await session.send('Accessibility.enable')
		const { nodes } = await session.send('Accessibility.getFullAXTree')
		// assert on nodes
	}
}
`})}),`
`,c.jsxs(t.p,{children:[`CDP is available only with the Playwright provider on Chromium.
Calling `,c.jsx(t.code,{children:`cdp()`}),` outside a Vitest browser run throws, so keep such tests in Vitest.`]}),`
`,c.jsx(t.h2,{id:`troubleshooting`,children:`Troubleshooting`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`Internal server error: Failed to resolve import "pathe"`}),`
`]}),`
`,c.jsxs(t.p,{children:[`This is likely `,c.jsxs(t.a,{href:`https://discord.com/channels/917386801235247114/1305110710229008435/1305325581839368202`,rel:`nofollow`,children:[`a compatibility issue with `,c.jsx(t.code,{children:`pnpm`}),` and `,c.jsx(t.code,{children:`vite`}),` in monorepo`]}),`.`]}),`
`,c.jsxs(t.p,{children:[`To work around this, you can add `,c.jsx(t.a,{href:`https://pnpm.io/npmrc#shamefully-hoist`,rel:`nofollow`,children:c.jsx(t.code,{children:`shamefully-hoist`})}),` to your `,c.jsx(t.code,{children:`.npmrc`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`# .npmrc

shamefully-hoist=true
`})}),`
`,c.jsxs(t.p,{children:[`or hoist the `,c.jsx(t.code,{children:`pathe`}),` package:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`# .npmrc

hoist-pattern[] = pathe
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`It takes empty snapshots on Vitest tests`}),`
`]}),`
`,c.jsxs(t.p,{children:[`If you are using Storybook 8.5 and using the workaround to run both stories and tests `,c.jsx(t.a,{href:`https://github.com/storybookjs/storybook/issues/30307`,rel:`nofollow`,children:`as described here`}),`,
Storybook are also transforming the tests as if they are stories.
That causes it to inject elements into the DOM and this addon detect that as some rendering by your tests,
thus taking an image snapshot.`]}),`
`,c.jsxs(t.p,{children:[`Since it is a bug to be addressed soon,
please disable the snapshots for your tests by adding a `,c.jsx(t.code,{children:`beforeAll`}),` hook:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { setAutoSnapshotOptions } from 'storybook-addon-vis'
import { beforeAll } from 'vitest'

beforeAll(() => setAutoSnapshotOptions(false))
`})})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{s as default};