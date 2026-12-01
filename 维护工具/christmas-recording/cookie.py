"""Build 760660 v4 from the preserved, portrait-corrected v3 source."""
import base64,re
from pathlib import Path
from build import ROOT,HERE,ART,function

DEST=ROOT/'christmas-cookie-fast'

def build_cookie():
    s=(HERE/'cookie-source-v3.html').read_text(encoding='utf8')
    # Replace the old poster component, including its fixed settlement timeout.
    s,n=re.subn(r'<script id="jj-endcard-runtime">.*?</script>','',s,flags=re.S)
    assert n==1
    s=function(s,'sound',"function sound(kind){if(hidden||document.hidden)return;if(kind==='merge')window.recordAudio.play(.78);else if(kind==='coin')window.recordAudio.play(.18)}")
    s=s.replace("sound('coin');s.coinCount=arrived;","if(arrived===8)sound('coin');s.coinCount=arrived;")
    s=s.replace('drawServing();drawTutorial();drawEffects()','drawServing();drawEffects()')
    # Leave a readable hold on each newly merged item at the faster game rate.
    s=s.replace("nextAuto=clock+(m.kind==='merge'?650:200)","nextAuto=clock+(m.kind==='merge'?1100:200)")
    s=s.replace('function reset(){epoch++;','function reset(){window.winterFeedback?.reset();epoch++;')
    s=s.replace('function stopAuto(){auto=false;','function stopAuto(){window.winterFeedback?.pause();auto=false;')
    s=s.replace('function visibility(value){hidden=value;','function visibility(value){window.winterFeedback?.setHidden(value);hidden=value;')
    css='html,body{margin:0;overflow:hidden}#app{width:min(100vw,56.25dvh)!important;height:100dvh!important;max-height:none;border-radius:0;box-shadow:none}#scene{width:100%;height:100%;aspect-ratio:9/16}footer{display:none!important}'
    s=s.replace('</head>','<style>'+css+'</style></head>',1)
    runtime=(HERE/'runtime.js').read_text('utf8').replace('RECORD_RATE','1.3').replace('RECORD_TRACK',base64.b64encode((ROOT/'media/cozy-christmas-swing.m4a').read_bytes()).decode()).replace('RECORD_POP',base64.b64encode((ART/'coast-pop.wav').read_bytes()).decode())
    runtime=runtime.replace('const hits=[];','const hits=[],soundEvents=[];')
    runtime=runtime.replace('function sound(){','function sound(level=.78){').replace('v.gain.value=.78;','v.gain.value=level;')
    runtime=runtime.replace('hits.push((t-recordStart)/1000);','hits.push((t-recordStart)/1000);soundEvents.push({at:(t-recordStart)/1000,gain:level});')
    runtime=runtime.replace('hits.length=0;','hits.length=0;soundEvents.length=0;').replace('hits:hits.slice()','hits:hits.slice(),soundEvents:soundEvents.slice()')
    s=s.replace('<head>','<head><script>'+runtime+'</script>',1)
    end=(ART/'video-endcard.js').read_text('utf8').replace('HOST_SELECTOR','#scene').replace('VIDEO_DATA',base64.b64encode((ART/'holiday-cta.mp4').read_bytes()).decode())
    end=end.replace("function show(value='success'){","function present(value='success'){")
    end=end.replace('    sync();\n    const engine','    sync();\n    window.jjGoldIris?.(overlay);\n    const engine')
    end=end.replace('  function hide(){',"""  let pending=false,finishEpoch=0;
  function show(value='success'){
    if(active||pending)return false;
    pending=true;const token=++finishEpoch;let settledAt=null;
    function wait(now){
      if(token!==finishEpoch)return;
      const st=window.__JJ?.getState();
      const settled=value!=='success'||(st?.completed.length===4&&st.displayCoins===st.coins&&!st.motion&&!st.serving);
      if(settled&&!document.hidden){
        settledAt??=now;
        if(now-settledAt>=650){pending=false;present(value);return}
      }else settledAt=null;
      window.__realRAF(wait);
    }
    window.__realRAF(wait);return true;
  }
  function hide(){finishEpoch++;pending=false;""")
    end=end.replace('settling:false','settling:pending')
    iris=(HERE.parent/'hidden-controls/gold-iris.js').read_text('utf8')
    s=s.replace('</body>','<script>'+iris+'\n'+end+'</script></body>')
    s=re.sub('<title>.*?</title>','<title>Christmas Cookie Orders — Recording v4</title>',s,count=1)
    DEST.mkdir(exist_ok=True)
    b=s.encode('utf8');assert len(b)<5_000_000
    (DEST/'index.html').write_bytes(b)
    print('christmas-cookie-fast',len(b))

if __name__=='__main__':build_cookie()
