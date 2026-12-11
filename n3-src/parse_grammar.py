"""Phân tích sổ tay ngữ pháp N3 (đã trích bằng pdfx.py) -> n3_grammar.json. Dùng: python -I parse_grammar.py g.json out.json"""
import json, sys, re
sys.stdout.reconfigure(encoding='utf-8')
P = json.load(open(sys.argv[1], encoding='utf-8'))
def jn(a, b):
    a = a.rstrip(); b = b.strip()
    if not a: return b
    if not b: return a
    cj = lambda ch: ord(ch) > 0x2E80
    if cj(a[-1]) or cj(b[0]): return a + b
    return a + ' ' + b


def stream(pages):
    for pi, p in enumerate(pages):
        for l in p:
            t = l['t'].strip()
            if not t: continue
            if l['size'] <= 5.3: continue                       # chân trang
            if l['size'] == 7.0 and l['color'] == '7a6a3e' and t in 'ABCD': continue
            if t in ('Chưa học tập này?', 'Học trên web →') or t.startswith('hinelearn.com/'): continue
            yield dict(l, t=t, pg=pi + 1)

def kind(t):
    if t.startswith('Tập '): return 'tap'
    if t.startswith('Ôn '): return 'on'
    return 'kt'

# ---------- phần đề bài (pages 2..221) ----------
units = []
cur = None
sec = None      # 'vocab','vocab2','gram','ex'
ex = None       # bài hiện tại
item = None
g = None
for l in stream(P[1:224]):
    t, s, c = l['t'], l['size'], l['color']
    if s == 12.0 and c == 'a1573a' and (t.startswith('Tập ') or t.startswith('Ôn ') or t == 'Kiểm tra cuối khoá'):
        cur = dict(kind=kind(t), no=int(re.sub(r'\D', '', t) or 0), title='', sub='', when='', vocab=[], extra=[], grams=[], read=None, ex=[], own=None, pg=l['pg'])
        units.append(cur); sec = 'head'; ex = item = g = None; continue
    if cur is None: continue
    if s == 18.0: cur['title'] = (cur['title'] + ' ' + t).strip(); continue
    if sec == 'head':
        if s == 11.0 and c == '7a6a3e': cur['sub'] = jn(cur['sub'], t); continue
        if s == 8.0 and c == '6b6a5e': cur['when'] = jn(cur['when'], t); continue
    if s == 20.0 and c == '7a6a3e':
        if 'Từ vựng' in t: sec = 'vocab'
        elif 'Ngữ pháp' in t: sec = 'gram'
        elif 'Bài đọc' in t: sec = 'read'; cur['read'] = dict(title='', by='', text=[])
        elif 'Luyện viết' in t: sec = 'ex'; ex = item = None
        continue
    if sec in ('vocab', 'vocab2'):
        if s == 7.0 and 'GẶP THÊM' in t: sec = 'vocab2'; continue
        if s == 7.6 and t.endswith('TỪ'): continue
        if sec == 'vocab' and s == 11.5: cur['vocab'].append([t, '']); continue
        if sec == 'vocab' and s == 8.6 and cur['vocab']: cur['vocab'][-1][1] = (cur['vocab'][-1][1] + ' ' + t).strip(); continue
        if sec == 'vocab2' and s == 10.0: cur['extra'].append([t, '']); continue
        if sec == 'vocab2' and s == 8.0 and cur['extra']: cur['extra'][-1][1] = (cur['extra'][-1][1] + ' ' + t).strip(); continue
        continue
    if sec == 'read':
        if s == 12.0 and c == '7a6a3e': cur['read']['title'] = t; continue
        if s == 7.6 and c == 'a1573a': cur['read']['by'] = t; continue
        if s == 10.8: cur['read']['text'].append(t); continue
        continue
    if sec == 'gram':
        if s == 7.6 and t.endswith('MẪU'): continue
        if s == 12.5 and c == '23241e':   # câu dẫn của một mẫu mới
            g = dict(hook=t, name='', desc='', formula=[], vi='', ja='', note='', ex=[], tip='', _m='hook'); cur['grams'].append(g); continue
        if g is None: continue
        if s == 13.0: g['name'] = (g['name'] + ' ' + t).strip(); g['_m'] = 'name'; continue
        if s == 9.0 and c == '3f4036': g['desc'] = jn(g['desc'], t); continue
        if s == 9.0 and c == '23241e': g['formula'].append(t); continue
        if s == 8.0 and c == '6b6a5e' and t == '+': continue
        if s == 6.8 and t == 'TIẾNG VIỆT': g['_m'] = 'vi'; continue
        if s == 6.8 and t == 'TIẾNG NHẬT': g['_m'] = 'ja'; continue
        if s == 6.8 and t == 'VÍ DỤ': g['_m'] = 'ex'; continue
        if s == 9.4 and g['_m'] == 'vi': g['vi'] = (g['vi'] + ' ' + t).strip(); continue
        if s == 9.4 and g['_m'] == 'ja': g['ja'] = (g['ja'] + t).strip(); continue
        if s == 8.4 and c == '3f4036': g['note'] = jn(g['note'], t); continue
        if s == 10.6 and c == '23241e': g['ex'].append([t, '']); continue
        if s == 8.2 and c == '6b6a5e' and g['ex']: g['ex'][-1][1] = (g['ex'][-1][1] + ' ' + t).strip(); continue
        if s == 9.5 and c == 'a1573a': g['_m'] = 'tip'; continue
        if s == 8.4 and c == '23241e' and g['_m'] == 'tip': g['tip'] = jn(g['tip'], t); continue
        continue
    if sec == 'ex':
        if s == 7.6 and t.endswith('CÂU'): continue
        m = re.match(r'^Bài (\d+) (.*)$', t)
        if s == 11.0 and c == 'a1573a' and m:
            ex = dict(no=int(m.group(1)), title=m.group(2), items=[], opts=[], left=[], right=[]); cur['ex'].append(ex); item = None; continue
        if s == 11.0 and c == 'a1573a' and t.startswith('Câu của bạn'):
            cur['own'] = dict(model_ja='', model_vi='', quote_ja='', quote_vi=''); ex = None; item = None; sec = 'own'; continue
        if ex is None: continue
        if s == 6.8 or (s == 7.6 and 'TỰ CHẤM' in t): continue
        title = ex['title']
        is_match = title.startswith('Nối') or title.startswith('Xếp mức')
        if is_match:
            if s == 8.4 and re.fullmatch(r'\d', t): ex['_side'] = 'L'; ex['_k'] = int(t); continue
            if s == 8.4 and re.fullmatch(r'[a-h]', t): ex['_side'] = 'R'; ex['_k'] = t; continue
            if s == 10.0 and ex.get('_side') == 'L': ex['left'].append(t); continue
            if s == 10.0 and ex.get('_side') == 'R': ex['right'].append(t); continue
            continue
        if s == 8.4 and c == '6b6a5e' and re.fullmatch(r'\d+\.', t):
            item = dict(n=int(t[:-1]), q='', opts=[], vi='', pass_=''); ex['items'].append(item); continue
        mi = re.match(r'^(\d+)\. (.+)$', t)
        if mi and c == '6b6a5e' and s in (10.4, 10.0):   # số thứ tự nằm cùng dòng với đề
            item = dict(n=int(mi.group(1)), q=mi.group(2), opts=[], vi='', pass_=''); ex['items'].append(item); continue
        if item is None:
            if s == 10.5: ex['opts'].append(t)
            continue
        if title.startswith('Khoanh'):
            if s == 12.0 and c == 'f2c46b': item['pass_'] = (item['pass_'] + t); continue
            if s == 10.4: item['q'] = jn(item['q'], t); continue
            if s == 10.0: item['opts'].append(t); continue
            continue
        if title.startswith('Điền'):
            if s == 10.4: item['q'] = (item['q'] + t); continue
            if s == 8.2: item['vi'] = (item['vi'] + ' ' + t).strip(); continue
            continue
        if title.startswith('Sắp xếp'):
            if s == 8.2: item['vi'] = (item['vi'] + ' ' + t).strip(); continue
            if s == 10.4: item['opts'].append(t); continue
            continue
        if title.startswith('Viết') or title.startswith('Dịch') or title.startswith('Trả lời') or title.startswith('Mỗi câu'):
            if s in (10.4,): item['q'] = (item['q'] + ' ' + t).strip() if title.startswith('Trả lời') else (item['q'] + t); continue
            continue
        continue
    if sec == 'own':
        if s == 10.6: cur['own']['model_ja'] = t; continue
        if s == 8.2 and not cur['own']['model_vi']: cur['own']['model_vi'] = t; continue
        if s == 10.0: cur['own']['quote_ja'] = t; continue
        if s == 8.0 and c == '6b6a5e': cur['own']['quote_vi'] = t; continue

