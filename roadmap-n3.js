/* ===================== Lộ trình chinh phục N3 (route #lo-trinh-n3) =====================
   Cùng khung với Lộ trình N5 / N4 (roadmap.js, roadmap-n4.js): bản đồ các trạm, bảng việc cần làm, bài tập chấm ngay.
   Nội dung lấy từ ba tài liệu hinelearn do người dùng cung cấp (xem n3-src/): Sổ tay ngữ pháp N3 (50 tập + 6 bài ôn + kiểm tra cuối khoá),
   sách luyện viết Kanji N3 (350 chữ / 50 bài), sách luyện đọc hiểu N3.
   Dữ liệu tải riêng khi mở trang: data/n3-grammar.js (N3_G), data/n3-kanji.js (N3_K, N3_KM), data/n3-read.js (N3_R).
   Lưu trên trình duyệt: hvn.n3 = { start, exam, sel, stab, done, a, kj, kbai, rd }. Dùng chung hvn.days (chuỗi ngày học) với N5/N4. */
const N3_CH = [   // 6 trạm của sổ tay ngữ pháp
    ['Tháng Tư · Năm thứ ba', 't1-7', 'o1'],
    ['Tháng Năm – Sáu · Mùa mưa', 't8-16', 'o2'],
    ['Tháng Bảy – Tám · Hè thực tập', 't17-24', 'o3'],
    ['Tháng Chín – Mười · Mùa thu', 't25-34', 'o4'],
    ['Tháng Mười Một – Mười Hai · Thi N3', 't35-43', 'o5'],
    ['Tháng Một – Ba · Hướng tới năm thứ tư', 't44-50', 'o6', 'k0'],
].map(([name, rng, ...extra]) => {
    const [a, b] = rng.slice(1).split('-').map(Number), ids = [];
    for (let i = a; i <= b; i++) ids.push('t' + i);
    return { name, ids: ids.concat(extra) };
});
const N3_TASKS_T = [['v', 'Từ vựng', 'Đọc 5–6 từ chính và các từ gặp thêm, bấm 🔊 để nghe.'], ['g', 'Ngữ pháp', 'Đọc kỹ từng mẫu, so với tiếng Việt, rồi tự đặt một câu cho mỗi mẫu.'],
    ['e', 'Luyện viết', 'Làm các bài tập của tập. Đúng từ 80% thì tự được đánh dấu.'], ['k', 'Kanji', 'Học 7 chữ Kanji của bài cùng số (mục Kanji N3).']];
const N3_TASKS_O = [['r', 'Bài đọc', 'Đọc bài đọc ôn, đoán nghĩa trước khi mở bản dịch.'], ['e', 'Luyện viết', 'Làm các bài tập ôn. Đúng từ 80% thì tự được đánh dấu.']];
const n3Tasks = id => id[0] === 't' ? N3_TASKS_T : N3_TASKS_O;
const n3Def = () => ({ start: ymd(new Date()), exam: '2028-07-02', sel: 't1', stab: '00', done: {}, a: {}, kj: {}, kbai: 1, rd: {} });
let n3s = Object.assign(n3Def(), rmLoad('hvn.n3', {}));
const n3Save = () => save('hvn.n3', n3s);
const n3TaskDone = (id, k) => !!n3s.done[id + k];
const n3UnitDone = id => n3Tasks(id).every(([k]) => n3TaskDone(id, k));
const n3DoneCount = () => { let n = 0; for (let i = 1; i <= 50; i++) if (n3UnitDone('t' + i)) n++; return n; };
const n3Cur = () => { for (let i = 1; i <= 50; i++) if (!n3UnitDone('t' + i)) return 't' + i; return 't50'; };
const n3Due = id => {   // hạn dự kiến: 2 tập mỗi tuần; bài ôn theo tập cuối trạm; kiểm tra sau tập 50 một tuần
    let n = id[0] === 't' ? +id.slice(1) : 0;
    if (id[0] === 'o') n = [7, 16, 24, 34, 43, 50][+id.slice(1) - 1];
    if (id === 'k0') return addDays(parseYmd(n3s.start), 25 * 7 + 6);
    return addDays(parseYmd(n3s.start), Math.ceil(n / 2) * 7 - 1);
};
const n3Expected = () => { const today = new Date(); let n = 0; for (let i = 1; i <= 50; i++) if (dayDiff(n3Due('t' + i), today) >= 0) n = i; return n; };
const n3Label = id => id[0] === 't' ? 'Tập ' + id.slice(1) : id[0] === 'o' ? 'Ôn ' + id.slice(1) : 'Kiểm tra cuối khoá';

/* Thẻ trên trang Khóa học */
function n3CourseCard() {
    const done = n3DoneCount(), st = rmStreak(), left = dayDiff(new Date(), parseYmd(n3s.exam));
    return '<div class="sec-h"><h2>Lộ trình N3</h2><span class="hint">Tiếp nối N4: 50 tập ngữ pháp, 350 Kanji, luyện đọc hiểu.</span></div>' +
        '<a class="topic rm-card" href="#lo-trinh-n3"><span class="tp-mark jp" lang="ja" aria-hidden="true">登</span>' +
        '<span class="tp-n">Tập ' + done + '/50 · 🔥 ' + st + ' ngày liên tiếp' + (left >= 0 ? ' · còn ' + left + ' ngày tới ngày thi' : '') + '</span>' +
        '<b>Lộ trình chinh phục N3</b><span class="tp-d">6 trạm cùng Hine: 50 tập ngữ pháp + 6 bài ôn, 350 Kanji, luyện đọc hiểu và đề thử.</span>' +
        '<span class="tp-foot"><span class="num">' + Math.round(done / 50 * 100) + '% đã qua</span><span class="tp-go">→</span></span>' +
        '<span class="bar"><i style="width:' + (done / 50 * 100) + '%"></i></span></a>';
}

/* ---------- Thanh tab ---------- */
const N3_TABS = [['00', 'Lộ trình · 50 tập'], ['kanji', 'Kanji N3'], ['doc', 'Luyện đọc'], ['ov', 'Tổng quan ngữ pháp']];
const n3Tabs = () => N3_TABS.filter(t => t[0] !== 'doc' || typeof N3_R !== 'undefined').map(([id, label]) =>
    '<button type="button" class="tab" data-n3tab="' + id + '"' + (id === n3s.stab ? ' aria-current="page"' : '') + '>' + label + '</button>').join('');
const n3TabsHtml = () => { if (!N3_TABS.some(t => t[0] === n3s.stab)) n3s.stab = '00'; return n3Tabs(); };

