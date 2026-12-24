import json, re, urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import xml.etree.ElementTree as ET

base='https://raw.githubusercontent.com/simple-icons/simple-icons/develop/'
headers={'User-Agent':'Portfolio-asset-preparation'}
def get(url):
 return urllib.request.urlopen(urllib.request.Request(url,headers=headers),timeout=25).read()
metadata=json.loads(get(base+'data/simple-icons.json'))
colors={icon['title'].casefold():icon['hex'] for icon in (metadata if isinstance(metadata,list) else metadata['icons'])}
icons={
 'react':'React','nextdotjs':'Next.js','typescript':'TypeScript','javascript':'JavaScript',
 'tailwindcss':'Tailwind CSS','nodedotjs':'Node.js','python':'Python','springboot':'Spring Boot',
 'postgresql':'PostgreSQL','prisma':'Prisma','mongodb':'MongoDB','neon':'Neon', 'drizzle':'Drizzle',
 'vercel':'Vercel','docker':'Docker','github':'GitHub','linux':'Linux','cloudflare':'Cloudflare',
 'shopify':'Shopify','whatsapp':'WhatsApp','openjdk':'OpenJDK',
}
folder=Path('public/icons/technologies')
folder.mkdir(parents=True,exist_ok=True)
def save(item):
 slug,title=item
 url=base+'icons/'+slug+'.svg'
 data=get(url).decode('utf-8')
 root=ET.fromstring(data)
 if any(node.tag.rsplit('}',1)[-1] not in ('svg','path','title','g') for node in root.iter()):
  raise ValueError('Unexpected SVG element: '+slug)
 if re.search(r'<script|onload=|onerror=|href=',data,re.I): raise ValueError('Unsafe SVG: '+slug)
 color=colors.get(title.casefold())
 if not color: raise ValueError('No verified brand color: '+title)
 data=data.replace('<svg ',f'<svg fill="#{color}" ',1)
 (folder/(slug+'.svg')).write_text(data,encoding='utf-8')
 return {'name':title,'file':slug+'.svg','source':url,'color':'#'+color}
results=[]
with ThreadPoolExecutor(max_workers=8) as pool:
 jobs={slug:pool.submit(save,(slug,title)) for slug,title in icons.items()}
 for slug,job in jobs.items():
  try: results.append(job.result())
  except Exception as error: print('Icon unavailable:',slug,str(error))
(folder/'sources.json').write_text(json.dumps({'collection':'Simple Icons','license':'CC0-1.0','icons':results},indent=2),encoding='utf-8')
(folder/'LICENSE.txt').write_bytes(get(base+'LICENSE.md'))
print('Downloaded and validated',len(results),'technology logos.')
