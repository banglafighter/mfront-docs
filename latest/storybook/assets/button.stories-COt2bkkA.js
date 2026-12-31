import{a as n,r as v,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const b=["primary","secondary","info","danger","warning","success","outline","link","ghost"],x=["xs","sm","default","lg"],p=["iconXs","iconSm","icon","iconLg"];function d(){return e.createElement("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true"},e.createElement("path",{d:"M12 5v14M5 12h14"}))}const S={title:"Components/Button",component:n,parameters:{layout:"centered"},argTypes:{variant:{control:"select",options:b},size:{control:"select",options:[...x,...p]},type:{control:"select",options:["button","submit","reset"]},disabled:{control:"boolean"},children:{control:"text",name:"Label"}}};function o(){return e.createElement("main",{className:"mx-auto max-w-3xl space-y-8 p-6 text-foreground"},e.createElement("h1",{className:"text-3xl font-bold tracking-tight"},"Button"),e.createElement("section",null,e.createElement("h2",{className:"mb-3 text-sm font-semibold"},"Variants"),e.createElement("div",{className:"flex flex-wrap gap-3"},b.map(t=>e.createElement(n,{key:t,variant:t},t[0].toUpperCase()+t.slice(1))))),e.createElement("section",null,e.createElement("h2",{className:"mb-3 text-sm font-semibold"},"Sizes"),e.createElement("div",{className:"flex flex-wrap items-center gap-3"},x.map(t=>e.createElement(n,{key:t,size:t},t)))),e.createElement("section",null,e.createElement("h2",{className:"mb-3 text-sm font-semibold"},"With icons"),e.createElement("div",{className:"flex flex-wrap items-center gap-3"},e.createElement(n,null,e.createElement(d,null),"Add student"),p.map(t=>e.createElement(n,{key:t,variant:"outline",size:t,"aria-label":"Add student",title:t},e.createElement(d,null))))),e.createElement("section",null,e.createElement("h2",{className:"mb-3 text-sm font-semibold"},"Disabled"),e.createElement("div",{className:"flex flex-wrap gap-3"},e.createElement(n,{disabled:!0},"Save changes"),e.createElement(n,{variant:"outline",disabled:!0},"Cancel"),e.createElement(n,{variant:"danger",disabled:!0},"Delete"))))}o.parameters={controls:{disable:!0}};const c={args:{children:"Save changes",variant:"primary",size:"default",type:"button",disabled:!1},render:function({children:s,...a}){const[r,l]=v.useState(0),i=p.includes(a.size);return e.createElement("div",{className:"grid justify-items-center gap-4 text-foreground"},e.createElement(n,{...a,"aria-label":i?s:void 0,onClick:()=>l(f=>f+1)},i?e.createElement(d,null):s),e.createElement("output",{className:"text-sm"},"Clicks: ",r))}},u={parameters:{controls:{disable:!0}},render:function(){const[s,a]=v.useState("Ready");return e.createElement("form",{className:"grid gap-4 text-foreground",onSubmit:r=>{r.preventDefault(),a("Submitted")},onReset:()=>a("Ready")},e.createElement("div",{className:"flex flex-wrap gap-3"},e.createElement(n,{variant:"secondary",onClick:()=>a("Draft saved")},"Save draft"),e.createElement(n,{type:"submit"},"Submit"),e.createElement(n,{type:"reset",variant:"outline"},"Reset"),e.createElement(n,{variant:"danger",disabled:!0,onClick:()=>a("Deleted")},"Delete")),e.createElement("output",{"aria-live":"polite"},s))},play:async({canvasElement:t})=>{const s=t.querySelectorAll("button"),a=t.querySelector("output");async function r(l,i){if(Array.from(s).find(m=>m.textContent===l).click(),await new Promise(m=>requestAnimationFrame(m)),a.textContent!==i)throw new Error(l+" should show "+i)}await r("Save draft","Draft saved"),await r("Submit","Submitted"),await r("Delete","Submitted"),await r("Reset","Ready")}};o.__docgenInfo={description:"",methods:[],displayName:"Overview"};const E=["Overview","Playground","FormActions"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function Overview() {
  return <main className="mx-auto max-w-3xl space-y-8 p-6 text-foreground">\r
            <h1 className="text-3xl font-bold tracking-tight">Button</h1>\r
            <section>\r
                <h2 className="mb-3 text-sm font-semibold">Variants</h2>\r
                <div className="flex flex-wrap gap-3">\r
                    {variants.map(variant => <Button key={variant} variant={variant}>\r
                            {variant[0].toUpperCase() + variant.slice(1)}\r
                        </Button>)}\r
                </div>\r
            </section>\r
            <section>\r
                <h2 className="mb-3 text-sm font-semibold">Sizes</h2>\r
                <div className="flex flex-wrap items-center gap-3">\r
                    {sizes.map(size => <Button key={size} size={size}>{size}</Button>)}\r
                </div>\r
            </section>\r
            <section>\r
                <h2 className="mb-3 text-sm font-semibold">With icons</h2>\r
                <div className="flex flex-wrap items-center gap-3">\r
                    <Button><PlusIcon />Add student</Button>\r
                    {iconSizes.map(size => <Button key={size} variant="outline" size={size} aria-label="Add student" title={size}>\r
                            <PlusIcon />\r
                        </Button>)}\r
                </div>\r
            </section>\r
            <section>\r
                <h2 className="mb-3 text-sm font-semibold">Disabled</h2>\r
                <div className="flex flex-wrap gap-3">\r
                    <Button disabled>Save changes</Button>\r
                    <Button variant="outline" disabled>Cancel</Button>\r
                    <Button variant="danger" disabled>Delete</Button>\r
                </div>\r
            </section>\r
        </main>;
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Save changes",
    variant: "primary",
    size: "default",
    type: "button",
    disabled: false
  },
  render: function Playground({
    children,
    ...props
  }) {
    const [clicks, setClicks] = useState(0);
    const iconOnly = iconSizes.includes(props.size);
    return <div className="grid justify-items-center gap-4 text-foreground">\r
                <Button {...props} aria-label={iconOnly ? children : undefined} onClick={() => setClicks(count => count + 1)}>\r
                    {iconOnly ? <PlusIcon /> : children}\r
                </Button>\r
                <output className="text-sm">Clicks: {clicks}</output>\r
            </div>;
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function FormActions() {
    const [status, setStatus] = useState("Ready");
    return <form className="grid gap-4 text-foreground" onSubmit={event => {
      event.preventDefault();
      setStatus("Submitted");
    }} onReset={() => setStatus("Ready")}>\r
                <div className="flex flex-wrap gap-3">\r
                    <Button variant="secondary" onClick={() => setStatus("Draft saved")}>Save draft</Button>\r
                    <Button type="submit">Submit</Button>\r
                    <Button type="reset" variant="outline">Reset</Button>\r
                    <Button variant="danger" disabled onClick={() => setStatus("Deleted")}>Delete</Button>\r
                </div>\r
                <output aria-live="polite">{status}</output>\r
            </form>;
  },
  play: async ({
    canvasElement
  }) => {
    const buttons = canvasElement.querySelectorAll("button");
    const status = canvasElement.querySelector("output");
    async function click(label, expected) {
      const button = Array.from(buttons).find(item => item.textContent === label);
      button.click();
      await new Promise(resolve => requestAnimationFrame(resolve));
      if (status.textContent !== expected) {
        throw new Error(label + " should show " + expected);
      }
    }
    await click("Save draft", "Draft saved");
    await click("Submit", "Submitted");
    await click("Delete", "Submitted");
    await click("Reset", "Ready");
  }
}`,...u.parameters?.docs?.source}}};export{u as FormActions,o as Overview,c as Playground,E as __namedExportsOrder,S as default};
