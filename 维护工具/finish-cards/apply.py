"""Offline post-build step. Run after the individual generators, before catalog and ZIP creation."""
from pathlib import Path
import sys,json,re
root=Path(__file__).resolve().parent
def read(f):return (root/f).read_text(encoding='utf-8-sig')
themes=json.loads(read('themes.json'))
sprites=json.loads(read('sprites.json'))
def patch(s,a,b):
 if s.count(a)!=1:raise ValueError(('expected exactly one marker',a[:90],s.count(a)))
 return s.replace(a,b)
def build(name,s):
 i,d=next((k,t) for k,t in enumerate(themes) if t['id']==name)
 if i==76:
  assert '1.818vw' in s and 'width:49%' in s
  return s
 start='<!-- jj-finish:start -->'
 if start in s:s=s[:s.index(start)]+s[s.index('<!-- jj-finish:end -->')+len('<!-- jj-finish:end -->'):]
 hide=[];delay=0;reward='0';bind=None
 if i<3:
  expr="doc.querySelector('#end.show')?(doc.querySelector('#end.failed')?'failure':'success'):''"
  hide=['#end.show']
 elif i<=38 or i in [58,60,61,63,64,78,79]:
  ok="phase==='complete'";loss="phase==='failure'"
  if i in [10,11,34,35,38]:ok="phase==='won'";loss="phase==='lost'"
  if 12<=i<=15:ok="stats.expandedAt!=null&&upgrades.every(u=>u.done)";delay=1750
  if i in [9,10,11,12,13,14,15]:hide=['#ending' if i==9 else '#success']
  if i==5:hide=['#holiday-result']
  if i in [5,26,63,64]:s=s.replace("window.jjGoldIris($('end'));",'').replace("window.jjGoldIris(poster);",'')
  if i in [6,7,64]:delay=300
  if 16<=i<=22:
   ok="S.phase==='win'"+("&&!!arrowLevel" if i==22 else '')
   loss="S.phase==='fail'";delay=710
   if i!=22:hide=['#result']
  if i in [24,25]:
   ok="phase==='won'&&levelIndex==="+('LEVELS' if i==24 else 'levels')+".length-1"
   loss="phase==='failed'"if i==24 else "false" # Let the player undo.
   delay=430
  if i in [26,63]:
   ok="s.phase==='won'&&document.getElementById('end').classList.contains('open')"
   loss='false';hide=['#end.open'];reward="window.__stack.state().coins"
  if i in [27,28,29,30,31]:
   ok="s.phase==='won'";loss="s.phase==='lost'";delay=520
   if i in [27,28,30]:hide=['#result']
  if i in [32,33]:
   ok="window.__qa.state().status==="+("'complete'"if i==32 else "'won'")
   loss="window.__qa.state().status==='failed'";delay=430
  if i==34:hide=['#result'];delay=350
  if i in [35,38]:hide=['#overlay.open']
  if i in [36,37]:ok="state.status==='success'";loss="state.status==='failed'";delay=520
  if i in [58,61]:ok="phase==='success'";delay=550
  if i==60:ok="phase==='ended'";delay=240
  if i==64:hide=['#cocoa-result']
  if i==78:ok='E.modal==="ending"';loss='false'
  if i==79:ok="round==='won'";loss="round==='failed'";delay=1150
  probe=f"({ok})?'success':({loss})?'failure':''"
  if i in [32,33]:
   expr="window.__qa?("+probe+"):''"
  else:
   if i==79:marker='function endRound(outcome) {'
   else:
    marker=re.search(r'window\.__(?:jigsaw|mergeCook|drinkMerge|sushiBelt|hiddenJourney|cupShooter|hotel|flowers|journeyBatch|sevenPlayable|stickerShop|dotLink|snake|stack|bridge|qa|QA|JJ|native)\s*=',s)[0]
    if i in [3,4,5,6,7,8,9,23,64]:marker="if(new URLSearchParams(location.search).has('qa'))"+("{\n "if i in [3,4]else '')+marker
    if i==34:marker='window.__playableQA=window.__qa='
   if 'window.__jjTerminal='not in s:
    s=patch(s,marker,"window.__jjTerminal=()=>"+probe+";"+marker)
   expr="window.__jjTerminal?.()"
 elif i==77:
  expr="doc.querySelector('#ending.visible')?'success':''";hide=['#ending.visible']
  reward="doc.querySelector('#earned').textContent.replace(/[^0-9]/g,'')"
 else:
  expr="(window.__holidayVideo?.state().active?window.__holidayVideo.state().kind:window.__JJEndcard?.state().active?window.__JJEndcard.state().kind:'')"
  hide=['#jj-holiday-video','#jj-brand-end']
  if i==71:reward="doc.querySelector('#engine')?.contentWindow?.__JJSushiGate?.snapshot()?.coins"
  # Disallow the embedded engine's auto-fullscreen attempt. Keep the outer game controls and card visible.
  if 'iframe.srcdoc=html}' in s:
   s=patch(s,'iframe.srcdoc=html}',"""iframe.srcdoc=html.replace("enableAutoFullScreen:function(t){t&&t!==this._autoFullScreen","enableAutoFullScreen:function(t){t=false;t&&t!==this._autoFullScreen")}""")
  # Existing wrappers retain their pause, coin/settlement checks, reset and result signals.
  s=re.sub(r'poster="data:image/webp;base64,[A-Za-z0-9+/=]+"','poster="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="',s)
  s=s.replace('window.jjGoldIris?.(overlay);','/* JJFinal handles the reveal. */')
  if i>=65 and 'const bytes=Uint8Array.from(atob(' in s:
   k=s.index("video.id='jj-end-video'")
   if 'video.src=URL.createObjectURL' in s[k:]:
    a=s.index("const bytes=Uint8Array.from(atob('",k)
    b=s.index("const download=",a)
    s=s[:a]+s[b:]
    a=s.index('function sync(){',k);b=s.index('\n  function ',a)
    s=s[:a]+'function sync(){/* Settlement is rendered by JJFinal. */}'+s[b:]
    s=s.replace('ended:video.ended,playing:active&&!video.paused','ended:active,playing:false')
    if i>=68:
     a=s.index("const v=document.querySelector('#jj-end-video');",s.index('function transition(){'))
     b=s.index('window.winterFeedback=',a)
     s=s[:a]+"""const version=epoch;
 function fade(){
  if(version!==epoch)return;
  const multiplier=Math.max(0,1-(nativeNow()-ctaAt)/900);
  if(gain)gain.gain.setValueAtTime(.34*multiplier,ctx.currentTime);
  if(!multiplier){track.pause();doneAt=nativeNow();playing=false;return}
  nativeRAF(fade);
 }nativeRAF(fade);
}
"""+s[b:]
 h=','.join(hide)+'{display:none!important}'if hide else ''
 if i==78:h='html.jj-finished #modal{visibility:hidden!important}'
 if i in [22,25]:h='html.jj-finished #result{visibility:hidden!important}'
 if i in [6,64]:
  s=s.replace("if(time<celebrate||phase==='complete'||phase==='finishing'){ctx.save();","if(phase!=='complete'&&(time<celebrate||phase==='finishing')){ctx.save();")
 if i==7:s=s.replace("if(phase==='complete'||phase==='finishing'){ctx.fillStyle","if(phase==='finishing'){ctx.fillStyle")
 if i==8:s=s.replace("if(phase==='celebrate'||phase==='complete'){const p=", "if(phase==='celebrate'){const p=")
 if i in [29,31]:
  s=s.replace("if(s.phase!=='won'&&s.phase!=='lost')return;const win=s.phase==='won';fillRect(", "if(s.phase!=='won'&&s.phase!=='lost'||window.__jjFinishCard?.state().visible)return;const win=s.phase==='won';fillRect(")
  s=s.replace("if(s.phase!=='won'&&s.phase!=='lost')return;ctx.fillStyle='rgba(40", "if(s.phase!=='won'&&s.phase!=='lost'||window.__jjFinishCard?.state().visible)return;ctx.fillStyle='rgba(40")
 if i in [36,37]:s=s.replace("if(paused||state.status!=='playing'){ctx.fillStyle=", "if(paused&&state.status==='playing'){ctx.fillStyle=")
 if i in [77,78,79]:bind=read('reset.js')
 if i==79:h='#install,#result{display:none!important}'
 # Single inlined copy for each HTML.
 block=read('card.html').strip()
 values=dict(FONT=sprites['font'],THEME=json.dumps(d,ensure_ascii=False,separators=(',',':')),READ=expr,DELAY=str(delay),HIDE=h,REWARD=reward,ROUTE=read('route.js')+(bind or ''),LOGO=sprites['264'],COIN=sprites['247']if reward!='0'else 'data:,')
 for pos,key in zip('LMR',d['art']):values[pos]=sprites[str(key)]
 if reward=='0':block=block.replace('<img src="@COIN" alt="Coins">','')
 block=re.sub(r'@([A-Z]+)',lambda m:values[m[1]],block)
 # Real-time Sera versions add a victory performance without changing the CTA route.
 if 'window.__jjPortrait={show:' in s:
  block=block.replace('if(visible){visible=false;','if(visible){window.__jjPortrait?.stop();visible=false;')
  block=block.replace(' size();doc.fonts?.load'," size();\n if(value==='success')window.__jjPortrait?.show(sub);\n doc.fonts?.load")
  block=block.replace("+'em';\n}\nfunction poll(){","+'em';\n sub.querySelector('.jj-jump')?.fit?.();\n}\nfunction poll(){")
 if name in ('avalanche-rescue','water-tower','ball-fire-rescue','water-valve-rescue') and 'function victory(st,t,clock)' in s:
  # Keep the stage clear while the character lands. Only the bottom board receives the success card.
  block=block.replace(" title.style.fontSize='2.97em';"," if(last==='success'){\n  // Keep the upper rescue scene unobstructed. Use the board bounds, including on wide displays.\n  const r=doc.querySelector('#game').getBoundingClientRect(),scale=r.width/720;\n  sub.querySelector('.veil').style.cssText='place-items:end center;box-sizing:border-box;padding-bottom:'+Math.max(0,host.clientHeight-r.bottom+30*scale)+'px;background:linear-gradient(transparent '+(r.bottom-599*scale)+'px,#071337de '+(r.bottom-426*scale)+'px)';\n  card.style.fontSize=(.0168*r.width)+'px';\n }\n"+" title.style.fontSize='2.97em';")
  if name=='water-tower':
   block=block.replace('due=performance.now()+710','due=performance.now()+(value==="success"?0:710)')
 k=s.rindex('</body>');s=s[:k]+block+s[k:]
 assert len(s.encode('utf8'))<5000000,(name,len(s.encode('utf8')))
 return s
if __name__=='__main__':
 for name in (sys.argv[1:]or[d['id']for d in themes]):
  f=Path(name)/'index.html';new=build(name,f.read_text(encoding='utf8'))
  f.write_bytes(new.encode())
  print(name,len(new.encode()))
