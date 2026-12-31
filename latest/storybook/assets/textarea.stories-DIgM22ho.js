import{s as c,r as m,U as d,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function l(n){const o=c().component?.Textarea;return o?m.createElement(o,n):d.notImplemented("Textarea")}const p={title:"Components/Textarea",component:l,parameters:{layout:"padded"}};function t(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("label",null,"Notes",e.createElement(l,{name:"notes",rows:4,placeholder:"Add a note"})))}function a(){const[n,o]=e.useState("");return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("label",null,"Short description",e.createElement(l,{name:"description",rows:3,maxLength:120,value:n,onChange:s=>o(s.target.value)})),e.createElement("output",null,120-n.length," characters left"))}function r(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("label",null,"Delivery note",e.createElement(l,{name:"delivery",readOnly:!0,rows:3,value:"Leave the parcel at reception."})))}t.__docgenInfo={description:"",methods:[],displayName:"Example"};a.__docgenInfo={description:"",methods:[],displayName:"CharacterLimit"};r.__docgenInfo={description:"",methods:[],displayName:"ReadOnlyNote"};const x=["Example","CharacterLimit","ReadOnlyNote"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <label>Notes<Textarea name="notes" rows={4} placeholder="Add a note" /></label>\r
        </div>;
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function CharacterLimit() {
  const [text, setText] = React.useState("");
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <label>Short description\r
                <Textarea name="description" rows={3} maxLength={120} value={text} onChange={event => setText(event.target.value)} />\r
            </label>\r
            <output>{120 - text.length} characters left</output>\r
        </div>;
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function ReadOnlyNote() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <label>Delivery note<Textarea name="delivery" readOnly rows={3} value="Leave the parcel at reception." /></label>\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{a as CharacterLimit,t as Example,r as ReadOnlyNote,x as __namedExportsOrder,p as default};
