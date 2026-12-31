import{t as r,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const i={title:"Components/RadioButtonField",component:r,parameters:{layout:"padded"}};function a(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(r,{name:"delivery",label:"Delivery",variant:"segmented",options:[{label:"Standard",value:"standard"},{label:"Express",value:"express"}]}))}function n(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(r,{name:"attendance",label:"Attendance",variant:"status",size:"small",options:[{label:"Present",value:"present",selectedColor:"var(--success)"},{label:"Absent",value:"absent",selectedColor:"var(--danger)"},{label:"Late",value:"late",selectedColor:"var(--warning)"},{label:"Leave",value:"leave",selectedColor:"var(--info)"}]}))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(r,{name:"division",label:"Division",variant:"cards",options:[{label:"School",value:"school",subtitle:"Primary and secondary"},{label:"Vocational",value:"vocational",subtitle:"Technical education"},{label:"College",value:"college",subtitle:"Higher secondary"}]}))}function l(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(r,{name:"plan",label:"Plan",variant:"stacked",orientation:"vertical",options:[{label:"Monthly",value:"month"},{label:"Annual",value:"year"},{label:"Lifetime · unavailable",value:"life",disabled:!0}]}))}a.__docgenInfo={description:"",methods:[],displayName:"Example"};n.__docgenInfo={description:"",methods:[],displayName:"AttendanceStatus"};t.__docgenInfo={description:"",methods:[],displayName:"EducationCards"};l.__docgenInfo={description:"",methods:[],displayName:"StackedOptions"};const d=["Example","AttendanceStatus","EducationCards","StackedOptions"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <RadioButtonField name="delivery" label="Delivery" variant="segmented" options={[{
      label: "Standard",
      value: "standard"
    }, {
      label: "Express",
      value: "express"
    }]} />\r
        </div>;
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function AttendanceStatus() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <RadioButtonField name="attendance" label="Attendance" variant="status" size="small" options={[{
      label: "Present",
      value: "present",
      selectedColor: "var(--success)"
    }, {
      label: "Absent",
      value: "absent",
      selectedColor: "var(--danger)"
    }, {
      label: "Late",
      value: "late",
      selectedColor: "var(--warning)"
    }, {
      label: "Leave",
      value: "leave",
      selectedColor: "var(--info)"
    }]} />\r
        </div>;
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function EducationCards() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <RadioButtonField name="division" label="Division" variant="cards" options={[{
      label: "School",
      value: "school",
      subtitle: "Primary and secondary"
    }, {
      label: "Vocational",
      value: "vocational",
      subtitle: "Technical education"
    }, {
      label: "College",
      value: "college",
      subtitle: "Higher secondary"
    }]} />\r
        </div>;
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`function StackedOptions() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <RadioButtonField name="plan" label="Plan" variant="stacked" orientation="vertical" options={[{
      label: "Monthly",
      value: "month"
    }, {
      label: "Annual",
      value: "year"
    }, {
      label: "Lifetime · unavailable",
      value: "life",
      disabled: true
    }]} />\r
        </div>;
}`,...l.parameters?.docs?.source}}};export{n as AttendanceStatus,t as EducationCards,a as Example,l as StackedOptions,d as __namedExportsOrder,i as default};
