import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,n,q as r,r as i}from"./iframe-YWHu8uSp.js";import{n as a,t as o}from"./Button-D6w2SaZc.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),n(),a(),t(),{expect:s,fn:c}=__STORYBOOK_MODULE_TEST__,l=i.meta({title:`Example/Button`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{backgroundColor:{control:`color`}},args:{onClick:c()}}),u=l.story({tags:[`!snapshot`],args:{primary:!0,label:`Button`}}),d=l.story({tags:[`snapshot`],args:{label:`Button`}}),f=l.story({args:{size:`large`,label:`Button`}}),p=l.story({args:{size:`small`,label:`Button`}}),m=l.story({tags:[`snapshot`],parameters:{snapshot:{subject:`button`,timeout:2e3}},args:{label:`P`}}),h=l.story({args:{label:`Button`},play:async()=>{await s(document.documentElement.dataset.visTheme).toBeUndefined()}}),g=[`Primary`,`Secondary`,`Large`,`Small`,`SnapshotSubject`,`AfterSnapshot`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['!snapshot'],
	args: {
		primary: true,
		label: 'Button',
	},
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['snapshot'],
	args: {
		label: 'Button',
	},
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
	args: {
		size: 'large',
		label: 'Button',
	},
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
	args: {
		size: 'small',
		label: 'Button',
	},
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['snapshot'],
	parameters: { snapshot: { subject: 'button', timeout: 2000 } },
	args: {
		label: 'P',
	},
})`,...m.input.parameters?.docs?.source},description:{story:`\`button\` also matches hidden buttons Storybook adds to the document,
so the snapshot must capture the visible one.
@see https://github.com/repobuddy/visual-testing/issues/848`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
	args: {
		label: 'Button',
	},
	play: async () => {
		await expect(document.documentElement.dataset['visTheme']).toBeUndefined()
	},
})`,...h.input.parameters?.docs?.source},description:{story:"Runs after `SnapshotSubject`, whose theme `x` marks the page.\nThe `reset` option of `addonVis()` removes the mark, so this story starts on a clean page.\n@see https://github.com/repobuddy/visual-testing/issues/1064",...h.input.parameters?.docs?.description}}}})))()}_();export{h as AfterSnapshot,f as Large,u as Primary,d as Secondary,p as Small,m as SnapshotSubject,g as __namedExportsOrder};