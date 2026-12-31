import{F as n,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const d={title:"Components/FieldGroup",component:n,parameters:{layout:"padded"}};function t(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(n,{name:"price",label:"Price",type:"text",startItems:[{itemType:"text",content:"$"}],endItems:[{itemType:"text",content:"USD"}]}))}function o(){const[a,s]=e.useState(!1);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(n,{name:"password",label:"Password",type:a?"text":"password",endOrBottomItems:[{itemType:"node",content:e.createElement("button",{type:"button",onClick:()=>s(!a)},a?"Hide":"Show")}]}))}function r(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(n,{name:"notes",groupType:"textarea",label:"Release notes",startOrTopItems:[{itemType:"text",content:"Markdown"}],endOrBottomItems:[{itemType:"text",content:"Visible to your team"}]}))}t.__docgenInfo={description:"",methods:[],displayName:"Example"};o.__docgenInfo={description:"",methods:[],displayName:"PasswordVisibility"};r.__docgenInfo={description:"",methods:[],displayName:"TextAreaWithAddons"};const p=["Example","PasswordVisibility","TextAreaWithAddons"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <FieldGroup name="price" label="Price" type="text" startItems={[{
      itemType: "text",
      content: "$"
    }]} endItems={[{
      itemType: "text",
      content: "USD"
    }]} />\r
        </div>;
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function PasswordVisibility() {
  const [visible, setVisible] = React.useState(false);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <FieldGroup name="password" label="Password" type={visible ? "text" : "password"} endOrBottomItems={[{
      itemType: "node",
      content: <button type="button" onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"}</button>
    }]} />\r
        </div>;
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function TextAreaWithAddons() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <FieldGroup name="notes" groupType="textarea" label="Release notes" startOrTopItems={[{
      itemType: "text",
      content: "Markdown"
    }]} endOrBottomItems={[{
      itemType: "text",
      content: "Visible to your team"
    }]} />\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{t as Example,o as PasswordVisibility,r as TextAreaWithAddons,p as __namedExportsOrder,d as default};
