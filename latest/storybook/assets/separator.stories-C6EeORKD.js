import{v as n,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const l={title:"Components/Separator",component:n,parameters:{layout:"padded"}};function a(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("div",{className:"grid gap-3"},e.createElement("strong",null,"Order summary"),e.createElement(n,null),e.createElement("span",null,"Total: $48")))}function r(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("div",{className:"flex h-6 items-center gap-4"},e.createElement("span",null,"Drafts"),e.createElement(n,{orientation:"vertical"}),e.createElement("span",null,"Published")))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("h2",{className:"font-semibold"},"Billing address"),e.createElement("p",null,"12 Garden Road"),e.createElement(n,null),e.createElement("h2",{className:"font-semibold"},"Delivery address"),e.createElement("p",null,"Same as billing"))}a.__docgenInfo={description:"",methods:[],displayName:"Example"};r.__docgenInfo={description:"",methods:[],displayName:"VerticalToolbar"};t.__docgenInfo={description:"",methods:[],displayName:"SectionDividers"};const i=["Example","VerticalToolbar","SectionDividers"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <div className="grid gap-3">\r
                <strong>Order summary</strong>\r
                <Separator />\r
                <span>Total: $48</span>\r
            </div>\r
        </div>;
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function VerticalToolbar() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <div className="flex h-6 items-center gap-4">\r
                <span>Drafts</span><Separator orientation="vertical" /><span>Published</span>\r
            </div>\r
        </div>;
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function SectionDividers() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <h2 className="font-semibold">Billing address</h2>\r
            <p>12 Garden Road</p>\r
            <Separator />\r
            <h2 className="font-semibold">Delivery address</h2>\r
            <p>Same as billing</p>\r
        </div>;
}`,...t.parameters?.docs?.source}}};export{a as Example,t as SectionDividers,r as VerticalToolbar,i as __namedExportsOrder,l as default};
