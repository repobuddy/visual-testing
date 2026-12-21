import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,C as n,b as r,w as i,y as a}from"./iframe-BQo8CHX8.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Releases/Migrating to 1.0`}),`
`,c.jsx(t.h1,{id:`migrating-to-10`,children:`Migrating to 1.0`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),` 1.0 has made some major improvements over the previous version. Along with the new features, there are some breaking changes.`]}),`
`,c.jsxs(t.p,{children:[`🗒️ `,c.jsx(t.a,{href:`https://www.npmjs.com/package/storybook-addon-vis`,rel:`nofollow`,children:`storybook-addon-vis`}),` 1.0 supports Storybook 8.
For Storybook 9, please use 2.x.`]}),`
`,c.jsx(t.p,{children:`⚠️ Snapshot folder structure customization has changed.`}),`
`,c.jsxs(t.p,{children:[`In previous version,
you can customize the snapshot folder structure with the `,c.jsx(t.code,{children:`snapshotRootDir`}),`, `,c.jsx(t.code,{children:`customizeSnapshotSubpath`}),`, and `,c.jsx(t.code,{children:`customizeSnapshotId`}),` options to the `,c.jsx(t.code,{children:`storybookVis`}),` function.`]}),`
`,c.jsxs(t.p,{children:[`In 1.0,
the options are changed to `,c.jsx(t.code,{children:`snapshotRootDir`}),`, `,c.jsx(t.code,{children:`snapshotSubpath`}),`, and `,c.jsx(t.code,{children:`snapshotKey`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The biggest change is that the `,c.jsx(t.code,{children:`snapshotKey`}),` now only allows you to specify a string that is used at the end of the snapshot file name.
See `,c.jsx(t.a,{href:`https://github.com/repobuddy/visual-testing?tab=readme-ov-file#customizing-snapshot-path`,rel:`nofollow`,children:c.jsx(t.code,{children:`vitest-plugin-vis`})}),` for more details.`]}),`
`,c.jsxs(t.p,{children:[`⚠️ `,c.jsx(t.code,{children:`storybook-addon-vis/preview`}),` is moved to `,c.jsx(t.code,{children:`storybook-addon-vis/vitest-setup`}),`.`]}),`
`,c.jsxs(t.p,{children:[`In previous version,
you import the `,c.jsx(t.code,{children:`visAnnotations`}),` from `,c.jsx(t.code,{children:`storybook-addon-vis/preview`}),` and add it to your `,c.jsx(t.code,{children:`vitest.setup.ts`}),`, and use the `,c.jsx(t.code,{children:`vis`}),` object from `,c.jsx(t.code,{children:`storybook-addon-vis/vitest-setup`}),` to add the preset:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import * as visAnnotations from 'storybook-addon-vis/preview'
import { vis } from 'storybook-addon-vis/vitest-setup'

const project = setProjectAnnotations([
	visAnnotations, // add this
	projectAnnotations
])

vis.presets.enable()
`})}),`
`,c.jsx(t.p,{children:`In 1.0,
they are combined:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { vis, visAnnotations } from 'storybook-addon-vis/vitest-setup'

const project = setProjectAnnotations([
	visAnnotations, // add this
	projectAnnotations
])

vis.setup()
`})})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{s as default};