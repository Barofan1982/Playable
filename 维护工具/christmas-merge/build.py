"""Build only the three independent Christmas editions from the released playables."""
import base64
import io
import json
import re
from pathlib import Path

from PIL import Image

ART = Path(__file__).resolve().parent
ROOT = ART.parent.parent
SAMPLES = [
    ("order-merge", "christmas-cookie-orders", "Christmas Cookie Orders"),
    ("stack-merge", "christmas-supper", "Christmas Supper Stack"),
    ("drink-merge", "christmas-cocoa", "Christmas Cocoa Bar"),
]


def uri(data):
    return "data:image/webp;base64," + base64.b64encode(data).decode("ascii")


def webp(image):
    buffer = io.BytesIO()
    image.save(buffer, format="WEBP", quality=90, method=6)
    return uri(buffer.getvalue())


def art(name):
    return uri((ART / (name + ".webp")).read_bytes())


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError("Unexpected source structure at " + old[:90])
    return text.replace(old, new, 1)


def palette(html, mapping):
    for old, new in mapping.items():
        html = html.replace(old, new)
    return html


def style(html, css):
    return replace_once(html, "</head>", "<style>" + css + "</style></head>")


def orders(html):
    html = replace_once(html, '"id": "order-merge", "hostSelector"', '"id": "christmas-cookie-orders", "hostSelector"')
    match = re.search(r"window.ORDER_ASSETS=(\{.*?\});</script>", html)
    assets = json.loads(match[1])
    for person in ("sera", "kai", "zoey", "sophia"):
        assets[person] = art("portraits/" + person)
    html = replace_once(html, "portrait(o.person,x+2,99,134,229)", "portrait(o.person,x-2,80,147,247)")
    for element, new in {"candy":"canes", "pastry":"cookie", "gift":"gift",
                         "cake":"yule-log", "bakery":"bakery"}.items():
        assets[element] = art(new)
    html = html[:match.start(1)] + json.dumps(assets, separators=(",",":")) + html[match.end(1):]
    begin = html.index("function drawBackground(){")
    end = html.index("\nfunction ", begin+1)
    html = html[:begin] + """function drawBackground(){
  ctx.fillStyle='#b1122c';ctx.fillRect(0,0,W,H);
  ctx.drawImage(images.bakery,0,0,720,380);
  ctx.fillStyle='#fff2dc';ctx.fillRect(0,340,720,8);
}
""" + html[end:]
    begin = html.index("function heart(x,y){")
    end = html.index("\nfunction ", begin+1)
    html = html[:begin] + """function heart(x,y){
  ctx.save();ctx.translate(x,y);ctx.strokeStyle='#fff5db';ctx.lineWidth=4;ctx.lineCap='round';
  for(let i=0;i<6;i++){
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-23);
    ctx.moveTo(-7,-17);ctx.lineTo(0,-12);ctx.lineTo(7,-17);ctx.stroke();ctx.rotate(Math.PI/3);
  }ctx.restore();
}""" + html[end:]
    html = palette(html, {"#e4cfbd":"#ae1836","#a58e7d":"#ffdc8b","#d984b1":"#c03643",
        "#ead6c4":"#fff7df","#dfc8b5":"#f6dfc5","#125d88":"#13503d","#f3d7d7":"#fff4dc",
        "#eeb4d0":"#f4c68e","#caa197":"#b94a35","#704957f2":"#aa1933f5","#704957":"#841128",
        "#3e2d424f":"#402e362c"})
    return style(html, "body{background:#5e1020}#app{background:#a71b31;box-shadow:0 8px 48px #310b1660}")


