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
    text=replace(text,'this.rootLayer_1.scheduleOnce(function(){i.default.PlaySound("end"),t.rootLayer_1.ShowEndView()},.5)','this.rootLayer_1.ShowEndView()')
    start = text.index("e.prototype.PlayStartPage=function")
    end = text.index("e.prototype.ShowEndView=",start)
    text = text[:start]+"e.prototype.PlayStartPage=function(){this.StartPage.active=false;this.scheduleOnce(()=>a.default.StartShowingFinger(),0)},"+text[end:]
    text=replace(text,"</head>","<style>#splash{display:none!important}</style></head>")
    text=replace(text,'<div id="splash" style="background:#000">','<div id="splash" style="display:none!important">')
    text=replace(text,"if(J.hidden)stopEffects();","if(J.hidden){stopEffects();parent.winterFeedback.stop()}")
    text=replace(text,"this.mergeTimes+=1,this.RemovePieceInfo(t.coor)","this.mergeTimes+=1,window.__JJ.showUpgrade(o.node),parent.winterFeedback.play('merge'),this.RemovePieceInfo(t.coor)")
    text=replace(text,"Clearup=function(t){this.RemovePieceInfo(t.coor,!0)","Clearup=function(t){parent.winterFeedback.play('collect');this.RemovePieceInfo(t.coor,!0)")
    a=text.index("e.prototype.InitStagePieces=function")
    b=text.index("e.prototype.CreatePiece=function",a)
    text=text[:a]+"""e.prototype.InitStagePieces=function(){
      this.PieceInfoStack=[];this.bakingMerges=0;this.finishedHouse=null;this.presentingHouse=false;
      const center=this.GetCenterCoor();
      const pantry=[c.PieceType.toast,c.PieceType.croissant,c.PieceType.juice,c.PieceType.sundae,c.PieceType.coffee];
      for(let y=0;y<this.length_Y;y++){
        this.PieceInfoStack[y]=[];
        for(let x=0;x<this.length_X;x++){
          const dx=x-center.x,dy=y-center.y,spot=cc.v2(x,y);
          if(dx>=-2&&dx<=1&&Math.abs(dy)<=1){
            const folded=(dx===-2||dx===1)&&dy!==0;
            const piece=this.CreatePiece(spot,c.PieceType.bread,folded?2:1);
            if(dy===-1&&dx===-1)this._guideStartPiece=piece;
            if(dy===-1&&dx===0)this._guideEndPiece=piece;
          }else if(Math.abs(dx)>2||Math.abs(dy)>2){
            const piece=this.CreatePiece(spot,pantry[(x+3*y)%pantry.length],1+(x+y)%2);
            piece.node.opacity=158;
          }
        }
      }
      this.UpdateRecipe();
    },e.prototype.UpdateRecipe=function(){
      const pieces=this.PieceInfoStack.flat().filter(p=>p&&p.type===c.PieceType.bread);
      const active=Math.min(...pieces.map(p=>p.typeRef));
      const order=parent.document.getElementById('bake-order');
      order.querySelector('#house-count').textContent=this.bakingMerges+'/11';
      order.querySelectorAll('.ingredient').forEach((el,i)=>{
        el.classList.toggle('active',i+1===active);
        el.classList.toggle('done',i+1<active);
      });
    },"""+text[b:]
    text=replace(text,"this.UpgradePiece(o),t.status","this.UpgradePiece(o),o.type===c.PieceType.bread&&(this.bakingMerges++,this.UpdateRecipe(),o.typeRef===5&&(this.finishedHouse=o.script)),t.status")
    # The order focuses on the house. Ingredient upgrades do not spawn bonus coins into its working area.
    text=replace(text,"e.prototype.CreateBonusPiece=function(t,e){","e.prototype.CreateBonusPiece=function(t,e){if(this.PieceInfoStack[t.y]?.[t.x]?.type===c.PieceType.bread)return null;")
    # Let the native hint demonstrate the initial guaranteed pair once. Auto uses the real input path.
    a=text.index("e.prototype.update=function(t){if(this.mergeTimes>20")
    b=text.index("e.prototype.FindRandomPiece=function",a)
    text=text[:a]+"""e.prototype.update=function(){
      const house=this.finishedHouse;
      if(!house||this.presentingHouse||!house.upgradeSettled||house.eff_merge.node.active)return;
      this.presentingHouse=true;
      const node=house.node,origin=cc.view.getVisibleOrigin(),size=cc.view.getVisibleSize();
      const center=node.parent.convertToNodeSpaceAR(cc.v2(origin.x+size.width/2,origin.y+size.height/2));
      node.zIndex=100;
      cc.tween(node).to(.28,{x:center.x,y:center.y,scale:2.55},{easing:'quadOut'})
        .delay(1).call(()=>{if(!c.default.isGameOver)c.default.GameOver()}).start();
    },e.prototype.StartShowingFinger=function(){
      if(this._isShowedFinger)return;
      this._isShowedFinger=true;
      const graphic=this.fingerNode.children[0];
      graphic.setAnchorPoint(18/135,1-9/177);graphic.setPosition(0,0);
      this.scheduleOnce(()=>{
        if(!this._coastTouched&&!window.__JJ.auto&&!window.__JJ.hidden&&!c.default.isGameOver)this.RunGuide(false,true)
      },.8)
    },"""+text[b:]
    text=replace(text,"OnTouchStart=function(t){if(!this._isHiding){r.default.OnTouch()","OnTouchStart=function(t){if(!this._isHiding){r.default.rootGameStage._coastTouched=true;r.default.OnTouch()")
    for event in ("OnTouchStart","OnTouchMove","OnTouchEnd"):
        marker="prototype."+event+"=function(t){"
        text=replace(text,marker,marker+"if(r.default.rootGameStage?.finishedHouse)return;")
    text=replace(text,"function plan(){if(!J.ready", "function plan(){if(!J.ready||comps('GameStage')[0]?.finishedHouse")
    start=text.index("e.prototype.Upgrade=function(){")
    end=text.index("e.prototype.Shake=function()",start)
    upgrade=text[start:end].replace("var t=this;","var t=this;this.upgradeSettled=false;")
    upgrade=upgrade.replace('this.eff_merge.setAnimation','this.eff_merge.timeScale=1.3,this.eff_merge.setAnimation')
    for duration in (".25",".15",".1"):
        upgrade=upgrade.replace(".to("+duration+",",".to("+duration+"/1.3,")
    upgrade=replace(upgrade,'.start(),this.SetIconSpriteFrameByType','.call(()=>{this.upgradeSettled=true}).start(),this.SetIconSpriteFrameByType')
    text=text[:start]+upgrade+text[end:]
    text=replace(text,"cc.tween(this.fingerNode).stop(),this.fingerNode.active=!1","if(window.__JJ.dragHand)return;cc.Tween.stopAllByTarget(this.fingerNode);this.fingerNode.active=false")
    text=replace(text,".union().repeat(2).delay(.2).call(function(){i.fingerNode.active=!1}",".delay(.2).call(function(){i.fingerNode.active=!1}")
    text=replace(text,"J.auto=!!m.value;J.userEffects=true;","if(J.auto!==!!m.value)J.dismissGuide();J.auto=!!m.value;J.userEffects=true;if(J.auto)parent.winterFeedback.unlock();else parent.winterFeedback.pause();")
    text=replace(text,"J.hidden=!!value;","J.hidden=!!value;parent.winterFeedback.setHidden(J.hidden);if(J.hidden)J.dismissGuide?.();")
    text=replace(text,"await drag(p.a,p.b):tap(p.n)","await drag(p.a,p.b):(J.auto?await demoTap(p.n):tap(p.n))")
    start=text.index("async function drag(a,b)")
    end=text.index("function buttonPlan()",start)
    result="""J.showUpgrade = piece => {
      const ring=halo(piece,true);
      cc.tween(ring).delay(.38).to(.32,{opacity:0}).call(()=>{if(cc.isValid(ring))ring.destroy()}).start();
    };
"""
    text=text[:start]+(HERE/"coast-drag.js").read_text("utf8")+"\n"+result+text[end:]
    # Start in the middle of the visible board, away from the clipped outer rows and the logo.
    text=replace(text,"comps('Piece').filter(c=>visible(c.node)&&c.pieceInfo&&!c._isHiding","comps('Piece').filter(c=>visible(c.node)&&c.pieceInfo?.type===6&&!c._isHiding")
    marker="for(let i=0;i<qs.length;i++)"
    pos=text.index(marker,text.index("if(ID==='coast-merge'){"))
    text=text[:pos]+"const center=cc.v2(cc.winSize.width/2,cc.winSize.height/2);qs.sort((a,b)=>a.pieceInfo.typeRef-b.pieceInfo.typeRef||world(a.node).sub(center).magSqr()-world(b.node).sub(center).magSqr());"+text[pos:]
    return replace(text,"step()}},850);","step()}},2100/demoSpeed);")


