import{I as n,R as e}from"./iframe-DJBAGfvV.js";import"./preload-helper-PPVm8Dsz.js";const s="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" fill="#c0eee0"/><circle cx="115" cy="42" r="18" fill="#fdce6e"/><path d="M0 145L55 40L110 145Z" fill="#125751"/><path d="M40 145L116 75L160 145Z" fill="#359981"/></svg>'),i={title:"Components/Image",component:n,parameters:{layout:"padded"}};function r(){return e.createElement("div",{className:"mx-auto max-w-2xl py-8 text-foreground"},e.createElement(n,{src:s,alt:"Teal mountain illustration",shape:"rounded",thumb:"card"}))}function t(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("div",{className:"flex items-center gap-4"},["small","default","medium","large","exLarge"].map(a=>e.createElement(n,{key:a,src:s,alt:a+" avatar",avatar:a,shape:"circle"}))))}function m(){return e.createElement("div",{className:"mx-auto grid max-w-2xl gap-5 py-8 text-foreground"},e.createElement("div",{className:"flex flex-wrap gap-4"},["card","blog","gallery","product"].map(a=>e.createElement("figure",{key:a},e.createElement(n,{thumb:a,src:s,alt:"Mountain",shape:"rounded"}),e.createElement("figcaption",null,a)))))}r.__docgenInfo={description:"",methods:[],displayName:"Example"};t.__docgenInfo={description:"",methods:[],displayName:"AvatarSizes"};m.__docgenInfo={description:"",methods:[],displayName:"Thumbnails"};const c=["Example","AvatarSizes","Thumbnails"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`function Example() {
  return <div className="mx-auto max-w-2xl py-8 text-foreground">\r
            <Image src={image} alt="Teal mountain illustration" shape="rounded" thumb="card" />\r
        </div>;
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`function AvatarSizes() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <div className="flex items-center gap-4">\r
                {["small", "default", "medium", "large", "exLarge"].map(avatar => <Image key={avatar} src={image} alt={avatar + " avatar"} avatar={avatar} shape="circle" />)}\r
            </div>\r
        </div>;
}`,...t.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`function Thumbnails() {
  return <div className="mx-auto grid max-w-2xl gap-5 py-8 text-foreground">\r
            <div className="flex flex-wrap gap-4">\r
                {["card", "blog", "gallery", "product"].map(thumb => <figure key={thumb}><Image thumb={thumb} src={image} alt="Mountain" shape="rounded" /><figcaption>{thumb}</figcaption></figure>)}\r
            </div>\r
        </div>;
}`,...m.parameters?.docs?.source}}};export{t as AvatarSizes,r as Example,m as Thumbnails,c as __namedExportsOrder,i as default};
