"""Apply the collection controls and November static artwork to standalone builds."""
import base64
import hashlib
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
ART = HERE / "holiday.webp"
RUNTIME = ROOT / "维护工具/品牌落版20261013/runtime.js"
START = '<!-- jj-hidden-controls -->'
END = '<!-- /jj-hidden-controls -->'

def replace_image(html, key, art):
    images = re.compile(r'data:image/[a-zA-Z0-9.+-]+;base64,([A-Za-z0-9+/=]+)')
    def swap(match):
        digest = hashlib.sha256(base64.b64decode(match[1])).hexdigest()
        return art if digest == key else match[0]
    return images.sub(swap, html)

def migrate(folder):
    file = folder / "index.html"
    html = file.read_bytes().decode("utf-8")
    sample = folder.name
    art = "data:image/webp;base64," + base64.b64encode(ART.read_bytes()).decode()
    html = re.sub(re.escape(START) + ".*?" + re.escape(END), "", html, flags=re.S)
    if sample in ("merge-cook", "stack-merge"):
        keys = json.loads((HERE/"legacy-images.json").read_text("utf8"))
        html = replace_image(html, keys[sample], art)
    if sample == "stack-merge":
        html = html.replace("w*.252", "w*.18").replace("h*.768", "h*.84").replace("w*.497", "w*.64").replace("h*.074", "h*.085")
        html = html.replace("Juicy Journey beach party. Play Now.", "Juicy Journey holiday celebration. Download Now.")
        html = html.replace('aria-label="Play Now"', 'aria-label="Download Now"')
    if sample == "food-merge-demo":
        html = re.sub(r'canvas.onpointerdown=e=>\{if\(!ready\)return;e.preventDefault\(\);if\(controlGesture\).*?canvas.onpointercancel=cancelGesture;', '', html, flags=re.S)
        html = html.replace("Space or tap: play and pause. Backspace or long press: reset.", "Space or one-finger hold: play and pause. Backspace or two-finger hold: reset.")
        html = html.replace("Press Space or tap to play or pause. Backspace or a long press resets to the first frame.", "Space or one-finger hold to play or pause. Backspace or two-finger hold to reset.")
        html = html.replace("tap:'play/pause',hold:'reset'", "hold:'play/pause',twoFingerHold:'reset'")
    def update_end(match):
        config = re.search(r'const config\s*=\s*(\{[^}]+\})', match[1])
        if not config:
            raise ValueError(sample + ": missing endcard options")
        options = json.loads(config[1])
        options.pop("videoBytes", None)
        script = RUNTIME.read_text("utf8").replace("__JJ_ENDCARD_CONFIG__",json.dumps(options)).replace("__JJ_ENDCARD_POSTER__",json.dumps(art))
        return '<script id="jj-endcard-runtime">' + script + '</script>'
    html = re.sub(r'<script id="jj-endcard-runtime">([\s\S]*?)</script>',update_end,html)
    ids = ['auto','autoBtn','autoButton','wideAuto','retry','wideRetry','retryBtn','retryButton',
           'resultRetry','endRetry','tryAgain','replay','reset','pause']
    for btn_id, label in re.findall(r'<button\b[^>]*?\bid="([\w-]+)"[^>]*>([^<]{1,30})</button>',html,re.I):
        if re.fullmatch(r'\s*(PLAY AGAIN|TRY AGAIN|REPLAY|RESTART|RETRY)\s*',label,re.I): ids.append(btn_id)
    hidden = ','.join('#'+i for i in dict.fromkeys(ids))
    style = hidden+'{display:none!important}.wide-auto-tools{display:none!important}'
    # Keep mixed footers and their native buttons, collapse all-demo rows.
    for tag in ['footer','nav','div','section']:
        pattern = r'(?P<open><'+tag+r'\b[^>]*>)(?P<body>\s*(?:<button\b[^>]*>[^<]*</button>\s*)+)</'+tag+'>'
        def mark(row):
            controls = re.findall(r'<button\b([^>]*)>',row['body'])
            if all(any(re.search(r'\bid="'+i+r'"',b) for i in ids) for b in controls):
                return row[0] if 'data-jj-demo-row' in row['open'] else row[0].replace(row['open'],row['open'][:-1]+' data-jj-demo-row>',1)
            return row[0]
        html = re.sub(pattern,mark,html,flags=re.I)
    style += '[data-jj-demo-row]{display:none!important}'
    full = 'width:min(100vw,56.25dvh)!important;height:min(100dvh,177.7778vw)!important'
    if sample in {'chef-merge','sushi-clear','harbor-merge','harbor-rescue','coast-memory','coast-merge','shell-merge','beach-treasure','treasure-map'}:
        style += '#app{'+full+'}'
    if sample.startswith('recipe-'):
        style += '.app{'+full+'}.stage{inset:0!important}'
    if sample in {'lava-pins','juice-drop','hidden-room','fruit-well'}:
        style += '#gameShell{'+full+'}'
    if sample in {'tile-pyramid','tile-valley'}:
        style += '.app{'+full+'}canvas{height:100%!important}.overlay,.loading{bottom:0!important}'
    if sample in {'tile-fruit','tile-garden'}:
        style += '#shell{'+full+'}#scene{height:100%!important}'
    if sample == 'order-merge': style += '#app{width:min(100vw,56.25dvh,540px)!important}'
    if sample == 'town-clear': style += 'main{width:min(100vw,56.25dvh)!important}'
    if sample == 'stone-tiles': style += '#app{width:min(100vw,calc(100dvh * 720 / 1180))!important}'
    if sample == 'juice-sort': style += '#game-shell{'+full+'}'
    if sample == 'merge-cook':
        html = html.replace("autoButton.disabled=!ready||autoRunning||phase==='complete'", "autoButton.disabled=!ready||phase==='complete'")
        html = html.replace("if(!ready||phase==='finish'||phase==='complete'||autoRunning||active||gesture)return;autoRunning=true;", "if(!ready||phase==='finish'||phase==='complete'||gesture)return;if(autoRunning){autoRunning=false;updateUI();return;}autoRunning=true;")
    html = html.replace("until you Use Backspace or a two-finger hold to restart", "until you restart")
    html = html.replace("Use Backspace or a two-finger hold to restart to play again", "Use Backspace or a two-finger hold to play again")
    if sample == 'stack-merge':
        html = html.replace("$('end').classList.add('open');}", "$('end').classList.add('open');window.jjGoldIris($('end'));}")
    if sample == 'merge-cook':
        html = html.replace("phase='complete';finishFoods=[];", "phase='complete';showHolidayPoster();finishFoods=[];")
        if 'function showHolidayPoster()' not in html:
            html = html.replace('function reset(){', """function showHolidayPoster(){
  let poster=document.getElementById('holiday-result');
  if(!poster){
    poster=document.createElement('img');poster.id='holiday-result';
    poster.alt='Juicy Journey holiday celebration. Download Now.';
    Object.assign(poster.style,{position:'absolute',inset:'0',width:'100%',height:'100%',objectFit:'contain',zIndex:'8',background:'#243e35'});
    document.getElementById('stage').append(poster);
  }
  poster.src=background.src;poster.hidden=false;window.jjGoldIris(poster);
}
function reset(){document.getElementById('holiday-result')?.remove();""",1)
    html = re.sub(r'(?i)\b(?:please )?(?:tap|click|press) (?:the )?retry(?: button)?\b', 'Use Backspace or a two-finger hold to restart',html)
    scripts = (HERE/'controls.js').read_text('utf8')
    if sample in {'merge-cook','stack-merge','christmas-supper'} or 'id="jj-endcard-runtime"' in html:
        scripts += (HERE/'gold-iris.js').read_text('utf8')
    payload = START+'<style>'+style+'</style><script>'+scripts+'</script>'+END
    html = re.sub(r'(<head\b[^>]*>)',lambda m:m[1]+payload,html,count=1,flags=re.I)
    data = html.encode()
    if len(data) >= 5_000_000: raise ValueError((sample,len(data)))
    file.write_bytes(data)

if __name__ == '__main__':
    samples = json.loads((ROOT/'samples.json').read_text('utf8'))['samples']
    for entry in samples:
        if len(sys.argv) == 1 or entry['id'] in sys.argv[1:]: migrate(ROOT/entry['id'])

