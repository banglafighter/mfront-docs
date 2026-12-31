import{s as M,r as p,U as P,R as i,a as b}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";class O{allSpec=new Map;selectNameAndOptionKey=new Map;getSpecList(){return Array.from(this.allSpec.values())}text(e){return e.specType="text",e.groupType="text",e.type="text",this.allSpec.set(e.name,e),this}email(e){return e.specType="text",e.groupType="text",e.type="email",this.allSpec.set(e.name,e),this}time(e){return e.specType="text",e.groupType="text",e.type="time",this.allSpec.set(e.name,e),this}password(e){return e.specType="password",e.groupType="text",e.type="password",this.allSpec.set(e.name,e),this}textarea(e){return e.specType="textarea",e.groupType="textarea",this.allSpec.set(e.name,e),this}select(e){return e.specType="select",e.optionKey&&this.selectNameAndOptionKey.set(e.name,e.optionKey),this.allSpec.set(e.name,e),this}number(e){return e.specType="text",e.type="number",this.allSpec.set(e.name,e),this}file(e){return e.specType="file",e.type="file",this.allSpec.set(e.name,e),this}date(e){return e.specType="date",e.type="text",this.allSpec.set(e.name,e),this}checkbox(e){return e.specType="checkbox",e.type="checkbox",this.allSpec.set(e.name,e),this}radioButton(e){return e.specType="radioButton",e.type="text",this.allSpec.set(e.name,e),this}switch(e){return e.specType="checkbox",e.type="switch",this.allSpec.set(e.name,e),this}fieldBreak(e){return e.specType="break",this.allSpec.set(e.name,e),this}updateSpec(e){if(e&&this.allSpec.has(e.name)){const r={...this.allSpec.get(e.name),...e};this.allSpec.set(e.name,r)}}updateDefaultValue(e,l){const r=this.allSpec.get(e);if(r)this.allSpec.set(e,{...r,defaultValue:l});else return}getSpec(e){return this.allSpec.get(e)}setSelectOptions(e,l){const r=this.getSpec(e);r&&"options"in r&&(r.options=l,this.updateSpec(r))}setSelectOptionsByOptionKey(e){if(e)for(const[l,r]of this.selectNameAndOptionKey.entries())Object.hasOwn(e,r)&&this.setSelectOptions(l,e[r])}}function S(n){const e=M().component?.FieldGenerator;return e?p.createElement(e,n):P.notImplemented("FieldGenerator")}function E(){const n=p.useRef(new O),e=p.useRef(!1),l=p.useRef(new Map),r=p.useRef({}),[w,N]=p.useState(0),F=p.useRef({}),T=t=>(e.current||(e.current=!0,n.current=t(new O)),n.current),v=()=>n.current.getSpecList(),V=(t,a)=>{l.current.set(t,a)},C=t=>{l.current.delete(t)},h=(t,a,o=!0,c=!0)=>{if(!(o&&a===null)&&(n.current.updateDefaultValue(t,a),r.current[t]=a,c)){const s=l.current.get(t);s&&(s.value=a)}},B=(t,a)=>r.current[t]?r.current[t]:a,K=(t,a=!0,o=!0)=>{Object.entries(t).forEach(([c,s])=>{h(c,s,a,o)})},R=()=>r.current,k=t=>{let a=!0;t==null&&(t=!0);let o=R(),c=v();return c&&c.length!==0&&c.forEach(s=>{if(s.isHidden)return;let m=o[s.name];m!==void 0&&(s.defaultValue=m);let y=!1;(s.validator&&!s.validator.validate(s.name,m,o,s)||s.required&&(m==null||m===""))&&(a=!1,y=!0),t&&(s.isError=y,n.current.updateSpec(s))}),t&&u(),{isValid:a}},I=(t,a=!0)=>{Object.entries(t).forEach(([o,c])=>{let s=x(o);s&&n.current&&(s.errorText=c,s.isError=!0,n.current.updateSpec(s))}),a&&u()},A=(t,a,o=!0)=>{n.current&&n.current.setSelectOptions(t,a),o&&u()},G=(t,a=!0)=>{n.current&&n.current.setSelectOptionsByOptionKey(t),a&&u()},_=(t,a)=>{n.current&&(n.current.updateSpec(t),a&&u())},D=(t,a=!0)=>{for(const[o,c]of Object.entries(t)){const s=x(o);if(s){const m={...s,...c};n.current&&n.current.updateSpec(m)}}a&&u()},x=t=>{if(n.current)return n.current.getSpec(t)},L=t=>{t in r.current&&delete r.current[t]},j=()=>{for(const[t,a]of Object.entries(r.current))h(t,void 0,!0,!0);r.current={},u()},u=()=>{N(t=>t+1)};return{registerFields:T,fieldSpecList:v,registerRefs:V,unregisterRefs:C,setFieldValue:h,setFieldValues:K,getFieldValues:R,updateInputFieldSpec:_,reload:u,getSpec:x,setFieldErrors:I,validateRegisterFields:k,version:w,setSelectOptions:A,setSelectOptionsByOptionKey:G,getFieldValue:B,updateSpec:D,setSelectOptionCache:(t,a)=>{F.current[t]=a},getSelectOptionCache:t=>F.current[t]||[],removeValue:L,resetValue:j,focusField:(t,a)=>{l.current.get(t)?.focus(a)}}}const z={title:"Components/FieldGenerator",component:S,parameters:{layout:"padded"}};function d(){const n=E(),[e,l]=i.useState("");return n.registerFields(r=>r.text({name:"name",label:"Name"}).email({name:"email",label:"Email"})),i.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},i.createElement("form",{className:"grid gap-4",onSubmit:r=>{r.preventDefault(),l(JSON.stringify(n.getFieldValues()))}},i.createElement(S,{engine:n,cols:1,gap:3}),i.createElement(b,{type:"submit"},"Read values"),i.createElement("output",null,e)))}function g(){const n=E(),[e,l]=i.useState("");return n.registerFields(r=>r.text({name:"firstName",label:"First name",colSpan:6}).text({name:"lastName",label:"Last name",colSpan:6}).email({name:"email",label:"Email",colSpan:12}).password({name:"password",label:"Password",colSpan:12}).textarea({name:"address",label:"Address",colSpan:12})),i.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},i.createElement("form",{className:"grid gap-4",onSubmit:r=>{r.preventDefault(),l(n.getFieldValue("email")||"Enter an email")}},i.createElement(S,{engine:n,cols:12,gap:4}),i.createElement(b,{type:"submit"},"Check email"),i.createElement("output",null,e)))}function f(){const n=E(),[e,l]=i.useState("");return n.registerFields(r=>r.select({name:"course",label:"Course",labelKey:"name",valueKey:"id",options:[{id:1,name:"Art"},{id:2,name:"Music"}]}).number({name:"places",label:"Places",min:1}).date({name:"date",label:"Start date"}).switch({name:"reminders",label:"Send reminders"}).checkbox({name:"terms",label:"I agree to the terms"})),i.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},i.createElement(S,{engine:n,cols:1,gap:4}),i.createElement(b,{onClick:()=>l(JSON.stringify(n.getFieldValues()))},"Review choices"),i.createElement("output",null,e))}d.__docgenInfo={description:"",methods:[],displayName:"Example"};g.__docgenInfo={description:"",methods:[],displayName:"RegistrationForm"};f.__docgenInfo={description:"",methods:[],displayName:"EnrollmentChoices"};const Q=["Example","RegistrationForm","EnrollmentChoices"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`function Example() {
  const engine = useFieldEngine();
  const [result, setResult] = React.useState("");
  engine.registerFields(spec => spec.text({
    name: "name",
    label: "Name"
  }).email({
    name: "email",
    label: "Email"
  }));
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <form className="grid gap-4" onSubmit={event => {
      event.preventDefault();
      setResult(JSON.stringify(engine.getFieldValues()));
    }}>\r
                <FieldGenerator engine={engine} cols={1} gap={3} />\r
                <Button type="submit">Read values</Button>\r
                <output>{result}</output>\r
            </form>\r
        </div>;
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`function RegistrationForm() {
  const engine = useFieldEngine();
  const [result, setResult] = React.useState("");
  engine.registerFields(spec => spec.text({
    name: "firstName",
    label: "First name",
    colSpan: 6
  }).text({
    name: "lastName",
    label: "Last name",
    colSpan: 6
  }).email({
    name: "email",
    label: "Email",
    colSpan: 12
  }).password({
    name: "password",
    label: "Password",
    colSpan: 12
  }).textarea({
    name: "address",
    label: "Address",
    colSpan: 12
  }));
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <form className="grid gap-4" onSubmit={event => {
      event.preventDefault();
      setResult(engine.getFieldValue("email") || "Enter an email");
    }}>\r
                <FieldGenerator engine={engine} cols={12} gap={4} />\r
                <Button type="submit">Check email</Button>\r
                <output>{result}</output>\r
            </form>\r
        </div>;
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`function EnrollmentChoices() {
  const engine = useFieldEngine();
  const [result, setResult] = React.useState("");
  engine.registerFields(spec => spec.select({
    name: "course",
    label: "Course",
    labelKey: "name",
    valueKey: "id",
    options: [{
      id: 1,
      name: "Art"
    }, {
      id: 2,
      name: "Music"
    }]
  }).number({
    name: "places",
    label: "Places",
    min: 1
  }).date({
    name: "date",
    label: "Start date"
  }).switch({
    name: "reminders",
    label: "Send reminders"
  }).checkbox({
    name: "terms",
    label: "I agree to the terms"
  }));
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <FieldGenerator engine={engine} cols={1} gap={4} />\r
            <Button onClick={() => setResult(JSON.stringify(engine.getFieldValues()))}>Review choices</Button>\r
            <output>{result}</output>\r
        </div>;
}`,...f.parameters?.docs?.source}}};export{f as EnrollmentChoices,d as Example,g as RegistrationForm,Q as __namedExportsOrder,z as default};
