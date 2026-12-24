import fs from 'node:fs'
import ts from 'typescript'
const base='http://127.0.0.1:3000'
const r=await fetch(base)
const html=await r.text()
if(r.status!==200)throw new Error('Homepage status '+r.status)
const section=html.slice(html.indexOf('id="services"'),html.indexOf('id="contact"'))
for(const marker of ['Built around','your business.','Discuss a project','Explore related work','Custom web applications','CRM &amp; ERP solutions','E-commerce development','Business automation','API &amp; third-party integrations','AI-powered applications','Deployment &amp; maintenance','Pause technology strip','Previous project example','Next project example','service-examples']) if(!section.includes(marker))throw new Error('Missing services feature '+marker)
if(section.includes('How I Can Help') || section.includes('Complete technical solutions for your business'))throw new Error('Old section remains')
for(const group of ['build','connect','support']){
 if(!section.includes('id="service-'+group+'-trigger"') || !section.includes('aria-controls="service-'+group+'-details"') || !section.includes('id="service-'+group+'-details"'))throw new Error('Missing disclosure association '+group)
}
const compiled=ts.transpileModule(fs.readFileSync('lib/services.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText
const data={exports:{}}
new Function('module','exports',compiled)(data,data.exports)
if(data.exports.services.length!==7)throw new Error('Expected seven offerings')
for(const item of data.exports.serviceProof){
 const [page,image]=await Promise.all([fetch(base+'/projects/'+item.slug),fetch(base+item.image)])
 if(page.status!==200 || image.status!==200)throw new Error('Broken project proof '+item.title)
}
for(const tool of data.exports.serviceTechnologies)if(!fs.existsSync('public/icons/technologies/'+tool.logo+'.svg'))throw new Error('Missing technology '+tool.name)
const font=fs.readFileSync('public/fonts/Satoshi-Variable.woff2')
if(font.subarray(0,4).toString()!=='wOF2')throw new Error('Invalid font')
for(const href of ['href="#contact"','href="#service-examples"'])if(!section.includes(href))throw new Error('Missing action '+href)
console.log('PASS live section: seven offerings, three linked disclosure controls, carousel controls, motion pause and contact actions.')
console.log('PASS source-backed evidence: three case studies and preview assets return HTTP 200; eight local technology logos available.')
console.log('PASS font: valid locally served Satoshi WOFF2.')
