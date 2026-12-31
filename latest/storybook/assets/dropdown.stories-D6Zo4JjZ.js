import{s,r as u,U as m,R as e,a as c}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function i(n){const t=s().component?.Dropdown;return t?u.createElement(t,n):m.notImplemented("Dropdown")}const p={title:"Components/Dropdown",component:i,parameters:{layout:"padded"}};function o(){const[n,t]=e.useState("Choose an action");return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("div",{className:"grid gap-3"},e.createElement(i,{trigger:e.createElement(c,null,"Actions"),items:[{nameContent:"Edit",action:()=>t("Edit")},{nameContent:"Archive",action:()=>t("Archive")}]}),e.createElement("output",null,n)))}function a(){const[n,t]=e.useState("");return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(i,{trigger:e.createElement(c,{variant:"outline"},"Account"),items:[{nameContent:"Profile",action:()=>t("Profile")},{nameContent:"Settings",nested:[{nameContent:"Language",action:()=>t("Language")},{nameContent:"Notifications",action:()=>t("Notifications")}]}]}),e.createElement("output",null,n))}function r(){const[n,t]=e.useState("");return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(i,{trigger:e.createElement(c,null,"Manage draft"),items:[{nameContent:"Duplicate",action:()=>t("Copy created")},{nameContent:"Delete draft",variant:"danger",action:()=>t("Draft removed")}]}),e.createElement("output",null,n))}o.__docgenInfo={description:"",methods:[],displayName:"Example"};a.__docgenInfo={description:"",methods:[],displayName:"NestedMenu"};r.__docgenInfo={description:"",methods:[],displayName:"DangerAction"};const g=["Example","NestedMenu","DangerAction"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function Example() {
  const [choice, setChoice] = React.useState("Choose an action");
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <div className="grid gap-3">\r
                <Dropdown trigger={<Button>Actions</Button>} items={[{
        nameContent: "Edit",
        action: () => setChoice("Edit")
      }, {
        nameContent: "Archive",
        action: () => setChoice("Archive")
      }]} />\r
                <output>{choice}</output>\r
            </div>\r
        </div>;
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function NestedMenu() {
  const [choice, setChoice] = React.useState("");
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Dropdown trigger={<Button variant="outline">Account</Button>} items={[{
      nameContent: "Profile",
      action: () => setChoice("Profile")
    }, {
      nameContent: "Settings",
      nested: [{
        nameContent: "Language",
        action: () => setChoice("Language")
      }, {
        nameContent: "Notifications",
        action: () => setChoice("Notifications")
      }]
    }]} />\r
            <output>{choice}</output>\r
        </div>;
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function DangerAction() {
  const [result, setResult] = React.useState("");
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Dropdown trigger={<Button>Manage draft</Button>} items={[{
      nameContent: "Duplicate",
      action: () => setResult("Copy created")
    }, {
      nameContent: "Delete draft",
      variant: "danger",
      action: () => setResult("Draft removed")
    }]} />\r
            <output>{result}</output>\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{r as DangerAction,o as Example,a as NestedMenu,g as __namedExportsOrder,p as default};
