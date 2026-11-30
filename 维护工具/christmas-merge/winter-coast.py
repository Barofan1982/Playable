"""Build three independent holiday editions from the released standalone HTML files."""
import base64
import gzip
import io
import coast_polish
import json
import math
import re
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw

ART = Path(__file__).resolve().parent
ROOT = ART.parent.parent
SAMPLES = [
    ("food-merge-demo", "christmas-treasure-merge", "Christmas Treasure Merge"),
    ("beach-treasure", "christmas-beach-treasure", "Christmas Gift Workshop"),
    ("coast-merge", "christmas-coast-merge", "Christmas Coast Merge"),
]
B85 = b"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+-;<=>?@^_\x60{|}~"
PACKED = b"!#$%()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|"


def encoded(im, fmt="WEBP"):
    buf = io.BytesIO()
    im.save(buf, fmt, quality=91, method=5)
    return base64.b64encode(buf.getvalue()).decode()


def tint(im, dark, light):
    return ImageOps.colorize(ImageOps.grayscale(im), dark, light).convert("RGBA")


def trim(im):
    # The illustrated striped valance and pine swags are continuous across the top.
    room = Image.open(ART / "bakery.webp").convert("RGBA")
    trim = room.crop((0, 0, room.width, round(room.height * .21)))
    trim = trim.resize((im.width, round(im.width * .115)), Image.Resampling.LANCZOS)
    mask = Image.new("L", (1, trim.height))
    mask.putdata([round(255 * min(1, (trim.height-y) / (.34*trim.height))) for y in range(trim.height)])
    im.paste(trim, (0,0), mask.resize(trim.size))
    return im


def winter_shore(im):
    # Keep the original wave line, palms, horizon and water shading.
    hsv = im.convert("HSV")
    warm = hsv.getchannel("H").point(lambda h: 255 if 0 <= h < 39 else 0)
    shore = tint(im, "#aa7190", "#fff7ec")
    sea = tint(im, "#486c9a", "#f2fdff")
    return trim(Image.composite(shore, sea, warm))


def winter_grid(im):
    blue = im.getchannel("B")
    # The two interior colours in the original beach checker have B=192 and 215.
    tones = ImageOps.colorize(blue, "#ab1a3a", "#fff9ee", blackpoint=119, whitepoint=215,
                              mid="#f4c4cb", midpoint=192).convert("RGBA")
    ink = ImageDraw.Draw(tones)
    # Stitched edging stays outside all seven columns and eleven hit areas.
    for inset,color in [(5,"#85152f"),(8,"#f7cf76"),(12,"#a71b38")]:
        ink.rounded_rectangle((inset,inset,im.width-inset-1,im.height-inset-1),radius=29-inset,outline=color,width=3)
    # Subtle embroidery at tile corners remains visible around the obstacles.
    for row in range(11):
        for col in range(7):
            x=26+col*(im.width-24)/7
            y=29+row*(im.height-24)/11
            for spoke in range(6):
                angle=spoke*math.pi/3
                ink.line((x,y,x+8*math.cos(angle),y+8*math.sin(angle)), fill="#eab7b4",width=2)
    for y in (15,im.height-15):
        for x in range(37,im.width-31,36):
            ink.ellipse((x-2,y-2,x+2,y+2),fill="#fff1c0")
    tones.putalpha(im.getchannel("A"))
    return tones


def all_frames(resources):
    def walk(node):
        if isinstance(node, dict):
            if node.get("__type__") == "cc.SpriteFrame":
                yield node["content"]
            else:
                for value in node.values():
                    yield from walk(value)
        elif isinstance(node, list):
            for value in node:
                yield from walk(value)
    for key, value in resources.items():
        if key.endswith(".json"):
            yield from walk(json.loads(value))


SEASONAL_PIECES = {"qizi_30":"mint-cocoa", "qizi_31":"cocoa", "qizi_32":"yule-log",
                   "qizi_18":"dough", "qizi_19":"folded-dough", "qizi_22":"cookie",
                   "qizi_23":"gingerbread-panels", "qizi_24":"gingerbread-house"}


