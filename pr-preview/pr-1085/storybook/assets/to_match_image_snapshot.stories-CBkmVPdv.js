import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{lt as n,n as r,o as i}from"./iframe-iy_sPW2z.js";var a,o,s,c;function l(){return(l=t((()=>{a=e(n(),1),r(),o={title:`page/toMatchImageSnapshot`},s={render:()=>a.createElement(`div`,{style:{height:`1000px`,backgroundColor:`greenyellow`}},`hello world`),async play(){await i.toMatchImageSnapshot({fullPage:!0})}},c=[`FullPage`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	render: () => {
		return <div style={{ height: '1000px', backgroundColor: 'greenyellow' }}>hello world</div>
	},
	async play() {
		await page.toMatchImageSnapshot({
			fullPage: true,
		})
	},
}`,...s.parameters?.docs?.source}}}})))()}l();export{s as FullPage,c as __namedExportsOrder,o as default};