"""Input, presentation, and sound changes for the Christmas Coast edition."""
import base64
import json
import wave
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
# The engine preloads AudioClip records at startup, even though gameplay now plays one shared PCM sample.
SILENT_MP3 = "//MgxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zIsQnAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MgxE8AAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zIMR2AAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU="


def replace(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f"Coast source changed at {old[:55]}")
    return text.replace(old,new,1)


def assets(resources):
    def visit(obj):
        if isinstance(obj,list):
            for v in obj: visit(v)
        elif isinstance(obj,dict):
            if obj.get("__type__")=="cc.SpriteFrame":
                frame=obj["content"]
                if frame["name"].startswith("qizi_"):
                    frame["offset"]=[0,0]
            elif obj.get("__type__")=="cc.Node" and obj.get("_name")=="icon" and obj.get("_anchorPoint",{}).get("y")==.2:
                obj["_anchorPoint"]["y"]=.5
                obj["_trs"]["array"][0:2]=[0,0]
            else:
                for v in obj.values(): visit(v)
    for key in resources:
        if key.endswith(".mp3"):
            resources[key]=SILENT_MP3
        elif key.endswith(".json") and ('qizi_' in resources[key] or '"icon"' in resources[key]):
            doc=json.loads(resources[key])
            visit(doc)
            resources[key]=json.dumps(doc,ensure_ascii=False,separators=(",",":"))


def centered(sprite):
    bounds = sprite.getchannel("A").point(lambda a: 255 if a>=24 else 0).getbbox()
    if not bounds: return sprite
    x,y,r,b = bounds
    moved = Image.new("RGBA",sprite.size)
    moved.paste(sprite,((sprite.width-x-r)//2,(sprite.height-y-b)//2))
    return moved


def child(text):
    start = text.index("e.prototype.PlayStartPage=function")
    end = text.index("e.prototype.ShowEndView=",start)
    text = text[:start]+"e.prototype.PlayStartPage=function(){this.StartPage.active=false;this.scheduleOnce(()=>a.default.StartShowingFinger(),0)},"+text[end:]
    text=replace(text,"</head>","<style>#splash{display:none!important}</style></head>")
    text=replace(text,'<div id="splash" style="background:#000">','<div id="splash" style="display:none!important">')
    text=replace(text,"if(J.hidden)stopEffects();","if(J.hidden){stopEffects();parent.winterFeedback.stop()}")
    text=replace(text,"this.mergeTimes+=1,this.RemovePieceInfo(t.coor)","this.mergeTimes+=1,window.__JJ.showUpgrade(o.node),parent.winterFeedback.play('merge'),this.RemovePieceInfo(t.coor)")
    text=replace(text,"Clearup=function(t){this.RemovePieceInfo(t.coor,!0)","Clearup=function(t){parent.winterFeedback.play('collect');this.RemovePieceInfo(t.coor,!0)")
    start=text.index("async function drag(a,b)")
    end=text.index("function buttonPlan()",start)
    result="""J.showUpgrade = piece => {
      const ring=halo(piece,true);
      cc.tween(ring).delay(.38).to(.32,{opacity:0}).call(()=>{if(cc.isValid(ring))ring.destroy()}).start();
    };
"""
    text=text[:start]+(HERE/"coast-drag.js").read_text("utf8")+"\n"+result+text[end:]
    # Start in the middle of the visible board, away from the clipped outer rows and the logo.
    marker="for(let i=0;i<qs.length;i++)"
    pos=text.index(marker,text.index("if(ID==='coast-merge'){"))
    text=text[:pos]+"const center=cc.v2(cc.winSize.width/2,cc.winSize.height/2);qs.sort((a,b)=>world(a.node).sub(center).magSqr()-world(b.node).sub(center).magSqr());"+text[pos:]
    return replace(text,"step()}},850);","step()}},2100);")


def parent(html):
    with wave.open(str(HERE/"coast-pop.wav"),"rb") as audio:
        assert (audio.getframerate(),audio.getnchannels(),audio.getsampwidth())==(24000,1,2)
        pcm=base64.b64encode(audio.readframes(audio.getnframes())).decode()
    script=(HERE/"coast-feedback.js").read_text("utf8").replace("COAST_POP_PCM",pcm)
    html=replace(html,"<head>","<head><script>"+script+"</script>")
    return replace(html,"installed.add(doc);","""installed.add(doc);
    const unlockSound = e => { if(e.isTrusted && (e.type !== 'keydown' || e.code === 'Space')) owner.winterFeedback.unlock() };
    for(const name of ['keydown','pointerdown','touchend']) win.addEventListener(name,unlockSound,{capture:true,passive:true});""")


def treasure_sound(html):
    html=parent(html)
    a=html.index("if(kind==='merge'){const pitch=")
    b=html.index("else if(kind==='coin')",a)
    html=html[:a]+"if(kind==='merge'){window.winterFeedback.play('merge')} "+html[b:]
    return replace(html,"function stopSfx(){","function stopSfx(){window.winterFeedback.stop();")


def beach(text):
    marker="return playEffect(name,false,...args)"
    text=replace(text,marker,"if(name==='click1'){parent.winterFeedback.play('merge');return}"+marker)
    text=replace(text,"if(h){cc.audioEngine.stopAll();","if(h){parent.winterFeedback.stop();cc.audioEngine.stopAll();")
    marker="state.phase='playing';state.ready=true;"
    return replace(text,marker,"const stage=cc.find('Canvas/game');stage.scale=.90;stage.y=-67;"+marker)


def beach_controls(html):
    html=replace(html,"const inner=()=>frame.contentWindow?.__JJ;","let pendingAuto=false;const inner=()=>frame.contentWindow?.__JJ;")
    html=replace(html,"function retry(){window.__JJEndcard","function retry(){pendingAuto=false;window.winterFeedback.stop();window.__JJEndcard")
    html=replace(html,"getState:()=>inner()?.getState()||{phase:'loading'}","getState:()=>load.hidden&&inner()?.getState()||{phase:'loading'}")
    html=replace(html,"const a=inner();if(!a)return;","const a=inner();if(!load.hidden||!a){pendingAuto=!pendingAuto;return}")
    return replace(html,"load.hidden=true;visibility()","load.hidden=true;visibility();if(pendingAuto){pendingAuto=false;inner()?.autoStart()}")
