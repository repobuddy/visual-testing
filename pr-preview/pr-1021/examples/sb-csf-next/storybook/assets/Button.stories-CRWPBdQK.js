import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,n,q as r,r as i}from"./iframe-SVxA7Mr6.js";import{n as a,t as o}from"./Button-BP-CvwXy.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{r(),n(),a(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=i.meta({title:`Example/Button`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{backgroundColor:{control:`color`}},args:{onClick:s()}}),l=c.story({tags:[`!snapshot`],args:{primary:!0,label:`Button`}}),u=c.story({tags:[`snapshot`],args:{label:`Button`}}),d=c.story({args:{size:`large`,label:`Button`}}),f=c.story({args:{size:`small`,label:`Button`}}),p=c.story({tags:[`snapshot`],parameters:{snapshot:{subject:`button`,timeout:2e3}},args:{label:`P`}}),m=[`Primary`,`Secondary`,`Large`,`Small`,`SnapshotSubject`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['!snapshot'],
	args: {
		primary: true,
		label: 'Button',
	},
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['snapshot'],
	args: {
		label: 'Button',
	},
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
	args: {
		size: 'large',
		label: 'Button',
	},
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
	args: {
		size: 'small',
		label: 'Button',
	},
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['snapshot'],
	parameters: { snapshot: { subject: 'button', timeout: 2000 } },
	args: {
		label: 'P',
	},
})`,...p.input.parameters?.docs?.source},description:{story:`\`button\` also matches hidden buttons Storybook adds to the document,
so the snapshot must capture the visible one.
@see https://github.com/repobuddy/visual-testing/issues/848`,...p.input.parameters?.docs?.description}}}})))()}h();export{d as Large,l as Primary,u as Secondary,f as Small,p as SnapshotSubject,m as __namedExportsOrder};