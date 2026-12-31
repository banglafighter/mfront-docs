import{s as i,r as l,U as p,R as e,a as d}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function m(t){const a=i().component?.Camera;return a?l.createElement(a,t):p.notImplemented("Camera")}const C={title:"Components/Camera",component:m,parameters:{layout:"padded"}};function o(){const[t,a]=e.useState(!1),[r,u]=e.useState("");return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement("div",null,e.createElement(d,{onClick:()=>a(!t)},t?"Close camera":"Open camera"),t&&e.createElement(m,{autoStart:!0,onCancel:()=>a(!1),onCapture:c=>{u(c.name),a(!1)}}),e.createElement("output",null,r)))}function n(){const[t,a]=e.useState("");return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(m,{autoStart:!1,title:"Profile photo",mirrorPreview:!1,onCapture:r=>a(r.name)}),e.createElement("output",null,t))}function s(){const[t,a]=e.useState(0);return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(m,{autoStart:!1,showHeader:!1,showInstructions:!1,showPhotoInformation:!1,fileName:"portrait.jpg",quality:.85,onCapture:r=>a(r.size)}),e.createElement("output",null,t?t+" bytes":"Start the camera to take a photo."))}o.__docgenInfo={description:"",methods:[],displayName:"Example"};n.__docgenInfo={description:"",methods:[],displayName:"ManualStart"};s.__docgenInfo={description:"",methods:[],displayName:"CompactCapture"};const S=["Example","ManualStart","CompactCapture"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function Example() {
  const [active, setActive] = React.useState(false);
  const [fileName, setFileName] = React.useState("");
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <div>\r
                <Button onClick={() => setActive(!active)}>{active ? "Close camera" : "Open camera"}</Button>\r
                {active && <Camera autoStart onCancel={() => setActive(false)} onCapture={file => {
        setFileName(file.name);
        setActive(false);
      }} />}\r
                <output>{fileName}</output>\r
            </div>\r
        </div>;
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`function ManualStart() {
  const [name, setName] = React.useState("");
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Camera autoStart={false} title="Profile photo" mirrorPreview={false} onCapture={file => setName(file.name)} />\r
            <output>{name}</output>\r
        </div>;
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`function CompactCapture() {
  const [size, setSize] = React.useState(0);
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Camera autoStart={false} showHeader={false} showInstructions={false} showPhotoInformation={false} fileName="portrait.jpg" quality={0.85} onCapture={file => setSize(file.size)} />\r
            <output>{size ? size + " bytes" : "Start the camera to take a photo."}</output>\r
        </div>;
}`,...s.parameters?.docs?.source}}};export{s as CompactCapture,o as Example,n as ManualStart,S as __namedExportsOrder,C as default};
