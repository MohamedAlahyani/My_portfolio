import urllib.request,zipfile,io
from pathlib import Path
url='https://api.fontshare.com/v2/fonts/download/satoshi'
request=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
archive=zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(request,timeout=30).read()))
fonts=[name for name in archive.namelist() if name.endswith('Satoshi-Variable.woff2')]
if len(fonts)!=1: raise ValueError('Expected one variable WOFF2 font, found '+str(fonts))
data=archive.read(fonts[0])
if data[:4]!=b'wOF2':raise ValueError('Invalid WOFF2 signature')
Path('public/fonts/Satoshi-Variable.woff2').write_bytes(data)
licenses=[name for name in archive.namelist() if 'license' in name.lower() or 'license' in name.lower().replace('licence','license')]
for i,name in enumerate(licenses):
 if not name.endswith('/'):
  Path('public/fonts/Satoshi-LICENSE-'+str(i)+'.txt').write_bytes(archive.read(name))
print('Saved official Satoshi variable font:',len(data),'bytes; license files:',len(licenses))
