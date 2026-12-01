"""Record native autoplay, timing and sound events, then mix a review MP4."""
import asyncio,json,io,sys,subprocess
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright
from build import ROOT,HERE,EDITS
OUT=ROOT/'评审/圣诞录屏加速'
OUT.mkdir(parents=True,exist_ok=True)
async def check(pw,row):
 source,slug,title,rate=row
 b=await pw.chromium.launch(channel='chrome',args=['--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--autoplay-policy=no-user-gesture-required'])
 c=await b.new_context(viewport={'width':720,'height':1280},record_video_dir=str(OUT/'raw'),record_video_size={'width':720,'height':1280})
 await c.add_init_script('window.sound=false')
 p=await c.new_page();errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 await p.goto((ROOT/slug/'index.html').as_uri()+'?qa=1')
 await p.wait_for_function("""()=>{
 const f=document.querySelector('iframe');
 if(f)return !!(f.contentWindow?.__JJ?.getState?.()?.ready || f.contentWindow?.cc?.director?.getScene());
 const q=window.__mergeCook||window.__qa;
 if(q)return !!(q.state().ready||q.state().loaded||q.state().phase==='playing');
 const a=document.querySelector('#auto');return a&&!a.disabled;
}""",timeout=35000)
 await p.wait_for_timeout(2500 if 'sushi' in slug else 500)
 await p.evaluate("document.addEventListener('jj:result',()=>{window.__recordedSettlement=window.__JJ?.getState?.()})")
 preview=await p.screenshot()
 Image.open(io.BytesIO(preview)).convert('RGB').save(ROOT/slug/'preview.webp',quality=90)
 await p.evaluate("""()=>{const m=document.createElement('div');m.id='record-calibration';m.style.cssText='position:fixed;inset:0;background:rgb(0,255,128);z-index:2147483647';document.body.append(m)}""")
 await p.wait_for_timeout(400)
 await p.evaluate("document.getElementById('record-calibration').remove()")
 await p.keyboard.press('Space')
 await p.wait_for_function("recordAudio.state().started")
 await p.wait_for_timeout(1200)
 await p.screenshot(path=str(OUT/(slug+'-action.png')))
 try:await p.wait_for_function("recordAudio.state().doneAt!==null",timeout=120000)
 except Exception:
  print(slug,'FAILED',await p.evaluate("recordAudio.state()"),errors[:2],flush=True)
  await p.screenshot(path=str(OUT/(slug+'-failed.png')))
  await b.close();return
 state=await p.evaluate('recordAudio.state()')
 state['settlement']=await p.evaluate('window.__recordedSettlement||null')
 if slug=='christmas-cookie-fast':
  final=state['settlement'];assert final['completed']==[0,1,2,3] and final['coins']==560 and final['displayCoins']==560 and not final['motion'] and not final['serving'],final
 await p.screenshot(path=str(OUT/(slug+'-end.png')))
 state['errors']=errors;state['slug']=slug
 print(slug,{k:v for k,v in state.items() if k!='hits'},'sfx',len(state['hits']),flush=True)
 await c.close();raw=await p.video.path();await b.close()
 state['raw']=str(raw)
 (OUT/(slug+'.json')).write_text(json.dumps(state,indent=2),encoding='utf8')
async def main():
 async with async_playwright() as p:
  rows=[r for r in EDITS if not sys.argv[1:] or r[1] in sys.argv[1:]]
  # Two processes limit decoder contention and maintain smooth game capture.
  gate=asyncio.Semaphore(2)
  async def run(row):
   async with gate:
    try:await check(p,row)
    except Exception as e:print(row[1],repr(e),flush=True)
  await asyncio.gather(*(run(r) for r in rows))
if __name__=='__main__':asyncio.run(main())
