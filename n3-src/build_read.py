import json,sys,re
sys.stdout.reconfigure(encoding='utf-8')
S="C:/Users/tgg/AppData/Local/Temp/claude/s/365193412105/scratchpad"
R=json.load(open(S+"/rp.json",encoding='utf-8'))
out=[]
for s in R:
    B=[]; src=s['b']; i=0
    while i<len(src):
        b=src[i]
        # merge split instruction pieces (p short + ins)
        if b['t']=='p' and len(b['x'])==1 and len(b['x'][0])<=2 and i+1<len(src) and src[i+1]['t']=='ins':
            txt=b['x'][0]; j=i+1
            while j<len(src) and (src[j]['t']=='ins' or (src[j]['t']=='p' and len(src[j]['x'])==1 and len(src[j]['x'][0])<=2)):
                txt+=(src[j]['x'] if src[j]['t']=='ins' else src[j]['x'][0]); j+=1
            txt=txt.replace('１から４に','１から５に')
            B.append({'t':'ins','x':txt}); i=j; continue
        if b['t']=='ins' and B and B[-1]['t']=='ins': B[-1]['x']+=b['x']; i+=1; continue
        if b['t']=='q': B.append({'t':'q','n':b['n'],'q':b['q'].replace('\n',''),'o':b['o'],'a':b['a']})
        elif b['t']=='p' and len(b['x'])==1 and b['x'][0].startswith('ここまで'): B.append({'t':'nt','x':b['x']})
        else: B.append(b)
        i+=1
    k=s['key']
    lab={'b':'Bài ','o':'Ôn '}.get(k[0])
    if lab: lab+=k[1:]
    else: lab='Đề thử %s · Phần %s'%(k[1],'①' if k[2]=='a' else '②')
    out.append({'k':k,'lab':lab,'t':s['title'],'m':s['meta'],'b':B})
CH=[('Trạm 1 · Đoạn ngắn (短文)',['b1','b2','b3','b4','o1']),('Trạm 2 · Đoạn vừa (中文)',['b5','b6','b7','b8','o2']),
 ('Trạm 3 · Đoạn dài (長文) và tiêu đề báo',['b9','b10','b11','b12','o3']),('Trạm 4 · Tìm thông tin (情報検索)',['b13','b14']),
 ('Trạm 5 · Chữ, từ vựng, ngữ pháp',['b15','b16','b17','b18','b19','o4']),
 ('Đề thử 1 (74 câu)',['d1a','d1b']),('Đề thử 2 (74 câu)',['d2a','d2b'])]
js='// Luyện đọc hiểu N3 — tạo bởi n3-src/build_read.py\nconst N3_RC='+json.dumps(CH,ensure_ascii=False)+';\nconst N3_R='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
open('C:/Users/tgg/Documents/Ngothivi/Edu/JapaneseLanguge/data/n3-read.js','w',encoding='utf-8').write(js)
print(len(js), sum(1 for s in out for b in s['b'] if b['t']=='q'), [s['k'] for s in out if not s['b']])
# print the nt blocks
for s in out:
    for b in s['b']:
        if b['t']=='nt': print(s['k'],b['x'][:2])
