import{s as o,r as m,U as c,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function d(n){const t=o().component?.Table;return t?m.createElement(t,n):c.notImplemented("Table")}function i(n){const t=o().component?.THead;return t?m.createElement(t,n):c.notImplemented("THead")}function E(n){const t=o().component?.TFoot;return t?m.createElement(t,n):c.notImplemented("TFoot")}function p(n){const t=o().component?.TBody;return t?m.createElement(t,n):c.notImplemented("TBody")}function r(n){const t=o().component?.TR;return t?m.createElement(t,n):c.notImplemented("TR")}function l(n){const t=o().component?.TH;return t?m.createElement(t,n):c.notImplemented("TH")}function a(n){const t=o().component?.TD;return t?m.createElement(t,n):c.notImplemented("TD")}const y={title:"Components/Table",component:d,parameters:{layout:"padded"}};function s(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(d,null,e.createElement(i,null,e.createElement(r,null,e.createElement(l,null,"Item"),e.createElement(l,null,"Quantity"))),e.createElement(p,null,e.createElement(r,null,e.createElement(a,null,"Notebook"),e.createElement(a,null,"2")),e.createElement(r,null,e.createElement(a,null,"Pen"),e.createElement(a,null,"3"))),e.createElement(E,null,e.createElement(r,null,e.createElement(a,null,"Total"),e.createElement(a,null,"5")))))}function T(){const n=[{id:"INV-101",status:"Paid",method:"Card",total:240},{id:"INV-102",status:"Pending",method:"Bank transfer",total:120},{id:"INV-103",status:"Paid",method:"Cash",total:180}];return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(d,null,e.createElement(i,null,e.createElement(r,null,e.createElement(l,null,"Invoice"),e.createElement(l,null,"Status"),e.createElement(l,null,"Method"),e.createElement(l,{className:"text-right"},"Total"))),e.createElement(p,null,n.map(t=>e.createElement(r,{key:t.id},e.createElement(a,null,t.id),e.createElement(a,null,t.status),e.createElement(a,null,t.method),e.createElement(a,{className:"text-right"},"$",t.total)))),e.createElement(E,null,e.createElement(r,null,e.createElement(a,{colSpan:3},"Total"),e.createElement(a,{className:"text-right"},"$",n.reduce((t,x)=>t+x.total,0))))))}function u(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(d,null,e.createElement(i,null,e.createElement(r,null,e.createElement(l,null,"Course"),e.createElement(l,null,"Seats"))),e.createElement(p,null,e.createElement(r,null,e.createElement(a,{colSpan:2,className:"py-8 text-center"},"No matching courses")))))}s.__docgenInfo={description:"",methods:[],displayName:"Example"};T.__docgenInfo={description:"",methods:[],displayName:"Invoices"};u.__docgenInfo={description:"",methods:[],displayName:"EmptyResults"};const D=["Example","Invoices","EmptyResults"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <Table>\r
                <THead><TR><TH>Item</TH><TH>Quantity</TH></TR></THead>\r
                <TBody>\r
                    <TR><TD>Notebook</TD><TD>2</TD></TR>\r
                    <TR><TD>Pen</TD><TD>3</TD></TR>\r
                </TBody>\r
                <TFoot><TR><TD>Total</TD><TD>5</TD></TR></TFoot>\r
            </Table>\r
        </div>;
}`,...s.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`function Invoices() {
  const rows = [{
    id: "INV-101",
    status: "Paid",
    method: "Card",
    total: 240
  }, {
    id: "INV-102",
    status: "Pending",
    method: "Bank transfer",
    total: 120
  }, {
    id: "INV-103",
    status: "Paid",
    method: "Cash",
    total: 180
  }];
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Table>\r
                <THead><TR><TH>Invoice</TH><TH>Status</TH><TH>Method</TH><TH className="text-right">Total</TH></TR></THead>\r
                <TBody>{rows.map(row => <TR key={row.id}><TD>{row.id}</TD><TD>{row.status}</TD><TD>{row.method}</TD><TD className="text-right">\${row.total}</TD></TR>)}</TBody>\r
                <TFoot><TR><TD colSpan={3}>Total</TD><TD className="text-right">\${rows.reduce((sum, row) => sum + row.total, 0)}</TD></TR></TFoot>\r
            </Table>\r
        </div>;
}`,...T.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`function EmptyResults() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Table>\r
                <THead><TR><TH>Course</TH><TH>Seats</TH></TR></THead>\r
                <TBody><TR><TD colSpan={2} className="py-8 text-center">No matching courses</TD></TR></TBody>\r
            </Table>\r
        </div>;
}`,...u.parameters?.docs?.source}}};export{u as EmptyResults,s as Example,T as Invoices,D as __namedExportsOrder,y as default};
