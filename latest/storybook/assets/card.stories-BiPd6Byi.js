import{C as o,R as e,b as s,c as l,d as i,e as c,f as m,B as u,g as p,a as C}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const E={title:"Components/Card",component:o,parameters:{layout:"padded"}};function t(){const[a,r]=e.useState(!1);return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(o,null,e.createElement(s,null,e.createElement(l,null,"Design systems"),e.createElement(i,null,"Workshop · 45 minutes"),e.createElement(m,null,e.createElement(u,null,"Open"))),e.createElement(c,null,"Learn how shared theme colors work."),e.createElement(p,null,e.createElement(C,{onClick:()=>r(!0),disabled:a},a?"Joined":"Join workshop"))))}function n(){const[a,r]=e.useState(!1);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(o,null,e.createElement(s,null,e.createElement(l,null,"Invoice #1024"),e.createElement(i,null,"Due Friday"),e.createElement(m,null,e.createElement(u,{variant:a?"success":"warning"},a?"Paid":"Due"))),e.createElement(c,{className:"text-3xl font-bold"},"$245.00"),e.createElement(p,null,e.createElement(C,{disabled:a,onClick:()=>r(!0)},"Mark as paid"))))}function d(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("div",{className:"grid gap-4 sm:grid-cols-2"},["Overview","Analytics"].map((a,r)=>e.createElement(o,{key:a},e.createElement(s,null,e.createElement(l,null,a),e.createElement(i,null,"This week")),e.createElement(c,null,r?"82% attendance":"128 active learners")))))}t.__docgenInfo={description:"",methods:[],displayName:"Example"};n.__docgenInfo={description:"",methods:[],displayName:"InvoiceSummary"};d.__docgenInfo={description:"",methods:[],displayName:"DashboardCards"};const y=["Example","InvoiceSummary","DashboardCards"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Example() {
  const [joined, setJoined] = React.useState(false);
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <Card>\r
                <CardHeader>\r
                    <CardTitle>Design systems</CardTitle>\r
                    <CardSubTitle>Workshop · 45 minutes</CardSubTitle>\r
                    <CardAction><Badge>Open</Badge></CardAction>\r
                </CardHeader>\r
                <CardBody>Learn how shared theme colors work.</CardBody>\r
                <CardFooter><Button onClick={() => setJoined(true)} disabled={joined}>{joined ? "Joined" : "Join workshop"}</Button></CardFooter>\r
            </Card>\r
        </div>;
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function InvoiceSummary() {
  const [paid, setPaid] = React.useState(false);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Card>\r
                <CardHeader>\r
                    <CardTitle>Invoice #1024</CardTitle>\r
                    <CardSubTitle>Due Friday</CardSubTitle>\r
                    <CardAction><Badge variant={paid ? "success" : "warning"}>{paid ? "Paid" : "Due"}</Badge></CardAction>\r
                </CardHeader>\r
                <CardBody className="text-3xl font-bold">$245.00</CardBody>\r
                <CardFooter><Button disabled={paid} onClick={() => setPaid(true)}>Mark as paid</Button></CardFooter>\r
            </Card>\r
        </div>;
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`function DashboardCards() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <div className="grid gap-4 sm:grid-cols-2">\r
                {["Overview", "Analytics"].map((title, i) => <Card key={title}>\r
                        <CardHeader><CardTitle>{title}</CardTitle><CardSubTitle>This week</CardSubTitle></CardHeader>\r
                        <CardBody>{i ? "82% attendance" : "128 active learners"}</CardBody>\r
                    </Card>)}\r
            </div>\r
        </div>;
}`,...d.parameters?.docs?.source}}};export{d as DashboardCards,t as Example,n as InvoiceSummary,y as __namedExportsOrder,E as default};
