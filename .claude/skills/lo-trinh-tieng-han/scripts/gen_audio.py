"""python -I gen_audio.py <thư mục có tts.json, dialogs.json> <thư mục repo LearnLG_audio>
Tạo tts/<mã>.mp3 (SunHi) và nghe/<tên>.mp3 (hai giọng, ghép bằng ffmpeg). Bỏ qua file đã có."""
import asyncio,json,os,subprocess,sys,tempfile,edge_tts
src,repo=sys.argv[1],sys.argv[2]
tts=json.load(open(os.path.join(src,'tts.json'),encoding='utf8'))
dl=json.load(open(os.path.join(src,'dialogs.json'),encoding='utf8'))
os.makedirs(os.path.join(repo,'tts'),exist_ok=True);os.makedirs(os.path.join(repo,'nghe'),exist_ok=True)
VO={'A':'ko-KR-SunHiNeural','B':'ko-KR-InJoonNeural'}
sem=asyncio.Semaphore(6)
async def save(text,voice,path):
    async with sem:
        for a in range(4):
            try: await edge_tts.Communicate(text,voice).save(path);return
            except Exception: await asyncio.sleep(1+a)
        raise RuntimeError('lỗi tạo giọng: '+text)
async def single(k,t):
    p=os.path.join(repo,'tts',k+'.mp3')
    if not(os.path.exists(p) and os.path.getsize(p)>500): await save(t,VO['A'],p)
async def dialog(name,lines,tmp):
    if os.path.exists(os.path.join(repo,'nghe',name+'.mp3')):return name,None
    parts=[]
    for i,l in enumerate(lines):
        p=f'{tmp}/{name}_{i}.mp3';await save(l[2:].strip(),VO[l[0]],p);parts.append(p)
    return name,parts
def build(name,parts,tmp):
    sil=f'{tmp}/sil.wav'
    if not os.path.exists(sil):
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','0.7',sil],check=True)
    wavs=[]
    for p in parts:
        w=p+'.wav';subprocess.run(['ffmpeg','-loglevel','error','-y','-i',p,'-ac','1','-ar','24000',w],check=True);wavs+=[w,sil]
    lst=f'{tmp}/{name}.txt';open(lst,'w').write(''.join("file '"+w.replace('\\','/')+"'\n" for w in wavs))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',lst,'-ac','1','-ar','44100','-b:a','48k',os.path.join(repo,'nghe',name+'.mp3')],check=True)
async def main():
    with tempfile.TemporaryDirectory() as tmp:
        await asyncio.gather(*[single(k,t) for k,t in tts.items()])
        res=await asyncio.gather(*[dialog(n,l,tmp) for n,l in dl.items()])
        for n,parts in res:
            if parts:build(n,parts,tmp)
    print('xong: tts',len(tts),'hội thoại',len(dl))
asyncio.run(main())
