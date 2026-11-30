"""Archive the tested output, refresh catalog entries, and verify unrelated records."""
from html import escape
import hashlib
import json
import subprocess
import zipfile
from build import EDITS, ROOT

def digest(data):
    return hashlib.sha256(data).hexdigest()

def main():
    path=ROOT/'samples.json'
    manifest=json.loads(path.read_bytes())
    editions={row[1] for row in EDITS}
    existing=[r for r in manifest['samples'] if r['id'] not in editions]
    new=[]
    for mode,slug,source,title,zh,desc in EDITS:
        dest=ROOT/slug
        data=(dest/'index.html').read_bytes()
        preview=(dest/'preview.webp').read_bytes()
        assert len(data)<5_000_000 and len(preview)>2000
        notes=('沿用 '+source+' 的完整原引擎、棋盘位置和交互。原图集、场景或材质作节日换色；松枝与蝴蝶结取自用户圣诞参考图。原音效与圣诞视频落版内嵌。无需联网读取媒体。')
        (dest/'ASSET-NOTES.md').write_text('# '+title+'\n\n'+notes+'\n',encoding='utf8')
        package=ROOT/'下载包'/(slug+'.zip')
        members=['index.html','preview.webp','README.md','ASSET-NOTES.md']
        with zipfile.ZipFile(package,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
            for member in members:
                info=zipfile.ZipInfo(member,date_time=(2026,11,30,0,0,0))
                z.writestr(info,(dest/member).read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
        with zipfile.ZipFile(package) as z:
            assert all(z.read(k)==(dest/k).read_bytes() for k in members)
        orig=next(r for r in existing if r['id']==source)
        new.append(dict(id=slug,name=zh,nameEn=title,type=orig['type'],typeEn=orig['typeEn'],image='preview.webp',
                        desc=desc,operation=desc,ending='成品展示与最后动作结束后，金色调圆形转场接四秒圣诞视频 CTA。',
                        derivedFrom=source,entry=slug+'/index.html',zip='下载包/'+slug+'.zip',readme=slug+'/README.md',
                        htmlBytes=len(data),htmlSha256=digest(data),zipBytes=package.stat().st_size,zipSha256=digest(package.read_bytes()),
                        previewSha256=digest(preview),audio=dict(backgroundMusic=False,independentEffects=True,pauseWhenHidden=True),
                        brandEndcard=dict(type='video',transition='gold-iris-video',transitionMs=750,resultHoldMs=(2600 if mode=='sushi' else 850),durationSeconds=4,cta='platform-store'),
                        revision='skin-'+digest(data)[:10],updated='2026-11-30',displayMode='portrait-contained',locale='en'))
    manifest['samples']=existing+new
    path.write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf8')
    subprocess.run(['node',str(ROOT/'维护工具/prepare-repository.cjs')],cwd=ROOT,check=True)
    actual=json.loads(path.read_bytes())['samples']
    assert [r for r in actual if r['id'] not in editions]==existing
    assert [r['id'] for r in actual[-4:]]==[r['id'] for r in new]
    catalog=(ROOT/'index.html').read_text(encoding='utf8')
    for r in new:
        assert r['entry'] in catalog and escape(r['nameEn']) in catalog
if __name__=='__main__':
    main()
