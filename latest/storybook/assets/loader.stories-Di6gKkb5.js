import{L as s,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const o={title:"Components/Loader",component:s,parameters:{layout:"padded"}};function r(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("div",{role:"status",className:"flex items-center gap-3"},e.createElement(s,{size:"sm"})," Loading records…"))}function a(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("div",{className:"flex flex-wrap items-end gap-6"},["xs","sm","default","md","lg","xl","xxl"].map(n=>e.createElement("div",{key:n,className:"grid justify-items-center gap-2"},e.createElement(s,{size:n}),e.createElement("small",null,n)))))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("div",{className:"flex items-center gap-6"},e.createElement(s,{direction:"reverse",speed:2})," Reverse",e.createElement(s,{direction:"normal",speed:.5})," Fast"))}r.__docgenInfo={description:"",methods:[],displayName:"Example"};a.__docgenInfo={description:"",methods:[],displayName:"SpinnerSizes"};t.__docgenInfo={description:"",methods:[],displayName:"DirectionAndSpeed"};const m=["Example","SpinnerSizes","DirectionAndSpeed"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <div role="status" className="flex items-center gap-3">\r
                <Loader size="sm" /> Loading records…\r
            </div>\r
        </div>;
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function SpinnerSizes() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <div className="flex flex-wrap items-end gap-6">\r
                {["xs", "sm", "default", "md", "lg", "xl", "xxl"].map(size => <div key={size} className="grid justify-items-center gap-2"><Loader size={size} /><small>{size}</small></div>)}\r
            </div>\r
        </div>;
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function DirectionAndSpeed() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <div className="flex items-center gap-6">\r
                <Loader direction="reverse" speed={2} /> Reverse\r
                <Loader direction="normal" speed={0.5} /> Fast\r
            </div>\r
        </div>;
}`,...t.parameters?.docs?.source}}};export{t as DirectionAndSpeed,r as Example,a as SpinnerSizes,m as __namedExportsOrder,o as default};
