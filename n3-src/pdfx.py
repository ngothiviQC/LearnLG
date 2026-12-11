"""Trích dòng chữ từ PDF hinelearn: gộp furigana vào dạng 漢字（かんじ）.
Dùng: python -I pdfx.py <pdf> <out.json> [split]   (split: tách dòng theo cỡ chữ + màu, dùng cho sách Kanji)"""
import sys, json, re, pymupdf

KANJI = re.compile(r'[一-鿿々〆]')
KANA = re.compile(r'^[぀-ヿー・゛゜]+$')
CJK = re.compile(r'[぀-ヿ一-鿿]')

def is_jp(font, text=''): return 'Noto' in font or bool(CJK.search(text))

def page_lines(page, split=False):
    spans = []
    for b in page.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            for s in l['spans']:
                spans.append(dict(t=s['text'], size=s['size'], color=s['color'], font=s['font'], bb=s['bbox'], line=l))
    base, ruby = [], []
    for s in spans:
        if is_jp(s['font'], s['t']) and s['size'] < 7 and s['t'].strip() and KANA.match(s['t'].strip()): ruby.append(s)
        else: base.append(s)
    groups = {}; order = []
    for i, b in enumerate(base):
        key = (id(b['line']), round(b['size'], 1), b['color']) if split else id(b['line'])
        if key not in groups: groups[key] = []; order.append(key)
        groups[key].append(i)
    L = {}
    for key in order:
        chars = []
        for i in groups[key]:
            b = base[i]; t = b['t']; x0, _, x1, _ = b['bb']
            w = [0.5 if ord(c) < 0x250 else 1.0 for c in t]; tot = sum(w) or 1; acc = 0
            for c, wi in zip(t, w):
                chars.append((c, x0 + (x1 - x0) * acc / tot, x0 + (x1 - x0) * (acc + wi) / tot)); acc += wi
        jpi = [i for i in groups[key] if CJK.search(base[i]['t'])] or groups[key]
        top = min(base[i]['bb'][1] for i in jpi); xa = min(base[i]['bb'][0] for i in groups[key]); xb = max(base[i]['bb'][2] for i in groups[key])
        L[key] = dict(chars=chars, top=top, x0=xa, x1=xb, ruby=[])
    for r in ruby:
        rx0, ry0, rx1, ry1 = r['bb']
        best = None
        for key in order:
            d = L[key]
            if rx1 < d['x0'] - 1 or rx0 > d['x1'] + 1: continue
            dy = d['top'] - ry1
            if dy < -4 or dy > 8: continue
            if not any(KANJI.match(c[0]) for c in d['chars']): continue
            if best is None or abs(dy) < best[0]: best = (abs(dy), key)
        if best: L[best[1]]['ruby'].append(r)
    res = []
    for key in order:
        d = L[key]; chars = d['chars']; text = ''.join(c[0] for c in chars)
        runs = []; j = 0
        while j < len(chars):
            if KANJI.match(chars[j][0]):
                k = j
                while k < len(chars) and KANJI.match(chars[k][0]): k += 1
                runs.append((j, k)); j = k
            else: j += 1
        got = {}
        for r in sorted(d['ruby'], key=lambda r: r['bb'][0]):
            rx0, rx1 = r['bb'][0], r['bb'][2]; best = None
            for (a, b2) in runs:
                ov = min(rx1, chars[b2 - 1][2]) - max(rx0, chars[a][1])
                if ov > 0 and (best is None or ov > best[0]): best = (ov, (a, b2))
            if best and best[0] >= 0.3 * (rx1 - rx0): got.setdefault(best[1], []).append(r['t'].strip())
        out = ''; j = 0
        for (a, b2) in runs:
            out += text[j:a] + text[a:b2]
            if (a, b2) in got: out += '（' + ''.join(got[(a, b2)]) + '）'
            j = b2
        out += text[j:]
        if not out.strip(): continue
        idx = groups[key]
        res.append(dict(t=out.strip('\n'), size=round(max(base[i]['size'] for i in idx), 1), color='%06x' % base[idx[0]]['color'],
                        x=round(d['x0'], 1), y=round(d['top'], 1), x1=round(d['x1'], 1)))
    return res

if __name__ == '__main__':
    d = pymupdf.open(sys.argv[1])
    pages = [page_lines(p, len(sys.argv) > 3) for p in d]
    json.dump(pages, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
    print(len(pages), 'pages')
