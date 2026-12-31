import{i,u as l,R as e,a}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const u={title:"Components/DialogGenerator",component:i,parameters:{layout:"padded"}};function n(){const t=l();return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(e.Fragment,null,e.createElement(a,{onClick:()=>t.open()},"Show receipt"),e.createElement(i,{engine:t,title:"Receipt",subTitle:"Order #1024",body:e.createElement("p",null,"Paid in full."),footer:e.createElement(a,{onClick:()=>t.close()},"Close")})))}function o(){const t=l(),[s,c]=e.useState(!1);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{variant:"danger",onClick:()=>t.confirm({title:"Delete draft?",body:"This example only updates the preview.",confirmButtonVariant:"danger",confirmButtonLabel:"Delete",confirmButtonAction:()=>c(!0)})},"Delete draft"),e.createElement(i,{engine:t,body:"Review this action"}),e.createElement("output",null,s?"Draft deleted":"Draft available"))}function r(){const t=l();return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{onClick:()=>t.open({type:"drawer",slideFrom:"bottom",title:"Delivery"})},"View delivery"),e.createElement(i,{engine:t,type:"drawer",slideFrom:"bottom",body:"Arriving tomorrow",footer:e.createElement(a,{onClick:()=>t.close()},"Close")}))}n.__docgenInfo={description:"",methods:[],displayName:"Example"};o.__docgenInfo={description:"",methods:[],displayName:"ConfirmDelete"};r.__docgenInfo={description:"",methods:[],displayName:"BottomDrawer"};const p=["Example","ConfirmDelete","BottomDrawer"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function Example() {
  const engine = useDialogEngine();
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <>\r
                <Button onClick={() => engine.open()}>Show receipt</Button>\r
                <DialogGenerator engine={engine} title="Receipt" subTitle="Order #1024" body={<p>Paid in full.</p>} footer={<Button onClick={() => engine.close()}>Close</Button>} />\r
            </>\r
        </div>;
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function ConfirmDelete() {
  const engine = useDialogEngine();
  const [deleted, setDeleted] = React.useState(false);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Button variant="danger" onClick={() => engine.confirm({
      title: "Delete draft?",
      body: "This example only updates the preview.",
      confirmButtonVariant: "danger",
      confirmButtonLabel: "Delete",
      confirmButtonAction: () => setDeleted(true)
    })}>Delete draft</Button>\r
            <DialogGenerator engine={engine} body="Review this action" />\r
            <output>{deleted ? "Draft deleted" : "Draft available"}</output>\r
        </div>;
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function BottomDrawer() {
  const engine = useDialogEngine();
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Button onClick={() => engine.open({
      type: "drawer",
      slideFrom: "bottom",
      title: "Delivery"
    })}>View delivery</Button>\r
            <DialogGenerator engine={engine} type="drawer" slideFrom="bottom" body="Arriving tomorrow" footer={<Button onClick={() => engine.close()}>Close</Button>} />\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{r as BottomDrawer,o as ConfirmDelete,n as Example,p as __namedExportsOrder,u as default};
