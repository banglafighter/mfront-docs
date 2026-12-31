import{h as a,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const s={title:"Components/CheckField",component:a,parameters:{layout:"padded"}};function t(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("div",{className:"grid gap-4"},e.createElement(a,{name:"receipt",label:"Email a receipt",type:"checkbox"}),e.createElement(a,{name:"reminder",label:"Enable reminders",type:"switch"})))}function r(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{name:"email",type:"switch",label:"Email reminders",defaultValue:!0}),e.createElement(a,{name:"sms",type:"switch",label:"Text messages"}))}function n(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{name:"terms",label:"I accept the terms",required:!0}),e.createElement(a,{name:"policy",label:"Policy accepted",defaultValue:!0,disabled:!0}))}t.__docgenInfo={description:"",methods:[],displayName:"Example"};r.__docgenInfo={description:"",methods:[],displayName:"NotificationSwitches"};n.__docgenInfo={description:"",methods:[],displayName:"Consent"};const l=["Example","NotificationSwitches","Consent"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <div className="grid gap-4">\r
                <CheckField name="receipt" label="Email a receipt" type="checkbox" />\r
                <CheckField name="reminder" label="Enable reminders" type="switch" />\r
            </div>\r
        </div>;
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function NotificationSwitches() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <CheckField name="email" type="switch" label="Email reminders" defaultValue={true} />\r
            <CheckField name="sms" type="switch" label="Text messages" />\r
        </div>;
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function Consent() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <CheckField name="terms" label="I accept the terms" required />\r
            <CheckField name="policy" label="Policy accepted" defaultValue={true} disabled />\r
        </div>;
}`,...n.parameters?.docs?.source}}};export{n as Consent,t as Example,r as NotificationSwitches,l as __namedExportsOrder,s as default};
