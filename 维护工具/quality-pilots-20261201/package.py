from pathlib import Path
import json,hashlib,zipfile,subprocess,shutil
from PIL import Image
C=Path(__file__).parent;root=C.parents[1]
review=C/'quality-review.json'
if not review.exists() or json.loads(review.read_text(encoding='utf-8')).get('decision')!='pass':
 raise SystemExit('Quality review has not passed. Keep the rejected pilots out of the production catalog.')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
specs=[
 ('merge-orders-live','动态订单合成样板','Live Orders','合成','Merge','M02','Drag identical items to merge. Double-tap a completed requested item to submit both order items.', 'Two customers; four valid merges; 260 coins. The final board holds until Retry.'),
 ('sera-market','Sera门店经营样板','Sera Market','经营','Tycoon','B01','Tap the floor or drag to move. Pick up supplies, deliver stock, carry cash to upgrade pads.','Serve 16 customers and purchase all three upgrades. No extra opening step.'),
 ('juice-line','果汁产线经营样板','Juice Line','经营','Tycoon','B03','Supply fruit, collect bottled juice, deliver to the counter, carry cash to upgrades.','Serve 18 customers and purchase all three upgrades. A full unattended belt jams and fails.')]
entries=[]
for id,name,en,typ,typen,ref,operation,ending in specs:
 d=root/id;p=d/'preview.png'
 if not p.exists():raise RuntimeError('Missing first-frame preview '+id)
 Image.open(p).convert('RGB').save(d/'preview.webp',quality=87,method=6)
 notes=('Character portraits are newly generated expression atlases based on local JJ Zuri and Chloe render references. This is sprite/expression animation with audio-envelope-driven mouth states, not native Live2D or Spine. The short customer voices are AI-generated with OpenAI gpt-4o-mini-tts and embedded as mono MP3. No online API is required at runtime. Item sprites come from the local JJ item library.' if id=='merge-orders-live' else 'Character art prototype: an actual skinned humanoid mesh from Quaternius Universal Base Characters Standard, CC0 1.0, with custom Sera-inspired hair, bow, fitted clothing, floral skirt material and procedural skeletal walk/carry animation. This is not a JJ official character model and does not claim matching original-game model fidelity. Environment meshes and effects are authored in code. The shared base mesh was verified against its included CC0 license; 22,340 triangles including custom clothing and hair, one armature, no missing textures on Blender import.')
 (d/'ASSET-NOTES.md').write_text('# Asset provenance\n\n'+notes+'\n\nReference family: '+ref+' in the [Feishu selection report](https://wccbj09ag5.feishu.cn/docx/TpyMdjszPoSWgPxNr5Nc5KmKnPf).\n\nNo background music. User-triggered effects are synthesized locally. Source and original generated assets remain in the local source folders.\n\n'+('Original base: https://quaternius.com/packs/universalbasecharacters.html\nLicense: https://creativecommons.org/publicdomain/zero/1.0/\n' if id!='merge-orders-live' else ''),encoding='utf-8')
 interfaces=('`window.JJPresentation.replacePortrait(person, dataURL)`, `replaceVoice(key, {src, text, duration, envelope})`, and `setEffectsAdapter(fn)`. Atlas frames are a 4×3 grid. Voice envelope is sampled at 30 Hz. Events: arrival, ready, thanks, wrong.' if id=='merge-orders-live' else '`window.JJBusiness.replaceCharacter(gltfJSON, optionalAdapter)` and `setEffectsAdapter(fn)`. A character adapter returns `{group, animate(dt, speed, time, carriedCount, cash)}`. The current default assumes the Quaternius Humanoid bone names; an official JJ rig requires a matching adapter. Effects: pick, merge, serve, coin, pay, unlock, bad.')
 (d/'README.md').write_text('# '+en+'\n\nIndependent portrait HTML quality pilot, 2026-12-01.\n\n'+operation+'\n\n'+ending+'\n\nControls: visible Auto Play and Retry; Space toggles Auto Play; Backspace retries. The first frame does not start Auto Play. On mobile, drag the floor to move in the business samples.\n\nNo BGM or music toggle. Effects and short character speech pause when hidden.\n\n## Replacement interfaces\n\n'+interfaces+'\n\n'+notes+'\n\nAsset details: [ASSET-NOTES.md](ASSET-NOTES.md).\n',encoding='utf-8')
 z=root/'下载包'/(id+'.zip')
 with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as f:
  for n in ['index.html','preview.webp','README.md','ASSET-NOTES.md']:f.write(d/n,n)
 entries.append({'id':id,'name':name,'nameEn':en,'type':typ,'typeEn':typen,'subtitle':en,'image':'preview.webp','desc':operation,'features':['Auto Play','Retry','No BGM','Replaceable character and effects adapters'],'operation':operation,'ending':ending,'reference':'Foodstars '+ref,'entry':id+'/index.html','zip':'下载包/'+id+'.zip','readme':id+'/README.md','htmlBytes':(d/'index.html').stat().st_size,'zipBytes':z.stat().st_size,'audio':{'backgroundMusic':False,'independentEffects':True,'pauseWhenHidden':True,'characterSpeech':id=='merge-orders-live'},'sizeLimitBytes':5000000,'htmlSha256':sha(d/'index.html'),'zipSha256':sha(z),'previewSha256':sha(d/'preview.webp'),'updated':'2026-12-01','revision':'quality-pilots-20261201','displayMode':'portrait-contained','locale':'en','controls':{'visible':True,'keyboard':{'Space':'toggle-auto','Backspace':'retry'}},'qualityPilot':True})
