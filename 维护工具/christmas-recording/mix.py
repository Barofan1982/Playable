"""Render review MP4 files with the same shared music/SFX/CTA mix."""
import json,subprocess,wave
from pathlib import Path
import numpy as np
from build import HERE,ROOT,ART,EDITS
OUT=ROOT/'评审/圣诞录屏加速'
RATE=48000
def pcm(path,filter=None):
 args=['ffmpeg','-v','error','-i',str(path)]
 if filter:args+=['-af',filter]
 return np.frombuffer(subprocess.check_output(args+['-f','f32le','-ac','2','-ar',str(RATE),'-']),dtype='<f4').reshape(-1,2).copy()
def duration(path):
 return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(path)]))
def main():
 bg=pcm(ROOT/'media/cozy-christmas-swing.m4a','atempo=1.3')
 pop=pcm(ART/'coast-pop.wav')
 cta=pcm(ART/'holiday-cta.mp4','atempo=1.3')
 for _,slug,_,_ in EDITS:
  report=OUT/(slug+'.json')
  if not report.exists():continue
  r=json.loads(report.read_bytes());end=r['doneAt'];n=round(end*RATE)
  envelope=np.full(n,.34,dtype=np.float32)
  sfx=np.zeros((n,2),dtype=np.float32)
  events=r.get('soundEvents',[{'at':hit,'gain':.78} for hit in r['hits']])
  for event in events:
   start=round(event['at']*RATE);stop=min(n,start+len(pop))
   sfx[start:stop]+=pop[:stop-start]*event['gain']
   stop=min(n,start+round(RATE*.18))
   envelope[start:stop]=np.minimum(envelope[start:stop],np.linspace(.23,.34,stop-start))
  sound=np.tile(bg,(int(np.ceil(n/len(bg))),1))[:n]*envelope[:,None]+sfx
  begin=round(r['ctaAt']*RATE);stop=min(n,begin+len(cta));sound[begin:stop]+=cta[:stop-begin]*.65
  fade=round(.9*RATE);sound[-fade:]*=np.linspace(1,0,fade)[:,None]
  if np.abs(sound).max()>.97:sound*=.97/np.abs(sound).max()
  audio=OUT/(slug+'.wav')
  with wave.open(str(audio),'wb') as f:
   f.setparams((2,2,RATE,0,'NONE','not compressed'));f.writeframes((sound*32767).astype('<i2').tobytes())
  # The raw capture ends with the final screenshot. Retain a short final hold.
  raw=Path(r['raw'])
  frames=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(raw),'-vf','fps=25,scale=8:8','-f','rawvideo','-pix_fmt','rgb24','-']),dtype=np.uint8).reshape(-1,8,8,3).mean(axis=(1,2))
  marks=np.where((frames[:,0]<6)&(frames[:,1]>245)&(frames[:,2]>115)&(frames[:,2]<140))[0]
  assert len(marks),slug+' calibration marker missing'
  lead=(marks[-1]+1)/25
  target=OUT/(slug+'.mp4')
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(lead),'-i',str(raw),'-i',str(audio),'-t',str(end),'-map','0:v','-map','1:a','-vf','fps=30','-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',str(target)],check=True)
  print(slug,round(duration(target),2),target.stat().st_size,flush=True)
if __name__=='__main__':main()
