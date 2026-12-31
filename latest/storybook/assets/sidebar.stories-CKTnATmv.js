import{s as i,r as l,U as s,R as n}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function d(t){const e=i().component?.SidebarContent;return e?l.createElement(e,t):s.notImplemented("SidebarContent")}function c(t){const e=i().component?.SidebarProvider;return e?l.createElement(e,t):s.notImplemented("SidebarProvider")}function m(t){const e=i().component?.SidebarToggler;return e?l.createElement(e,t):s.notImplemented("SidebarToggler")}function u(t){const e=i().component?.Sidebar;return e?l.createElement(e,t):s.notImplemented("Sidebar")}const S={title:"Components/Sidebar",component:c,parameters:{layout:"fullscreen"}};function r(){const[t,e]=n.useState("Overview");return n.createElement(c,{stateStoreName:"example-course-sidebar"},n.createElement(u,{header:n.createElement("strong",null,"Courses"),menu:[{single:[{menuContent:"Overview",action:()=>e("Overview")},{menuContent:"Schedule",action:()=>e("Schedule")}]}]}),n.createElement(d,{className:"p-6"},n.createElement(m,{"aria-label":"Toggle sidebar"}),n.createElement("h2",null,t)))}function a(){const[t,e]=n.useState("Profile");return n.createElement(c,{stateStoreName:"preview-RightSide"},n.createElement(u,{side:"right",variant:"floating",header:n.createElement("strong",null,"Workspace"),menu:[{grouped:{labelContent:"Account",items:[{menuContent:"Profile",action:()=>e("Profile")},{menuContent:"Billing",action:()=>e("Billing")}]}},{single:[{menuContent:"Help",action:()=>e("Help")}]}]}),n.createElement(d,{className:"p-6"},n.createElement(m,{"aria-label":"Toggle sidebar"}),n.createElement("h2",null,t)))}function o(){const[t,e]=n.useState("Profile");return n.createElement(c,{stateStoreName:"preview-GroupedMenu"},n.createElement(u,{side:"left",variant:"inset",header:n.createElement("strong",null,"Workspace"),menu:[{grouped:{labelContent:"Account",items:[{menuContent:"Profile",action:()=>e("Profile")},{menuContent:"Billing",action:()=>e("Billing")}]}},{single:[{menuContent:"Help",action:()=>e("Help")}]}]}),n.createElement(d,{className:"p-6"},n.createElement(m,{"aria-label":"Toggle sidebar"}),n.createElement("h2",null,t)))}r.__docgenInfo={description:"",methods:[],displayName:"Example"};a.__docgenInfo={description:"",methods:[],displayName:"RightSide"};o.__docgenInfo={description:"",methods:[],displayName:"GroupedMenu"};const b=["Example","RightSide","GroupedMenu"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function Example() {
  const [page, setPage] = React.useState("Overview");
  return <SidebarProvider stateStoreName="example-course-sidebar">\r
            <Sidebar header={<strong>Courses</strong>} menu={[{
      single: [{
        menuContent: "Overview",
        action: () => setPage("Overview")
      }, {
        menuContent: "Schedule",
        action: () => setPage("Schedule")
      }]
    }]} />\r
            <SidebarContent className="p-6">\r
                <SidebarToggler aria-label="Toggle sidebar" />\r
                <h2>{page}</h2>\r
            </SidebarContent>\r
        </SidebarProvider>;
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function RightSide() {
  const [page, setPage] = React.useState("Profile");
  return <SidebarProvider stateStoreName="preview-RightSide">\r
            <Sidebar side="right" variant="floating" header={<strong>Workspace</strong>} menu={[{
      grouped: {
        labelContent: "Account",
        items: [{
          menuContent: "Profile",
          action: () => setPage("Profile")
        }, {
          menuContent: "Billing",
          action: () => setPage("Billing")
        }]
      }
    }, {
      single: [{
        menuContent: "Help",
        action: () => setPage("Help")
      }]
    }]} />\r
            <SidebarContent className="p-6">\r
                <SidebarToggler aria-label="Toggle sidebar" />\r
                <h2>{page}</h2>\r
            </SidebarContent>\r
        </SidebarProvider>;
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function GroupedMenu() {
  const [page, setPage] = React.useState("Profile");
  return <SidebarProvider stateStoreName="preview-GroupedMenu">\r
            <Sidebar side="left" variant="inset" header={<strong>Workspace</strong>} menu={[{
      grouped: {
        labelContent: "Account",
        items: [{
          menuContent: "Profile",
          action: () => setPage("Profile")
        }, {
          menuContent: "Billing",
          action: () => setPage("Billing")
        }]
      }
    }, {
      single: [{
        menuContent: "Help",
        action: () => setPage("Help")
      }]
    }]} />\r
            <SidebarContent className="p-6">\r
                <SidebarToggler aria-label="Toggle sidebar" />\r
                <h2>{page}</h2>\r
            </SidebarContent>\r
        </SidebarProvider>;
}`,...o.parameters?.docs?.source}}};export{r as Example,o as GroupedMenu,a as RightSide,b as __namedExportsOrder,S as default};
