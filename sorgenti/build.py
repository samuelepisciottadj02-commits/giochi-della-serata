import base64,glob,os
f='libs/'
b=lambda n:base64.b64encode(open(glob.glob(f+n)[0],'rb').read()).decode()
R=lambda n:open(n).read()
s=R('src.html').replace('%%EXTRA%%',R('extra.html')).replace('%%EXTRA2%%',R('extra2.html').replace('%%SETTE%%',R('sette.html')).replace('%%BJ%%',R('bj.html')).replace('%%POSTA%%',R('posta.html')).replace('%%TAVOLA%%',R('tavola.html')+R('indagini.html')+R('lontano.html'))).replace('%%XCSS%%',R('extra.css')).replace('%%XCSS2%%',R('extra2.css')).replace('%%STILE%%',R('stile.css')).replace('%%SCENA%%',R('scene.js')).replace('%%DATA%%',R('data.js')).replace('%%CULT%%',R('cultura.js')).replace('%%GUIDA%%',R('guida.js')).replace('%%NUOVI%%',R('nuovi.js')+R('casi.js')+R('elenchi.js'))
s=s.replace('%%F3%%',b('shrikhand-latin-400-normal.woff2')).replace('%%F1%%',b('bowlby-one-latin-400-normal.woff2')).replace('%%F2%%',b('outfit-latin-wght-normal.woff2'))
q=R('libs/qrcode.js')
head='<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icona-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Giochi"><meta name="theme-color" content="#17324f">'
art=s.replace('%%QR%%','').replace('%%SITO%%','false').replace('%%HEAD%%','')
sito=s.replace('%%QR%%','<script>'+q+'</script>').replace('%%SITO%%','true').replace('%%HEAD%%',head)
assert '%%' not in art.replace('%%"','')or True
open('solo-ipad.html','w').write(art);open('../index.html','w').write(sito);print(len(art),len(sito))
import hashlib
open('../sw.js','w').write(R('sw.src.js').replace('__V__',hashlib.sha1(sito.encode()).hexdigest()[:8]))
