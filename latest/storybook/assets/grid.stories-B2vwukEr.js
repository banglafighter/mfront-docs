import{G as s,R as e,q as r}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const l={title:"Components/Grid",component:s,parameters:{layout:"padded"}};function a(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(s,{cols:3,gap:3},e.createElement(r,{colSpan:2,className:"rounded-lg bg-secondary p-4 text-secondary-foreground"},"Overview"),e.createElement(r,{className:"rounded-lg bg-primary p-4 text-primary-foreground"},"Total"),e.createElement(r,{colSpan:"full",className:"rounded-lg bg-muted p-4"},"Details")))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(s,{cols:3,rows:2,gap:3},e.createElement(r,{rowSpan:2,className:"rounded bg-secondary p-6 text-secondary-foreground"},"Sidebar"),e.createElement(r,{colSpan:2,className:"rounded bg-muted p-6"},"Header"),e.createElement(r,{className:"rounded bg-accent p-6 text-accent-foreground"},"Orders"),e.createElement(r,{className:"rounded bg-muted p-6"},"Invoices")))}function o(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(s,{cols:6,rows:3,gap:2},e.createElement(r,{colStart:2,colEnd:6,className:"bg-muted p-4"},"Columns 2–5"),e.createElement(r,{rowStart:2,rowEnd:4,colStart:1,colEnd:4,className:"bg-primary p-4 text-primary-foreground"},"Rows 2–3"),e.createElement(r,{colStart:4,colEnd:7,rowStart:3,className:"bg-muted p-4"},"Bottom right")))}function n(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("p",null,"Resize the preview to compare one, two and three columns."),e.createElement(s,{cols:1,colsMob:2,colsTab:3,gap:3},["Accounts","Fees","Classes","Courses","Reports","Attendance"].map(d=>e.createElement(r,{key:d,className:"rounded border p-4"},d))))}a.__docgenInfo={description:"",methods:[],displayName:"Example"};t.__docgenInfo={description:"",methods:[],displayName:"RowAndColumnSpans"};o.__docgenInfo={description:"",methods:[],displayName:"ExplicitPlacement"};n.__docgenInfo={description:"",methods:[],displayName:"ResponsiveColumns"};const i=["Example","RowAndColumnSpans","ExplicitPlacement","ResponsiveColumns"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <Grid cols={3} gap={3}>\r
                <GridItem colSpan={2} className="rounded-lg bg-secondary p-4 text-secondary-foreground">Overview</GridItem>\r
                <GridItem className="rounded-lg bg-primary p-4 text-primary-foreground">Total</GridItem>\r
                <GridItem colSpan="full" className="rounded-lg bg-muted p-4">Details</GridItem>\r
            </Grid>\r
        </div>;
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function RowAndColumnSpans() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Grid cols={3} rows={2} gap={3}>\r
                <GridItem rowSpan={2} className="rounded bg-secondary p-6 text-secondary-foreground">Sidebar</GridItem>\r
                <GridItem colSpan={2} className="rounded bg-muted p-6">Header</GridItem>\r
                <GridItem className="rounded bg-accent p-6 text-accent-foreground">Orders</GridItem>\r
                <GridItem className="rounded bg-muted p-6">Invoices</GridItem>\r
            </Grid>\r
        </div>;
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function ExplicitPlacement() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Grid cols={6} rows={3} gap={2}>\r
                <GridItem colStart={2} colEnd={6} className="bg-muted p-4">Columns 2–5</GridItem>\r
                <GridItem rowStart={2} rowEnd={4} colStart={1} colEnd={4} className="bg-primary p-4 text-primary-foreground">Rows 2–3</GridItem>\r
                <GridItem colStart={4} colEnd={7} rowStart={3} className="bg-muted p-4">Bottom right</GridItem>\r
            </Grid>\r
        </div>;
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function ResponsiveColumns() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <p>Resize the preview to compare one, two and three columns.</p>\r
            <Grid cols={1} colsMob={2} colsTab={3} gap={3}>\r
                {["Accounts", "Fees", "Classes", "Courses", "Reports", "Attendance"].map(title => <GridItem key={title} className="rounded border p-4">{title}</GridItem>)}\r
            </Grid>\r
        </div>;
}`,...n.parameters?.docs?.source}}};export{a as Example,o as ExplicitPlacement,n as ResponsiveColumns,t as RowAndColumnSpans,i as __namedExportsOrder,l as default};
