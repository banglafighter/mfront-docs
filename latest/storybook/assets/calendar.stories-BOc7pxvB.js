import{s as d,r as l,U as m,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function s(t){const a=d().component?.Calendar;return a?l.createElement(a,t):m.notImplemented("Calendar")}const p={title:"Components/Calendar",component:s,parameters:{layout:"padded"}};function n(){const[t,a]=e.useState();return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(s,{selectionMode:"single",selected:t,onSelect:c=>a(c instanceof Date?c:void 0)}))}function o(){const[t,a]=e.useState();return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(s,{selectionMode:"range",numberOfMonths:2,selected:t,onSelect:a}),e.createElement("output",null,t?.from?.toLocaleDateString()," – ",t?.to?.toLocaleDateString()))}function r(){const[t,a]=e.useState(new Date);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(s,{monthYearSelection:"dropdown",selected:t,onSelect:a}),e.createElement("output",null,t?.toLocaleDateString()))}n.__docgenInfo={description:"",methods:[],displayName:"Example"};o.__docgenInfo={description:"",methods:[],displayName:"DateRange"};r.__docgenInfo={description:"",methods:[],displayName:"MonthAndYear"};const g=["Example","DateRange","MonthAndYear"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function Example() {
  const [date, setDate] = React.useState();
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <Calendar selectionMode="single" selected={date} onSelect={value => setDate(value instanceof Date ? value : undefined)} />\r
        </div>;
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function DateRange() {
  const [range, setRange] = React.useState();
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Calendar selectionMode="range" numberOfMonths={2} selected={range} onSelect={setRange} />\r
            <output>{range?.from?.toLocaleDateString()} – {range?.to?.toLocaleDateString()}</output>\r
        </div>;
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function MonthAndYear() {
  const [day, setDay] = React.useState(new Date());
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Calendar monthYearSelection="dropdown" selected={day} onSelect={setDay} />\r
            <output>{day?.toLocaleDateString()}</output>\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{o as DateRange,n as Example,r as MonthAndYear,g as __namedExportsOrder,p as default};