/* ---------- Tiện ích hiển thị ---------- */
const N3_CJK = /([　-ヿ㐀-鿿＀-￯]+)/g;
const n3IsVi = s => /[a-zà-ỹ]{3}/i.test(String(s).replace(/（[぀-ヿー・]+）/g, ''));
const n3Mix = s => String(s).split(N3_CJK).map((p, i) => i % 2 ? rmJa(p) : esc(p)).join('');   // văn bản lẫn tiếng Việt và tiếng Nhật
const n3Txt = s => n3IsVi(s) ? n3Mix(s) : rmJa(s);                                                  // câu/lựa chọn: có tiếng Việt thì trộn, không thì toàn tiếng Nhật
const n3Plain = s => String(s).replace(/（[぀-ヿー・]+）/g, '');
const n3Norm = s => String(s).normalize('NFKC').replace(/[\s　、。，．,.!?！？「」『』…・〜~"'()（）★]/g, '').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const n3Same = (a, b) => n3Norm(n3Plain(a)) === n3Norm(n3Plain(b)) || n3Norm(kanaJa(a)) === n3Norm(kanaJa(b));
let n3Open = {};
const n3Sec = (id, title, body, done) => '<details class="rm-sec' + (done ? ' done' : '') + '" data-n3sec="' + id + '"' + (n3Open[id] ? ' open' : '') + '><summary>' + title + '</summary><div class="rm-secb">' + body + '</div></details>';
const n3Re = () => { const y = window.scrollY; renderRoadmapN3(); window.scrollTo(0, y); };
const n3Chk = (id, on, title, desc, extra) => '<label class="rm-task' + (on ? ' on' : '') + '"><input type="checkbox" data-n3t="' + id + '"' + (on ? ' checked' : '') + '>' +
    '<span class="rm-box" aria-hidden="true">✓</span><span class="rm-tt"><b>' + title + '</b>' + (desc ? '<span>' + desc + '</span>' : '') + '</span></label>' + (extra || '');
const n3Say = s => rmSay(s);
const N3_BYID = {};
const n3U = id => N3_BYID[id];

/* ---------- Chấm bài ---------- */
const n3Key = (id, e, i) => id + '.' + e.no + '.' + i;
function n3Ok(e, it, st) {   // st = trạng thái đã lưu; trả về true / false / null (chưa làm)
    if (st == null) return null;
    switch (e.y) {
        case 'c': return st === 0;
        case 'f': return e.o[st] === it[2];
        case 's': return st.length === it[1].length ? n3Same(st.map(j => it[1][j]).join(''), it[2].join('')) : null;
        case 'w': case 'a': case 't': case 'e': return st.r == null ? null : !!st.r;
        default: return null;
    }
}
function n3EScore(id, u) {
    let ok = 0, tot = 0, done = 0;
    u.e.forEach(e => {
        if (e.y === 'm') { Object.keys(e.m).forEach(k => { tot++; const st = n3s.a[n3Key(id, e, k)]; if (st != null) { done++; if (st === e.m[k]) ok++; } }); return; }
        e.i.forEach((it, i) => { tot++; const r = n3Ok(e, it, n3s.a[n3Key(id, e, i)]); if (r != null) { done++; if (r) ok++; } });
    });
    return { ok, tot, done };
}
function n3AutoMark(id, u) {   // làm xong hết và đúng từ 80% thì tự đánh dấu "Luyện viết"
    const s = n3EScore(id, u);
    if (s.tot && s.done === s.tot && s.ok / s.tot >= 0.8 && !n3s.done[id + 'e']) { n3s.done[id + 'e'] = true; }
}

/* ---------- Từng dạng bài ---------- */
function n3ItemHtml(id, e, it, i) {
    const key = n3Key(id, e, i), st = n3s.a[key], no = (i + 1) + '. ';
    const res = n3Ok(e, it, st), mark = res == null ? '' : res ? '<span class="ok-t"> ✓</span>' : '<span class="ng-t"> ✗</span>';
    const why = (txt, extra) => '<p class="rm-why ' + (res ? 'ok-t' : 'ng-t') + '">' + (res ? '✓ Đúng. ' : '✗ Chưa đúng. ') + '<span>' + (txt || '') + '</span>' + (extra || '') + '</p>';
    if (e.y === 'c' || e.y === 'f') {
        const opts = e.y === 'c' ? it[1] : e.o, order = e.y === 'c' ? rmHashOrder('n3' + key, opts.length) : opts.map((_, j) => j);
        const pass = e.y === 'c' && it[4] ? '<div class="rm-passage"><p>' + rmJa(it[4]) + '</p></div>' : '';
        const stem = e.y === 'c' ? n3Txt(it[0]) : rmJa(it[0]);
        return '<div class="rm-q"><p class="rm-qq">' + no + stem + mark + '</p>' + pass + '<div class="rm-opts' + (opts.length === 3 ? ' rm-opts3' : opts.length > 3 ? ' n3-opts4' : '') + '">' + order.map(oi => {
            const right = e.y === 'c' ? oi === 0 : opts[oi] === it[2];
            const cls = st == null ? '' : right ? ' right' : oi === st ? ' wrong' : '';
            return '<button type="button" class="rm-opt' + cls + '" data-n3q="' + key + ':' + oi + '"' + (st != null ? ' disabled' : '') + '>' + n3Txt(opts[oi]) + '</button>';
        }).join('') + '</div>' + (st != null ? why(e.y === 'c' ? n3Mix(it[2]) : '', (e.y === 'f' ? '<span class="rm-vi">' + rmJa(it[0].replace('（　　）', '【' + it[2] + '】')) + '</span>' : '') + (e.y === 'c' && it[3] ? '<span class="rm-vi">' + n3Mix(it[3]) + '</span>' : '')) : (e.y === 'f' ? '<p class="rm-vi">' + esc(it[1]) + '</p>' : '')) + '</div>';
    }
    if (e.y === 's') {
        const pk = st || [], used = new Set(pk), full = pk.length === it[1].length;
        const line = pk.map(j => '<span class="n3-chunk on">' + rmJa(it[1][j]) + '</span>').join('') || '<span class="hint">Chạm các mảnh theo đúng thứ tự…</span>';
        return '<div class="rm-q"><p class="rm-qq">' + no + '<span class="n3-vi">“' + esc(it[0]) + '”</span>' + mark + '</p><div class="n3-sline">' + line + '</div>' +
            (full ? '' : '<div class="n3-chunks">' + it[1].map((c, j) => used.has(j) ? '' : '<button type="button" class="rm-opt n3-chunk" data-n3s="' + key + ':' + j + '">' + rmJa(c) + '</button>').join('') + '</div>') +
            (pk.length ? '<div class="row"><button type="button" class="btn sm" data-n3sundo="' + key + '">← Bỏ mảnh cuối</button><button type="button" class="btn sm" data-n3sreset="' + key + '">Làm lại</button></div>' : '') +
            (full ? why('', '<span class="rm-vi">' + n3Say(it[2].join('')) + rmJa(it[2].join(' ')) + (it[3] >= 0 ? ' (★ = mảnh thứ ' + (it[3] + 1) + ')' : '') + '</span>') : '') + '</div>';
    }
    // dạng gõ chữ / tự chấm: w (viết từ), a (trả lời ngắn), t (dịch), e (sửa lỗi)
    const prompt = e.y === 'w' ? '<span class="n3-vi">' + esc(it[0]) + '</span>' : e.y === 't' ? '<span class="n3-vi">' + esc(it[0]) + '</span>' :
        e.y === 'e' ? '<span class="n3-wrong jp" lang="ja">✗ ' + rubyHtml(it[0]) + '</span>' : n3Mix(it[0]);
    const ans = e.y === 'w' ? it[1] : e.y === 'a' ? it[1][0] : e.y === 't' ? it[1] : it[1];
    const pend = st && st.s && st.r == null;   // đã xem đáp án, chờ tự chấm
    let body = '';
    if (!st) {
        body = '<div class="row n3-in"><input class="rm-date n3-input" type="text" data-n3i="' + key + '" placeholder="' + (e.y === 'w' ? 'Gõ từ tiếng Nhật…' : e.y === 'a' ? 'Gõ chữ còn thiếu…' : e.y === 't' ? 'Viết bằng tiếng Nhật…' : 'Viết lại cho đúng…') + '" autocomplete="off" lang="ja">' +
            '<button type="button" class="btn sm pri" data-n3chk="' + key + '">Kiểm tra</button><button type="button" class="btn sm" data-n3show="' + key + '">Xem đáp án</button></div>';
    } else {
        const accepted = e.y === 'a' ? it[1].join(' / ') : null;
        body = '<p class="n3-ans">' + (st.v ? '<span class="rm-vi">Bạn viết: ' + esc(st.v) + '</span>' : '') +
            '<span class="n3-model">' + n3Say((e.y === 'a' ? it[1][0] : ans)) + (e.y === 'a' ? n3Mix(accepted) : rmJa(ans)) + '</span>' +
            (e.y !== 'w' && it[2] ? '<span class="rm-vi">' + n3Mix(it[2]) + '</span>' : '') + '</p>';
        if (pend) body += '<div class="row"><button type="button" class="btn sm" data-n3self="' + key + ':1">Mình viết đúng</button><button type="button" class="btn sm" data-n3self="' + key + ':0">Chưa đúng</button></div>';
    }
    return '<div class="rm-q"><p class="rm-qq">' + no + prompt + mark + '</p>' + body + '</div>';
}
function n3MatchHtml(id, e) {
    const L = 'abcdefgh';
    let h = '<ul class="n3-mright">' + e.r.map((r, j) => '<li><b>' + L[j] + '</b>' + n3Txt(r) + '</li>').join('') + '</ul>';
    h += e.l.map((l, i) => {
        const k = i + 1, st = n3s.a[n3Key(id, e, k)], right = e.m[k];
        return '<div class="rm-q"><p class="rm-qq">' + k + '. ' + n3Txt(l) + (st != null ? (st === right ? '<span class="ok-t"> ✓</span>' : '<span class="ng-t"> ✗</span>') : '') + '</p><div class="row n3-letters">' +
            e.r.map((_, j) => '<button type="button" class="rm-opt n3-let' + (st == null ? '' : L[j] === right ? ' right' : L[j] === st ? ' wrong' : '') + '" data-n3m="' + n3Key(id, e, k) + ':' + L[j] + '"' + (st != null ? ' disabled' : '') + '>' + L[j] + '</button>').join('') + '</div></div>';
    }).join('');
    return h;
}
function n3ExerciseHtml(id, u) {
    if (!u.e || !u.e.length) return '';
    const sc = n3EScore(id, u);
    let h = '<p class="hint">Bài tập lấy từ sổ tay. Làm hết, đúng từ 80% thì mục “Luyện viết” tự được đánh dấu. Dạng gõ chữ có nút “Xem đáp án” nếu bạn muốn tự chấm.</p>';
    h += u.e.map(e => {
        let es = 0, et = 0;
        if (e.y === 'm') { Object.keys(e.m).forEach(k => { et++; if (n3s.a[n3Key(id, e, k)] === e.m[k]) es++; }); }
        else e.i.forEach((it, i) => { et++; if (n3Ok(e, it, n3s.a[n3Key(id, e, i)])) es++; });
        const body = e.y === 'm' ? n3MatchHtml(id, e) : (e.y === 'f' ? '<p class="hint">Chọn từ: ' + e.o.map(o => '<b class="jp" lang="ja">' + esc(o) + '</b>').join(' · ') + ' (có từ dùng nhiều lần, có từ không dùng)</p>' : '') + e.i.map((it, i) => n3ItemHtml(id, e, it, i)).join('');
        return '<span class="lbl rm-sub">Bài ' + e.no + ' · ' + esc(e.t) + ' <span class="num">' + es + '/' + et + '</span></span>' + body;
    }).join('');
    if (u.own) h += '<span class="lbl rm-sub">Câu của bạn</span><div class="n3-own"><p class="hint">Viết lại câu này bằng thông tin của chính bạn.</p><p>' + n3Say((u.own[0])) + rmJa(u.own[0]) + '<span class="rm-vi">' + esc(u.own[1]) + '</span></p>' +
        (u.own[2] ? '<p class="n3-quote">' + n3Say((u.own[2])) + rmJa(u.own[2]) + '<span class="rm-vi">' + esc(u.own[3]) + '</span></p>' : '') + '</div>';
    return { html: h, sc };
}

/* ---------- Từ vựng, ngữ pháp, bài đọc ---------- */
const n3VocabLi = ([ja, vi]) => '<li>' + n3Say((ja)) + rmJa(ja) + '<span class="rm-vi">' + esc(vi) + '</span></li>';
function n3VocabHtml(u) {
    return '<ul class="rm-vocab">' + u.v.map(n3VocabLi).join('') + '</ul>' + (u.x && u.x.length ? '<span class="lbl rm-sub">Gặp thêm trong tập (' + u.x.length + ' từ)</span><ul class="rm-vocab">' + u.x.map(n3VocabLi).join('') + '</ul>' : '');
}
function n3GramHtml(u) {
    return u.g.map(g => '<article class="n3-g"><p class="n3-hook">' + n3Mix(g.h) + '</p><h4 class="n3-gn jp" lang="ja">' + rubyHtml(g.n) + '</h4><p class="n3-gd">' + n3Mix(g.d) + '</p>' +
        '<div class="n3-formula">' + g.f.map(x => '<span class="n3-fx">' + n3Mix(x) + '</span>').join('<i>+</i>') + '</div>' +
        '<div class="n3-pair"><div><span class="lbl">Tiếng Việt</span><b>' + n3Mix(g.vi) + '</b></div><div><span class="lbl">Tiếng Nhật</span><b class="n3-pj">' + n3Say(g.ja) + '<span class="jp" lang="ja">' + rubyHtml(g.ja) + '</span></b></div></div>' +
        '<p class="n3-note">' + n3Mix(g.no) + '</p>' +
        '<span class="lbl">Ví dụ</span><ul class="rm-lines n3-exl">' + g.ex.map(([ja, vi]) => '<li>' + n3Say((ja)) + '<div>' + rmJa(ja) + '<span class="rm-vi">' + esc(vi) + '</span></div></li>').join('') + '</ul>' +
        (g.tip ? '<p class="n3-tip"><b>Hine mách nhỏ</b> ' + n3Mix(g.tip) + '</p>' : '') + '</article>').join('');
}
function n3ReadHtml(u) {
    const r = u.r; if (!r) return '';
    return '<p class="hint">' + esc(r.by.replace(/^—\s*/, '')) + '</p><div class="rm-passage"><p>' + rmJa(r.s.join('')) + '</p></div>' +
        (r.tr && r.tr.length ? '<details class="rm-script"><summary>Bản dịch</summary><p class="n3-tr">' + esc(r.tr.reduce((a, b) => a + (/[぀-ヿ一-鿿]/.test(a.slice(-1)) || /[぀-ヿ一-鿿]/.test(b[0]) ? '' : ' ') + b, '')) + '</p></details>' : '');
}
function n3KanjiOfBai(b) { return N3_K.filter(k => k[10] === b); }
const n3kC = b => { const k = N3_K.find(x => x[10] === b); return k ? k[11] : 1; };   // trạm của một bài Kanji

/* ---------- Bảng một trạm ---------- */
function n3Panel(id) {
    const u = n3U(id); if (!u) return '';
    const ids = N3_ALL, ix = ids.indexOf(id);
    let h = '<div class="rm-panel"><div class="rm-ph"><div><h3>' + n3Mix(u.t) + '</h3></div>' +
        '<div class="rm-nav"><button type="button" class="btn sm" data-n3sel="' + (ix > 0 ? ids[ix - 1] : id) + '"' + (ix <= 0 ? ' disabled' : '') + '>← Trước</button>' +
        '<button type="button" class="btn sm" data-n3sel="' + (ix < ids.length - 1 ? ids[ix + 1] : id) + '"' + (ix >= ids.length - 1 ? ' disabled' : '') + '>Sau →</button></div></div>';
    h += '<div class="rm-goalline"><span class="lbl">' + (id[0] === 't' ? 'Mẫu ngữ pháp trong tập' : 'Tình huống') + '</span><p>' + (u.sub ? n3Mix(u.sub) : n3Mix(u.t)) + '</p>'  + '</div>';
    h += '<div class="rm-lesson">';
    if (u.r) h += n3Sec('r', 'Bài đọc · ' + esc(u.r.t), n3ReadHtml(u), n3TaskDone(id, 'r'));
    if (u.v) h += n3Sec('v', 'Từ vựng (' + u.v.length + ' từ chính' + (u.x && u.x.length ? ' + ' + u.x.length + ' từ gặp thêm' : '') + ')', n3VocabHtml(u), n3TaskDone(id, 'v'));
    if (u.g) h += n3Sec('g', 'Ngữ pháp (' + u.g.length + ' mẫu)', n3GramHtml(u), n3TaskDone(id, 'g'));
    const ex = n3ExerciseHtml(id, u);
    if (ex) h += n3Sec('e', 'Luyện viết (' + ex.sc.tot + ' câu)' + (ex.sc.done ? ' · đúng ' + ex.sc.ok + '/' + ex.sc.done : ''), ex.html + (ex.sc.done ? '<button type="button" class="btn sm" data-n3reset="' + id + '">Làm lại cả tập</button>' : ''), n3TaskDone(id, 'e'));
    if (id[0] === 't') { const kb = +id.slice(1); h += n3Sec('k', 'Kanji bài ' + kb + ' · ' + esc(N3_KM.bai[kb] || ''), '<div class="kj-grid">' + n3KanjiOfBai(kb).map(k => '<a class="kj-tile' + (n3s.kj[k[0]] ? ' ok' : '') + '" href="#lo-trinh-n3" data-n3kgo="' + kb + ':' + k[0] + '"><span class="kj-c jp" lang="ja">' + k[0] + '</span><span class="kj-hv">' + esc(k[1]) + '</span></a>').join('') + '</div><p class="hint">Bấm một chữ để mở thẻ Kanji (âm Hán Việt, cách đọc, cách nhớ).</p>', n3TaskDone(id, 'k')); }
    h += '</div>';
    h += '<span class="lbl rm-sub">Việc cần làm ở ' + n3Label(id).toLowerCase() + ' này</span><div class="rm-list">' + n3Tasks(id).map(([k, a, b]) => n3Chk(id + k, n3TaskDone(id, k), k === 'k' ? a + ' bài ' + id.slice(1) : a, b)).join('') + '</div>';
    if (n3UnitDone(id)) h += '<p class="rm-clear ok-t">✓ Đã qua ' + n3Label(id).toLowerCase() + '.' + (ix < ids.length - 1 ? ' Tiếp tục: <a href="#lo-trinh-n3" data-n3sel="' + ids[ix + 1] + '">' + n3Label(ids[ix + 1]) + ' →</a>' : ' Hoàn thành cả lộ trình N3!') + '</p>';
    return h + '</div>';
}

/* ---------- Trang chính ---------- */
let N3_ALL = [];
function n3Index() {
    N3_ALL = [];
    N3_CH.forEach(c => c.ids.forEach(id => N3_ALL.push(id)));
    N3_G.forEach(u => { N3_BYID[u.k === 'k' ? 'k0' : u.k + u.n] = u; });
}
function n3Dot(id) { return id[0] === 't' ? id.slice(1) : id[0] === 'o' ? '復' : '試'; }
function n3Map() {
    const cur = n3Cur();
    return '<div class="n3-map">' + N3_CH.map((c, ci) => {
        return '<div class="n3-leg"><div class="n3-path">' + c.ids.map(id => {
            const dn = n3UnitDone(id), part = n3Tasks(id).filter(([k]) => n3TaskDone(id, k)).length, tot = n3Tasks(id).length;
            return '<button type="button" class="rm-st' + (dn ? ' done' : '') + (id === cur && !dn ? ' cur' : '') + (id[0] !== 't' ? ' boss' : '') + (id === n3s.sel ? ' sel' : '') + '" data-n3sel="' + id + '" aria-pressed="' + (id === n3s.sel) + '" aria-label="' + n3Label(id) + (dn ? ', đã qua' : '') + '">' +
                '<span class="rm-dot' + (id[0] !== 't' ? ' jp' : '') + '">' + (dn ? '✓' : n3Dot(id)) + '</span><span class="rm-cap">' + (id[0] === 't' ? 'Tập ' + id.slice(1) : id[0] === 'o' ? 'Ôn ' + id.slice(1) : 'Kiểm tra') + '</span>' +
                (!dn && part ? '<span class="rm-part">' + part + '/' + tot + '</span>' : '') + '</button>';
        }).join('') + '</div></div>';
    }).join('') + '</div>';
}
function n3Home() {
    const today = new Date(), done = n3DoneCount(), exp = n3Expected(), st = rmStreak(), best = rmBest(), left = dayDiff(today, parseYmd(n3s.exam)), gap = done - exp;
    const pace = done >= 50 ? '<span class="ok-t">Đã qua đủ 50 tập 🎉 Làm bài kiểm tra cuối khoá và luyện đọc hiểu.</span>'
        : dayDiff(today, parseYmd(n3s.start)) > 0 ? 'Lộ trình bắt đầu ngày ' + fmtD(parseYmd(n3s.start)) + '.'
        : gap >= 0 ? '<span class="ok-t">Đúng tiến độ' + (gap > 0 ? ' (vượt ' + gap + ' tập)' : '') + '.</span>'
        : '<span class="mid-t">Chậm ' + (-gap) + ' tập so với kế hoạch — học bù 1 tập vào cuối tuần nhé.</span>';
    const nW = N3_G.filter(u => u.k === 't').reduce((n, u) => n + u.v.length + (u.x ? u.x.length : 0), 0), nP = N3_G.reduce((n, u) => n + (u.g ? u.g.length : 0), 0);
    let h = '<section class="card rm-top"><div class="rm-hero"><div class="rm-hero-t"><span class="lbl">Lộ trình chinh phục tiếng Nhật</span><h2>Từ N4 lên JLPT N3</h2>' +
        '<p class="rm-pace">' + pace + '</p><p class="hint">Chưa vững N4? <a href="#lo-trinh-n4">Mở Lộ trình N4 →</a></p></div>' +
        '<div class="tiles rm-tiles"><div class="tile"><b>' + (left >= 0 ? left : 0) + '</b><span>ngày tới ngày thi (' + fmtD(parseYmd(n3s.exam)) + ')</span></div>' +
        '<div class="tile"><b>🔥 ' + st + '</b><span>ngày liên tiếp · kỷ lục ' + best + '</span></div>' +
        '<div class="tile"><b>' + done + '<small>/50</small></b><span>tập đã qua</span></div></div></div>' +
        '<div class="rm-plan"><span class="lbl">Kế hoạch của bạn</span><div class="settings">' +
        '<label class="set"><span class="lbl">Ngày bắt đầu</span><input class="rm-date" type="date" data-n3d="start" value="' + n3s.start + '"></label>' +
        '<label class="set"><span class="lbl">Ngày thi dự kiến</span><input class="rm-date" type="date" data-n3d="exam" value="' + n3s.exam + '"></label></div>' +
        '<p class="hint">Mỗi tuần 2 tập (' + nW + ' từ, ' + nP + ' mẫu ngữ pháp), cuối mỗi trạm có một bài ôn, sau tập 50 là bài kiểm tra cuối khoá; song song học 7 Kanji mỗi tập (350 chữ). ' +
        'JLPT thường thi vào Chủ nhật đầu tháng 7 và tháng 12; hạn đăng ký thì xem trên trang chính thức.</p></div></section>';
    h += '<section class="card"><div class="rm-stage n3-stage"><span class="rm-sn jp" lang="ja">登</span><div><h2>Bản đồ 50 tập</h2></div><span class="rm-sp num">' + done + '/50</span></div>' +
        '<div class="rm-map-card">' + n3Map() + '</div>' + (n3s.sel ? n3Panel(n3s.sel) : '<p class="hint rm-pickhint">Bấm vào một trạm để xem nội dung bài học; bấm lần nữa để ẩn.</p>') + '</section>';
    return h;
}

/* ---------- Kanji N3 ---------- */
const n3kOkCount = () => N3_K.filter(k => n3s.kj[k[0]]).length;
let n3kSel = null, n3kQuiz = null;
function n3KanjiHtml() {
    const b = n3s.kbai, list = n3KanjiOfBai(b), ok = n3kOkCount();
    const opts = Object.keys(N3_KM.chang).map(c => '<optgroup label="Trạm ' + c + ' · ' + esc(N3_KM.chang[c]) + '">' + [...Array(50).keys()].map(i => i + 1).filter(i => n3kC(i) === +c).map(i => '<option value="' + i + '"' + (i === b ? ' selected' : '') + '>Bài ' + i + ' · ' + esc(N3_KM.bai[i]) + '</option>').join('') + '</optgroup>').join('');
    let h = '<div class="sec-h" data-n3stage="kanji"><h2>Kanji N3 <span class="jp" lang="ja">漢字</span></h2><span class="hint">350 chữ · 50 bài · đã thuộc ' + ok + '/350</span></div>';
    h += '<section class="card kj-group"><div class="kj-gh"><h3>Bài ' + b + ' · ' + esc(N3_KM.bai[b]) + '</h3><div class="rm-nav"><button type="button" class="btn sm" data-n3kb="' + Math.max(1, b - 1) + '"' + (b <= 1 ? ' disabled' : '') + '>←</button>' +
        '<select class="rm-date n3-sel" data-n3ksel aria-label="Chọn bài Kanji">' + opts + '</select><button type="button" class="btn sm" data-n3kb="' + Math.min(50, b + 1) + '"' + (b >= 50 ? ' disabled' : '') + '>→</button></div></div>' +
        '<div class="kj-grid">' + list.map(k => '<button type="button" class="kj-tile' + (n3s.kj[k[0]] ? ' ok' : '') + (n3kSel === k[0] ? ' sel' : '') + '" data-n3kc="' + k[0] + '"><span class="kj-c jp" lang="ja">' + k[0] + '</span><span class="kj-hv">' + esc(k[1]) + '</span></button>').join('') + '</div>' +
        (n3kSel ? n3KanjiDetail(N3_K.find(k => k[0] === n3kSel)) : '<p class="hint">Bấm một chữ để xem âm Hán Việt, cách đọc, cách nhớ và từ ví dụ.</p>') +
        '<div class="row"><button type="button" class="btn sm pri" data-n3kq="bai">Luyện nhanh bài này</button><button type="button" class="btn sm" data-n3kq="chang">Luyện nhanh cả trạm</button><button type="button" class="btn sm" data-n3kq="new">Luyện chữ chưa thuộc</button></div></section>';
    if (n3kQuiz) h += n3KanjiQuiz();
    h += '<p class="hint">Sách gốc có sơ đồ thứ tự nét và ô tập viết; trang này chỉ giữ phần chữ, cách đọc và cách nhớ. Hãy tô và tập viết bằng sách luyện viết Kanji N3 (file PDF của bạn).</p>';
    h += '<section class="card"><div class="kj-gh"><h3>Tất cả 350 chữ</h3><span class="hint">Chữ xanh = đã thuộc</span></div>' + Object.keys(N3_KM.chang).map(c => {
        const ks = N3_K.filter(k => k[11] === +c);
        return ks.length ? '<span class="lbl rm-sub">Trạm ' + c + ' · ' + esc(N3_KM.chang[c]) + '</span><div class="kj-grid n3-kall">' + ks.map(k => '<button type="button" class="kj-tile' + (n3s.kj[k[0]] ? ' ok' : '') + '" data-n3kjump="' + k[10] + ':' + k[0] + '"><span class="kj-c jp" lang="ja">' + k[0] + '</span><span class="kj-hv">' + esc(k[1]) + '</span></button>').join('') + '</div>' : '';
    }).join('') + '</section>';
    return h;
}
function n3KanjiDetail(k) {
    if (!k) return '';
    const [ch, hv, mean, on, kun, nets, bo, form, desc, exs] = k, ok = !!n3s.kj[ch];
    return '<div class="kj-detail"><div class="kj-big jp" lang="ja">' + ch + '</div><div class="kj-dt"><h3>' + esc(hv) + ' <span class="kj-m">' + esc(mean) + '</span></h3>' +
        '<p class="kj-rd"><span><span class="lbl">On</span> <span class="jp" lang="ja">' + esc(on || '—') + '</span></span><span><span class="lbl">Kun</span> <span class="jp" lang="ja">' + esc(kun || '—') + '</span></span><span class="hint">' + nets + ' nét · bộ ' + n3Mix(bo) + '</span></p>' +
        (form ? '<p class="n3-kform jp" lang="ja">' + esc(form) + '</p>' : '') + '<p class="n3-note">' + n3Mix(desc) + '</p>' +
        exs.map(([w, r, vi]) => '<p class="kj-ex">' + n3Say(r || w) + '<span class="jp" lang="ja">' + esc(w) + '</span><span class="rm-vi">' + esc(r) + ' — ' + esc(vi) + '</span></p>').join('') +
        '<div class="row"><button type="button" class="btn sm' + (ok ? ' kj-okbtn' : '') + '" data-n3kok="' + ch + '">' + (ok ? '✓ Đã thuộc' : 'Đánh dấu đã thuộc') + '</button></div></div></div>';
}
function n3KanjiQuiz() {
    const q = n3kQuiz, k = N3_K[q.list[q.i]];
    if (!k) { const right = q.res.filter(Boolean).length; return '<section class="card kj-quiz"><h3>Xong ' + q.list.length + ' chữ · nhớ ' + right + '/' + q.list.length + '</h3><div class="row"><button type="button" class="btn sm pri" data-n3kq="again">Làm lại</button><button type="button" class="btn sm" data-n3kq="close">Đóng</button></div></section>'; }
    return '<section class="card kj-quiz"><span class="lbl">Luyện nhanh · ' + (q.i + 1) + '/' + q.list.length + '</span><div class="rm-flash"><div class="rm-front"><b>' + esc(k[1]) + '</b><span>· ' + esc(k[2]) + '</span></div>' +
        (q.flip ? '<div class="rm-back"><span class="kj-big jp" lang="ja">' + k[0] + '</span><span class="jp" lang="ja">On ' + esc(k[3] || '—') + ' · Kun ' + esc(k[4] || '—') + '</span><span class="jp" lang="ja">' + esc(k[9][0] ? k[9][0][0] + '（' + k[9][0][1] + '）' : '') + '</span></div>' +
            '<div class="row"><button type="button" class="btn sm pri" data-n3kr="1">Nhớ rồi</button><button type="button" class="btn sm" data-n3kr="0">Chưa nhớ</button></div>' :
            '<p class="hint">Nghĩ chữ Kanji của âm Hán Việt này, rồi bấm để kiểm tra.</p><button type="button" class="btn sm pri" data-n3kflip>Hiện chữ</button>') +
        '</div><div class="row"><button type="button" class="btn sm" data-n3kq="close">Đóng</button></div></section>';
}
function n3KQuizStart(mode) {
    const b = n3s.kbai; let pool;
    if (mode === 'bai') pool = N3_K.map((k, i) => [k, i]).filter(([k]) => k[10] === b);
    else if (mode === 'chang') { const c = n3kC(b); pool = N3_K.map((k, i) => [k, i]).filter(([k]) => k[11] === c); }
    else pool = N3_K.map((k, i) => [k, i]).filter(([k]) => !n3s.kj[k[0]]).slice(0, 20);
    const list = pool.map(p => p[1]).sort(() => Math.random() - .5);
    n3kQuiz = list.length ? { mode, list, i: 0, flip: false, res: [] } : null;
}

/* ---------- Tổng quan ngữ pháp ---------- */
/* Gom 151 mẫu ngữ pháp theo nội dung (tập:số thứ tự mẫu trong tập; * = cả tập) */
const N3_TOPICS = [
    ['Chủ đề · đối tượng · tư cách', '1:* 2:0 25:0 47:* 48:1'],
    ['Giống như · so sánh · giả vờ', '2:1 2:2 4:* 25:1 41:*'],
    ['Giải thích · trích dẫn · nghe nói', '3:* 22:2 35:*'],
    ['Căn cứ · phạm vi · phương tiện', '8:2 21:1 21:2 22:0 22:1 26:* 39:2'],
    ['Thói quen · quy tắc · ý định', '5:* 12:0 12:1 50:*'],
    ['Nhấn mạnh · mức độ · thêm vào', '6:* 7:* 25:2 40:2 43:* 44:* 45:*'],
    ['Nguyên nhân · kết quả · lẽ đương nhiên', '8:0 8:1 10:* 37:2 49:*'],
    ['Suy đoán · chắc chắn · điều đáng lẽ', '9:0 11:* 15:2'],
    ['Nghĩa vụ · lời khuyên · khả năng', '9:1 9:2 13:* 34:* 40:0 40:1'],
    ['Xu hướng · trạng thái · diễn tiến', '14:* 15:0 15:1 16:*'],
    ['Thời điểm · trình tự thời gian', '12:2 24:* 27:* 28:* 46:*'],
    ['Giả định · nhượng bộ · đối lập', '31:* 32:* 33:* 38:* 39:0 39:1'],
    ['Cảm xúc · tình cảm', '36:* 37:0 37:1'],
    ['Nhờ vả · cho phép · bị động', '21:0 23:* 48:0 48:2'],
    ['Kính ngữ · lịch sự', '17:* 18:* 19:*'],
    ['Văn viết trang trọng', '20:*'],
    ['Từ nối câu', '29:* 30:*'],
    ['Văn nói thân mật', '42:*']
];
function n3Topics() {
    return N3_TOPICS.map(([name, spec]) => {
        const rows = [];
        spec.split(' ').forEach(t => { const [n, k] = t.split(':'), id = 't' + n, u = n3U(id); if (!u || !u.g) return; u.g.forEach((g, i) => { if (k === '*' || +k === i) rows.push([id, g]); }); });
        return [name, rows];
    });
}
function n3OverviewHtml() {
    let h = '<div class="sec-h" data-n3stage="ov"><h2>Tổng quan ngữ pháp N3 <span class="jp" lang="ja">文法</span></h2><span class="hint">' + N3_G.reduce((n, u) => n + (u.g ? u.g.length : 0), 0) + ' mẫu · bấm để mở tập</span></div>';
    h += '<section class="card"><input class="rm-date n3-find" type="search" data-n3find placeholder="Tìm mẫu câu (vd. について, càng…càng, giả vờ)" aria-label="Tìm mẫu ngữ pháp">';
    n3Topics().forEach(([name, rows]) => {
        h += '<span class="lbl rm-sub" data-n3grp>' + esc(name) + ' <span class="num">' + rows.length + '</span></span><ul class="n3-ovl">';
        rows.forEach(([id, g]) => {
            h += '<li data-n3row="' + esc((rubyHtml(g.n).replace(/<rt>.*?<\/rt>/g, '') + ' ' + g.d + ' ' + g.h).replace(/<[^>]+>/g, '').toLowerCase()) + '"><a href="#lo-trinh-n3" data-n3go="' + id + '"><b class="jp" lang="ja">' + rubyHtml(g.n) + '</b><span>' + n3Mix(g.d) + '</span><em>' + n3Label(id) + '</em></a></li>';
        });
        h += '</ul>';
    });
    return h + '</section>';
}

/* ---------- Dựng trang ---------- */
function n3Ready() { return typeof N3_G !== 'undefined' && typeof N3_K !== 'undefined' && (typeof N3_R !== 'undefined' || n3NoRead); }
let n3NoRead = false;
function renderRoadmapN3() {
    if (!n3Ready()) {
        $('view').innerHTML = '<section class="card"><p class="hint">Đang tải nội dung N3…</p></section>';
        loadGroup('n3', ['data/n3-grammar.js', 'data/n3-kanji.js', 'data/n3-read.js'], n3Ready).catch(() => { n3NoRead = true; })   // thiếu file luyện đọc thì vẫn mở được phần còn lại
            .then(() => { if (n3Ready() && route === 'lo-trinh-n3') renderRoadmapN3(); else if (!n3Ready()) $('view').innerHTML = '<section class="card"><p class="hint">Chưa tải được dữ liệu N3. Kiểm tra mạng rồi thử lại.</p></section>'; });
        return;
    }
    if (!N3_ALL.length) n3Index();
    if (!N3_BYID[n3s.sel] && n3s.sel) n3s.sel = 't1';
    if (!N3_TABS.some(t => t[0] === n3s.stab)) n3s.stab = '00';
    $('view').innerHTML = n3s.stab === 'kanji' ? n3KanjiHtml() : n3s.stab === 'doc' && typeof n3ReadingHtml === 'function' ? n3ReadingHtml() : n3s.stab === 'ov' ? n3OverviewHtml() : n3Home();
    renderNav();
    n3Bind();
}

/* ---------- Sự kiện ---------- */
function n3Bind() {
    const v = $('view');
    v.querySelectorAll('[data-rmsay]').forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); if (b.classList.contains('on')) { rmStop(); return; } rmPlay(b.dataset.rmsay, b); });
    v.querySelectorAll('details[data-n3sec]').forEach(d => d.addEventListener('toggle', () => { n3Open[d.dataset.n3sec] = d.open; }));
    v.querySelectorAll('[data-n3sel]').forEach(b => b.onclick = e => { e.preventDefault(); n3s.sel = n3s.sel === b.dataset.n3sel && b.classList.contains('rm-st') ? '' : b.dataset.n3sel; n3Save(); n3Re(); if (b.classList.contains('rm-st') && n3s.sel) { const p = v.querySelector('.rm-panel'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } });
    v.querySelectorAll('[data-n3go]').forEach(b => b.onclick = e => { e.preventDefault(); n3s.stab = '00'; n3s.sel = b.dataset.n3go; n3Save(); renderRoadmapN3(); syncHash(route); const p = v.querySelector('.rm-panel'); if (p) p.scrollIntoView({ block: 'start' }); });
    v.querySelectorAll('[data-n3t]').forEach(b => b.onchange = () => { const id = b.dataset.n3t; if (n3s.done[id]) delete n3s.done[id]; else { n3s.done[id] = true; rmMarkDay(); } n3Save(); n3Re(); });
    v.querySelectorAll('[data-n3d]').forEach(b => b.onchange = () => { if (b.value) { n3s[b.dataset.n3d] = b.value; n3Save(); n3Re(); } });
    const cur = () => n3U(n3s.sel);
    const commit = (id) => { n3AutoMark(id, n3U(id)); n3Save(); rmMarkDay('n'); n3Re(); };
    v.querySelectorAll('[data-n3q]').forEach(b => b.onclick = () => { const [uid, no, i, oi] = b.dataset.n3q.split(':').join('.').split('.'); n3s.a[uid + '.' + no + '.' + i] = +oi; commit(uid); });
    v.querySelectorAll('[data-n3m]').forEach(b => b.onclick = () => { const s = b.dataset.n3m, p = s.lastIndexOf(':'); n3s.a[s.slice(0, p)] = s.slice(p + 1); commit(s.split('.')[0]); });
    v.querySelectorAll('[data-n3s]').forEach(b => b.onclick = () => { const s = b.dataset.n3s, p = s.lastIndexOf(':'), k = s.slice(0, p); (n3s.a[k] = n3s.a[k] || []).push(+s.slice(p + 1)); commit(k.split('.')[0]); });
    v.querySelectorAll('[data-n3sundo]').forEach(b => b.onclick = () => { const k = b.dataset.n3sundo; if (n3s.a[k]) { n3s.a[k].pop(); if (!n3s.a[k].length) delete n3s.a[k]; } n3Save(); n3Re(); });
    v.querySelectorAll('[data-n3sreset]').forEach(b => b.onclick = () => { delete n3s.a[b.dataset.n3sreset]; n3Save(); n3Re(); });
    const itemOf = key => { const [uid, no, i] = key.split('.'), u = n3U(uid), e = u.e.find(x => x.no === +no); return { uid, e, it: e.i[+i] }; };
    const check = (key, reveal) => {
        const { uid, e, it } = itemOf(key), inp = v.querySelector('[data-n3i="' + key + '"]'), typed = inp ? inp.value.trim() : '';
        if (!reveal && !typed) { if (inp) inp.focus(); return; }
        let r = null;
        if (!reveal) {
            if (e.y === 'w') r = n3Same(typed, it[1]) ? 1 : 0;
            else if (e.y === 'a') r = it[1].some(a => n3Norm(a) === n3Norm(typed)) ? 1 : 0;
            else r = n3Same(typed, it[1]) ? 1 : null;   // dịch / sửa lỗi: giống đáp án mẫu thì đúng, khác thì tự chấm
        }
        n3s.a[key] = { v: typed, r, s: 1 };
        if (r != null || e.y === 'w' || e.y === 'a') { if (r == null) n3s.a[key].r = 0; commit(uid); } else { n3Save(); n3Re(); }
    };
    v.querySelectorAll('[data-n3chk]').forEach(b => b.onclick = () => check(b.dataset.n3chk, false));
    v.querySelectorAll('[data-n3show]').forEach(b => b.onclick = () => check(b.dataset.n3show, true));
    v.querySelectorAll('.n3-input').forEach(i => i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); check(i.dataset.n3i, false); } });
    v.querySelectorAll('[data-n3self]').forEach(b => b.onclick = () => { const s = b.dataset.n3self, p = s.lastIndexOf(':'), k = s.slice(0, p); n3s.a[k].r = +s.slice(p + 1); commit(k.split('.')[0]); });
    v.querySelectorAll('[data-n3reset]').forEach(b => b.onclick = () => { const id = b.dataset.n3reset; Object.keys(n3s.a).forEach(k => { if (k.startsWith(id + '.')) delete n3s.a[k]; }); delete n3s.done[id + 'e']; n3Save(); n3Re(); });
    // Kanji
    v.querySelectorAll('[data-n3kb]').forEach(b => b.onclick = () => { n3s.kbai = +b.dataset.n3kb; n3kSel = null; n3kQuiz = null; n3Save(); n3Re(); });
    v.querySelectorAll('[data-n3ksel]').forEach(b => b.onchange = () => { n3s.kbai = +b.value; n3kSel = null; n3kQuiz = null; n3Save(); n3Re(); });
    v.querySelectorAll('[data-n3kc]').forEach(b => b.onclick = () => { n3kSel = n3kSel === b.dataset.n3kc ? null : b.dataset.n3kc; n3Re(); });
    v.querySelectorAll('[data-n3kjump]').forEach(b => b.onclick = () => { const [bai, ch] = b.dataset.n3kjump.split(':'); n3s.kbai = +bai; n3kSel = ch; n3Save(); n3Re(); window.scrollTo(0, 0); });
    v.querySelectorAll('[data-n3kgo]').forEach(b => b.onclick = e => { e.preventDefault(); const [bai, ch] = b.dataset.n3kgo.split(':'); n3s.kbai = +bai; n3kSel = ch; n3s.stab = 'kanji'; n3Save(); renderRoadmapN3(); syncHash(route); window.scrollTo(0, 0); });
    v.querySelectorAll('[data-n3kok]').forEach(b => b.onclick = () => { const ch = b.dataset.n3kok; if (n3s.kj[ch]) delete n3s.kj[ch]; else { n3s.kj[ch] = true; rmMarkDay('k'); } n3Save(); n3Re(); });
    v.querySelectorAll('[data-n3kq]').forEach(b => b.onclick = () => { const m = b.dataset.n3kq; if (m === 'close') n3kQuiz = null; else n3KQuizStart(m === 'again' && n3kQuiz ? n3kQuiz.mode : m); n3Re(); });
    v.querySelectorAll('[data-n3kflip]').forEach(b => b.onclick = () => { n3kQuiz.flip = true; n3Re(); });
    v.querySelectorAll('[data-n3kr]').forEach(b => b.onclick = () => { const q = n3kQuiz, ch = N3_K[q.list[q.i]][0]; q.res.push(b.dataset.n3kr === '1'); if (b.dataset.n3kr === '1') n3s.kj[ch] = true; q.i++; q.flip = false; rmMarkDay('k'); n3Save(); n3Re(); });
    const f = v.querySelector('[data-n3find]');
    if (f) f.oninput = () => { const q = f.value.trim().toLowerCase(); v.querySelectorAll('[data-n3row]').forEach(li => { li.style.display = !q || li.dataset.n3row.includes(q) ? '' : 'none'; }); v.querySelectorAll('[data-n3grp]').forEach(g => { const ul = g.nextElementSibling; g.style.display = ul && [...ul.children].some(li => li.style.display !== 'none') ? '' : 'none'; }); };
    if (typeof n3ReadBind === 'function') n3ReadBind(v);
}
document.addEventListener('click', e => {
    const b = e.target.closest('[data-n3tab]'); if (!b) return;
    n3s.stab = b.dataset.n3tab; n3Save(); stopAudio(); renderRoadmapN3(); syncHash(route); window.scrollTo(0, 0);
});

