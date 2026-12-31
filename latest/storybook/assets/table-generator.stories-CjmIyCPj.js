import{s as f,r as l,U as b,R as t}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function m(e){const a=f().component?.TableGenerator;return a?l.createElement(a,e):b.notImplemented("TableGenerator")}function g(){const e=l.useRef(!1),[a,n]=l.useState([]),s=l.useRef([]),o=l.useRef({});return{registerColumns:r=>(e.current||(e.current=!0,s.current=r([])),s.current),dataList:a,loadData:r=>{n(r)},getColumns:()=>[...s.current,...Object.values(o.current)],addDynamicColumns:r=>{o.current=r(o.current)}}}const v={title:"Components/TableGenerator",component:m,parameters:{layout:"padded"}};function i(){const e=g();return e.registerColumns(()=>[{name:"course",label:"Course"},{name:"seats",label:"Seats"}]),t.useEffect(()=>{e.loadData([{course:"Design",seats:12},{course:"History",seats:8}])},[]),t.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},t.createElement(m,{engine:e}))}function d(){const e=g(),a=[{id:"INV-101",status:"Paid",method:"Card",total:240},{id:"INV-102",status:"Pending",method:"Bank transfer",total:120},{id:"INV-103",status:"Paid",method:"Cash",total:180}];return e.registerColumns(()=>[{name:"id",label:"Invoice"},{name:"status",label:"Status"},{name:"total",label:"Total",sortable:!0,customize:n=>"$"+n.total}]),t.useEffect(()=>{e.loadData(a)},[]),t.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},t.createElement(m,{engine:e,onClickSort:n=>{const s=[...a].sort((o,p)=>n==="asc"?o.total-p.total:p.total-o.total);e.loadData(s)}}))}function c(){const e=g(),a=[{id:"INV-101",status:"Paid",method:"Card",total:240},{id:"INV-102",status:"Pending",method:"Bank transfer",total:120},{id:"INV-103",status:"Paid",method:"Cash",total:180}];e.registerColumns(()=>[{name:"id",label:"Invoice"},{name:"status",label:"Status"},{name:"total",label:"Total",customize:o=>"$"+o.total}]),t.useEffect(()=>{e.loadData(a)},[]);const[n,s]=t.useState([]);return t.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},t.createElement(m,{engine:e,selectionField:"id",onSelectionChange:s}),t.createElement("output",null,"Selected: ",n.join(", ")||"none"))}function u(){const e=g(),a=[{id:"INV-101",status:"Paid",method:"Card",total:240},{id:"INV-102",status:"Pending",method:"Bank transfer",total:120},{id:"INV-103",status:"Paid",method:"Cash",total:180}];return e.registerColumns(()=>[{name:"id",label:"Invoice"},{name:"status",label:"Status"},{name:"total",label:"Total",customize:n=>"$"+n.total}]),t.useEffect(()=>{e.loadData(a)},[]),t.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},t.createElement(m,{engine:e,isExternalRow:!0,renderRow:n=>t.createElement("article",{className:"my-2 flex justify-between rounded border p-4"},t.createElement("div",null,t.createElement("strong",null,n.id),t.createElement("p",null,n.method)),t.createElement("div",null,n.status," · $",n.total))}))}i.__docgenInfo={description:"",methods:[],displayName:"Example"};d.__docgenInfo={description:"",methods:[],displayName:"SortInvoices"};c.__docgenInfo={description:"",methods:[],displayName:"SelectInvoices"};u.__docgenInfo={description:"",methods:[],displayName:"CustomRows"};const S=["Example","SortInvoices","SelectInvoices","CustomRows"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`function Example() {
  const engine = useTableEngine();
  engine.registerColumns(() => [{
    name: "course",
    label: "Course"
  }, {
    name: "seats",
    label: "Seats"
  }]);
  React.useEffect(() => {
    engine.loadData([{
      course: "Design",
      seats: 12
    }, {
      course: "History",
      seats: 8
    }]);
  }, []);
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <TableGenerator engine={engine} />\r
        </div>;
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`function SortInvoices() {
  const engine = useTableEngine();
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
  engine.registerColumns(() => [{
    name: "id",
    label: "Invoice"
  }, {
    name: "status",
    label: "Status"
  }, {
    name: "total",
    label: "Total",
    sortable: true,
    customize: row => "$" + row.total
  }]);
  React.useEffect(() => {
    engine.loadData(rows);
  }, []);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <TableGenerator engine={engine} onClickSort={direction => {
      const sorted = [...rows].sort((a, b) => direction === "asc" ? a.total - b.total : b.total - a.total);
      engine.loadData(sorted);
    }} />\r
        </div>;
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`function SelectInvoices() {
  const engine = useTableEngine();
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
  engine.registerColumns(() => [{
    name: "id",
    label: "Invoice"
  }, {
    name: "status",
    label: "Status"
  }, {
    name: "total",
    label: "Total",
    customize: row => "$" + row.total
  }]);
  React.useEffect(() => {
    engine.loadData(rows);
  }, []);
  const [selected, setSelected] = React.useState([]);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <TableGenerator engine={engine} selectionField="id" onSelectionChange={setSelected} />\r
            <output>Selected: {selected.join(", ") || "none"}</output>\r
        </div>;
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`function CustomRows() {
  const engine = useTableEngine();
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
  engine.registerColumns(() => [{
    name: "id",
    label: "Invoice"
  }, {
    name: "status",
    label: "Status"
  }, {
    name: "total",
    label: "Total",
    customize: row => "$" + row.total
  }]);
  React.useEffect(() => {
    engine.loadData(rows);
  }, []);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <TableGenerator engine={engine} isExternalRow renderRow={row => <article className="my-2 flex justify-between rounded border p-4">\r
                    <div><strong>{row.id}</strong><p>{row.method}</p></div>\r
                    <div>{row.status} · \${row.total}</div>\r
                </article>} />\r
        </div>;
}`,...u.parameters?.docs?.source}}};export{u as CustomRows,i as Example,c as SelectInvoices,d as SortInvoices,S as __namedExportsOrder,v as default};
