import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {valid,newer} from './version.mjs'

const version=process.argv[2]||'next'
if(version!=='next'&&!valid(version)) throw Error('Expected next or X.Y.Z')
const prefix=process.env.DOC_PREFIX??''
if(!['','/mfront-docs'].includes(prefix)) throw Error('Invalid prefix')
const site=path.resolve(process.env.DOC_OUTPUT || 'site')
fs.mkdirSync(site,{recursive:true})
const versions=fs.readdirSync(site).filter(valid).sort(newer)
const previous=versions.at(-1)
if(!previous && version==='next') process.env.DOC_PREVIEW='1'
async function render(channel) {
  process.env.DOC_CHANNEL=channel
  process.env.DOC_BASE=prefix+'/'+channel+'/'
  const out=path.join(site,channel)
  const storybook=path.join(out,'storybook')
  if(fs.existsSync(storybook)) throw Error('Preserve the Storybook build before updating this channel')
  execFileSync(process.execPath,['--input-type=module','-e',"import { build } from 'vitepress'; await build('docs',{outDir:process.argv[1],emptyOutDir:true})",out],{stdio:'inherit'})
  execFileSync(process.execPath,['scripts/check.mjs',out,process.env.DOC_BASE],{stdio:'inherit'})
}
if(version!=='next'&&versions.includes(version)) throw Error('Release already exists: '+version)
await render(version)
if(version!=='next') versions.push(version)
if(!previous||(version!=='next'&&newer(version,previous)>0)) await render('latest')
const list=['latest',...(fs.existsSync(path.join(site,'next'))?['next']:[]),...versions.sort(newer).reverse()]
fs.writeFileSync(path.join(site,'versions.json'),JSON.stringify(list,null,2)+'\n')
fs.writeFileSync(path.join(site,'.nojekyll'),'')
fs.writeFileSync(path.join(site,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><title>MFront documentation</title><meta http-equiv="refresh" content="0;url=./latest/"><a href="./latest/">Open MFront documentation</a></html>')
fs.copyFileSync('cloudflare/wrangler.json',path.join(site,'wrangler.json'))
console.log('Published layout',list)
