import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mfront-doc-check-'))
const publish=version=>execFileSync(process.execPath,['scripts/publish.mjs',version],{
  env:{...process.env,DOC_PREFIX:'',DOC_OUTPUT:dir},stdio:'pipe'
})
const digest=channel=>createHash('sha256').update(fs.readFileSync(path.join(dir,channel,'index.html'))).digest('hex')
try {
  publish('2.1.0')
  const latest=digest('latest')
  const release=digest('2.1.0')
  publish('1.0.0')
  publish('next')
  assert.equal(digest('latest'),latest)
  assert.equal(digest('2.1.0'),release)
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir,'versions.json'))),['latest','next','2.1.0','1.0.0'])
  assert.throws(()=>publish('2.1.0'),/Release already exists/)
  console.log('Release paths, ordering, immutable snapshots and preview isolation passed')
} finally {
  fs.rmSync(dir,{recursive:true,force:true})
}
