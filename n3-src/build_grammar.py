"""gp.json -> data/n3-grammar.js (const N3_G). Dùng: python -I build_grammar.py gp.json ../data/n3-grammar.js"""
import json, sys, re
sys.stdout.reconfigure(encoding='utf-8')
D = json.load(open(sys.argv[1], encoding='utf-8'))
FUR = re.compile(r'（[぀-ヿー・]+）')
def plain(s): return re.sub(r'[\s　★・、。，.!?！？「」]', '', FUR.sub('', s))
def fix(s):
    s = re.sub(r'\[([^\]|]+)\|([^\]]+)\]', r'\1（\2）', s)
    return s.strip()
def jn(a, b):
    a = a.rstrip(); b = b.strip()
    if not a: return b
    if not b: return a
    cj = lambda ch: ord(ch) > 0x2E80
    return a + b if cj(a[-1]) or cj(b[0]) else a + ' ' + b
warn = []
out = []
for u in D['units']:
    key = u['kind'] + str(u['no'] if u['kind'] != 'kt' else 0)
    A = D['ans'][key]
    U = dict(k={'tap': 't', 'on': 'o', 'kt': 'k'}[u['kind']], n=u['no'], t=u['title'], when=u['when'])
    if u['sub']: U['sub'] = u['sub']
    if u['vocab']: U['v'] = u['vocab']
    if u['extra']: U['x'] = u['extra']
    if u['grams']:
        U['g'] = [dict(h=g['hook'], n=g['name'], d=g['desc'], f=g['formula'], vi=g['vi'], ja=g['ja'], no=g['note'], ex=g['ex'], tip=g['tip']) for g in u['grams']]
    if u['read']:
        U['r'] = dict(t=u['read']['title'], by=u['read']['by'], s=u['read']['text'], tr=A['trans'])
    exs = []
    for e in u['ex']:
        title = e['title']; lines = A['ex'].get(str(e['no']), {}).get('lines', [])
        lines = [fix(l) for l in lines]
        E = dict(no=e['no'], t=title)
        def numbered(L):
            d = {}
            for l in L:
                m = re.match(r'^(\d+)\.\s*(.*)$', l)
                if m: d[int(m.group(1))] = m.group(2)
            return d
        nm = numbered(lines)
        if title.startswith('Viết từ'):
            E['y'] = 'w'; E['i'] = [[i['q'], nm.get(i['n'], '')] for i in e['items']]
        elif title.startswith('Điền'):
            E['y'] = 'f'; E['o'] = e['opts']; E['i'] = [[i['q'], i['vi'], nm.get(i['n'], '')] for i in e['items']]
        elif title.startswith('Khoanh'):
            E['y'] = 'c'; its = []
            for i in e['items']:
                a = nm.get(i['n'], '')
                m = re.match(r'^([A-D]) · (.*?)\s*—\s*(.*)$', a) or re.match(r'^([A-D]) · (.*)$', a)
                if not m: warn.append(('c-ans', key, e['no'], i['n'], a)); ans, ex = '', a
                else: ans, ex = m.group(2), (m.group(3) if m.lastindex >= 3 else '')
                if m and m.group(1) != 'A': warn.append(('letter', key, e['no'], i['n'], m.group(1)))
                if ans and plain(ans) != plain(i['opts'][0]): warn.append(('c-mismatch', key, e['no'], i['n'], ans, i['opts'][0]))
                q = i['q']; tr = ''
                mm = re.match(r'^(.*)\(([^()]*[a-zà-ỹ]{3}[^()]*)\)\s*(.*)$', q)
                if mm: q, tr = mm.group(1).strip(), (mm.group(2) + (' ' + mm.group(3) if mm.group(3) else '')).strip()
                it = [q, i['opts'], ex, tr]
                if i['pass_']: it.append(i['pass_'])
                its.append(it)
            E['i'] = its
        elif title.startswith('Sắp xếp'):
            E['y'] = 's'; its = []
            for i in e['items']:
                a = nm.get(i['n'], '')
                parts = [p for p in re.split(r'\s+·\s+|\s+', a) if p]
                star = next((k for k, p in enumerate(parts) if '★' in p), -1)
                parts = [p.replace('★', '') for p in parts]
                if len(parts) != len(i['opts']): warn.append(('sort-len', key, e['no'], i['n'], a, i['opts']))
                its.append([i['vi'].strip('"“”'), i['opts'], parts, star])
            E['i'] = its
        elif title.startswith('Nối') or title.startswith('Xếp mức'):
            E['y'] = 'm'; E['l'] = e['left']; E['r'] = e['right']
            mp = re.findall(r'(\d)\s*[–-]\s*([a-h])', ' '.join(lines))
            E['m'] = {int(a): b for a, b in mp}
            if len(E['m']) != len(e['left']): warn.append(('match', key, e['no'], lines, e['left']))
        elif title.startswith('Dịch'):
            E['y'] = 't'; E['i'] = [[i['q'], nm.get(i['n'], '')] for i in e['items']]
        elif title.startswith('Trả lời'):
            E['y'] = 'a'; its = []
            for i in e['items']:
                a = nm.get(i['n'], ''); m = re.match(r'^(.*?)\s*—\s*(.*)$', a)
                ans, ex = (m.group(1), m.group(2)) if m else (a, '')
                q = i['q']; tr = ''
                mm = re.match(r'^(.*?)\s*\(([^()]+)\)\s*(.*)$', q)
                its.append([q, [x.strip() for x in ans.split(' / ')], ex])
            E['i'] = its
        elif title.startswith('Mỗi câu'):
            E['y'] = 'e'; its = []
            for i in e['items']:
                a = nm.get(i['n'], ''); m = re.match(r'^(.*?)\s*—\s*(.*)$', a)
                ans, ex = (m.group(1), m.group(2)) if m else (a, '')
                its.append([i['q'].replace('✗', '').strip(), ans, ex])
            E['i'] = its
        else:
            warn.append(('type', key, e['no'], title)); continue
        exs.append(E)
    U['e'] = exs
    if u['own']: U['own'] = [u['own']['model_ja'], u['own']['model_vi'], u['own']['quote_ja'], u['own']['quote_vi']]
    out.append(U)
body = ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in out)
open(sys.argv[2], 'w', encoding='utf-8').write('/* Dữ liệu Lộ trình N3: 50 tập + 6 bài ôn + kiểm tra cuối khoá (từ sổ tay ngữ pháp N3 do người dùng cung cấp).\n   Tạo bằng n3-src/build_grammar.py — đừng sửa tay. k: t=tập, o=ôn, k=kiểm tra; v=từ chính, x=từ gặp thêm, g=mẫu ngữ pháp, r=bài đọc, e=bài tập, own=câu của bạn. */\nconst N3_G = [\n' + body + '\n];\n')
print('units', len(out), 'warn', len(warn))
import collections
print(collections.Counter(w[0] for w in warn))
for w in warn[:40]: print(w)
