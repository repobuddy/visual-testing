import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{lt as t,n as r,o}from"./iframe-Bx_RkN3D.js";var e,i,s,c;function l(){return(l=n((()=>{e=a(t(),1),r(),i={title:`page/toMatchImageSnapshot`},s={render:()=>e.createElement(`div`,{style:{height:`1000px`,backgroundColor:`greenyellow`}},`hello world`),async play(){await o.toMatchImageSnapshot({fullPage:!0})}},c=[`FullPage`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	render: () => {
		return <div style={{ height: '1000px', backgroundColor: 'greenyellow' }}>hello world</div>
	},
	async play() {
		await page.toMatchImageSnapshot({
			fullPage: true,
		})
	},
}`,...s.parameters?.docs?.source}}}})))()}l();export{s as FullPage,c as __namedExportsOrder,i as default};