# ---------- đáp án (pages 225..254) ----------
ans = {}
a = None; ak = None; j = None
for l in stream(P[224:]):
    t, s, c = l['t'], l['size'], l['color']
    if s == 10.0 and c == 'a1573a' and (t.startswith('Tập ') or t.startswith('Ôn ') or t == 'Kiểm tra cuối khoá'):
        ak = (kind(t), int(re.sub(r'\D', '', t) or 0)); a = ans.setdefault(ak, dict(ex={}, trans=[])); j = None; continue
    if a is None: continue
    m = re.match(r'^Bài (\d+) · (.*)$', t)
    if s == 7.4 and c == '7a6a3e' and m:
        j = int(m.group(1)); a['ex'][j] = dict(title=m.group(2), lines=[]); continue
    if s == 7.4 and c == '7a6a3e' and t == 'Bản dịch bài đọc': j = 'trans'; continue
    if j == 'trans':
        if s == 7.4: a['trans'].append(t)
        continue
    if j is None: continue
    L = a['ex'][j]['lines']
    if s == 8.2:
        if re.match(r'^\d+[\.–]', t) or not L: L.append(t)
        else: L[-1] = jn(L[-1], t)
    elif s == 7.4 and L: L[-1] = jn(L[-1], t)

json.dump(dict(units=units, ans={f'{k[0]}{k[1]}': v for k, v in ans.items()}), open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(units), 'units;', sum(len(u['grams']) for u in units), 'grams;', sum(len(u['vocab']) + len(u['extra']) for u in units), 'vocab;', sum(sum(len(e['items']) for e in u['ex']) for u in units), 'items')
