"""Christmas paint treatments for the four original playable engines."""
import ast
import base64
import gzip
import io
import json
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps
import numpy as np
from winter_art import winter_landscape, festive_stone
from kitchen_art import kitchen_atlas, festive_trim

HERE=Path(__file__).resolve().parent
ROOT=HERE.parent.parent
ART=HERE.parent/'christmas-merge'
EDITS=[
 ('dinner','christmas-dinner-match','merge-cook','Christmas Merge & Cook','圣诞配对烹饪','沿用 91 格配对烹饪、道具连消和最后食材收尾。'),
 ('tree','christmas-tree-tiles','stone-tiles','Christmas Stone Tiles','圣诞石牌连锁','沿用原石槽、同图案粉碎、重力连锁和 42 块目标。'),
 ('fruit','christmas-orchard','tile-valley','Christmas Fruit Valley','圣诞水果山谷','沿用 51 张水果牌、两岸阶梯、选列落牌和横竖三连。'),
 ('sushi','christmas-sushi-wreath','sushi-clear','Christmas Sushi Clear','圣诞寿司消除','沿用原 Cocos 棋盘、寿司升级、点击出餐与结算动画。'),
]

def image(uri):
    return Image.open(io.BytesIO(base64.b64decode(uri.partition(',')[2]))).copy()

def uri(im):
    stream=io.BytesIO()
    im.save(stream,'WEBP',quality=90,method=5)
    return 'data:image/webp;base64,'+base64.b64encode(stream.getvalue()).decode()

def once(s,a,b):
    assert s.count(a)==1,a[:75]
    return s.replace(a,b,1)

def table(html,var,modify):
    m=re.search(r'const '+var+r'=(\{.*?\});',html,re.S)
    values=json.loads(m[1]);modify(values)
    return html[:m.start(1)]+json.dumps(values,separators=(',',':'))+html[m.end(1):]

