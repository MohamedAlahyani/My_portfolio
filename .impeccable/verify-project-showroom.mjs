import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const base = 'http://127.0.0.1:3000'
const slugs=['latelier-groupe','luxurysmile','wafaebio-shop','ordervia','mizaniati','daybridge','raconnect','suricata']
const home=await fetch(base).then(async response=>{assert.equal(response.status,200);return response.text()})
assert.ok(home.includes('Built around real needs.'))
assert.ok(home.includes('work-showroom'))
assert.ok(!home.includes('class="work-grid"'))
assert.ok(home.includes('atelier-public-website.webp'))
for(const slug of slugs){
 const response=await fetch(`${base}/projects/${slug}`)
 assert.equal(response.status,200,slug)
 const html=await response.text()
 for(const id of ['case-content','product','engineering','contributions'])assert.ok(html.includes(`id="${id}"`),`${slug}: ${id}`)
 assert.ok(!html.includes('case-cover'),`${slug}: old cover removed`)
 assert.ok(html.includes('Let’s work together')||html.includes('Let&#x27;s work together')||html.includes('work together'),`${slug}: contact action`)
 console.log(`PASS /projects/${slug}`)
}
const invalid=await fetch(`${base}/projects/invalid-project`)
assert.equal(invalid.status,404)
const sources=await Promise.all(['components/project-technologies.tsx','lib/project-presentation.ts'].map(p=>readFile(p,'utf8')))
const logoNames=[...sources[0].matchAll(/logo: "([^"]+)"/g)].map(match=>match[1])
const media=[...sources[1].matchAll(/src: "([^"]+)"/g)].map(match=>match[1])
for(const path of [...new Set(logoNames.map(name=>`/icons/technologies/${name}.svg`).concat(media))]){
 const response=await fetch(base+path)
 assert.equal(response.status,200,path)
}
console.log('PASS homepage, 8 case studies, unknown-project 404, all project media and technology marks')
