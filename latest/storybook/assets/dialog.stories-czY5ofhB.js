import{j as i,R as e,a,k as s,l as u,m as g,n as c,o as m}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const D={title:"Components/Dialog",component:i,parameters:{layout:"padded"}};function o(){const[n,t]=e.useState(!1);return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(e.Fragment,null,e.createElement(a,{onClick:()=>t(!0)},"Review order"),e.createElement(i,{open:n,onOpenChange:t},e.createElement(s,null,e.createElement(u,null,e.createElement(g,null,"Review order"),e.createElement(c,null,"Two items are ready.")),e.createElement("p",null,"Total: $48"),e.createElement(m,null,e.createElement(a,{onClick:()=>t(!1)},"Done"))))))}function r(){const[n,t]=e.useState(!1);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{onClick:()=>t(!0)},"Open drawer"),e.createElement(i,{open:n,onOpenChange:t},e.createElement(s,{type:"drawer",slideFrom:"right"},e.createElement(u,null,e.createElement(g,null,"Course details"),e.createElement(c,null,"Review your enrollment")),e.createElement("p",null,"Design foundations · Monday at 10 am"),e.createElement(m,null,e.createElement(a,{variant:"outline",onClick:()=>t(!1)},"Close")))))}function l(){const[n,t]=e.useState(!1);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{onClick:()=>t(!0)},"Open dialog"),e.createElement(i,{open:n,onOpenChange:t},e.createElement(s,{dialogSize:"large"},e.createElement(u,null,e.createElement(g,null,"Course details"),e.createElement(c,null,"Review your enrollment")),e.createElement("p",null,"Design foundations · Monday at 10 am"),e.createElement(m,null,e.createElement(a,{variant:"outline",onClick:()=>t(!1)},"Close")))))}o.__docgenInfo={description:"",methods:[],displayName:"Example"};r.__docgenInfo={description:"",methods:[],displayName:"RightDrawer"};l.__docgenInfo={description:"",methods:[],displayName:"LargeDialog"};const E=["Example","RightDrawer","LargeDialog"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function Example() {
  const [open, setOpen] = React.useState(false);
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <>\r
                <Button onClick={() => setOpen(true)}>Review order</Button>\r
                <Dialog open={open} onOpenChange={setOpen}>\r
                    <DialogBody>\r
                        <DialogHeader>\r
                            <DialogTitle>Review order</DialogTitle>\r
                            <DialogSubTitle>Two items are ready.</DialogSubTitle>\r
                        </DialogHeader>\r
                        <p>Total: $48</p>\r
                        <DialogFooter><Button onClick={() => setOpen(false)}>Done</Button></DialogFooter>\r
                    </DialogBody>\r
                </Dialog>\r
            </>\r
        </div>;
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function RightDrawer() {
  const [open, setOpen] = React.useState(false);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Button onClick={() => setOpen(true)}>Open drawer</Button>\r
            <Dialog open={open} onOpenChange={setOpen}>\r
                <DialogBody type="drawer" slideFrom="right">\r
                    <DialogHeader><DialogTitle>Course details</DialogTitle><DialogSubTitle>Review your enrollment</DialogSubTitle></DialogHeader>\r
                    <p>Design foundations · Monday at 10 am</p>\r
                    <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Close</Button></DialogFooter>\r
                </DialogBody>\r
            </Dialog>\r
        </div>;
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`function LargeDialog() {
  const [open, setOpen] = React.useState(false);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Button onClick={() => setOpen(true)}>Open dialog</Button>\r
            <Dialog open={open} onOpenChange={setOpen}>\r
                <DialogBody dialogSize="large">\r
                    <DialogHeader><DialogTitle>Course details</DialogTitle><DialogSubTitle>Review your enrollment</DialogSubTitle></DialogHeader>\r
                    <p>Design foundations · Monday at 10 am</p>\r
                    <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Close</Button></DialogFooter>\r
                </DialogBody>\r
            </Dialog>\r
        </div>;
}`,...l.parameters?.docs?.source}}};export{o as Example,l as LargeDialog,r as RightDrawer,E as __namedExportsOrder,D as default};
