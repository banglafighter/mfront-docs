import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import asciidoctor from '@asciidoctor/core'
import ts from 'typescript'

const root = path.resolve(process.env.MFRONT_SOURCES || '..')
if(!process.env.MFRONT_SOURCES && !fs.existsSync(path.join(root,'mfront/src/index.ts'))){
  console.log('Using committed documentation snapshot')
  process.exit(0)
}
const out = 'docs/reference'
const adoc = asciidoctor()
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r','')
fs.mkdirSync(out, {recursive:true})
const sources = {}
const packages = ['mfront','mfront-core','mfront-config','mfront-runtime','mfront-ui','mfront-cli']
for (const name of packages) {
  const dir = path.join(root,name)
  sources[name] = execFileSync('git',['rev-parse','HEAD'],{cwd:dir,encoding:'utf8'}).trim()
}
const save = (key,data) => fs.writeFileSync(out+'/'+key+'.md',data.replaceAll('V2 has no', 'MFront has no').replaceAll('SEMS','earlier MFront').replace(/\n{3,}/g,'\n\n').trim()+'\n')
const fence = (code,lang='ts') => '\n\n```'+lang+'\n'+(code.startsWith('publicEnvKeys:')?'const settings = { '+code.trim()+' }':code.trimEnd())+'\n```\n\n'
const link = (name,file) => 'https://github.com/banglafighter/'+name+'/blob/'+sources[name]+'/'+file

for(const name of ['mfront','mfront-core','mfront-config']){
  const dir = path.join(root,name,'docs')
  for(const file of fs.readdirSync(dir).sort()){
    if(!/^[a-z-]+\.adoc$/.test(file)||['index.adoc','contributing.adoc'].includes(file)) continue
    let input = read(path.join(dir,file)).replace(/^\[\[.*?\]\]\n/,'')
    input=input.replace(/^include::([^[]+)\[tag=([\w-]+)\]$/gm,(_,src,tag)=>{
      const target=path.resolve(dir,src)
      if(!target.startsWith(path.dirname(dir)+path.sep)) throw Error(src)
      const text=read(target)
      const start=text.indexOf('// tag::'+tag+'[]')
      const end=text.indexOf('// end::'+tag+'[]')
      if(start<0||end<=start) throw Error('Missing example '+tag)
      return text.slice(text.indexOf('\n',start)+1,end).trim()
    })
    if(input.includes('include::')) throw Error('Unresolved include '+file)
    let md=''
    const parts=input.split(/^(=+ .+|\[source,[^\]]+\]\n----\n[\s\S]*?\n----)$/gm)
    for(const piece of parts){
      if(!piece.trim()) continue
      if(piece.startsWith('=')) md+='\n'+piece.replace(/^=+/,s=>'#'.repeat(s.length))+'\n\n'
      else if(piece.startsWith('[source,')) md+=fence(piece.split('\n').slice(2,-1).join('\n'),piece.match(/source,([^\]]+)/)[1])
      else md+='<div v-pre>\n'+adoc.convert(piece.trim(),{safe:'secure',attributes:{showtitle:true}})+'\n</div>\n\n'
    }
    save(file.slice(0,-5),md+'[Guide source]('+link(name,'docs/'+file)+')')
  }
}
save('ui',read(path.join(root,'mfront-ui/README.md')))
const api=['# Public API','Use `mfront` for application code and `mfront-ui` for layouts and presentation. Follow a symbol to its source at the revision used for this guide.']
const seen=new Set()
function scan(name,file){
 const id=name+file
 if(seen.has(id))return
 seen.add(id)
 const source=ts.createSourceFile(file,read(path.join(root,name,file)),ts.ScriptTarget.Latest,true)
 if(source.parseDiagnostics.length)throw Error(file)
 const entries=[]
 for(const node of source.statements){
   if(ts.isExportDeclaration(node)){
     if(!node.exportClause && node.moduleSpecifier?.text.startsWith('.'))scan(name,path.posix.join(path.posix.dirname(file),node.moduleSpecifier.text))
     for(const e of node.exportClause?.elements??[])entries.push([e.name.text,node.isTypeOnly||e.isTypeOnly?'type':'value',e])
   }else if(node.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword)){
     const kind=ts.isInterfaceDeclaration(node)||ts.isTypeAliasDeclaration(node)?'type':'value'
     for(const e of node.declarationList?.declarations??[node])if(e.name)entries.push([e.name.getText(source),kind,e])
   }
 }
 if(!entries.length)return
 const group=file.split('/').pop().replace('.ts','')
 api.push('## '+name+' · '+group,'| Export | Import |\n|---|---|\n'+entries.map(([key,type,node])=>'| [`'+key+'`]('+link(name,file)+'#L'+(source.getLineAndCharacterOfPosition(node.getStart(source)).line+1)+') | '+type+' |').join('\n'))
}
for(const name of ['mfront','mfront-ui','mfront-config','mfront-core'])scan(name,'src/index.ts')
scan('mfront-config','src/vite.ts')
save('api',api.join('\n\n'))
save('sources','# Source revisions\n\nEach link opens the exact library revision used for this build.\n\n'+Object.entries(sources).map(([n,h])=>'- ['+n+' · `'+h.slice(0,10)+'`](https://github.com/banglafighter/'+n+'/tree/'+h+')').join('\n'))
console.log('Generated reference for',packages.length,'packages')
