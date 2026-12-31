import{D as n,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const i={title:"Components/DateTimeField",component:n,parameters:{layout:"padded"}};function a(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(n,{name:"appointment",label:"Appointment",dateInputType:"single",showTimePicker:!0}))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(n,{name:"birthday",label:"Date of birth",monthYearSelection:"dropdown",displayFormat:"dd MMM yyyy"}))}function r(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(n,{name:"stay",label:"Check-in and check-out",dateInputType:"range",position:"start"}))}a.__docgenInfo={description:"",methods:[],displayName:"Example"};t.__docgenInfo={description:"",methods:[],displayName:"DateOnly"};r.__docgenInfo={description:"",methods:[],displayName:"TravelRange"};const d=["Example","DateOnly","TravelRange"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <DateTimeField name="appointment" label="Appointment" dateInputType="single" showTimePicker />\r
        </div>;
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function DateOnly() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <DateTimeField name="birthday" label="Date of birth" monthYearSelection="dropdown" displayFormat="dd MMM yyyy" />\r
        </div>;
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function TravelRange() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <DateTimeField name="stay" label="Check-in and check-out" dateInputType="range" position="start" />\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{t as DateOnly,a as Example,r as TravelRange,d as __namedExportsOrder,i as default};
