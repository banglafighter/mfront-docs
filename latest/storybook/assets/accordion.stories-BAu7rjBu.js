import{s as d,r as i,U as s,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function a(c){const r=d().component?.Accordion;return r?i.createElement(r,c):s.notImplemented("Accordion")}const p={title:"Components/Accordion",component:a,parameters:{layout:"padded"}};function o(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(a,{defaultAccordionId:"hours",items:[{accordionId:"hours",labelContent:"Opening hours",component:"Monday to Friday, 9 am to 5 pm."},{accordionId:"visit",labelContent:"Plan a visit",component:"Please book a time in advance."}]}))}function n(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{selectType:"multiple",items:[{accordionId:"course",labelContent:"Course",component:"Introduction to design"},{accordionId:"tutor",labelContent:"Tutor",component:"Studio team"},{accordionId:"credit",labelContent:"Credit",component:"Three hours"}]}))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(a,{items:[{accordionId:"one",labelContent:"Lesson one",component:"Available today"},{accordionId:"two",labelContent:"Lesson two · locked",component:"Next week",isDisabled:!0}]}))}o.__docgenInfo={description:"",methods:[],displayName:"Example"};n.__docgenInfo={description:"",methods:[],displayName:"MultipleOpen"};t.__docgenInfo={description:"",methods:[],displayName:"DisabledPanel"};const u=["Example","MultipleOpen","DisabledPanel"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <Accordion defaultAccordionId="hours" items={[{
      accordionId: "hours",
      labelContent: "Opening hours",
      component: "Monday to Friday, 9 am to 5 pm."
    }, {
      accordionId: "visit",
      labelContent: "Plan a visit",
      component: "Please book a time in advance."
    }]} />\r
        </div>;
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function MultipleOpen() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Accordion selectType="multiple" items={[{
      accordionId: "course",
      labelContent: "Course",
      component: "Introduction to design"
    }, {
      accordionId: "tutor",
      labelContent: "Tutor",
      component: "Studio team"
    }, {
      accordionId: "credit",
      labelContent: "Credit",
      component: "Three hours"
    }]} />\r
        </div>;
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function DisabledPanel() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Accordion items={[{
      accordionId: "one",
      labelContent: "Lesson one",
      component: "Available today"
    }, {
      accordionId: "two",
      labelContent: "Lesson two · locked",
      component: "Next week",
      isDisabled: true
    }]} />\r
        </div>;
}`,...t.parameters?.docs?.source}}};export{t as DisabledPanel,o as Example,n as MultipleOpen,u as __namedExportsOrder,p as default};
