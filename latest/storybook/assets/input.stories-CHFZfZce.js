import{R as e}from"./iframe-DJBAGfvV.js";import{I as a}from"./input-BazJ6nlj.js";import"./preload-helper-PPVm8Dsz.js";const s={title:"Components/Input",component:a,parameters:{layout:"padded"}};function t(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("label",null,"Search courses",e.createElement(a,{name:"course",type:"search",placeholder:"Course title"})))}function r(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("label",null,"Email",e.createElement(a,{type:"email",name:"email",placeholder:"you@example.org"})),e.createElement("label",null,"Quantity",e.createElement(a,{type:"number",name:"quantity",defaultValue:2,min:1})),e.createElement("label",null,"Start time",e.createElement(a,{type:"time",name:"start",defaultValue:"09:00"})))}function l(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("label",null,"Reference",e.createElement(a,{name:"ref",type:"text",readOnly:!0,value:"INV-101"})),e.createElement("label",null,"Assigned team",e.createElement(a,{name:"team",type:"text",disabled:!0,defaultValue:"Finance"})))}t.__docgenInfo={description:"",methods:[],displayName:"Example"};r.__docgenInfo={description:"",methods:[],displayName:"NativeTypes"};l.__docgenInfo={description:"",methods:[],displayName:"ReadOnlyAndDisabled"};const u=["Example","NativeTypes","ReadOnlyAndDisabled"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <label>Search courses<Input name="course" type="search" placeholder="Course title" /></label>\r
        </div>;
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function NativeTypes() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <label>Email<Input type="email" name="email" placeholder="you@example.org" /></label>\r
            <label>Quantity<Input type="number" name="quantity" defaultValue={2} min={1} /></label>\r
            <label>Start time<Input type="time" name="start" defaultValue="09:00" /></label>\r
        </div>;
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`function ReadOnlyAndDisabled() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <label>Reference<Input name="ref" type="text" readOnly value="INV-101" /></label>\r
            <label>Assigned team<Input name="team" type="text" disabled defaultValue="Finance" /></label>\r
        </div>;
}`,...l.parameters?.docs?.source}}};export{t as Example,r as NativeTypes,l as ReadOnlyAndDisabled,u as __namedExportsOrder,s as default};
