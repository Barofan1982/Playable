"""Seven recording editions with native gameplay, shared audio and a finished CTA."""
import base64,gzip,io,json,re
from pathlib import Path
from PIL import Image,ImageOps
ROOT=Path(__file__).resolve().parents[2]
HERE=Path(__file__).resolve().parent
ART=HERE.parent/'christmas-merge'
EDITS=[
 ('christmas-treasure-merge','christmas-treasure-fast','Christmas Treasure Fast',1.8),
 ('christmas-beach-treasure','christmas-workshop-fast','Christmas Workshop Fast',1.3),
 ('christmas-coast-merge','christmas-coast-mix','Christmas Coast Mix',1),
 ('christmas-dinner-match','christmas-dinner-match','Christmas Merge & Cook',1.8),
 ('christmas-tree-tiles','christmas-tree-tiles','Christmas Stone Tiles',1.55),
 ('christmas-orchard','christmas-orchard','Christmas Fruit Valley',1),
 ('christmas-sushi-wreath','christmas-sushi-wreath','Christmas Holiday Merge',.85),
]
ALPHABET=b'!#$%()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|'
def uri(im):
 b=io.BytesIO();im.save(b,'WEBP',quality=89);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def read(name):return Path(name).read_text(encoding='utf8')
def function(s,name,new):
 start=s.index('function '+name+'(')
 end=s.index('\nfunction ',start+5)
 return s[:start]+new+'\n'+s[end:]
def child_document(s,change):
 m=re.search(r'(id="engine-data">)([^<]+)',s)
 if not m:return s
 text=m[2]
 if text[:1].isdigit() and ':' in text[:16]:
  n,t=text.split(':',1);raw=base64.b85decode(t.encode().translate(bytes.maketrans(ALPHABET,base64._b85alphabet)))[:int(n)]
  child=gzip.decompress(raw).decode()
  packed=gzip.compress(change(child).encode(),compresslevel=9,mtime=0)
  value=str(len(packed))+':'+base64.b85encode(packed,pad=True).translate(bytes.maketrans(base64._b85alphabet,ALPHABET)).decode()
 else:
  raw=gzip.decompress(base64.b64decode(text)).decode()
  value=base64.b64encode(gzip.compress(change(raw).encode(),mtime=0)).decode()
 return s[:m.start(2)]+value+s[m.end(2):]
def clock(rate):
 return """<script>(()=>{const real=performance.now.bind(performance),base=real(),raf=requestAnimationFrame.bind(window),timeout=setTimeout.bind(window),interval=setInterval.bind(window),rate=RATE;Object.defineProperty(performance,'now',{value:()=>base+(real()-base)*rate});window.requestAnimationFrame=fn=>raf(()=>fn(performance.now()));window.setTimeout=(fn,ms,...a)=>timeout(fn,ms/rate,...a);window.setInterval=(fn,ms,...a)=>interval(fn,ms/rate,...a)})();</script>""".replace('RATE',str(rate))