def parent(html, arrangement):
    with wave.open(str(HERE/"coast-pop.wav"),"rb") as audio:
        assert (audio.getframerate(),audio.getnchannels(),audio.getsampwidth())==(24000,1,2)
        pcm=base64.b64encode(audio.readframes(audio.getnframes())).decode()
    script=(HERE/"coast-feedback.js").read_text("utf8").replace("COAST_POP_PCM",pcm)
    track=(HERE.parent.parent/"media/cozy-christmas-swing.m4a").read_bytes()
    script=replace(script,"HOLIDAY_MUSIC_AAC",base64.b64encode(track).decode())
    script=replace(script,"HOLIDAY_MUSIC_RATE","1.3" if arrangement=="coast" else "1")
    script=replace(script,"HOLIDAY_MIX_GAIN",".22" if arrangement=="workshop" else ".33")
    html=replace(html,"<head>","<head><script>"+script+"</script>")
    return replace(html,"installed.add(doc);","""installed.add(doc);
    const unlockSound = e => { if(e.isTrusted && (e.type !== 'keydown' || e.code === 'Space')) owner.winterFeedback.unlock() };
    for(const name of ['keydown','pointerdown','touchend']) win.addEventListener(name,unlockSound,{capture:true,passive:true});""")


def treasure_sound(html):
    html=parent(html,"treasure")
    a=html.index("if(kind==='merge'){const pitch=")
    b=html.index("else if(kind==='coin')",a)
    html=html[:a]+"if(kind==='merge'){window.winterFeedback.play('merge')} "+html[b:]
    html=replace(html,"function reset(){","function reset(){window.winterFeedback.reset();")
    html=replace(html,"if(phase==='ended')reset();ensureSfx();","if(phase==='ended')reset();window.winterFeedback.unlock();ensureSfx();")
    html=replace(html,"function pause(){playing=false;","function pause(){window.winterFeedback.pause();playing=false;")

    html=replace(html,"hidden=!v||document.hidden;","hidden=!v||document.hidden;window.winterFeedback.setHidden(hidden);")
    html=replace(html,"setHidden:v=>{hidden=v;","setHidden:v=>{hidden=v;window.winterFeedback.setHidden(v);")
    return replace(html,"function stopSfx(){","function stopSfx(){window.winterFeedback.stop();")


