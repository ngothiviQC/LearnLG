"""kp.json -> data/n3-kanji.js (const N3_K). Không đưa sơ đồ nét (KanjiVG) vào site."""
import json, sys, re
sys.stdout.reconfigure(encoding='utf-8')
D = json.load(open(sys.argv[1], encoding='utf-8'))
rows = []
for c in D['cards']:
    parts = c['form'].split()
    form = ''
    if len(parts) >= 3 and parts[-1] == c['ch']: form = ' + '.join(parts[:-1]) + ' = ' + parts[-1]
    exs = []
    for w, r in c['ex']:
        m = re.match(r'^(.*?)\s+—\s+(.*)$', r)
        exs.append([w, m.group(1) if m else r, m.group(2) if m else ''])
    kun = '' if c['kun'] in ('—', '') else c['kun']
    on = '' if c['on'] in ('—', '') else c['on']
    rows.append([c['ch'], c['hv'], c['mean'], on, kun, c['nets'], c['bo'], form, c['desc'], exs, c['b'], c['c']])
out = dict(chang={int(k): v for k, v in D['chang'].items()}, bai={int(k): v for k, v in D['bai'].items()})
body = ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in rows)
head = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
open(sys.argv[2], 'w', encoding='utf-8').write('/* Kanji N3: 350 chữ / 50 bài (từ sách luyện viết Kanji N3 do người dùng cung cấp). Không kèm sơ đồ nét.\n   Mỗi dòng: [chữ, âm Hán Việt, nghĩa, ON, KUN, số nét, bộ, cấu tạo, giải thích, [[từ, cách đọc, nghĩa]], bài, trạm].\n   Tạo bằng n3-src/build_kanji.py — đừng sửa tay. */\nconst N3_KM = ' + head + ';\nconst N3_K = [\n' + body + '\n];\n')
print(len(rows))
