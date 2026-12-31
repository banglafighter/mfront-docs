import{p as i,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const s={title:"Components/FileField",component:i,parameters:{layout:"padded"}};function t(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(i,{name:"attachment",label:"Attachment",maxSize:5242880,maxFiles:1}))}function a(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(i,{name:"documents",label:"Supporting documents",multiple:!0,maxFiles:3,hintsText:"Choose up to three files. Files stay in this preview."}))}function r(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(i,{name:"portrait",label:"Profile photo",mimeType:"image/",acceptFileExtensions:["png","jpeg"],maxSize:2097152,hintsText:"PNG or JPEG, up to 2 MB"}))}t.__docgenInfo={description:"",methods:[],displayName:"Example"};a.__docgenInfo={description:"",methods:[],displayName:"MultipleFiles"};r.__docgenInfo={description:"",methods:[],displayName:"ImageOnly"};const l=["Example","MultipleFiles","ImageOnly"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <FileField name="attachment" label="Attachment" maxSize={5242880} maxFiles={1} />\r
        </div>;
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`function MultipleFiles() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <FileField name="documents" label="Supporting documents" multiple maxFiles={3} hintsText="Choose up to three files. Files stay in this preview." />\r
        </div>;
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function ImageOnly() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <FileField name="portrait" label="Profile photo" mimeType="image/" acceptFileExtensions={["png", "jpeg"]} maxSize={2097152} hintsText="PNG or JPEG, up to 2 MB" />\r
        </div>;
}`,...r.parameters?.docs?.source}}};export{t as Example,r as ImageOnly,a as MultipleFiles,l as __namedExportsOrder,s as default};
