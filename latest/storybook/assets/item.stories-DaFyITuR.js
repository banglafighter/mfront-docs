import{s as n,r as a,U as m,R as e,B as x,I as E}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";function d(r){const t=n().component?.Item;return t?a.createElement(t,r):m.notImplemented("Item")}function u(r){const t=n().component?.ItemBody;return t?a.createElement(t,r):m.notImplemented("ItemBody")}function p(r){const t=n().component?.ItemTitle;return t?a.createElement(t,r):m.notImplemented("ItemTitle")}function I(r){const t=n().component?.ItemSubTitle;return t?a.createElement(t,r):m.notImplemented("ItemSubTitle")}function f(r){const t=n().component?.ItemAction;return t?a.createElement(t,r):m.notImplemented("ItemAction")}function g(r){const t=n().component?.ItemMedia;return t?a.createElement(t,r):m.notImplemented("ItemMedia")}const T={title:"Components/Item",component:d,parameters:{layout:"padded"}};function i(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(d,null,e.createElement(g,null,"01"),e.createElement(u,null,e.createElement(p,null,"Quarterly report"),e.createElement(I,null,"Updated today")),e.createElement(f,null,e.createElement(x,{variant:"success"},"Ready"))))}function l(){return e.createElement(e.Fragment,null,"Test")}function o(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement(d,{variant:"outline",size:"sm"},e.createElement(g,{variant:"icon"},e.createElement("span",{"aria-hidden":"true"},"✓")),e.createElement(u,null,e.createElement(p,null,"Profile verified"),e.createElement(I,null,"All checks are complete.")),e.createElement(f,null,e.createElement(x,{variant:"success"},"Verified"))))}function c(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},["Lesson plan","Reading list"].map((r,t)=>e.createElement(d,{key:r,variant:t?"muted":"outline"},e.createElement(g,null,"PDF"),e.createElement(u,null,e.createElement(p,null,r),e.createElement(I,null,t+2," pages")),e.createElement(f,null,e.createElement(x,{variant:"secondary"},"View only")))))}function s(){const r="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#ccebe6"/><circle cx="40" cy="34" r="24" fill="#29364b"/><circle cx="40" cy="36" r="17" fill="#d99e77"/><path d="M21 34Q40 30 43 18L59 34Q58 10 40 12T21 34" fill="#29364b"/><path d="M10 80Q13 54 40 54T70 80" fill="#14786e"/></svg>');return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},["default","sm"].map(t=>e.createElement(d,{key:t,variant:"outline",size:t},e.createElement(g,{variant:"image"},e.createElement(E,{avatar:"medium",src:r,alt:"Profile",fallback:"AR"})),e.createElement(u,null,e.createElement(p,null,"Amina Rahman"),e.createElement(I,null,"Software Engineer")),e.createElement(f,null,e.createElement("span",{"aria-hidden":"true"},"›")))))}i.__docgenInfo={description:"",methods:[],displayName:"Example"};l.__docgenInfo={description:"",methods:[],displayName:"OtherExample"};o.__docgenInfo={description:"",methods:[],displayName:"VerifiedProfile"};c.__docgenInfo={description:"",methods:[],displayName:"FileList"};s.__docgenInfo={description:"",methods:[],displayName:"ProfileImage"};const h=["Example","OtherExample","VerifiedProfile","FileList","ProfileImage"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <Item>\r
                <ItemMedia>01</ItemMedia>\r
                <ItemBody>\r
                    <ItemTitle>Quarterly report</ItemTitle>\r
                    <ItemSubTitle>Updated today</ItemSubTitle>\r
                </ItemBody>\r
                <ItemAction>\r
                    <Badge variant="success">Ready</Badge>\r
                </ItemAction>\r
            </Item>\r
        </div>;
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`function OtherExample() {
  return <>\r
        Test\r
        </>;
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`function VerifiedProfile() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <Item variant="outline" size="sm">\r
                <ItemMedia variant="icon"><span aria-hidden="true">✓</span></ItemMedia>\r
                <ItemBody><ItemTitle>Profile verified</ItemTitle><ItemSubTitle>All checks are complete.</ItemSubTitle></ItemBody>\r
                <ItemAction><Badge variant="success">Verified</Badge></ItemAction>\r
            </Item>\r
        </div>;
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`function FileList() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            {["Lesson plan", "Reading list"].map((name, index) => <Item key={name} variant={index ? "muted" : "outline"}>\r
                    <ItemMedia>PDF</ItemMedia>\r
                    <ItemBody><ItemTitle>{name}</ItemTitle><ItemSubTitle>{index + 2} pages</ItemSubTitle></ItemBody>\r
                    <ItemAction><Badge variant="secondary">View only</Badge></ItemAction>\r
                </Item>)}\r
        </div>;
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`function ProfileImage() {
  const avatar = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">' + '<rect width="80" height="80" fill="#ccebe6"/><circle cx="40" cy="34" r="24" fill="#29364b"/>' + '<circle cx="40" cy="36" r="17" fill="#d99e77"/><path d="M21 34Q40 30 43 18L59 34Q58 10 40 12T21 34" fill="#29364b"/>' + '<path d="M10 80Q13 54 40 54T70 80" fill="#14786e"/></svg>');
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            {["default", "sm"].map(size => <Item key={size} variant="outline" size={size}>\r
                    <ItemMedia variant="image">\r
                        <Image avatar="medium" src={avatar} alt="Profile" fallback="AR" />\r
                    </ItemMedia>\r
                    <ItemBody>\r
                        <ItemTitle>Amina Rahman</ItemTitle>\r
                        <ItemSubTitle>Software Engineer</ItemSubTitle>\r
                    </ItemBody>\r
                    <ItemAction><span aria-hidden="true">&rsaquo;</span></ItemAction>\r
                </Item>)}\r
        </div>;
}`,...s.parameters?.docs?.source}}};export{i as Example,c as FileList,l as OtherExample,s as ProfileImage,o as VerifiedProfile,h as __namedExportsOrder,T as default};
