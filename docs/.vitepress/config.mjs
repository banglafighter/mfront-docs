import { defineConfig } from 'vitepress'
const group=(text,items)=>({text,items:Object.entries(items).map(([link,text])=>({text,link:'/'+link}))})
const channel=process.env.DOC_CHANNEL||'next'
const base=process.env.DOC_BASE||'/'
export default defineConfig({
 title:'MFront',description:'Develop web applications with MFront',base,
 head:[['meta',{name:'theme-color',content:'#006d60'}]],
 themeConfig:{
  siteTitle:'MFront / Docs',search:{provider:'local'},
  nav:[{text:'Guide',link:'/start'},{text:'API',link:'/reference/api'},{text:channel==='next'?'Next':channel==='latest'&&process.env.DOC_PREVIEW?'Latest · Preview':channel,link:'/versions'}],
  socialLinks:[{icon:'github',link:'https://github.com/banglafighter/mfront-docs'}],
  outline:{level:[2,3]},
  sidebar:[
    group('Get started',{start:'Run the starter',workspace:'Workspace & Vite',cli:'CLI & manifests',architecture:'Package map'}),
    group('Application',{'reference/application-config':'Configuration','reference/environment':'Environment','reference/application-adapter':'Adapters & view cleanup','reference/application-services':'Context & storage',routing:'Routing & layouts','reference/localization':'Localization','reference/store':'Shared state'}),
    group('HTTP',{'reference/http-client':'Requests & downloads','reference/http':'Backend contracts','reference/axios-transport':'Axios transport'}),
    group('UI & utilities',{'reference/ui':'UI adapter & titles','reference/ui-types':'UI types','reference/common-types':'Scalar values','reference/string-util':'String utilities','reference/object-util':'Object utilities','reference/exceptions':'Exceptions'}),
    group('Libraries',{'reference/mfront-config':'mfront-config','cli#mfcli-create':'mfcli create'}),
    group('Reference',{'reference/api':'Export index',migration:'Migration guide',versions:'Versions','reference/sources':'Source revisions'})
  ]
 }
})
