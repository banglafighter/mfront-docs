import{s as d,r as s,U as i,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function a(o){const l=d().component?.InputField;return l?s.createElement(l,o):i.notImplemented("InputField")}const u={title:"Components/InputField",component:a,parameters:{layout:"padded"}};function r(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(a,{name:"email",type:"email",label:"Email",required:!0,hintsText:"Use your work address.",placeholder:"name@example.org"}))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("div",{className:"grid gap-4 sm:grid-cols-2"},e.createElement(a,{name:"firstName",label:"First name",required:!0}),e.createElement(a,{name:"lastName",label:"Last name"}),e.createElement(a,{name:"contact",label:"Email",type:"email",required:!0}),e.createElement(a,{name:"pass",label:"Password",type:"password",autoComplete:"new-password"})))}function n(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{name:"code",label:"Postal code",required:!0,isError:!0,errorText:"Enter a four-digit code.",defaultValue:"12"}),e.createElement(a,{name:"account",label:"Account",disabled:!0,defaultValue:"Managed by admin"}))}r.__docgenInfo={description:"",methods:[],displayName:"Example"};t.__docgenInfo={description:"",methods:[],displayName:"ProfileFields"};n.__docgenInfo={description:"",methods:[],displayName:"ValidationFeedback"};const p=["Example","ProfileFields","ValidationFeedback"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <InputField name="email" type="email" label="Email" required hintsText="Use your work address." placeholder="name@example.org" />\r
        </div>;
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function ProfileFields() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <div className="grid gap-4 sm:grid-cols-2">\r
                <InputField name="firstName" label="First name" required />\r
                <InputField name="lastName" label="Last name" />\r
                <InputField name="contact" label="Email" type="email" required />\r
                <InputField name="pass" label="Password" type="password" autoComplete="new-password" />\r
            </div>\r
        </div>;
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function ValidationFeedback() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <InputField name="code" label="Postal code" required isError errorText="Enter a four-digit code." defaultValue="12" />\r
            <InputField name="account" label="Account" disabled defaultValue="Managed by admin" />\r
        </div>;
}`,...n.parameters?.docs?.source}}};export{r as Example,t as ProfileFields,n as ValidationFeedback,p as __namedExportsOrder,u as default};