def supper(html):
    # Keep each finished meal's silhouette, add a star cookie on its serving plate.
    match = re.search(r"const EMBEDDED=(\{.*?\});", html)
    assets = json.loads(match[1])
    for person in ("seagull", "zuri", "oli", "chloe", "sera"):
        assets["portraits"][person] = art("portraits/" + person)
    cookie = Image.open(ART/"cookie.webp").convert("RGBA")
    cookie.thumbnail((55,55),Image.Resampling.LANCZOS)
    for index in range(8,12):
        dish = Image.open(io.BytesIO(base64.b64decode(assets["foods"][index].split(",")[1]))).convert("RGBA")
        dish.thumbnail((198,184),Image.Resampling.LANCZOS)
        plate = Image.new("RGBA",(226,206))
        plate.alpha_composite(dish,((206-dish.width)//2, (195-dish.height)//2))
        plate.alpha_composite(cookie,(161,144))
        assets["foods"][index] = webp(plate)
    html = html[:match.start(1)] + json.dumps(assets,separators=(",",":")) + html[match.end(1):]
    html = palette(html,{"#586f8b":"#a32432","#8eb4b0":"#db5d56","#fffef7":"#fffbea",
        "#e5efe6":"#fbd9b5","#37606730":"#17382d60","#736c6223":"#164d3c44"})
    css = """
body{background:#541020}
#app{background:#164c3e;isolation:isolate}
.scenery{z-index:-1;opacity:1;filter:none;background:#19654e}
.scenery>*{display:none}
#hud{background:linear-gradient(90deg,#ab1027 0%,#ab1027aa 18%,#0000 35%,#0000 70%,#a61023 100%),url(ROOM) center 11% / 100% auto;border-bottom:3px solid #ffcd71}
.wallet{background:#fff5db;color:#853024;border-color:#d39340}
#orders{background:repeating-linear-gradient(125deg,#ae132c 0 15px,#ce2335 15px 27px)}
.order{background:linear-gradient(140deg,#fff9e8,#fff1d8 70%,#f8cd9f);border:2px solid #ffd88b;box-shadow:0 3px 0 #761528}
.order.next{opacity:1;filter:none}
.order-title,.name{color:#8b1e2c}
.recipe{background:#fff9e9;border-color:#d8b877}.dish{background:#fff9eb;border-color:#c48e4c}
.progress span{background:#fff5db;color:#184a37}.progress .timer.low{background:#ffd4be;color:#7d1025}
.progress{background:#104c3d;color:#ffedbf;border-block:1px solid #dfb36a}
#app #board{background:url(CANES) left 8px top 9px / clamp(28px,8vw,46px) auto no-repeat,url(GIFT) right 8px bottom 9px / clamp(28px,8vw,46px) auto no-repeat,repeating-linear-gradient(0deg,transparent 0 25px,#ffffff0a 25px 27px),repeating-linear-gradient(90deg,transparent 0 28px,#142d281a 28px 55px),radial-gradient(ellipse at center,#398c69,#14523f)}
#app #hint{color:#fff8e0;text-shadow:0 1px 2px #28442e}
#controls{background:#ab1830;border-top:2px solid #efb963}#controls button{background:#f9e8c7;color:#67472b}
#controls #cook.ready,#next{background:#10744e;color:white}.popup-card{background:#fff8e6;border-color:#c12c36}
@media(orientation:landscape) and (min-width:600px){#orders{background:#a5132d}}
"""
    return style(html, css.replace("ROOM",art("bakery")).replace("CANES",art("canes")).replace("GIFT",art("gift")))


def cocoa(html):
    # Replace only two atlas cells. Collision radii, mass, and the eight other drinks stay original.
    match = re.search(r"const MEDIA=\{drinks:'([^']+)'\}",html)
    atlas = Image.open(io.BytesIO(base64.b64decode(match[1].split(",")[1]))).convert("RGBA")
    for index, name in [(5,"mint-cocoa"),(9,"cocoa")]:
        x0=round(index%5*atlas.width/5);x1=round((index%5+1)*atlas.width/5)
        y0=round(index//5*atlas.height/2); y1=round((index//5+1)*atlas.height/2)
        cup=Image.open(ART/(name+".webp")).convert("RGBA")
        cup.thumbnail((x1-x0-12,y1-y0-10),Image.Resampling.LANCZOS)
        atlas.paste((0,0,0,0),(x0,y0,x1,y1))
        atlas.alpha_composite(cup,(x0+(x1-x0-cup.width)//2,y0+(y1-y0-cup.height)//2))
    html = html[:match.start(1)] + webp(atlas) + html[match.end(1):]
    begin = html.index("function drawBackground(){")
    keep = html.index("if(table===0){c.fillStyle='#8d613c'",begin)
    html = html[:begin] + """const holidayRoom=new Image();
holidayRoom.onload=()=>{if(ready)drawBackground()};holidayRoom.src='ROOM';
function drawBackground(){const c=bctx;let g;
  c.fillStyle='#ae1b30';c.fillRect(0,0,W,H);
  if(holidayRoom.naturalWidth)c.drawImage(holidayRoom,0,0,W,489);
  c.save();c.beginPath();c.rect(0,460,W,H-460);c.clip();
  c.fillStyle='#bc253b';c.fillRect(0,460,W,H);
  c.strokeStyle='#f4998845';c.lineWidth=11;
  for(let x=-H;x<W+H;x+=45){c.beginPath();c.moveTo(x,460);c.lineTo(x+H,H);c.stroke()}
  c.restore();
""".replace("ROOM",art("bakery"))+html[keep:]
    html = palette(html,{"#8d613c":"#7c1528","#a97648":"#ab2837","#a97f45":"#a62739",
        "#ebc381":"#ffcd70","#efead2":"#fff6d9","#f6efd8":"#fffaf1","#d8e8dc":"#f0d5b3",
        "#92c2b6":"#caa15c","#fffef0":"#aa5d4d","#ffffefd9":"#7a3433","#6c624d":"#fff1d0","#9e442d":"#aa1932","To-Go Order":"Cocoa Order",
        "Beach Juice Merge":"Christmas Cocoa Bar","Preparing your beach juice bar":"Opening the cocoa bar"})
    # The base sample allows continued play after completion. Keep that action and hide the poster on resume.
    poster=uri((ROOT/"维护工具/hidden-controls/holiday.webp").read_bytes())
    html=replace_once(html,'<div class="coins">','<img id="cocoa-result" alt="Juicy Journey Christmas" hidden src="'+poster+'"><div class="coins">')
    html=replace_once(html,'function reset(){bodies=',"function reset(){document.getElementById('cocoa-result').hidden=true;bodies=")
    html=replace_once(html,"phase='complete';particles=[];","phase='complete';const poster=document.getElementById('cocoa-result');poster.hidden=false;window.jjGoldIris(poster);particles=[];")
    html=replace_once(html,"if(phase==='complete'){phase='play';goal=", "if(phase==='complete'){document.getElementById('cocoa-result').hidden=true;phase='play';goal=")
    iris=(ROOT/"维护工具/hidden-controls/gold-iris.js").read_text("utf8")
    html=replace_once(html,"</head>","<script>"+iris+"</script></head>")
    return style(html,"body{background:#65152a}.stage{background:#a51b2e}.stage .coins,.stage .tools,.stage .next{background:#ffefd8;color:#6e2230}.stage .status{background:#fff6e0;color:#912238}.order-progress>span{background:#c72a3b}#cocoa-result{position:absolute;inset:0;width:100%;height:100%;z-index:20;object-fit:contain;background:#183f31;pointer-events:none}#cocoa-result[hidden]{display:none}")


if __name__ == "__main__":
    for (source,destination,title), transform in zip(SAMPLES,[orders,supper,cocoa]):
        html=(ROOT/source/"index.html").read_text("utf8")
        out=transform(html)
        out=re.sub(r"<title>[^<]*</title>", "<title>"+title+" · Juicy Journey</title>",out,count=1)
        if len(out.encode())>=5_000_000:raise ValueError(destination+" exceeds 5 MB")
        folder=ROOT/destination
        folder.mkdir(exist_ok=True)
        (folder/"index.html").write_bytes(out.encode())
        print(destination,len(out.encode()))