/* ---------- Luyện đọc hiểu (đề lấy từ sách luyện đọc hiểu N3; đáp án chỉ là số thứ tự) ---------- */
const n3RSec = k => N3_R.find(s => s.k === k);
const n3RQs = s => s.b.filter(b => b.t === 'q');
const n3RAns = (k, n) => { const a = (n3s.rd.a || {})[k + '.' + n]; return a == null ? null : a; };
function n3RScore(s) { let ok = 0, done = 0; const qs = n3RQs(s); qs.forEach(q => { const a = n3RAns(s.k, q.n); if (a != null) { done++; if (a === q.a) ok++; } }); return { ok, done, tot: qs.length }; }
function n3RBlocks(s) {
    let h = '', i = 0; const B = s.b;
    while (i < B.length) {
        const b = B[i];
        if (b.t === 'tip') { const pts = []; b.x.forEach(x => { if (/^\d+\./.test(x)) pts.push(x); else if (pts.length) pts[pts.length - 1] += x; }); h += '<div class="n3-rd-box">' + (pts.length ? pts : b.x).map(x => '<p class="n3-rd-sub">' + n3Mix(x) + '</p>').join('') + '</div>'; }
        else if (b.t === 'nt') h += '<div class="n3-rd-box">' + b.x.map(x => '<p class="n3-rd-sub">' + n3Mix(x) + '</p>').join('') + '</div>';
        else if (b.t === 'h') h += '<p class="n3-rd-sub">' + n3Mix(b.m) + '</p>';
        else if (b.t === 'mn') h += '<h4 class="jp n3-rd-mn" lang="ja">' + esc(b.x) + '</h4>';
        else if (b.t === 'tag') h += '<span class="n3-rd-tag">' + esc(b.x) + '</span>';
        else if (b.t === 'ins') h += '<p class="n3-rd-sub">' + rmJa(b.x) + '</p>';
        else if (b.t === 'g') h += '<details class="n3-rd-gl"><summary>Chú thích từ (注)</summary><ul>' + b.x.map(x => '<li>' + n3Mix(x) + '</li>').join('') + '</ul></details>';
        else if (b.t === 'p') {
            const rows = []; let tb = [];
            b.x.forEach(x => { if (x.includes('\t')) tb.push(x); else { if (tb.length) { rows.push('<table class="n3-rd-tb">' + tb.map((r, ri) => '<tr>' + r.split('\t').map(c => '<' + (ri ? 'td' : 'th') + '>' + rmJa(c) + '</' + (ri ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table>'); tb = []; } rows.push('<p>' + rmJa(x) + '</p>'); } });
            if (tb.length) rows.push('<table class="n3-rd-tb">' + tb.map((r, ri) => '<tr>' + r.split('\t').map(c => '<' + (ri ? 'td' : 'th') + '>' + rmJa(c) + '</' + (ri ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table>');
            h += '<div class="rm-passage">' + n3Say(b.x.join('').replace(/\t/g, '　')) + rows.join('') + '</div>';
        } else if (b.t === 'q') {
            const a = n3RAns(s.k, b.n), blank = /^[０-９]+$/.test(b.q);
            h += '<div class="rm-q"><p class="rm-qq">' + b.n + '. ' + (blank ? 'Chỗ trống ' + rmJa(b.q) : rmJa(b.q)) + (a == null ? '' : a === b.a ? '<span class="ok-t"> ✓</span>' : '<span class="ng-t"> ✗</span>') + '</p><div class="rm-opts n3-opts4">' +
                b.o.map((o, oi) => '<button type="button" class="rm-opt' + (a == null ? '' : oi === b.a ? ' right' : oi === a ? ' wrong' : '') + '" data-n3rq="' + s.k + '.' + b.n + ':' + oi + '"' + (a != null ? ' disabled' : '') + '>' + (oi + 1) + '. ' + rmJa(o) + '</button>').join('') + '</div>' +
                (a != null && a !== b.a ? '<p class="rm-why ng-t">Đáp án đúng: ' + (b.a + 1) + '.</p>' : '') + '</div>';
        }
        i++;
    }
    return h;
}
function n3ReadingHtml() {
    n3s.rd = n3s.rd || {}; n3s.rd.a = n3s.rd.a || {};
    if (!n3RSec(n3s.rd.sec)) n3s.rd.sec = N3_R[0].k;
    let tot = 0, done = 0, ok = 0; N3_R.forEach(s => { const c = n3RScore(s); tot += c.tot; done += c.done; ok += c.ok; });
    let h = '<div class="sec-h"><h2>Luyện đọc hiểu N3 <span class="jp" lang="ja">読解</span></h2><span class="hint">' + tot + ' câu · 23 bài theo dạng + 2 đề thử · đã làm ' + done + ' · đúng ' + ok + '</span></div>';
    h += '<section class="card"><p class="hint">Làm theo thứ tự trạm 1 → 5, rồi thử sức với hai đề thử. Chọn đáp án là biết ngay đúng hay sai; câu sai sẽ hiện đáp án đúng. Bấm 🔊 để nghe cả bài đọc.</p>';
    N3_RC.forEach(c => {
        h += '<div class="chips n3-rd-nav">' + c[1].map(k => {
            const s = n3RSec(k), sc = n3RScore(s);
            return '<button type="button" class="chip" data-n3rs="' + k + '"' + (k === n3s.rd.sec ? ' aria-pressed="true"' : '') + '>' + esc(s.lab) + (sc.done ? ' · ' + sc.ok + '/' + sc.tot : '') + '</button>';
        }).join('') + '</div>';
    });
    h += '</section>';
    const s = n3RSec(n3s.rd.sec), sc = n3RScore(s);
    h += '<section class="card" data-n3rd><div class="sec-h"><h3>' + esc(s.lab) + ' · ' + n3Mix(s.t) + '</h3><span class="hint">' + (s.m ? esc(s.m) + ' · ' : '') + sc.tot + ' câu</span></div>' + n3RBlocks(s);
    h += '<div class="n3-rd-box"><h4>Kết quả: ' + sc.ok + '/' + sc.tot + (sc.done === sc.tot ? (sc.ok === sc.tot ? ' — trọn điểm! 🎉' : '') : ' (mới làm ' + sc.done + ' câu)') + '</h4>' +
        '<div class="chips"><button type="button" class="chip" data-n3rreset="' + s.k + '">Làm lại bài này</button>' + (N3_R.indexOf(s) < N3_R.length - 1 ? '<button type="button" class="chip" data-n3rs="' + N3_R[N3_R.indexOf(s) + 1].k + '">Bài kế tiếp →</button>' : '') + '</div></div></section>';
    return h;
}
function n3ReadBind(v) {
    v.querySelectorAll('[data-n3rs]').forEach(b => b.onclick = () => { n3s.rd.sec = b.dataset.n3rs; n3Save(); stopAudio(); renderRoadmapN3(); const c = v.querySelector('[data-n3rd]'); if (c) c.scrollIntoView({ block: 'start' }); });
    v.querySelectorAll('[data-n3rq]').forEach(b => b.onclick = () => { const [key, oi] = b.dataset.n3rq.split(':'); n3s.rd.a[key] = +oi; rmMarkDay('r'); n3Save(); n3Re(); });
    v.querySelectorAll('[data-n3rreset]').forEach(b => b.onclick = () => { const k = b.dataset.n3rreset; Object.keys(n3s.rd.a).forEach(x => { if (x.startsWith(k + '.')) delete n3s.rd.a[x]; }); n3Save(); n3Re(); });
}
