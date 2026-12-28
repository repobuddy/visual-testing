import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{lt as i,n as r}from"./iframe-DJzxZcaG.js";import{t}from"./param-CIwnenI8.js";var e,o,s,c,l;function u(){return(u=n((()=>{e=a(i(),1),r(),o={title:`Auto Snapshot`,tags:[`snapshot`]},s={render:()=>e.createElement(`div`,{className:`flex flex-col gap-2`},e.createElement(`div`,{"data-testid":`subject`},`subject`),e.createElement(`div`,{className:`text-red-500`},`This will not be captured`))},c={parameters:t({fullPage:!0}),render:()=>e.createElement(`div`,{style:{width:`1500px`,height:`1000px`,display:`flex`,flexDirection:`column`}},e.createElement(`div`,{style:{flex:1,backgroundColor:`greenyellow`}},`The whole page is captured`),e.createElement(`div`,{style:{flex:1,backgroundColor:`cornflowerblue`,textAlign:`right`}},`including the bottom right`))},l=[`CaptureSubjectOnly`,`FullPage`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-2">
			<div data-testid="subject">subject</div>
			<div className="text-red-500">This will not be captured</div>
		</div>
	),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	parameters: defineAutoSnapshotParam({ fullPage: true }),
	render: () => (
		<div style={{ width: '1500px', height: '1000px', display: 'flex', flexDirection: 'column' }}>
			<div style={{ flex: 1, backgroundColor: 'greenyellow' }}>The whole page is captured</div>
			<div style={{ flex: 1, backgroundColor: 'cornflowerblue', textAlign: 'right' }}>including the bottom right</div>
		</div>
	),
}`,...c.parameters?.docs?.source}}}})))()}u();export{s as CaptureSubjectOnly,c as FullPage,l as __namedExportsOrder,o as default};