import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{ft as n,mt as r,pt as i}from"./iframe-BhDKOLH7.js";import{n as a,t as o}from"./src-IVZmhSVJ.js";var s,c,l,u,d;function f(){return(f=t((()=>{i(),s=e(n(),1),o(),r(),{expect:c}=__STORYBOOK_MODULE_TEST__,l={title:`utils/hasImageSnapshot`,render:()=>s.createElement(`div`,{"data-testid":`subject`},`unit`)},u={loaders:[async()=>({hasImageSnapshot:await a()})],render:(e,{loaded:{hasImageSnapshot:t}})=>s.createElement(`div`,{"data-testid":`subject`},String(t)),play:async({canvas:e})=>{let t=e.getByTestId(`subject`);c(t).toHaveTextContent(`false`)}},d=[`AlwaysFalseInStorybook`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	// When running in storybook, \`page.hasImageSnapshot\` always returns \`false\`.
	// This is because there is no way to get snapshot information when running in storybook.
	loaders: [async () => ({ hasImageSnapshot: await hasImageSnapshot() })],
	render: (_, { loaded: { hasImageSnapshot } }) => <div data-testid="subject">{String(hasImageSnapshot)}</div>,
	play: async ({ canvas }) => {
		const subject = canvas.getByTestId('subject')
		expect(subject).toHaveTextContent('false')
	},
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as AlwaysFalseInStorybook,d as __namedExportsOrder,l as default};