import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{ft as n,mt as r,pt as i}from"./iframe-Pkxi_lvd.js";import{n as a,t as o}from"./src-CMgf9AsD.js";import{t as s}from"./param-C5jA1718.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=t((()=>{i(),c=e(n(),1),o(),r(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`utils/defineAutoSnapshotParam`,tags:[`snapshot`]},d={parameters:s({failureThreshold:70}),loaders:[async()=>({hasImageSnapshot:await a()})],render:(e,{loaded:{hasImageSnapshot:t}})=>c.createElement(`div`,{"data-testid":`subject`},t?`unit text`:`unit test`)},f={parameters:s({failureThreshold:.3,failureThresholdType:`percent`}),loaders:[async()=>({hasImageSnapshot:await a()})],render:(e,{loaded:{hasImageSnapshot:t}})=>c.createElement(`div`,{"data-testid":`subject`},t?`unit text`:`unit test`)},p={tags:[`!snapshot`],parameters:s({failureThreshold:1}),loaders:[async()=>({hasImageSnapshot:await a()})],render:(e,{loaded:{hasImageSnapshot:t}})=>c.createElement(`div`,{"data-testid":`subject`},t?`unit text`:`unit test`),play:async({canvas:e})=>{let t=e.getByTestId(`subject`);await l(t).toMatchImageSnapshot({failureThreshold:70})}},m={parameters:s({comparisonMethod:`ssim`,diffOptions:{ssim:`bezkrovny`}}),render:()=>c.createElement(`div`,{"data-testid":`subject`},`unit test`)},h={parameters:s({failureThreshold:70,subject:`[data-testid="alt"]`}),loaders:[async()=>({hasImageSnapshot:await a()})],render:(e,{loaded:{hasImageSnapshot:t}})=>c.createElement(`div`,{"data-testid":`alt`},t?`unit text`:`unit test`)},g=[`SetFailureThreshold`,`SetFailureThresholdByPercentage`,`DoesNotApplyToSnapshotInPlay`,`UseSsim`,`SetSubject`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	parameters: defineAutoSnapshotParam({
		failureThreshold: 70,
	}),
	loaders: [async () => ({ hasImageSnapshot: await hasImageSnapshot() })],
	render: (_, { loaded: { hasImageSnapshot } }) => (
		<div data-testid="subject">{hasImageSnapshot ? 'unit text' : 'unit test'}</div>
	),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	parameters: defineAutoSnapshotParam({
		failureThreshold: 0.3,
		failureThresholdType: 'percent',
	}),
	loaders: [async () => ({ hasImageSnapshot: await hasImageSnapshot() })],
	render: (_, { loaded: { hasImageSnapshot } }) => (
		<div data-testid="subject">{hasImageSnapshot ? 'unit text' : 'unit test'}</div>
	),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	tags: ['!snapshot'],
	parameters: defineAutoSnapshotParam({
		failureThreshold: 1,
	}),
	loaders: [async () => ({ hasImageSnapshot: await hasImageSnapshot() })],
	render: (_, { loaded: { hasImageSnapshot } }) => (
		<div data-testid="subject">{hasImageSnapshot ? 'unit text' : 'unit test'}</div>
	),
	play: async ({ canvas }) => {
		const subject = canvas.getByTestId('subject')
		await expect(subject).toMatchImageSnapshot({
			failureThreshold: 70,
		})
	},
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	parameters: defineAutoSnapshotParam({
		comparisonMethod: 'ssim',
		diffOptions: { ssim: 'bezkrovny' },
	}),
	render: () => <div data-testid="subject">unit test</div>,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	parameters: defineAutoSnapshotParam({
		failureThreshold: 70,
		subject: '[data-testid="alt"]',
	}),
	loaders: [async () => ({ hasImageSnapshot: await hasImageSnapshot() })],
	render: (_, { loaded: { hasImageSnapshot } }) => (
		<div data-testid="alt">{hasImageSnapshot ? 'unit text' : 'unit test'}</div>
	),
}`,...h.parameters?.docs?.source}}}})))()}_();export{p as DoesNotApplyToSnapshotInPlay,d as SetFailureThreshold,f as SetFailureThresholdByPercentage,h as SetSubject,m as UseSsim,g as __namedExportsOrder,u as default};