def skin_sushi(s):
 newFrames={}
 def sprite(match):
  path,val=match[1],match[2]
  if '19995188e' not in path:return match[0]
  im=Image.open(io.BytesIO(base64.b64decode(val.split(',',1)[1]))).convert('RGBA')
  canvas=Image.new('RGBA',(im.width,im.height+416));canvas.alpha_composite(im)
  for row,family in enumerate(['biandang','shousi','yurou','cishen']):
   for level in range(4):
    x,y=8+level*104,im.height+8+row*104
    piece=Image.open(HERE/f'piece-{row}-{level}.webp').convert('RGBA')
    piece=ImageOps.contain(piece,(88,88),Image.Resampling.LANCZOS)
    canvas.alpha_composite(piece,(x+(96-piece.width)//2,y+(96-piece.height)//2))
    newFrames[family+str(level+1)]=[x,y,96,96]
  im=canvas
  return '"'+path+'":"'+uri(im)+'"'
 s=re.sub(r'"(res/raw-assets/[^"]+)":"(data:image/[^"]+)"',sprite,s)
 def metadata(m):
  data=json.loads(m[0])
  if data.get('name') in newFrames and data.get('texture')=='19995188e':
   data.update(rect=newFrames[data['name']],originalSize=[96,96],offset=[0,0],rotated=0)
  return json.dumps(data,separators=(',',':'))
 s=re.sub(r'\{"name":"(?:biandang|shousi|yurou|cishen)[1-4]"[^{}]*\}',metadata,s)
 s=s.replace("record('drag',a,from,to);","record('drag',a,from,to);parent.recordAudio.play();")
 # All native successful merge audio uses the shared supplied sample.

 s=s.replace('</body>',"""<script>(()=>{function bind(){if(!window.cc?.audioEngine){setTimeout(bind,80);return}cc.audioEngine.playEffect=()=>{parent.recordAudio.play();return -1};
function hideHud(){const root=cc.director.getScene();if(!root)return;function walk(n){if(n.name==='ziyuanlan')n.active=false;n.children.forEach(walk)}walk(root)}
setInterval(hideHud,500);hideHud()}bind()})();</script></body>""")
 return s
def four(s,source):
 village=uri(Image.open(HERE/'village.webp'))
 s=s.replace('video.defaultMuted=true;video.muted=true;','')
 if source=='christmas-dinner-match':
  s=s.replace('sound}),reset','sound:false}),reset')
  s=re.sub(r"background:'data:image/[^']+'","background:'"+village+"'",s,count=1)
  s=function(s,'chime',"function chime(success){if(success)window.recordAudio.play()}")
  # Static header and toolbar are outside the actual board canvas.
  css='.header,.tools,.facts,aside,.recipe,.cook-last{visibility:hidden!important}.layout{padding:0!important}.stage{width:min(100vw,56.25dvh)!important;height:100dvh!important;aspect-ratio:9/16!important;border-radius:0!important;box-shadow:none!important}canvas{top:0!important;width:100%!important;height:100%!important}'
 elif source=='christmas-tree-tiles':
  s=s.replace('W=720,H=1180','W=720,H=1280').replace('FLOOR=1147','FLOOR=1247').replace('width="720" height="1180"','width="720" height="1280"')
  m=re.search(r'const ASSET_DATA=(\{.*?\});',s,re.S);assets=json.loads(m[1]);assets['village']=village
  s=s[:m.start(1)]+json.dumps(assets,separators=(',',':'))+s[m.end(1):]
  s=function(s,'drawChamber',"function drawChamber(){ctx.drawImage(images.village,0,0,W,H);ctx.fillStyle='#173f4666';ctx.fillRect(19,90,682,1164);ctx.strokeStyle='#fff0ce';ctx.lineWidth=7;ctx.strokeRect(19,90,682,1164);ctx.strokeStyle='#ad233c';ctx.lineWidth=3;ctx.strokeRect(14,85,692,1174)}")
  s=re.sub(r'ctx.drawImage\(images.pineBow,20,88,109,165\);ctx.save\(\);ctx.translate\(700,88\);ctx.scale\(-1,1\);ctx.drawImage\(images.pineBow,0,0,109,165\);ctx.restore\(\);','',s)
  s=re.sub(r'ctx.fillRect\(28,65,[^;]+;','',s)
  s=re.sub(r"ctx.fillText\('Match tiles to clear 42'[^;]+;",'',s)
  s=function(s,'playSound',"function playSound(kind,volume=1){if(kind==='crush')window.recordAudio.play()}")
  s=re.sub(r"ctx.fillText\('STONE TILES',[^;]+;",'',s)
  s=re.sub(r"ctx.fillText\(Math.min\(cleared,GOAL\).*?;",'',s)
  s=re.sub(r"ctx.fillText\('Tap a column to drop a tile'[^;]+;",'',s)
  css='#app,#stage{width:min(100vw,56.25dvh)!important;height:100dvh!important;max-height:none!important}canvas{width:100%!important;height:100%!important}#result{visibility:hidden!important}'
 elif source=='christmas-orchard':
  m=re.search(r'const IMG=(\{.*?\});',s,re.S);assets=json.loads(m[1]);assets['background']=village
  s=s[:m.start(1)]+json.dumps(assets,separators=(',',':'))+s[m.end(1):]
  # A short symmetric valley retains native fixed-slot matching, 14 legible drops.
  m=re.search(r'const INITIAL=(\[.*?\]);',s,re.S)
  rows=[[None]*9 for _ in range(9)];depth=[3,2,1,1,0,1,1,2,3];types=['apple','lemon','grape','blueberry','cherry']
  for c,n in enumerate(depth):
   for k in range(n):
    for j in range(2):rows[8-2*k-j][c]=types[(c+k)%len(types)]
  s=s[:m.start(1)]+json.dumps(rows)+s[m.end(1):]
  s=s.replace('drawLogo();if(!isPyramid){','if(false){')
  s=s.replace('autoAt=clock+(isPyramid?.125+(willMatch?.10:0):.53)','autoAt=clock+(isPyramid?.125+(willMatch?.10:0):1.15)')
  s=function(s,'sound',"function sound(match=false){if(match)window.recordAudio.play()}")
  s=re.sub(r"text\('Tap a column[^;]+;",'',s)
  s=re.sub(r"text\('Match (?:three|3)[^)]*\);?",'',s)
  css='main.app{width:min(100vw,56.25dvh)!important;height:100dvh!important}#overlay{visibility:hidden!important}'
 else:
  css='#app{width:min(100vw,56.25dvh)!important;height:100dvh!important}#engine{height:100%!important}'
  s=child_document(s,skin_sushi)
 css+='body{background:#173830!important}footer,.controls,#hint,.hint,#resultCopy{display:none!important}'
 return s.replace('</head>','<style>'+css+'</style></head>',1)
def build():
 for source,dest,title,rate in EDITS:
  # These four sources are generated from originals before this builder runs.
  s=read(ROOT/source/'index.html')
  if source in ('christmas-treasure-merge','christmas-beach-treasure','christmas-coast-merge'):
   s=re.sub(r'<script>\(\(\) => \{\s*const raw = atob\(.*?</script>','',s,count=1,flags=re.S)
  else:s=four(s,source)
  def inside(c):
   c=c.replace('<head>','<head>'+clock(rate),1)
   return c
  s=child_document(s,inside)
  runtime=read(HERE/'runtime.js').replace('RECORD_RATE',str(rate)).replace('RECORD_TRACK',base64.b64encode((ROOT/'media/cozy-christmas-swing.m4a').read_bytes()).decode()).replace('RECORD_POP',base64.b64encode((ART/'coast-pop.wav').read_bytes()).decode())
  s=s.replace('<head>','<head><script>'+runtime+'</script>',1)
  s=re.sub(r'<title>.*?</title>','<title>'+title+'</title>',s,count=1)
  path=ROOT/dest;path.mkdir(exist_ok=True)
  data=s.encode();assert len(data)<5000000,(dest,len(data))
  (path/'index.html').write_bytes(data)
  print(dest,len(data))
if __name__=='__main__':build()
