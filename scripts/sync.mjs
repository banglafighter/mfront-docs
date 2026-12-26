import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
const dir='.sources'
fs.mkdirSync(dir,{recursive:true})
for(const name of ['mfront','mfront-core','mfront-config','mfront-runtime','mfront-ui','mfront-cli']){
 const folder=dir+'/'+name
 if(fs.existsSync(folder)) throw Error('Expected fresh source directory: '+folder)
 execFileSync('git',['clone','--depth','1','--branch','v2-engine','https://github.com/banglafighter/'+name+'.git',folder],{stdio:'inherit'})
}
process.env.MFRONT_SOURCES=dir
await import('./generate.mjs')
