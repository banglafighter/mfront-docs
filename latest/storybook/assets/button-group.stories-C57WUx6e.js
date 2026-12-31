import{s as i,r as l,U as m,R as t,a as u}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function c(n){const e=i().component?.ButtonGroup;return e?l.createElement(e,n):m.notImplemented("ButtonGroup")}const x={title:"Components/ButtonGroup",component:c,parameters:{layout:"padded"}};function a(){return t.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},t.createElement(c,null,t.createElement(u,{variant:"outline"},"Back"),t.createElement(u,null,"Continue")))}function o(){const[n,e]=t.useState("Select an action");return t.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},t.createElement(c,{orientation:"vertical"},["Copy","Move","Archive"].map(s=>t.createElement(u,{key:s,variant:"outline",onClick:()=>e(s)},s))),t.createElement("output",null,n))}function r(){const[n,e]=t.useState("Editing");return t.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},t.createElement(c,null,t.createElement(u,{variant:"secondary",onClick:()=>e("Cancelled")},"Cancel"),t.createElement(u,{onClick:()=>e("Saved")},"Save changes")),t.createElement("output",null,n))}a.__docgenInfo={description:"",methods:[],displayName:"Example"};o.__docgenInfo={description:"",methods:[],displayName:"VerticalActions"};r.__docgenInfo={description:"",methods:[],displayName:"SaveOrCancel"};const v=["Example","VerticalActions","SaveOrCancel"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <ButtonGroup>\r
                <Button variant="outline">Back</Button>\r
                <Button>Continue</Button>\r
            </ButtonGroup>\r
        </div>;
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function VerticalActions() {
  const [action, setAction] = React.useState("Select an action");
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <ButtonGroup orientation="vertical">\r
                {["Copy", "Move", "Archive"].map(label => <Button key={label} variant="outline" onClick={() => setAction(label)}>{label}</Button>)}\r
            </ButtonGroup>\r
            <output>{action}</output>\r
        </div>;
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function SaveOrCancel() {
  const [status, setStatus] = React.useState("Editing");
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <ButtonGroup>\r
                <Button variant="secondary" onClick={() => setStatus("Cancelled")}>Cancel</Button>\r
                <Button onClick={() => setStatus("Saved")}>Save changes</Button>\r
            </ButtonGroup>\r
            <output>{status}</output>\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{a as Example,r as SaveOrCancel,o as VerticalActions,v as __namedExportsOrder,x as default};
