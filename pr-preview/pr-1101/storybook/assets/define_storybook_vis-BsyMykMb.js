import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,C as n,b as r,w as i,y as a}from"./iframe-BQo8CHX8.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`node/defineStorybookVis`}),`
`,c.jsx(t.h1,{id:`definestorybookvis`,children:`defineStorybookVis`}),`
`,c.jsxs(t.p,{children:[`A helper function to configure the Storybook Visual Testing addon in `,c.jsx(t.code,{children:`.storybook/main.ts`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// .storybook/main.ts
import { defineMain } from '@storybook/your-framework'
import { defineStorybookVis } from 'storybook-addon-vis/node'

export default defineMain({
	addons: [
		defineStorybookVis({
			visProjects: [
				{
					snapshotRootDir: () => '__vis__/linux'
				},
				{
					snapshotRootDir: () => '__vis__/local'
				}
			]
		})
	]
})
`})}),`
`,c.jsx(t.h2,{id:`function-signature`,children:`Function Signature`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// Without options - returns the package directory path as a string
function defineStorybookVis(): string

// With options - returns an object containing both the package name and the provided options
function defineStorybookVis(options: StorybookVisOptions): { name: string; options: StorybookVisOptions }
`})}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.h3,{id:`use-default-configuration`,children:`Use Default Configuration`}),`
`,c.jsxs(t.p,{children:[`If you want to use the default configuration without any customization, call `,c.jsx(t.code,{children:`defineStorybookVis()`}),` without any arguments:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { defineStorybookVis } from 'storybook-addon-vis/node'

export default {
	addons: [
		defineStorybookVis()
	]
}
`})}),`
`,c.jsx(t.p,{children:`This returns the package directory path as a string and uses all default settings.`}),`
`,c.jsx(t.h3,{id:`customize-the-addon-configuration`,children:`Customize the Addon Configuration`}),`
`,c.jsxs(t.p,{children:[`To customize how the addon stores snapshots and manages visual testing projects,
pass an options object to `,c.jsx(t.code,{children:`defineStorybookVis()`}),`.
This is the recommended approach when you need to configure snapshot directories or customize paths:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { defineStorybookVis } from 'storybook-addon-vis/node'

export default {
	addons: [
		defineStorybookVis({
			visProjects: [
				{
					snapshotRootDir: () => '__vis__/linux',
				},
				{
					snapshotRootDir: () => '__vis__/local',
				},
			],
		}),
	],
}
`})}),`
`,c.jsx(t.p,{children:`This returns an object containing both the package name and your provided options.`}),`
`,c.jsx(t.h2,{id:`configuration-options`,children:`Configuration Options`}),`
`,c.jsxs(t.p,{children:[`The options parameter accepts a `,c.jsx(t.code,{children:`StorybookVisOptions`}),` object. See `,c.jsx(t.a,{href:`/docs/node-define-storybook-vis-options--docs`,children:`defineStorybookVisOptions`}),` for detailed documentation on the available options.`]}),`
`,c.jsx(t.h3,{id:`visprojects`,children:`visProjects`}),`
`,c.jsx(t.p,{children:`Configure one or more visual testing projects. Each project can have its own snapshot storage settings, allowing you to organize snapshots across different parts of your application.`}),`
`,c.jsx(t.h3,{id:`snapshotrootdir`,children:`snapshotRootDir`}),`
`,c.jsxs(t.p,{children:[`Specify where snapshots should be stored. The value resolves to the same folder as the same value given to `,c.jsx(t.code,{children:`vis()`}),` or `,c.jsx(t.code,{children:`storybookVis()`}),` in Vitest. You can provide:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`undefined`}),`: Use the default, `,c.jsx(t.code,{children:`__vis__/<platform>`}),` in CI and `,c.jsx(t.code,{children:`__vis__/local`}),` elsewhere`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`A path string`}),`: As in the plugin, `,c.jsx(t.code,{children:`<platform>`}),` is added in CI and `,c.jsx(t.code,{children:`local`}),` elsewhere (`,c.jsx(t.code,{children:`'__vis__'`}),` reads `,c.jsx(t.code,{children:`__vis__/linux`}),` on Linux CI)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`A function`}),`: Its return value is used as is. It receives the same fields as in the plugin:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ci`}),`: Whether the code is running in a CI environment`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`platform`}),`: The platform string (e.g., 'linux', 'darwin', 'win32')`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rootDir`}),`: `,c.jsx(t.code,{children:`'__vis__'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`projectName`}),`, `,c.jsx(t.code,{children:`browserName`}),`, `,c.jsx(t.code,{children:`providerName`}),`: The values set on the same `,c.jsx(t.code,{children:`visProjects`}),` entry, or `,c.jsx(t.code,{children:`undefined`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`screenshotFailures`}),`, `,c.jsx(t.code,{children:`screenshotDirectory`}),`: Always `,c.jsx(t.code,{children:`undefined`})]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`To read a fixed folder, return it from a function: `,c.jsx(t.code,{children:`snapshotRootDir: () => '__vis__/linux'`}),`.`]}),`
`,c.jsx(t.h3,{id:`snapshotsubpath`,children:`snapshotSubpath`}),`
`,c.jsx(t.p,{children:`Transform the default snapshot subdirectory path to match your project structure. This is useful when you want to customize how story file paths are organized in your snapshot directory.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Receives `,c.jsx(t.code,{children:`{ subpath: string }`}),` as options. `,c.jsx(t.code,{children:`subpath`}),` is the story file path relative to the project root, such as `,c.jsx(t.code,{children:`src/button.stories.tsx`}),`, the same value the plugin passes`]}),`
`,c.jsx(t.li,{children:`Returns a transformed subpath string`}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.h3,{id:`store-snapshots-in-a-custom-directory`,children:`Store Snapshots in a Custom Directory`}),`
`,c.jsx(t.p,{children:`To store all snapshots in a specific directory, specify a static path:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { defineStorybookVis } from 'storybook-addon-vis/node'

export default {
	addons: [
		defineStorybookVis({
			visProjects: [
				{
					snapshotRootDir: '__vis__/snapshots',
				},
			],
		}),
	],
}
`})}),`
`,c.jsx(t.h3,{id:`use-different-directories-for-ci-and-local-development`,children:`Use Different Directories for CI and Local Development`}),`
`,c.jsx(t.p,{children:`If you want snapshots stored in different locations depending on whether you're running in CI or locally, use a function that checks the environment:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { defineStorybookVis } from 'storybook-addon-vis/node'

export default {
	addons: [
		defineStorybookVis({
			visProjects: [
				{
					snapshotRootDir: ({ ci, platform }) => {
						if (ci) {
							return \`__vis__/ci/\${platform}\`
						}
						return '__vis__/local'
					},
				},
			],
		}),
	],
}
`})}),`
`,c.jsx(t.h3,{id:`customize-snapshot-subdirectory-structure`,children:`Customize Snapshot Subdirectory Structure`}),`
`,c.jsxs(t.p,{children:[`To transform the default snapshot subpath (for example, to remove a `,c.jsx(t.code,{children:`src/`}),` prefix from your file paths), provide a `,c.jsx(t.code,{children:`snapshotSubpath`}),` function:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { defineStorybookVis } from 'storybook-addon-vis/node'

export default {
	addons: [
		defineStorybookVis({
			visProjects: [
				{
					snapshotRootDir: '__vis__',
					snapshotSubpath: ({ subpath }) => {
						// Remove 'src/' prefix if present
						return subpath.replace(/^src\\//, '')
					},
				},
			],
		}),
	],
}
`})}),`
`,c.jsx(t.h3,{id:`organize-snapshots-across-multiple-projects`,children:`Organize Snapshots Across Multiple Projects`}),`
`,c.jsx(t.p,{children:`When you have multiple visual testing projects (for example, separate projects for components and pages), configure each with its own snapshot directory and path structure:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { defineStorybookVis } from 'storybook-addon-vis/node'

export default {
	addons: [
		defineStorybookVis({
			visProjects: [
				{
					snapshotRootDir: '__vis__/components',
					snapshotSubpath: ({ subpath }) => \`components/\${subpath}\`,
				},
				{
					snapshotRootDir: '__vis__/pages',
					snapshotSubpath: ({ subpath }) => \`pages/\${subpath}\`,
				},
			],
		}),
	],
}
`})}),`
`,c.jsx(t.h2,{id:`related`,children:`Related`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.a,{href:`/docs/node-define-storybook-vis-options--docs`,children:`defineStorybookVisOptions`}),` - Alternative helper function for configuring options`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.a,{href:`/docs/storybook-addon-vis-overview--docs`,children:`Storybook Visual Testing Overview`}),` - General overview of the addon`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{s as default};