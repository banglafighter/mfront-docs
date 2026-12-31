import{B as a,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const c={title:"Components/Badge",component:a,parameters:{layout:"padded"}};function n(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("div",{className:"flex flex-wrap gap-2"},e.createElement(a,null,"New"),e.createElement(a,{variant:"success"},"Paid"),e.createElement(a,{variant:"warning"},"Pending"),e.createElement(a,{variant:"danger"},"Overdue"),e.createElement(a,{variant:"outline"},"Draft")))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("div",{className:"flex flex-wrap gap-3"},["primary","secondary","info","success","danger","warning","outline","ghost","link"].map(r=>e.createElement(a,{key:r,variant:r},r))))}function s(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},["Paid","Pending","Overdue"].map((r,i)=>e.createElement("div",{key:r,className:"flex items-center justify-between border-b py-2"},"Invoice INV-10",i+1,e.createElement(a,{variant:["success","warning","danger"][i]},r))))}n.__docgenInfo={description:"",methods:[],displayName:"Example"};t.__docgenInfo={description:"",methods:[],displayName:"AllVariants"};s.__docgenInfo={description:"",methods:[],displayName:"InvoiceStatus"};const m=["Example","AllVariants","InvoiceStatus"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <div className="flex flex-wrap gap-2">\r
                <Badge>New</Badge>\r
                <Badge variant="success">Paid</Badge>\r
                <Badge variant="warning">Pending</Badge>\r
                <Badge variant="danger">Overdue</Badge>\r
                <Badge variant="outline">Draft</Badge>\r
            </div>\r
        </div>;
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function AllVariants() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <div className="flex flex-wrap gap-3">\r
                {["primary", "secondary", "info", "success", "danger", "warning", "outline", "ghost", "link"].map(variant => <Badge key={variant} variant={variant}>{variant}</Badge>)}\r
            </div>\r
        </div>;
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`function InvoiceStatus() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            {["Paid", "Pending", "Overdue"].map((status, i) => <div key={status} className="flex items-center justify-between border-b py-2">\r
                    Invoice INV-10{i + 1}\r
                    <Badge variant={["success", "warning", "danger"][i]}>{status}</Badge>\r
                </div>)}\r
        </div>;
}`,...s.parameters?.docs?.source}}};export{t as AllVariants,n as Example,s as InvoiceStatus,m as __namedExportsOrder,c as default};
