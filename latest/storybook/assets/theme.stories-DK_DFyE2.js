import{R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const a={Primary:"bg-primary text-primary-foreground",Secondary:"bg-secondary text-secondary-foreground",Success:"bg-success text-success-foreground",Danger:"bg-danger text-danger-foreground",Warning:"bg-warning text-warning-foreground",Info:"bg-info text-info-foreground",Muted:"bg-muted text-muted-foreground",Accent:"bg-accent text-accent-foreground",Card:"bg-card text-card-foreground",Popover:"bg-popover text-popover-foreground",Sidebar:"bg-sidebar text-sidebar-foreground",Background:"bg-background text-foreground"},c={title:"Foundations/Theme",parameters:{layout:"fullscreen"}};function t(){return e.createElement("main",{className:"min-h-screen bg-background px-6 py-12 text-foreground"},e.createElement("section",{className:"mx-auto max-w-4xl"},e.createElement("p",{className:"text-sm font-semibold tracking-widest uppercase"},"MFront UI"),e.createElement("h1",{className:"mt-2 text-3xl font-bold tracking-tight"},"Theme colors"),e.createElement("p",{className:"mt-2 text-muted-foreground"},"Switch between Light and Dark in the toolbar to compare each color with its foreground."),e.createElement("ul",{className:"mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"},Object.entries(a).map(([r,o])=>e.createElement("li",{key:r,className:`rounded-lg border border-border p-5 ${o}`},e.createElement("span",{className:"text-lg font-semibold"},r),e.createElement("code",{className:"mt-6 block text-sm"},"--",r.toLowerCase()))))))}t.__docgenInfo={description:"",methods:[],displayName:"Palette"};const m=["Palette"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Palette() {
  return <main className="min-h-screen bg-background px-6 py-12 text-foreground">\r
            <section className="mx-auto max-w-4xl">\r
                <p className="text-sm font-semibold tracking-widest uppercase">MFront UI</p>\r
                <h1 className="mt-2 text-3xl font-bold tracking-tight">Theme colors</h1>\r
                <p className="mt-2 text-muted-foreground">Switch between Light and Dark in the toolbar to compare each color with its foreground.</p>\r
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">\r
                    {Object.entries(colors).map(([name, classes]) => <li key={name} className={\`rounded-lg border border-border p-5 \${classes}\`}>\r
                            <span className="text-lg font-semibold">{name}</span>\r
                            <code className="mt-6 block text-sm">--{name.toLowerCase()}</code>\r
                        </li>)}\r
                </ul>\r
            </section>\r
        </main>;
}`,...t.parameters?.docs?.source}}};export{t as Palette,m as __namedExportsOrder,c as default};
