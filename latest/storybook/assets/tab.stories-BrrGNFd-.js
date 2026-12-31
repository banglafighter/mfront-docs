import{s,r as c,U as d,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function o(i){const l=s().component?.Tab;return l?c.createElement(l,i):d.notImplemented("Tab")}const b={title:"Components/Tab",component:o,parameters:{layout:"padded"}};function t(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(o,{defaultTabId:"details",items:[{tabId:"details",labelContent:"Details",component:"Order #1024"},{tabId:"delivery",labelContent:"Delivery",component:"Delivery in two days."}]}))}function n(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(o,{orientation:"horizontal",selectType:"line",defaultTabId:"reports",items:[{tabId:"overview",labelContent:"Overview",component:"128 active learners"},{tabId:"analytics",labelContent:"Analytics",component:"Attendance grew by 4%."},{tabId:"reports",labelContent:"Reports",component:"Three reports are ready."}]}))}function a(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(o,{orientation:"vertical",selectType:"line",defaultTabId:"reports",items:[{tabId:"overview",labelContent:"Overview",component:"128 active learners"},{tabId:"analytics",labelContent:"Analytics",component:"Attendance grew by 4%."},{tabId:"reports",labelContent:"Reports",component:"Three reports are ready."}]}))}function r(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(o,{orientation:"vertical",selectType:"default",defaultTabId:"reports",items:[{tabId:"overview",labelContent:"Overview",component:"128 active learners"},{tabId:"analytics",labelContent:"Analytics",component:"Attendance grew by 4%."},{tabId:"reports",labelContent:"Reports",component:"Three reports are ready."}]}))}t.__docgenInfo={description:"",methods:[],displayName:"Example"};n.__docgenInfo={description:"",methods:[],displayName:"HorizontalLine"};a.__docgenInfo={description:"",methods:[],displayName:"VerticalLine"};r.__docgenInfo={description:"",methods:[],displayName:"VerticalDefault"};const u=["Example","HorizontalLine","VerticalLine","VerticalDefault"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <Tab defaultTabId="details" items={[{
      tabId: "details",
      labelContent: "Details",
      component: "Order #1024"
    }, {
      tabId: "delivery",
      labelContent: "Delivery",
      component: "Delivery in two days."
    }]} />\r
        </div>;
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function HorizontalLine() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Tab orientation="horizontal" selectType="line" defaultTabId="reports" items={[{
      tabId: "overview",
      labelContent: "Overview",
      component: "128 active learners"
    }, {
      tabId: "analytics",
      labelContent: "Analytics",
      component: "Attendance grew by 4%."
    }, {
      tabId: "reports",
      labelContent: "Reports",
      component: "Three reports are ready."
    }]} />\r
        </div>;
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function VerticalLine() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Tab orientation="vertical" selectType="line" defaultTabId="reports" items={[{
      tabId: "overview",
      labelContent: "Overview",
      component: "128 active learners"
    }, {
      tabId: "analytics",
      labelContent: "Analytics",
      component: "Attendance grew by 4%."
    }, {
      tabId: "reports",
      labelContent: "Reports",
      component: "Three reports are ready."
    }]} />\r
        </div>;
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function VerticalDefault() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Tab orientation="vertical" selectType="default" defaultTabId="reports" items={[{
      tabId: "overview",
      labelContent: "Overview",
      component: "128 active learners"
    }, {
      tabId: "analytics",
      labelContent: "Analytics",
      component: "Attendance grew by 4%."
    }, {
      tabId: "reports",
      labelContent: "Reports",
      component: "Three reports are ready."
    }]} />\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{t as Example,n as HorizontalLine,r as VerticalDefault,a as VerticalLine,u as __namedExportsOrder,b as default};