def coast_atlas(im, frames):
    for frame in frames:
        name = frame["name"]
        x,y,w,h = frame["rect"]
        if frame.get("rotated"):
            w,h = h,w
        region = (x,y,x+w,y+h)
        sprite = im.crop(region)
        if name in SEASONAL_PIECES:
            treat = Image.open(ART/(SEASONAL_PIECES[name]+".webp")).convert("RGBA")
            if frame.get("rotated"):
                treat = treat.transpose(Image.Transpose.ROTATE_270)
            treat.thumbnail((w-2,h-2), Image.Resampling.LANCZOS)
            patch = Image.new("RGBA",(w,h))
            patch.alpha_composite(treat,((w-treat.width)//2,(h-treat.height)//2))
            im.paste(coast_polish.centered(patch),region)
            continue
        if name.startswith("qizi_"):
            im.paste(coast_polish.centered(sprite),region)
            continue
        if name == "qipan":
            patch = tint(sprite, "#b86473", "#fff8ec")
        elif name == "qipan_1":
            patch = tint(sprite, "#aa344b", "#ffdbd9")
        elif name == "bj":
            patch = tint(sprite, "#831934", "#f9bec0")
        elif name.startswith("button"):
            patch = tint(sprite, "#811529", "#ffded1")
        else:
            continue
        patch.putalpha(sprite.getchannel("A"))
        im.paste(patch, region)
    return im


def engine_theme(child, coast):
    start = child.index('{"res/import/')
    resources, length = json.JSONDecoder().raw_decode(child[start:])
    if coast:
        coast_polish.assets(resources)
    else:
        # Transcode the large indexed effect textures losslessly to leave space for the score.
        for key,value in list(resources.items()):
            if key.endswith(".png") and value.startswith("iVBOR") and len(value)>45000:
                src=Image.open(io.BytesIO(base64.b64decode(value))).convert("RGBA")
                buf=io.BytesIO()
                src.save(buf,"WEBP",lossless=True,method=5)
                data=base64.b64encode(buf.getvalue()).decode()
                if len(data)<len(value):
                    resources[key]=data
            if key.endswith("/ab4b3439-0975-469d-8dd3-4f65bbec7d33.mp3"):
                resources[key]=coast_polish.SILENT_MP3
    frames = list(all_frames(resources))
    patches = 0
    for key, value in list(resources.items()):
        if not key.endswith((".png",".jpg")):
            continue
        frames_here = [f for f in frames if key.endswith("/"+f["texture"]+".png")]
        board = not coast and "/086bfd53-" in key
        atlas = any(f["name"] in ({"qipan","qipan_1","bj","button","button_0"} | SEASONAL_PIECES.keys()) for f in frames_here) if coast else False
        snow = next((f for f in frames_here if f["name"]=="shazi"),None) if not coast else None
        if not (key.endswith(".jpg") or board or atlas or snow):
            continue
        im = Image.open(io.BytesIO(base64.b64decode(value.split(",")[-1]))).convert("RGBA")
        if key.endswith(".jpg"):
            if coast:
                im = winter_shore(im)
            else:
                im = Image.open(ART/"gift-workshop.jpg").convert("RGB")
        elif snow:
            x,y,w,h=snow["rect"]
            tile=im.crop((x,y,x+w,y+h))
            frosted=tint(tile,"#bc999c","#fff9eb")
            frosted.putalpha(tile.getchannel("A"))
            im.paste(frosted,(x,y))
        elif board:
            im = winter_grid(im)
        else:
            im = coast_atlas(im, frames_here)
        # Beach's original JPG loader constructs its own MIME prefix.
        fmt = "JPEG" if key.endswith(".jpg") else "WEBP"
        if not coast and key.endswith(".jpg"):
            data=base64.b64encode((ART/"gift-workshop.jpg").read_bytes()).decode()
        else:
            data=encoded(im.convert("RGB") if fmt=="JPEG" else im,fmt)
        resources[key] = ("data:image/"+fmt.lower()+";base64," if coast else "") + data
        patches += 1
    assert patches >= (3 if coast else 2), patches
    return child[:start] + json.dumps(resources,ensure_ascii=False,separators=(",",":")).replace("</script","<\\/script") + child[start+length:]


def engine(html, coast):
    match = re.search(r'id="engine-data">([^<]+)</script>',html)
    payload = match[1]
    if coast:
        size, data = payload.split(":",1)
        raw = base64.b85decode(data.encode().translate(bytes.maketrans(PACKED,B85)))
        child = gzip.decompress(raw[:int(size)]).decode()
    else:
        child = json.loads(payload)
    child = engine_theme(child,coast)
    child = coast_polish.child(child) if coast else coast_polish.beach(child)
    raw=gzip.compress(child.encode(),mtime=0)
    payload=base64.b64encode(raw).decode("ascii")
    html = html[:match.start(1)] + payload + html[match.end(1):]
    if coast:
        # Decode natively rather than walking five characters for every four bytes on the main thread.
        a = html.index("const bytes=(()=>{const s=document.getElementById('engine-data')")
        b = html.index("new Response(new Blob([bytes])",a)
        html = html[:a]+"const binary=atob(document.getElementById('engine-data').textContent), bytes=new Uint8Array(binary.length);for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i);"+html[b:]
        html=coast_polish.replace(html,"if(m.kind==='ready')visibility();","if(m.kind==='ready'){visibility();if(autoOn)command('auto',true)}")
        html=coast_polish.replace(html,"if(m.kind==='ending'){autoOn=false;","if(m.kind==='ending'){window.winterFeedback.end();autoOn=false;")
        room = Image.open(ART/"bakery.webp").convert("RGB")
        header = room.crop((0,0,room.width,round(room.height*.20))).resize((720,110))
        css = """<style>body{background:#70233a}
#app{position:relative;overflow:hidden;background:linear-gradient(90deg,#ae2039,#d93b4d 2%,#f1c16d 3%,#91233b 4%,#91233b 96%,#f1c16d 97%,#d93b4d 98%,#ae2039) center top/100% 98% no-repeat,repeating-linear-gradient(52deg,#be263d 0 10px,#fff2d7 11px 16px,#d64349 17px 20px,#fff2d7 21px 25px)}
#app::before{content:"";position:absolute;inset:0 0 auto;height:5.8%;background:url(data:image/webp;base64,HEADER) center/100% 100%}
#app #engine{position:absolute;left:3.6%;top:5.5%;width:92.8%!important;height:92.8%!important;border-radius:6px;box-shadow:0 0 0 2px #e8b65f}
</style>""".replace("HEADER",encoded(header))
        recipe=[("dough","Dough"),("folded-dough","Folded"),("cookie","Cookie"),("gingerbread-panels","Walls"),("gingerbread-house","House")]
        order='<aside id="bake-order"><div class="order-title">Bake a Gingerbread House <b id="house-count" aria-label="Recipe progress">0/11</b></div><div class="recipe">'
        for idx,(name,label) in enumerate(recipe):
            icon=base64.b64encode((ART/(name+".webp")).read_bytes()).decode()
            if idx: order+='<span class="arrow">›</span>'
            order+=f'<span class="ingredient"><img alt="" src="data:image/webp;base64,{icon}"><strong>{label}</strong></span>'
        order+='</div></aside>'
        css+="""<style>#app {container-type:inline-size}
#bake-order{position:absolute;left:3.6%;top:5.3%;width:92.8%;height:13.5%;background:linear-gradient(#fffaf0,#fff0d6);border:2px solid #e9b658;border-radius:10px;color:#75253a;text-align:center;display:flex;flex-direction:column;justify-content:space-evenly;font-family:Arial,sans-serif}
.order-title{font-weight:800;font-size:min(4.6cqw,26px)}#house-count{font-size:.85em;background:#93233b;color:#fff;border-radius:12px;padding:.1em .55em;margin-left:.3em}.recipe{display:flex;align-items:center;justify-content:space-evenly;height:64%}.ingredient{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;width:14.4%;border-radius:8px;font-weight:bold;font-size:clamp(9px,2.55cqw,16px)}.ingredient.active{background:#ffe4a5;box-shadow:inset 0 0 0 1px #bc7a31}.ingredient.done strong{color:#416832}.ingredient img{height:63%;width:100%;object-fit:contain}.arrow{color:#ab6a31;font-size:5cqw}#app #engine{top:19.3%;height:79%!important}</style>"""
        html=coast_polish.replace(html,'<main id="app">','<main id="app">'+order)
        html=html.replace("</head>",css+"</head>",1)
    else:
        html=coast_polish.beach_controls(html)
        html=coast_polish.replace(html,"payload=JSON.parse(document.getElementById('engine-data').textContent)","payload=new Response(new Blob([Uint8Array.from(atob(document.getElementById('engine-data').textContent),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text()")
        assert html.count("frame.srcdoc=payload;")==2
        html=html.replace("frame.srcdoc=payload;","payload.then(doc=>{frame.srcdoc=doc});")
    return coast_polish.parent(html,"coast" if coast else "workshop")


def treasure(html):
    html = re.sub(r'<audio\b[^>]*></audio>', '', html, count=1)
    html = html.replace(",audio=document.querySelector('audio')","")
    html = re.sub(r"audio.currentTime=Math.min\(clock/1000,audio.duration\|\|33\);if\(!hidden\)audio.play\(\).+?;auto.textContent", "auto.textContent",html)
    html = html.replace("if(hidden)audio.pause();else if(playing)audio.play().catch(()=>{})","if(hidden)stopSfx();else if(playing)ensureSfx()")
    for old,new in [("audio.pause();",""),("audio.currentTime=0;",""),("audio.play().catch(()=>{})",""),("audio.volume=.35;",""),("audioPaused:audio.paused","audioPaused:true"),("musicVolume:audio.volume","musicVolume:0")]:
        html = html.replace(old,new)
    assert "audio.play(" not in html
    a = html.index("function leaf(")
    leaf_end = html.index("\n", a)
    bg_start = html.index("function drawBackground()", leaf_end)
    retained = html[leaf_end:bg_start]
    b = html.index("function drawBoard()",bg_start)
    room = Image.open(ART/"bakery.webp").convert("RGB")
    valance = room.crop((0,0,room.width,round(room.height*.26))).resize((720,147))
    strip = "data:image/webp;base64,"+encoded(valance)
    html = html[:a] + """const valance = new Image();
valance.src='STRIP';
function leaf(x,y,s=1){
  c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='rgba(255,235,225,.55)';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();
  for(let arm=0;arm<6;arm++){
    c.moveTo(0,0);c.lineTo(0,-16);c.moveTo(-4,-10);c.lineTo(0,-6);c.lineTo(4,-10);c.rotate(Math.PI/3);
  }
  c.stroke();c.restore()
}
function drawBackground(){
  c.fillStyle='#97223b';c.fillRect(0,0,W,H);
  if(valance.naturalWidth)c.drawImage(valance,0,0,720,147);
  c.save();c.strokeStyle='#ffecc9';c.lineWidth=10;c.beginPath();
  for(let x=-40;x<W;x+=52){c.moveTo(x,1241);c.lineTo(x+42,H)}
  c.stroke();c.restore()
}
""".replace("STRIP",strip) + retained + html[b:]
    for old,new in {"#194832":"#67192c","#215c42":"#99233c","#ffdc3d":"#eebc62","#b8820f":"#9b5c33","#398e37":"#ab2038","#b1cc91":"#fff8e9","#a1c180":"#f5e4de","#2c9639":"#bd2940","#389e3d":"#d83a49","rgba(10,38,21,":"rgba(58,13,30,"}.items():
        html = html.replace(old,new)
    html=coast_polish.replace(html,"function reset(){clock", "function reset(){window.__JJEndcard?.hide();clock")
    html=coast_polish.replace(html,"function resetChest(){","let rewardsLandedAt=null;function resetChest(){rewardsLandedAt=null;")
    html=coast_polish.replace(html,"rewardStart=clock;rewardBase={coins,gems};","rewardStart=clock;playing=true;rewardBase={coins,gems};")
    html=coast_polish.replace(html,"let coins=0,gems=0;if(age>=0)","let coins=0,gems=0,arrived=0;if(age>=0)")
    html=coast_polish.replace(html,"if(p?.arrived){if(p.type","if(p?.arrived){arrived++;if(p.type")
    html=coast_polish.replace(html,"else gems+=2}}return{coins,gems}","else gems+=2}}return{coins,gems,arrived}")
    html=coast_polish.replace(html,"gems=rewardBase.gems+values.gems}","gems=rewardBase.gems+values.gems;if(values.arrived===100&&rewardsLandedAt===null)rewardsLandedAt=clock}")
    html=coast_polish.replace(html,"clock=Math.min(33000,clock+dt);for(const a of timeline)","clock+=dt;if(rewardStart===null)for(const a of timeline)")
    html=coast_polish.replace(html,"if(clock>=33000){phase='ended';pause();auto.textContent='REPLAY'}",
        "if(rewardsLandedAt!==null&&clock-rewardsLandedAt>=650){phase='ended';pause();auto.textContent='REPLAY';window.__JJEndcard.show()}")
    return coast_polish.treasure_sound(html)


if __name__ == "__main__":
    for source, dest, title in SAMPLES:
        html = (ROOT/source/"index.html").read_text("utf8")
        html = treasure(html) if source=="food-merge-demo" else engine(html,source=="coast-merge")
        runtime=(ART/"video-endcard.js").read_text("utf8").replace("HOST_SELECTOR",{"food-merge-demo":"main","coast-merge":"#app","beach-treasure":"#game"}[source])
        runtime=runtime.replace("VIDEO_DATA",base64.b64encode((ART/"holiday-cta.mp4").read_bytes()).decode())
        script='<script id="jj-endcard-runtime">'+runtime+'</script>'
        if source=="food-merge-demo":
            html=coast_polish.replace(html,"</body>",script+"</body>")
        else:
            start=html.index('<script id="jj-endcard-runtime">')
            end=html.index("</script>",start)+len("</script>")
            html=html[:start]+script+html[end:]
        html = re.sub(r"<title>[^<]*</title>","<title>"+title+" · Juicy Journey</title>",html,count=1)
        folder = ROOT/dest
        folder.mkdir(exist_ok=True)
        data = html.encode()
        assert len(data) < 5_000_000
        (folder/"index.html").write_bytes(data)
        print(dest,len(data))
