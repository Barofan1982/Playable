"""Register the independently preserved 760660 v4 recording edition."""
import copy,hashlib,json,subprocess,zipfile
from build import ROOT
slug='christmas-cookie-fast'
folder=ROOT/slug
sha=lambda b:hashlib.sha256(b).hexdigest()
report=json.loads((ROOT/'评审/圣诞录屏加速'/f'{slug}.json').read_bytes())
assert not report['errors'] and len(report['hits'])==12
assert report['settlement']['displayCoins']==560 and report['settlement']['completed']==[0,1,2,3]
notes='760660 v4 录屏版。保留四个真实订单、八次食材合成、560 金币完整到账，以及 v3 的 Sera/Zoey 构图调整。隐藏教学遮挡和底部空栏，棋盘保持原始等比格位。动作按 1.3 倍速运行，每次新产物留出识别时间。'
audio='使用与前七款相同的 Suno Cozy Christmas Swing AAC，1.3 倍速、保持音高；同一套采样合成音，收款音降低音量。视频 CTA 以 1.3 倍速播放，原声与 BGM 连续混合，最后 0.9 秒淡出。'
readme=f'''# Christmas Cookie Orders v4

{notes}

{audio}

Space 开始/暂停，Backspace 重试。完整录屏实测 {report['doneAt']:.2f} 秒。只在四单完成、金币到账、所有交单动作结束后转场，录到 window.recordAudio.state().doneAt 非空再收尾。

## 视频首帧封面

[CTA 封面 JPG](cover.jpg) 提取自用户圣诞 CTA 第 3.5 秒。正式 MP4 在开头插入此图恰好一帧（30 fps），第 2 帧进入完整实录。音画轨道同步顺延一帧，最后完整 CTA 保留。封面另作为独立 JPG 随成片入库。

## 复现

运行 python 维护工具/christmas-recording/cookie.py。构建源为维护工具/christmas-recording/cookie-source-v3.html，与原版目录独立。旧 v3 不覆盖。
'''
(folder/'README.md').write_text(readme,encoding='utf8')
(folder/'ASSET-NOTES.md').write_text('# Source and audio\n\n'+notes+'\n\n'+audio+'\n\n封面来自用户视频原帧，不是新生成图。素材编号 760660，v4；正式录屏和文案入库交由录制对话完成。\n',encoding='utf8')
mf=ROOT/'samples.json';data=json.loads(mf.read_bytes())
row=next((s for s in data['samples'] if s['id']==slug),None)
if row is None:
 row=copy.deepcopy(next(s for s in data['samples'] if s['id']=='christmas-cookie-orders'));data['samples'].append(row)
b=(folder/'index.html').read_bytes()
row.update(id=slug,name='圣诞饼干工坊 v4',nameEn='Christmas Cookie Orders v4',subtitle='Christmas Cookie Orders v4',desc=notes+' '+audio,operation='Space 自动演示，Backspace 重试。',ending='四单完成、560 金币到账后进入视频 CTA，配乐连续混音并淡出。',derivedFrom='christmas-cookie-orders',entry=slug+'/index.html',readme=slug+'/README.md',zip='下载包/'+slug+'.zip',image='preview.webp',htmlBytes=len(b),htmlSha256=sha(b),previewSha256=sha((folder/'preview.webp').read_bytes()),revision='cookie-v4-'+sha(b)[:10],updated='2026-12-01',recordingSeconds=round(report['doneAt']+1/30,2),recordingCover=slug+'/cover.jpg')
row['audio']=dict(backgroundMusic=True,independentEffects=True,pauseWhenHidden=True,generator='Suno',theme='Cozy Christmas Swing',sharedFile='media/cozy-christmas-swing.m4a',tempoRatio=1.3,continueThroughCta=True,fadeOutSeconds=.9)
row['brandEndcard']=dict(type='video',playbackRate=1.3,sourceSeconds=4,transition='gold-iris',musicMix=True,cta='platform-store')
archive=ROOT/row['zip']
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
 for name in ['index.html','preview.webp','cover.jpg','README.md','ASSET-NOTES.md']:z.write(folder/name,name)
with zipfile.ZipFile(archive) as z:assert z.read('index.html')==b
row.update(zipBytes=archive.stat().st_size,zipSha256=sha(archive.read_bytes()))
mf.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
assert json.loads(mf.read_bytes())==data
subprocess.run(['node',str(ROOT/'维护工具/prepare-repository.cjs')],cwd=ROOT,check=True)
print(row['revision'],row['recordingSeconds'])
