"""Package the seven reviewed recording editions without touching other samples."""
import copy,hashlib,json,subprocess,zipfile
from build import ROOT,HERE,EDITS
sha=lambda b:hashlib.sha256(b).hexdigest()
manifest=ROOT/'samples.json'
data=json.loads(manifest.read_bytes())
for source,slug,title,rate in EDITS:
    sample=next((r for r in data['samples'] if r['id']==slug),None)
    if sample is None:
        sample=copy.deepcopy(next(r for r in data['samples'] if r['id']==source))
        sample.update(id=slug,derivedFrom=source,nameEn=title,name={'christmas-treasure-fast':'圣诞宝箱加速版','christmas-workshop-fast':'圣诞工坊加速版','christmas-coast-mix':'圣诞海岸混音版'}[slug])
        data['samples'].append(sample)
    sample['nameEn']=title
    if slug=='christmas-gingerbread':sample['name']='姜饼试玩'
    sample.update(entry=slug+'/index.html',zip='下载包/'+slug+'.zip',readme=slug+'/README.md',image='preview.webp')
    metrics=json.loads((ROOT/'评审/圣诞录屏加速'/(slug+'.json')).read_bytes())
    assert not metrics['errors'] and metrics['doneAt'] and metrics['hits']
    notes='录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。CTA 视频以 1.3 倍速播放，原声与 BGM 混合，最后 0.9 秒同步淡出。'
    if source=='christmas-orchard':notes+='录屏关卡保留原选列、横竖三同与固定格位规则，精简为 14 次投放，使用新绘制的圣诞小镇背景。'
    if source=='christmas-gingerbread':notes+='16 个姜饼、圣诞树、礼盒和节日甜点替换原寿司图集。'
    folder=ROOT/slug
    (folder/'README.md').write_text('# '+title+'\n\n'+notes+'\n\nSpace 开始或暂停自动演示，Backspace 重试。手机单指长按开始。实际评审录屏时长 '+str(round(metrics['doneAt'],1))+' 秒。\n',encoding='utf8')
    (folder/'ASSET-NOTES.md').write_text('# '+title+'\n\n'+notes+'\n素材与构建脚本保存在 维护工具/christmas-recording。先运行 holiday-puzzles/build.py，再运行 christmas-recording/build.py。每个输出独立。\n',encoding='utf8')
    raw=(folder/'index.html').read_bytes()
    assert len(raw)<5_000_000
    sample.update(desc=notes,operation='Space 自动演示，Backspace 重试。',ending='成品完成后进入加速 CTA，BGM 连续混音，结尾淡出。',htmlBytes=len(raw),htmlSha256=sha(raw),previewSha256=sha((folder/'preview.webp').read_bytes()),revision='record-'+sha(raw)[:10],updated='2026-11-30',recordingSeconds=round(metrics['doneAt'],2))
    sample['audio']=dict(backgroundMusic=True,independentEffects=True,pauseWhenHidden=True,generator='Suno',theme='Cozy Christmas Swing',sharedFile='media/cozy-christmas-swing.m4a',tempoRatio=1.3,continueThroughCta=True,fadeOutSeconds=.9)
    sample['brandEndcard']=dict(type='video',playbackRate=1.3,sourceSeconds=4,cta='platform-store',musicMix=True)
    archive=ROOT/sample['zip']
    with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for file in ['index.html','preview.webp','README.md','ASSET-NOTES.md']:
            z.writestr(zipfile.ZipInfo(file,date_time=(2026,11,30,0,0,0)),(folder/file).read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    with zipfile.ZipFile(archive) as z:assert z.read('index.html')==raw
    sample.update(zipBytes=archive.stat().st_size,zipSha256=sha(archive.read_bytes()))
manifest.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
subprocess.run(['node',str(ROOT/'维护工具/prepare-repository.cjs')],cwd=ROOT,check=True)
