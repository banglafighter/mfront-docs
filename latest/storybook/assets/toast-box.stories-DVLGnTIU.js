import{s as m,r as p,U as l,R as e,a as i,J as c}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function r(t){const s=m().component?.ToastBox;return s?p.createElement(s,t):l.notImplemented("ToastBox")}const g={title:"Components/ToastBox",component:r,parameters:{layout:"padded"}};function a(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(e.Fragment,null,e.createElement(r,{position:"topRight"}),e.createElement(i,{onClick:()=>c({type:"success",message:"Changes saved"})},"Save changes")))}function o(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(r,null),e.createElement("div",{className:"flex flex-wrap gap-2"},["success","info","warning","error"].map(t=>e.createElement(i,{key:t,variant:t==="error"?"danger":t,onClick:()=>c({type:t,message:"Example "+t})},t))))}function n(){const[t,s]=e.useState(!1);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(r,{position:"bottom"}),e.createElement(i,{onClick:()=>c({type:"info",message:"Select this message to review.",autoHide:!1,position:"bottom",onAction:()=>s(!0)})},"Show message"),e.createElement("output",null,t?"Message selected":"Waiting"))}a.__docgenInfo={description:"",methods:[],displayName:"Example"};o.__docgenInfo={description:"",methods:[],displayName:"NotificationTypes"};n.__docgenInfo={description:"",methods:[],displayName:"PersistentNotification"};const x=["Example","NotificationTypes","PersistentNotification"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <>\r
                <ToastBox position="topRight" />\r
                <Button onClick={() => toast({
        type: "success",
        message: "Changes saved"
      })}>Save changes</Button>\r
            </>\r
        </div>;
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function NotificationTypes() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <ToastBox />\r
            <div className="flex flex-wrap gap-2">\r
                {["success", "info", "warning", "error"].map(type => <Button key={type} variant={type === "error" ? "danger" : type} onClick={() => toast({
        type,
        message: "Example " + type
      })}>{type}</Button>)}\r
            </div>\r
        </div>;
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function PersistentNotification() {
  const [read, setRead] = React.useState(false);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <ToastBox position="bottom" />\r
            <Button onClick={() => toast({
      type: "info",
      message: "Select this message to review.",
      autoHide: false,
      position: "bottom",
      onAction: () => setRead(true)
    })}>\r
                Show message\r
            </Button>\r
            <output>{read ? "Message selected" : "Waiting"}</output>\r
        </div>;
}`,...n.parameters?.docs?.source}}};export{a as Example,o as NotificationTypes,n as PersistentNotification,x as __namedExportsOrder,g as default};