(C/'entries.json').write_text(json.dumps(entries,ensure_ascii=False,indent=2),encoding='utf-8')
# Build a clean catalog from HEAD plus this batch, without publishing concurrent Christmas edits.
stage=Path('C:/Users/barof/AppData/Local/Temp/jj-quality-publication');stage.mkdir(exist_ok=True)
head=json.loads(subprocess.check_output(['git','show','HEAD:samples.json'],cwd=root).decode('utf-8'));head['samples']=[s for s in head['samples'] if s['id'] not in {x['id'] for x in entries}]+entries;head['updated']='2026-12-01'
(stage/'samples.json').write_text(json.dumps(head,ensure_ascii=False,indent=2),encoding='utf-8')
for f in ['build-catalog.cjs','english-catalog.cjs','gallery-template.html']:
 out=stage/'维护工具'/f;out.parent.mkdir(exist_ok=True);out.write_bytes(subprocess.check_output(['git','show','HEAD:维护工具/'+f],cwd=root))
for s in head['samples']:
 p=stage/s['entry'];p.parent.mkdir(parents=True,exist_ok=True)
 with p.open('wb') as f:f.truncate(s['htmlBytes'])
subprocess.run(['node',str(stage/'维护工具/build-catalog.cjs')],cwd=stage,check=True)
# Preserve local concurrent changes, then add this batch to the working catalog as well.
p=root/'samples.json';live=json.loads(p.read_text(encoding='utf-8'));live['samples']=[s for s in live['samples'] if s['id'] not in {x['id'] for x in entries}]+entries;live['updated']='2026-12-01';p.write_text(json.dumps(live,ensure_ascii=False,indent=2),encoding='utf-8')
subprocess.run(['node',str(root/'维护工具/build-catalog.cjs')],cwd=root,check=True)
ignore=root/'.gitignore';content=ignore.read_text(encoding='utf-8')
for e in entries:
 id=e['id'];rule='!/'+id+'/'
 if rule not in content:content+='\n'+rule+'\n/'+id+'/*\n'+''.join('!/'+id+'/'+n+'\n' for n in ['index.html','preview.webp','README.md','ASSET-NOTES.md'])
ignore.write_text(content,encoding='utf-8')
print(json.dumps({'samples':len(head['samples']),'new':[(x['id'],x['htmlBytes']) for x in entries],'cleanCatalog':str(stage)},ensure_ascii=False))
