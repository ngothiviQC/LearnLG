import json,re,sys
sys.stdout.reconfigure(encoding='utf-8')
S="C:/Users/tgg/AppData/Local/Temp/claude/s/365193412105/scratchpad"
P=json.load(open(S+"/r.json",encoding='utf-8'))
def L(pg):
    if any(abs(l['size']-7.6)<.06 and l['color']=='1f2621' and l['t'].strip().isascii() and l['t'].strip().isdigit() and l['x']>250 for l in P[pg-1]):
        return P[pg-1]
    ls=sorted(P[pg-1],key=lambda l:(l['y'],l['x']))
    out=[];cl=[]
    for l in ls:
        if cl and abs(l['y']-cl[-1]['y'])<=4.5: cl.append(l)
        else:
            if cl: out.append(cl)
            cl=[l]
    if cl: out.append(cl)
    res=[]
    for c in out:
        c.sort(key=lambda l:l['x'])
        # table row: several 9.0 cells on a row
        cells=[l for l in c if abs(l['size']-9.0)<0.06 and l['color']=='1f2621']
        if len(cells)>=3 and len(cells)==len(c):
            m=dict(c[0]); m['t']='\t'.join(l['t'].strip() for l in c); res.append(m)
        else: res.extend(c)
    return res
def sz(l,s,c=None): return abs(l['size']-s)<0.06 and (c is None or l['color']==c)
# ---- answer keys
def keypairs(pages, stop=None):
    toks=[]
    for pg in pages:
        for l in L(pg):
            if sz(l,14.2): return toks
            toks.append(l)
    return toks
A={}
cur=None
for pg in (90,91):
    pend=None
    for l in L(pg):
        t=l['t'].strip()
        m=re.match(r'^(Bài|Ôn) (\d+)\b',t)
        if sz(l,8.0,'6e3550') and m:
            cur=('b' if m.group(1)=='Bài' else 'o')+m.group(2); A[cur]={}; pend=None; continue
        if cur is None: continue
        if sz(l,8.0,'5e665f') and re.fullmatch(r'\d+',t): pend=int(t); continue
        if sz(l,9.5,'6e3550') and re.fullmatch(r'[1-4]',t) and pend: A[cur][pend]=int(t); pend=None; continue
        m=re.fullmatch(r'(\d+) ([1-4])',t)
        if sz(l,9.5,'5e665f') and m: A[cur][int(m.group(1))]=int(m.group(2)); pend=None
for k,pg in (('d1',92),('d2',93)):
    A[k]={}; pend=None
    for l in L(pg):
        t=l['t'].strip()
        if sz(l,14.2): break
        if sz(l,8.0,'5e665f') and re.fullmatch(r'\d+',t): pend=int(t); continue
        if sz(l,9.5,'6e3550') and re.fullmatch(r'[1-4]',t) and pend: A[k][pend]=int(t); pend=None; continue
        m=re.fullmatch(r'(\d+) ([1-4])',t)
        if sz(l,9.5,'5e665f') and m: A[k][int(m.group(1))]=int(m.group(2)); pend=None
print({k:len(v) for k,v in A.items()})
# ---- sections
pages=[p for p in list(range(5,60))+list(range(62,74))+list(range(77,88)) if p not in (15,26,39,44)]
secs=[]; sec=None
def newsec(key,head,title,meta=''):
    global sec
    sec={'key':key,'head':head,'title':title,'meta':meta,'b':[]}; secs.append(sec)
