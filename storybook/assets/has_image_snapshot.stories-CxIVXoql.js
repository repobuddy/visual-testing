import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{dt as t,lt as e,n as i,r,ut as o}from"./iframe-DJzxZcaG.js";var s,c,l,u,d;function f(){return(f=n((()=>{o(),s=a(e(),1),i(),t(),{expect:c}=__STORYBOOK_MODULE_TEST__,l={title:`utils/hasImageSnapshot`,render:()=>s.createElement(`div`,{"data-testid":`subject`},`unit`)},u={loaders:[async()=>({hasImageSnapshot:await r()})],render:(a,{loaded:{hasImageSnapshot:n}})=>s.createElement(`div`,{"data-testid":`subject`},String(n)),play:async({canvas:a})=>{let n=a.getByTestId(`subject`);c(n).toHaveTextContent(`false`)}},d=[`AlwaysFalseInStorybook`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	// When running in storybook, \`page.hasImageSnapshot\` always returns \`false\`.
	// This is because there is no way to get snapshot information when running in storybook.
	loaders: [async () => ({ hasImageSnapshot: await hasImageSnapshot() })],
	render: (_, { loaded: { hasImageSnapshot } }) => <div data-testid="subject">{String(hasImageSnapshot)}</div>,
	play: async ({ canvas }) => {
		const subject = canvas.getByTestId('subject')
		expect(subject).toHaveTextContent('false')
	},
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as AlwaysFalseInStorybook,d as __namedExportsOrder,l as default};