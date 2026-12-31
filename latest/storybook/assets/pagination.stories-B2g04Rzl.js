import{s as u,r as c,U as p,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function g(a){const t=u().component?.Pagination;return t?c.createElement(t,a):p.notImplemented("Pagination")}const d={title:"Components/Pagination",component:g,parameters:{layout:"padded"}};function r(){const[a,t]=e.useState(1),[n,m]=e.useState(25);return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("div",{className:"grid gap-3"},e.createElement("output",null,"Page ",a," · ",n," rows per page"),e.createElement(g,{totalPage:Math.ceil(240/n),currentPage:a,itemPerPage:n,onChangePagination:t,onChangeItemPerPage:o=>{m(o),t(1)}})))}function s(){const[a,t]=e.useState(50);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(g,{currentPage:a,totalPage:100,itemPerPage:25,siblingCount:2,onChangePagination:t}),e.createElement("output",null,"Page ",a," of 100"))}function i(){const[a,t]=e.useState(1),[n,m]=e.useState(10);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(g,{currentPage:a,totalPage:Math.ceil(120/n),itemPerPage:n,itemPerPageOptions:[10,20,30].map(o=>({label:o,value:o})),itemPerPageOptionValue:n,onChangePagination:t,onChangeItemPerPage:o=>{m(o),t(1)}}),e.createElement("output",null,"Page ",a," · ",n," per page"))}r.__docgenInfo={description:"",methods:[],displayName:"Example"};s.__docgenInfo={description:"",methods:[],displayName:"ManyPages"};i.__docgenInfo={description:"",methods:[],displayName:"CustomPageSizes"};const x=["Example","ManyPages","CustomPageSizes"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function Example() {
  const [page, setPage] = React.useState(1);
  const [limit, setLimit] = React.useState(25);
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <div className="grid gap-3">\r
                <output>Page {page} · {limit} rows per page</output>\r
                <Pagination totalPage={Math.ceil(240 / limit)} currentPage={page} itemPerPage={limit} onChangePagination={setPage} onChangeItemPerPage={value => {
        setLimit(value);
        setPage(1);
      }} />\r
            </div>\r
        </div>;
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`function ManyPages() {
  const [page, setPage] = React.useState(50);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Pagination currentPage={page} totalPage={100} itemPerPage={25} siblingCount={2} onChangePagination={setPage} />\r
            <output>Page {page} of 100</output>\r
        </div>;
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`function CustomPageSizes() {
  const [page, setPage] = React.useState(1);
  const [size, setSize] = React.useState(10);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Pagination currentPage={page} totalPage={Math.ceil(120 / size)} itemPerPage={size} itemPerPageOptions={[10, 20, 30].map(value => ({
      label: value,
      value
    }))} itemPerPageOptionValue={size} onChangePagination={setPage} onChangeItemPerPage={value => {
      setSize(value);
      setPage(1);
    }} />\r
            <output>Page {page} · {size} per page</output>\r
        </div>;
}`,...i.parameters?.docs?.source}}};export{i as CustomPageSizes,r as Example,s as ManyPages,x as __namedExportsOrder,d as default};