for pg in pages:
    ls=[l for l in L(pg) if not (sz(l,7.0,'292b28'))]
    if ls and sz(ls[0],7.1,'a65a35'):
        h=ls[0]['t'].replace(' ','')
        m=re.match(r'(BÀI|ÔN)(\d+)',h); md=re.match(r'ĐỀTHỬ(\d)·PHẦN(①|②)',h)
        if m:
            key=('b' if m.group(1)=='BÀI' else 'o')+m.group(2)
            title=next((l['t'] for l in ls if sz(l,18.9)),'')
            newsec(key,ls[0]['t'],title)
        elif md:
            key='d%s%s'%(md.group(1),'a' if md.group(2)=='①' else 'b')
            title=next((l['t'] for l in ls if sz(l,20.8)),'')
            meta=next((l['t'] for l in ls if sz(l,9.0,'5e665f') and '·' in l['t']),'')
            newsec(key,ls[0]['t'],title,meta)
        ls=ls[1:]
    B=sec['b']
    i=0; state=None; q=None; tip=None
    while i<len(ls):
        l=ls[i]; t=l['t'].strip(); i+=1
        nxt=ls[i] if i<len(ls) else None
        if not t: continue
        if sz(l,18.9) or sz(l,20.8): continue
        if sz(l,9.0,'5e665f') and '·' in t and sec['key'][0]=='d' : continue
        if sz(l,8.0,'5e665f'): continue
        if sz(l,8.0,'6e3550') and t.startswith('Mẹo'):
            tip={'t':'tip','ttl':t.split('·',1)[-1].strip(),'x':[]}; B.append(tip); state='tip'; q=None; continue
        if sz(l,8.5,'1f2621') and nxt is not None and sz(nxt,7.6,'5e665f'):
            B.append({'t':'h','x':t,'m':nxt['t'].strip()}); i+=1; state=None; q=None; tip=None; continue
        if state=='tip' and sz(l,8.5,'1f2621'): tip['x'].append(t); continue
        if sz(l,7.1,'ffffff') and t=='注':
            B.append({'t':'g','x':[]}); state='gloss'; q=None; continue
        if state=='gloss' and sz(l,8.0,'1f2621'): B[-1]['x'].append(t); continue
        if sz(l,10.4) and t.startswith('もんだい'):
            B.append({'t':'mn','x':t}); state=None; q=None; continue
        if sz(l,7.1,'6e3550'):
            B.append({'t':'tag','x':t}); continue
        if sz(l,8.3,'1f2621'):
            B.append({'t':'ins','x':t}); continue
        if sz(l,7.6,'1f2621') and re.fullmatch(r'[0-9]+',t):
            q={'t':'q','n':int(t),'q':[],'o':[]}; B.append(q); state='q'; continue
        if l['color']=='6e3550' and re.fullmatch(r'[1-4]',t) and q is not None and len(q['o'])==int(t)-1 and nxt is not None and sz(nxt,9.5,'1f2621'):
            q['o'].append(nxt['t'].strip()); i+=1; state='o'; continue
        if sz(l,9.5,'6e3550'):
            m=re.match(r'^([1-4]) (.*)$',t)
            if m and q is not None and len(q['o'])==int(m.group(1))-1: q['o'].append(m.group(2)); state='o'; continue
            if q is not None and q['o']: q['o'][-1]+=t; continue
        if state=='q' and q is not None: q['q'].append(t); continue
        if sz(l,8.5,'1f2621') and state!='q':
            if B and B[-1]['t']=='nt': B[-1]['x'].append(t)
            else: B.append({'t':'nt','x':[t]})
            state=None; continue
        # passage text
        if state in ('o',None,'tip','gloss') :
            if B and B[-1]['t']=='p':
                if B[-1].get('w') and not B[-1]['x'][-1].endswith('\t') and '\t' not in t and '\t' not in B[-1]['x'][-1]: B[-1]['x'][-1]+=t
                else: B[-1]['x'].append(t)
            else: B.append({'t':'p','x':[t]})
            B[-1]['w']= l['x1']>=515 and not t.endswith(('。','」','）','？','！','\t'))
            state='o' if state!='tip' else state
            if state=='tip': state=None
            continue
# attach answers
bad=0
for s in secs:
    k=s['key']; ak=A.get(k) if k[0] in 'bo' else A.get('d'+k[1])
    for b in s['b']:
        if b['t']=='q':
            b['q']=''.join(b['q']) if False else '\n'.join(b['q'])
            b['a']=(ak or {}).get(b['n'],0)-1
            if b['a']<0 or len(b['o'])!=4: bad+=1; print('BAD',k,b['n'],b['a'],len(b['o']),b['q'][:30])
for s in secs:
    nq=sum(1 for b in s['b'] if b['t']=='q')
    print(s['key'],s['title'][:30],nq,[b['t'] for b in s['b']][:0], 'nums',[b['n'] for b in s['b'] if b['t']=='q'][:3],'..',[b['n'] for b in s['b'] if b['t']=='q'][-1:])
print('bad',bad, 'total q',sum(1 for s in secs for b in s['b'] if b['t']=='q'))
json.dump(secs,open(S+'/rp.json','w',encoding='utf-8'),ensure_ascii=False)