def beach(text):
    # The final diamond's arrival owns success. The generic game-over event can fire during opening.
    text=replace(text,"if(type===EV.GAME_OVER){if(box?.displayIndex===4&&state.phase==='opening')finish();return;}","if(type===EV.GAME_OVER)return;")
    # Wait for the displayed wallet amount as well as the last reward flight.
    start=text.index("h.prototype.updateNumberAnim=function")
    end=text.index('h.prototype,"moneyNumLabel"',start)
    wallet=replace(text[start:end],"}}).start()", "}}).call(()=>{if(e===s.GameManager.diamondNum){c.getComponent(cc.Label).string=String(e);cc.systemEvent.emit('jj-workshop-wallet-settled')}}).start()")
    text=text[:start]+wallet+text[end:]
    text=replace(text,"if(++landed===10)this.scheduleOnce(finish,.5)","if(++landed===10)cc.systemEvent.once('jj-workshop-wallet-settled',()=>this.scheduleOnce(finish,.5),this)")
    text=replace(text,"this.moneyNum=0,this.diamondNum=0","this.moneyNum=120,this.diamondNum=0")
    text=replace(text,"autoStop(){state.auto=false;}","autoStop(){state.auto=false;parent.winterFeedback.pause();}")
    text=replace(text,"state.auto=true;hand?.hideHand();","state.auto=true;parent.winterFeedback.unlock();hand?.hideHand();")
    text=replace(text,"setHidden(h){state.hidden=!!h;","setHidden(h){state.hidden=!!h;parent.winterFeedback.setHidden(h);")
    marker="return playEffect(name,false,...args)"
    text=replace(text,marker,"if(name==='click1'){parent.winterFeedback.play('merge');return}"+marker)
    text=replace(text,"if(h){cc.audioEngine.stopAll();","if(h){parent.winterFeedback.stop();cc.audioEngine.stopAll();")
    marker="state.phase='playing';state.ready=true;"
    return replace(text,marker,"const stage=cc.find('Canvas/game');stage.scale=.90;stage.y=-67;"+marker)


def beach_controls(html):
    html=replace(html,"const inner=()=>frame.contentWindow?.__JJ;","let pendingAuto=false;const inner=()=>frame.contentWindow?.__JJ;")
    html=replace(html,"function retry(){window.__JJEndcard","function retry(){pendingAuto=false;window.winterFeedback.reset();window.__JJEndcard")
    html=replace(html,"getState:()=>inner()?.getState()||{phase:'loading'}","getState:()=>load.hidden&&inner()?.getState()||{phase:'loading'}")
    html=replace(html,"const a=inner();if(!a)return;","const a=inner();if(!load.hidden||!a){pendingAuto=!pendingAuto;return}")
    html=replace(html,"result.textContent=type==='success'?", "window.winterFeedback.end();result.textContent=type==='success'?")
    return replace(html,"load.hidden=true;visibility()","load.hidden=true;visibility();if(pendingAuto){pendingAuto=false;inner()?.autoStart()}")
