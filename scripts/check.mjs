import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import ts from 'typescript'
import {valid,newer} from './version.mjs'
assert.ok(newer('2.10.0','2.9.9')>0 && newer('1.9.9','2.0.0')<0)
assert.ok(!valid('../latest')&&!valid('2.0.0-alpha')&&!valid('02.0.0'))
const out=process.argv[2]||'docs/.vitepress/dist'
const base=process.argv[3]||'/'
let pages=0, examples=0
for(const file of fs.readdirSync('docs',{recursive:true}).filter(f=>f.endsWith('.md')&&!f.startsWith('.'))){
 const md=fs.readFileSync(path.join('docs',file),'utf8')
 assert.ok(!/include::|[A-Z]:\\\\|file:\/\//.test(md),file)
 for(const [,lang,code] of md.matchAll(/^```(typescript|ts|tsx)\n([\s\S]*?)\n```/gm)){
   const src=ts.createSourceFile('example.'+(lang==='tsx'?'tsx':'ts'),code,ts.ScriptTarget.Latest,true)
   assert.equal(src.parseDiagnostics.length,0,file+' '+src.parseDiagnostics[0]?.messageText)
   examples++
 }
 const html=fs.readFileSync(path.join(out,file.replace(/\.md$/,'.html')),'utf8')
 for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)){
   if(url.startsWith('//')) continue
   const pathname=url.split(/[?#]/)[0]
   assert.ok(pathname.startsWith(base),file+' '+url)
   const target=path.join(out,decodeURIComponent(pathname.slice(base.length)))
   assert.ok(fs.existsSync(target)||fs.existsSync(target+'.html'),file+' '+url)
 }
 pages++
}
assert.ok(pages>=25&&examples>=20)
console.log(pages,'pages,',examples,'TypeScript examples parsed, internal paths verified')
