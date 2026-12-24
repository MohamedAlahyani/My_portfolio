import urllib.request,re
from pathlib import Path
headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'}
def get(url):return urllib.request.urlopen(urllib.request.Request(url,headers=headers),timeout=30).read()
css=get('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap').decode('utf-8')
latin=css.split('/* latin */')[-1]
urls=re.findall(r'url\((https://[^)]+\.woff2)\)',latin)
if not urls:raise ValueError('No verified Latin WOFF2 font in Google Fonts stylesheet')
font=get(urls[0])
if font[:4]!=b'wOF2':raise ValueError('Invalid font')
Path('public/fonts/Outfit-Variable.woff2').write_bytes(font)
Path('public/fonts/Outfit-OFL.txt').write_bytes(get('https://raw.githubusercontent.com/google/fonts/main/ofl/outfit/OFL.txt'))
print('Saved official Outfit WOFF2 and OFL license:',len(font),'bytes')
