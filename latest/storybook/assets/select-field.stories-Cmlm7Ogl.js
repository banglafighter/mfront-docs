import{S as l,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const m={title:"Components/SelectField",component:l,parameters:{layout:"padded"}};function t(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(l,{name:"city",label:"City",labelKey:"name",valueKey:"id",options:[{id:"dac",name:"Dhaka"},{id:"syl",name:"Sylhet"}]}))}function a(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(l,{name:"subjects",label:"Subjects",multiple:!0,labelKey:"title",valueKey:"code",options:[{code:"art",title:"Art"},{code:"music",title:"Music"},{code:"math",title:"Math"}]}))}function n(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(l,{name:"team",label:"Team",labelKey:"name",valueKey:"id",showClear:!1,options:[{id:1,name:"Design",count:8},{id:2,name:"Research",count:3}],customOption:r=>e.createElement("span",null,r.name," · ",r.count," members")}))}function o(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(l,{name:"locations",label:"Locations",options:[],labelKey:"label",valueKey:"id",emptyOptionContent:"No locations available"}))}t.__docgenInfo={description:"",methods:[],displayName:"Example"};a.__docgenInfo={description:"",methods:[],displayName:"MultipleSelection"};n.__docgenInfo={description:"",methods:[],displayName:"CustomOptions"};o.__docgenInfo={description:"",methods:[],displayName:"EmptyOptions"};const c=["Example","MultipleSelection","CustomOptions","EmptyOptions"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <SelectField name="city" label="City" labelKey="name" valueKey="id" options={[{
      id: "dac",
      name: "Dhaka"
    }, {
      id: "syl",
      name: "Sylhet"
    }]} />\r
        </div>;
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function MultipleSelection() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <SelectField name="subjects" label="Subjects" multiple labelKey="title" valueKey="code" options={[{
      code: "art",
      title: "Art"
    }, {
      code: "music",
      title: "Music"
    }, {
      code: "math",
      title: "Math"
    }]} />\r
        </div>;
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function CustomOptions() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <SelectField name="team" label="Team" labelKey="name" valueKey="id" showClear={false} options={[{
      id: 1,
      name: "Design",
      count: 8
    }, {
      id: 2,
      name: "Research",
      count: 3
    }]} customOption={team => <span>{team.name} · {team.count} members</span>} />\r
        </div>;
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function EmptyOptions() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <SelectField name="locations" label="Locations" options={[]} labelKey="label" valueKey="id" emptyOptionContent="No locations available" />\r
        </div>;
}`,...o.parameters?.docs?.source}}};export{n as CustomOptions,o as EmptyOptions,t as Example,a as MultipleSelection,c as __namedExportsOrder,m as default};