def dinner(s):
    m=re.search(r"atlas:'([^']+)'",s);atlas=kitchen_atlas(image(m[1])).convert('RGBA')
    layout=ast.literal_eval(re.search(r'const initial=(\[.*?\]);',s,re.S)[1])
    for r,row in enumerate(layout):
        for c,key in enumerate(row):
            item={'waffle':'cookie','chest':'gift','lemonade':'mint-cocoa'}.get(key)
            if not item:continue
            x,y,w,h=atlas.width*c//7,atlas.height*r//13,atlas.width//7,atlas.height//13
            paper=ImageDraw.Draw(atlas)
            paper.rounded_rectangle((x+w*.07,y+h*.07,x+w*.93,y+h*.93),radius=w*.1,fill='#fff1df')
            art=ImageOps.contain(Image.open(ART/(item+'.webp')).convert('RGBA'),(round(w*.83),round(h*.83)),Image.Resampling.LANCZOS)
            atlas.alpha_composite(art,(x+(w-art.width)//2,y+(h-art.height)//2))
    s=s[:m.start(1)]+uri(atlas.convert('RGB'))+s[m.end(1):]
    s=once(s,'</head>','<style>.header{background:linear-gradient(#b12138,#761228);border-color:#ffe5a0}.stage{background:#891c2e}.tools{background-color:#822039}</style></head>')
    return once(s,'showHolidayPoster();finishFoods=', 'window.holidayFinish?.(true);finishFoods=')

def decorated_snow(source):
    snow=winter_landscape(source).convert('RGBA')
    rgb=np.array(snow.convert('RGB')).astype(float)
    original=np.asarray(source.convert('RGB')).astype(float)
    # Snow settles on grassy banks while shadows and rock faces retain depth.
    green=np.clip((original[:,:,1]-original[:,:,2]-12)/55,0,1)
    y=np.linspace(0,1,snow.height)[:,None]
    blend=(green*np.clip((y-.32)*2.2,0,1)*.87)[:,:,None]
    light=(rgb.mean(axis=2)*.27+173)[:,:,None]
    color=np.clip(light*np.array([.96,1.,1.025]),0,255)
    snow=Image.fromarray(np.uint8(rgb*(1-blend)+color*blend)).convert('RGBA')
    branch=Image.open(HERE/'pine-bow.webp').convert('RGBA')
    w=round(snow.width*.23);branch=branch.resize((w,round(w*branch.height/branch.width)),Image.Resampling.LANCZOS)
    snow.alpha_composite(branch,(0,0));snow.alpha_composite(ImageOps.mirror(branch),(snow.width-w,0))
    return snow.convert('RGB')

def stone(s):
    def modify(data):
        data['pineBow']=uri(Image.open(HERE/'pine-bow.webp'))
        for k in ('wall','granite'):data[k]=uri(festive_stone(image(data[k]),wall=k=='wall'))
        for k,item in {'acorn':'gift','flower':'canes','mushroom':'cookie','berry':'mint-cocoa'}.items():
            data[k]=uri(ImageOps.contain(Image.open(ART/(item+'.webp')),(110,110),Image.Resampling.LANCZOS))
    s=table(s,'ASSET_DATA',modify)
    s=once(s,'drawChamber();','drawChamber();ctx.drawImage(images.pineBow,20,88,109,165);ctx.save();ctx.translate(700,88);ctx.scale(-1,1);ctx.drawImage(images.pineBow,0,0,109,165);ctx.restore();')
    for a,b in {'#6a655c':'#b23943','#36352f':'#772538','#4c4c42':'#9e2338','#746d61':'#e7a59b','#534e45':'#fff7e8','#514d4573':'#f3db9f88','#73664d':'#ffda85','#6f6058':'#b4cad3'}.items():s=s.replace(a,b)
    return s

def fruit(s):
    def modify(data):
        data['background']=uri(decorated_snow(image(data['background'])))
    s=table(s,'IMG',modify)
    return s.replace('#f6ce20','#b51d3d').replace('#fff690','#fff2d1').replace('#5c737666','#8098ac4d')

def sushi(s):
    alphabet=b'!#$%()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|'
    m=re.search(r'(id="engine-data">)([^<]+)',s)
    length,encoded=m[2].split(':',1)
    compressed=base64.b85decode(encoded.encode().translate(bytes.maketrans(alphabet,base64._b85alphabet)))[:int(length)]
    child=gzip.decompress(compressed).decode()
    def update(match):
        path,val=match[1],match[2]
        key=path.rsplit('/',1)[-1][:8]
        if key not in ('19995188','1f06cb05','3736a9f8'):return match[0]
        original=image(val)
        if key=='19995188':
            # The native Cocos qipan sprite is packed clockwise in this atlas.
            art=original.convert('RGBA')
            box=(3,3,1083,699)
            board=art.crop(box)
            rgb=np.asarray(board.convert('RGB')).astype(float)
            intensity=(rgb[:,:,0]*.25+rgb[:,:,1]*.55+rgb[:,:,2]*.2)/255
            xp=[0,.48,.7,.84,.94,1.]
            palette=np.array([[72,20,40],[159,35,61],[218,149,146],[242,218,202],[255,247,226],[255,255,250]])
            tint=Image.fromarray(np.stack([np.interp(intensity,xp,palette[:,c]) for c in range(3)],axis=-1).astype('uint8'))
            edge=ImageDraw.Draw(tint)
            edge.rounded_rectangle((2,2,tint.width-3,tint.height-3),radius=11,outline='#a8293d',width=5)
            edge.rounded_rectangle((7,7,tint.width-8,tint.height-8),radius=8,outline='#f4d28d',width=2)
            tint.putalpha(board.getchannel('A'));art.paste(tint,box)
            # Garnish the existing pieces in their native atlas frames; honor rotated packing.
            records=json.loads((ROOT/'sushi-clear/source/sprite-frames.json').read_bytes())
            seen=set()
            for record in records:
                frame=record['data']['content']
                if frame.get('texture')!='19995188e' or not re.match(r'^(shousi|yurou|cishen|biandang)[1-4]$',frame['name']):continue
                x,y,w,h=frame['rect'];rot=frame.get('rotated',False)
                rect=(x,y,x+(h if rot else w),y+(w if rot else h))
                if rect in seen:continue
                seen.add(rect);piece=art.crop(rect)
                if rot:piece=piece.transpose(Image.Transpose.ROTATE_90)
                sprig=ImageDraw.Draw(piece)
                def shape(points):return [(int(u*w),int(v*h)) for u,v in points]
                sprig.polygon(shape([(.60,.32),(.65,.19),(.70,.21),(.76,.10),(.76,.25),(.79,.28),(.70,.34)]),fill='#166644')
                sprig.polygon(shape([(.62,.34),(.72,.28),(.84,.31),(.79,.35),(.85,.39),(.72,.40)]),fill='#328548')
                for u,v in ((.62,.35),(.68,.38),(.65,.30)):
                    sprig.ellipse((u*w-.042*w,v*h-.045*h,u*w+.042*w,v*h+.045*h),fill='#d9233c',outline='#84182c')
                if rot:piece=piece.transpose(Image.Transpose.ROTATE_270)
                art.paste(piece,rect)
        elif key=='1f06cb05':
            # The shop's Christmas awning and garlands sit behind the original coin HUD.
            art=ImageOps.fit(Image.open(ART/'bakery.webp'),original.size,centering=(.5,0))
        else:
            art=ImageOps.fit(Image.open(ART/'bakery.webp'),original.size)
        return '"'+path+'":"'+uri(art)+'"'
    child,n=re.subn(r'"(res/raw-assets/[^"]+)":"(data:image/[^"]+)"',update,child)
    assert n>=3
    buf=gzip.compress(child.encode(),compresslevel=9,mtime=0)
    text=str(len(buf))+':'+base64.b85encode(buf,pad=True).translate(bytes.maketrans(base64._b85alphabet,alphabet)).decode()
    return s[:m.start(2)]+text+s[m.end(2):]

def ending(html,mode):
    selector={'dinner':'#stage','tree':'#stage','fruit':'main.app','sushi':'#app'}[mode]
    js=(ART/'video-endcard.js').read_text(encoding='utf8').replace('HOST_SELECTOR',selector)
    js=js.replace('video.preload=', 'video.defaultMuted=true;video.muted=true;video.preload=')
    js=js.replace('VIDEO_DATA',base64.b64encode((ART/'holiday-cta.mp4').read_bytes()).decode())
    js=js.replace("overlay.id='jj-brand-end'","overlay.id='jj-holiday-video'").replace('window.__JJEndcard=','window.__holidayVideo=')
    js=js.replace('    sync();\n    const engine','    sync();\n    window.jjGoldIris?.(overlay);\n    const engine')
    if 'window.jjGoldIris = function' not in html:
        js=(HERE.parent/'hidden-controls/gold-iris.js').read_text(encoding='utf8')+'\n'+js
    if mode=='sushi':
        # The original waits for its delivery Spine animation before presenting.
        html=once(html,'  still.src=poster; still.hidden=false;',"""  if(kind==='success'){
    overlay.hidden=true;stopEngines();window.__holidayVideo.show(kind);return;
  }
  still.src=poster; still.hidden=false;""")
    else:
        if mode!='dinner':
            flag='won' if mode=='tree' else 'win'
            start='function finish('+flag+'){'
            html=once(html,start,start+'window.holidayFinish?.('+flag+');')
        html=once(html,'function reset(){','function reset(){window.holidayFinish?.(false);')
        js+="""
;(()=>{let epoch=0,adHidden=false;
window.mraid?.addEventListener?.('viewableChange',v=>{adHidden=!v});
window.holidayFinish=won=>{
 const generation=++epoch;
 if(!won){window.__holidayVideo.hide();return}
 let elapsed=0,last=performance.now();
 function tick(t){
  if(generation!==epoch)return;
  if(!document.hidden&&!adHidden)elapsed+=Math.min(80,t-last);
  last=t;
  if(elapsed>=850)window.__holidayVideo.show();else requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
};
})();"""
    return once(html,'</body>','<script>'+js+'</script></body>')

def build():
    for mode,slug,source,title,zh,desc in EDITS:
        s=(ROOT/source/'index.html').read_text(encoding='utf8')
        s=dict(dinner=dinner,tree=stone,fruit=fruit,sushi=sushi)[mode](s)
        s=re.sub(r'<title>[^<]*</title>','<title>'+title+' · Juicy Journey</title>',s,count=1)
        data=ending(s,mode).encode()
        assert len(data)<5_000_000
        folder=ROOT/slug
        (folder/'index.html').write_bytes(data)
        (folder/'README.md').write_bytes(('# '+title+'\n\n'+zh+'。'+desc+'\n\n原版交互与棋盘布局，圣诞美术和 4 秒视频落版。Space 切换自动演示，Backspace 重试；手机单指长按控制演示、双指长按重试。游戏无配乐。\n').encode())
        print(slug,len(data))
if __name__=='__main__':build()
