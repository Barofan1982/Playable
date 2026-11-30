"""Check the reskins against original board geometry and run their native demos."""
import asyncio,io
from PIL import Image
from playwright.async_api import async_playwright
from build import EDITS,ROOT

states={'dinner':"window.__mergeCook?.state()", 'tree':"window.__qa?.state()", 'fruit':"window.__qa?.state()", 'sushi':"window.__playableQA?.state()"}
ready={'dinner':'s?.ready','tree':'s?.loaded','fruit':"s?.remaining===51",'sushi':"s&&Object.keys(s).length>1&&document.querySelector('iframe')?.contentWindow?.cc?.director?.getScene()"}
async def check(browser,row):
    mode,slug,parent=row[:3];vp={'width':360,'height':640}
    ctx=await browser.new_context(viewport=vp,has_touch=True,offline=True)
    # Legacy Merge & Cook's optional QA snapshot references a retired sound flag.
    await ctx.add_init_script('window.sound = false')
    async def load(folder):
        p=await ctx.new_page();p.set_default_timeout(20000)
        await p.goto((ROOT/folder/'index.html').as_uri()+'?qa=1')
        await p.wait_for_function('()=>{const s='+states[mode]+';return !!('+ready[mode]+')}')
        await p.wait_for_timeout(450)
        return p
    p=await load(slug);orig=await load(parent)
    async def fingerprint(pg):
        layout=await pg.locator('main canvas,main iframe,main header').evaluate_all("ns=>ns.map(n=>[n.tagName,n.id,...['x','y','width','height'].map(k=>Math.round(n.getBoundingClientRect()[k]))])")
        s=await pg.evaluate(states[mode])
        keys={'dinner':['cols','rows','initial','remaining'],'tree':['goal','columnHeights','pending'],'fruit':['remaining','current','capacity','columnHeights'],'sushi':['boardSize','level','score']}[mode]
        return layout,{k:s[k] for k in keys if k in s}
    assert await fingerprint(orig)==await fingerprint(p),slug
    await orig.close();await p.bring_to_front()
    assert await p.locator('#objective,#counter,#stage .slots,.wreath,.stageNote,#stage .menu').count()==0
    image=await p.screenshot();Image.open(io.BytesIO(image)).convert('RGB').save(ROOT/slug/'preview.webp',quality=90)
    await p.keyboard.press('Space')
    await p.wait_for_function("window.__holidayVideo?.state().active",timeout=240000)
    try:
        await p.wait_for_function("document.querySelector('#jj-holiday-video video').ended",timeout=17000)
    except Exception:
        print(slug,await p.evaluate("""()=>{const v=document.querySelector('#jj-holiday-video video');return [v.currentTime,v.duration,v.paused,v.muted,v.readyState,v.error?.message,document.hidden,__holidayVideo.state()]}"""),flush=True)
        raise
    await p.keyboard.press('Backspace')
    await p.wait_for_function("window.__holidayVideo && !window.__holidayVideo.state().active")
    await p.set_viewport_size({'width':844,'height':390})
    await p.wait_for_timeout(200)
    box=await p.locator('canvas,iframe').first.bounding_box();assert box['x']>=-1 and box['y']>=-1
    print(slug,'native layout matches; demo, video, retry OK',flush=True)
    await ctx.close()

async def main():
    async with async_playwright() as p:
        async def isolated(row):
            browser=await p.chromium.launch(channel='chrome',args=['--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
            try:await check(browser,row)
            finally:await browser.close()
        results=await asyncio.gather(*(isolated(row) for row in EDITS),return_exceptions=True)
        for row,r in zip(EDITS,results):
            if isinstance(r,Exception):print(row[1],repr(r),flush=True)
        assert not any(isinstance(r,Exception) for r in results)
if __name__=='__main__':asyncio.run(main())
