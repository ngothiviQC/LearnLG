"""Sách luyện viết Kanji N3 -> n3_kanji.json (không lấy sơ đồ nét). Dùng: python -I parse_kanji.py k.json out.json"""
import json, sys, re
sys.stdout.reconfigure(encoding='utf-8')
P = json.load(open(sys.argv[1], encoding='utf-8'))

def jn(a, b):
    a = a.rstrip(); b = b.strip()
    if not a: return b
    if not b: return a
    cj = lambda ch: ord(ch) > 0x2E80
    return a + b if cj(a[-1]) or cj(b[0]) else a + ' ' + b

cards = []; review = []; answers = []
chang = 0; chang_name = {}; bai = 0; bai_title = {}
card = None; phase = None; lab = None
rev_page_chang = 0
for pi, page in enumerate(P):
    pno = pi + 1
    if pno == 1: continue
    mode = 'card'
    for l in page:
        t, s, c = l['t'], l['size'], l['color']
        if s == 6.8 and t.startswith('LUYỆN VIẾT KANJI N3'):
            m = re.search(r'CHẶNG (\d+)(?: · (.*))?$', t)
            if m:
                chang = int(m.group(1))
                if m.group(2): chang_name[chang] = m.group(2).capitalize()
            continue
        if s == 17.0 and c == 'a1573a':
            if t.startswith('Bài '):
                mm = re.match(r'^Bài (\d+)(?:–(\d+))?$', t)
                if mm: bai = int(mm.group(1)); mode = 'card'; hdr = True; card = None
            elif t.startswith('Ôn tập'): mode = 'rev'
            elif t.startswith('Đáp án'): mode = 'ans'
            continue
        if s == 17.0 and c == '1f3b2d' and t.startswith(' ') and mode in ('card',) and bai and (bai not in bai_title or False):
            # tiêu đề bài (có dấu cách đầu dòng)
            if l is not None and page and any(x['size'] == 17.0 and x['color'] == 'a1573a' and x['t'].startswith('Bài') for x in page):
                bai_title.setdefault(bai, t.strip()); continue
        if mode == 'card':
            if s == 6.4 and c == 'a1573a':
                m = re.match(r'^BÀI (\d+) · (.*)$', t)
                if m: bai = int(m.group(1)); bai_title.setdefault(bai, m.group(2).capitalize()); card = None
                continue
            if s == 17.0 and c == '1f3b2d' and not t.startswith(' '):
                card = dict(b=bai, c=chang, hv=t.strip(), mean='', on='', kun='', nets=0, bo='', form='', desc='', ex=[], pg=pno); cards.append(card); phase = 'head'; continue
            if card is None: continue
            if s == 10.0 and c == '1f2a22' and phase == 'head': card['mean'] = jn(card['mean'], t); continue
            if s == 6.6 and c == '8a8474': lab = t; continue
            if s == 8.2 and c == '1f2a22' and lab:
                v = t.strip()
                if lab == 'ON': card['on'] = v
                elif lab == 'KUN': card['kun'] = v
                elif lab == 'NÉT': card['nets'] = int(re.sub(r'\D', '', v) or 0)
                elif lab.startswith('B'): card['bo'] = v
                lab = None; phase = 'info'; continue
            if s == 10.5 and c in ('1f3b2d', 'a1573a', '1f2a22', '9c7f47', '5e6b3f'): card['form'] += t.replace('\x00', ''); phase = 'form'; continue
            if s == 7.8 and c == '4a4a40' and phase in ('info', 'form', 'desc'): card['desc'] = jn(card['desc'], t); phase = 'desc'; continue
            if s == 5.4: phase = 'ex'; continue
            if s == 10.0 and c == '1f2a22' and phase == 'ex': card['ex'].append([t.strip(), '']); continue
            if s == 7.8 and c == '4a4a40' and phase == 'ex' and card['ex']: card['ex'][-1][1] = jn(card['ex'][-1][1], t); continue
        elif mode == 'rev':
            if re.fullmatch(r'\d+', t) and s == 8.0: review.append(dict(c=chang, n=int(t), hv='', mean='')); continue
            if s == 12.0 and c == '1f3b2d' and review: review[-1]['hv'] = t.strip(); continue
            if s == 9.5 and c == '1f2a22' and review: review[-1]['mean'] = jn(review[-1]['mean'], t.lstrip(' ·').strip()); continue
        elif mode == 'ans':
            m = re.match(r'^(\d+)\.\s+(.*)$', t)
            if s == 11.0 and c == '1f3b2d' and t.startswith('Chặng'):
                chang = int(re.match(r'Chặng (\d+)', t).group(1)); continue
            if s == 8.6 and m: answers.append(dict(c=chang, n=int(m.group(1)), hv=m.group(2).strip(), ch='')); continue
            if s == 13.0 and answers and len(t) == 1: answers[-1]['ch'] = t; continue
print(len(cards), 'cards;', len(review), 'review;', len(answers), 'answers')
# ghép chữ: (chặng, số thứ tự) review <-> answers
ans = {(a['c'], a['n']): a for a in answers}
chmap = {}
for r in review:
    a = ans.get((r['c'], r['n']))
    if not a: print('NOANS', r); continue
    if a['hv'] != r['hv']: print('HVDIFF', r, a)
    chmap.setdefault((r['hv'].lower(), r['mean'].lower()), []).append(a['ch'])
miss = 0
for cd in cards:
    key = (cd['hv'].lower(), cd['mean'].lower())
    cand = chmap.get(key)
    if not cand:
        # thử khớp theo hv + đầu nghĩa
        cands = [(k, v) for k, v in chmap.items() if k[0] == cd['hv'].lower() and (cd['mean'].lower().startswith(k[1]) or k[1].startswith(cd['mean'].lower()[:6]))]
        cand = cands[0][1] if len(cands) == 1 else None
    if cand and len(cand) == 1: cd['ch'] = cand[0]
    elif cand: cd['ch'] = cand[0]; cd['amb'] = cand
    else: cd['ch'] = ''; miss += 1; print('MISS', cd['b'], cd['hv'], '|', cd['mean'], '|', cd['form'][:40], cd['ex'][:1])
MAN = {'Dị, Dịch': '易', 'Nan, Nạn': '難', 'Tương, Tướng': '相'}
for cd in cards:
    if not cd['ch']:
        if cd['hv'] in MAN: cd['ch'] = MAN[cd['hv']]
        elif cd['hv'].startswith('(không có') and cd['mean'].startswith('vào trong'): cd['ch'] = '込'
import collections
cnt = collections.Counter(cd['ch'] for cd in cards)
print('dups', [k for k, v in cnt.items() if v > 1], 'empty', cnt.get('', 0), 'amb', [(cd['b'], cd['hv']) for cd in cards if cd.get('amb')])
print('miss', miss)
for cd in cards: cd['form'] = re.sub(r'\s+', ' ', cd['form']).strip()
json.dump(dict(cards=cards, bai=bai_title, chang=chang_name), open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
