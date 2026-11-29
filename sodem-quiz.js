/* ===================== Quiz hôm nay (tab "📝 Quiz hôm nay" trong sodem.js) =====================
   Chống quên: 40 từ khó nhất của Phụ lục chia 8 nhóm × 5 từ. Mỗi ngày: học 1 nhóm mới + ôn các nhóm đến hạn
   (sau 1 → 2 → 4 ngày, tức ngày 1, 3, 7; đã qua 3 lần thì 30 ngày ôn lại một lần). Ôn = TỰ GÕ cách đọc (romaji hoặc kana),
   không trắc nghiệm. Nhóm đúng ≥ 4/5 thì lên bậc, sai nhiều thì học lại từ đầu. Từ sai được hỏi lại cuối buổi.
   Lưu: sd.qz = { g: { nhóm: { s: bậc 0–3, d: ngày ôn cuối } }, log: { ngày: [đúng, tổng] }, bad: { id: số lần sai } }.
   Phải nạp sau sodem.js, trước script.js. */

const QZ_GROUPS = [
    ['Ngày 1–5', ['ngay-d1', 'ngay-d2', 'ngay-d3', 'ngay-d4', 'ngay-d5']],
    ['Ngày 6–10', ['ngay-d6', 'ngay-d7', 'ngay-d8', 'ngay-d9', 'ngay-d10']],
    ['Ngày đặc biệt', ['ngay-d20', 'ngay-d14', 'ngay-d24', 'ngay-d19', 'kh-d1']],
    ['Giờ & tháng 4-7-9', ['gio-h4', 'gio-h7', 'gio-h9', 'ngay-m4', 'ngay-m9']],
    ['Trăm & nghìn', ['so-300', 'so-600', 'so-800', 'so-3000', 'so-8000']],
    ['Đếm người & cái', ['tro-nin-1', 'tro-nin-2', 'tro-nin-4', 'tro-tsu-4', 'tro-tsu-8']],
    ['本 & phút', ['tro-hon-1', 'tro-hon-3', 'tro-hon-6', 'gio-m1', 'gio-m10']],
    ['Sáng nay · năm nay', ['moc-1-2', 'moc-5-2', 'moc-5-1', 'moc-5-0', 'moc-4-5']],
];
// Mẹo nhớ (cung điện trí nhớ trong nhà cho ngày 1–10, câu chuyện cho phần còn lại)
const QZ_MN = {
    'ngay-d1': '🚪 Cửa ra vào: “tui tách” cửa đón mùng 1 (つき・たち = trăng mọc)', 'ngay-d2': '🛋️ Ghế sofa: ngồi đợi “phút ca” thứ 2',
    'ngay-d3': '🍽️ Bàn ăn: đĩa “mít” (みっか)', 'ngay-d4': '🪜 Cầu thang: leo “dốc”, vấp ở っ — よっか ngắn', 'ngay-d5': '🧊 Tủ lạnh: mở ra thấy “ít cá”',
    'ngay-d6': '🍳 Bếp: cả bếp “mùi cá”', 'ngay-d7': '🪟 Cửa sổ: ngoài cửa có cây “na”', 'ngay-d8': '🛁 Phòng tắm: vừa tắm vừa hô “dô ca” — số 8 béo tròn nên kéo dài よう',
    'ngay-d9': '🛏️ Giường: “cô Cô” đang ngủ', 'ngay-d10': '🌿 Ban công: “một tô cá” to',
    'ngay-d20': 'Hai số 20 đều bắt đầu bằng HA: 20 tuổi はたち, ngày 20 はつか', 'ngay-d14': '14 = じゅう + よっか (ngày 4 ghép thêm じゅう)', 'ngay-d24': '24 = にじゅう + よっか',
    'ngay-d19': '19 dùng く (cửu): じゅうくにち', 'kh-d1': '“1 ngày” (bao lâu) = いちにち, khác ngày mùng 1 ついたち',
    'gio-h4': '4 giờ chiều tan làm hô “YO!”', 'gio-h7': '7 giờ tối ăn “SHICHI” (xíu mại)', 'gio-h9': '9 giờ đêm con cú “KU” thức dậy', 'ngay-m4': 'Tháng: SHI – SHICHI – KU → tháng 4 しがつ', 'ngay-m9': 'Tháng: SHI – SHICHI – KU → tháng 9 くがつ',
    'so-300': 'Nhịp trống “bya – pya – pya”: さんびゃく', 'so-600': '“bya – PYA – pya”: ろっぴゃく', 'so-800': '“bya – pya – PYA”: はっぴゃく', 'so-3000': '3 làm đục âm: せん → ぜん', 'so-8000': '8 nuốt âm: はっせん',
    'tro-nin-1': '1 người = ひとり (một mình)', 'tro-nin-2': '2 người = ふたり (một đôi)', 'tro-nin-4': '4 người = よにん, không phải よんにん', 'tro-tsu-4': 'よっつ — 4 vấp ở っ như よっか', 'tro-tsu-8': 'やっつ — ya (8) như “dô ca” ようか',
    'tro-hon-1': '1, 6, 8, 10 + ほん → っぽん', 'tro-hon-3': '3 + ほん → ぼん (đục)', 'tro-hon-6': '6 + ほん → ろっぽん', 'gio-m1': '1 phút = いっぷん (nuốt âm + p)', 'gio-m10': '10 phút = じゅっぷん',
    'moc-1-2': 'Sáng nay = けさ (今朝), không phải こんあさ', 'moc-5-2': '“Cô Tô năm nay (ことし) đẹp hơn năm ngoái (きょねん)”', 'moc-5-1': 'Năm ngoái = きょねん (去 = khứ, đã qua)',
    'moc-5-0': 'Năm kia = おととし (giống hôm kia おととい, đổi い → し)', 'moc-4-5': 'Hằng tháng = まいつき (つき = mặt trăng / tháng)',
};
const QZ_GAP = [1, 2, 4];   // khoảng cách giữa các lần ôn: học → +1 → +2 → +4 ngày (ngày 1, 3, 7)

/* ----- Romaji → hiragana ----- */
const QZ_RK = (() => {
    const m = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' }, V = 'aiueo';
    const rows = { k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも', r: 'らりるれろ', g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ' };
    Object.entries(rows).forEach(([c, k]) => [...V].forEach((v, i) => { m[c + v] = k[i]; }));
    Object.assign(m, { ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', di: 'ぢ', du: 'づ', la: 'ら', li: 'り', lu: 'る', le: 'れ', lo: 'ろ' });
    const y = { ky: 'き', gy: 'ぎ', sy: 'し', sh: 'し', zy: 'じ', jy: 'じ', j: 'じ', ty: 'ち', ch: 'ち', cy: 'ち', ny: 'に', hy: 'ひ', by: 'び', py: 'ぴ', my: 'み', ry: 'り', dy: 'ぢ' };
    Object.entries(y).forEach(([c, k]) => { m[c + 'a'] = k + 'ゃ'; m[c + 'u'] = k + 'ゅ'; m[c + 'o'] = k + 'ょ'; if (c === 'sh' || c === 'j' || c === 'ch') m[c + 'e'] = k + 'ぇ'; });
    return m;
})();
function qzKana(s, nMode) {
    s = String(s || '').toLowerCase().normalize('NFC').replace(/ā/g, 'aa').replace(/ī/g, 'ii').replace(/ū/g, 'uu').replace(/ē/g, 'ei').replace(/ō/g, 'ou').replace(/[\s\-・.,。、]/g, '')
        .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
    let out = '', i = 0;
    const V = 'aiueo';
    while (i < s.length) {
        const c = s[i], n1 = s[i + 1];
        if (c === "'") { i++; continue; }
        if (c === 'n') {
            if (n1 === "'") { out += 'ん'; i += 2; continue; }
            if (n1 === 'n') { out += 'ん'; i += (V.includes(s[i + 2] || '') || s[i + 2] === 'y') && !nMode ? 1 : 2; continue; }
            if (!n1 || (!V.includes(n1) && n1 !== 'y') || (nMode && n1 === 'y')) { out += 'ん'; i++; continue; }
        }
        if (c === n1 && /[bcdfghjklmpqrstvwxz]/.test(c)) { out += 'っ'; i++; continue; }
        if (c === 't' && n1 === 'c') { out += 'っ'; i++; continue; }   // matcha
        let hit = false;
        for (const L of [3, 2, 1]) { const k = s.substr(i, L); if (QZ_RK[k]) { out += QZ_RK[k]; i += L; hit = true; break; } }
        if (!hit) { out += c; i++; }
    }
    return out;
}
function qzCheck(input, x) {
    const ok = [x.r].concat(x.alt || []);
    const a = qzKana(input), b = qzKana(input, true);
    return { ok: ok.includes(a) || ok.includes(b), kana: a };
}

/* ----- Lịch ôn ----- */
const qzSt = () => (sd.qz = sd.qz || { g: {}, log: {}, bad: {} });
const qzDays = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 864e5);
function qzDue(gi) {
    const g = qzSt().g[gi]; if (!g) return false;
    const gap = g.s < 3 ? QZ_GAP[g.s] : 30;
    return qzDays(g.d, sdToday()) >= gap;
}
function qzPlan() {
    const st = qzSt(), today = sdToday();
    const review = QZ_GROUPS.map((x, i) => i).filter(qzDue);
    const learnedToday = QZ_GROUPS.some((x, i) => st.g[i] && st.g[i].l === today);
    const nw = learnedToday ? -1 : QZ_GROUPS.findIndex((x, i) => !st.g[i]);
    return { review, nw };
}
function qzStreak() {
    const L = qzSt().log; let d = new Date(), n = 0;
    if (!L[ymd(d)]) d = addDays(d, -1);
    while (L[ymd(d)]) { n++; d = addDays(d, -1); }
    return n;
}

/* ----- Buổi học ----- */
let qzS = null;   // { phase: 'learn' | 'quiz' | 'end', nw, review, qs: [{ k, gi }], i, res: [], ans: null, retry: false, err }
function qzStart() {
    const p = qzPlan(), qs = [];
    p.review.forEach(gi => QZ_GROUPS[gi][1].forEach(k => qs.push({ k, gi })));
    const rq = sdShuffle(qs), nq = p.nw >= 0 ? sdShuffle(QZ_GROUPS[p.nw][1].map(k => ({ k, gi: p.nw }))) : [];
    qzS = { phase: p.nw >= 0 ? 'learn' : 'quiz', nw: p.nw, review: p.review, qs: rq.concat(nq), i: 0, res: [], ans: null, again: [] };
}
function qzFinish() {
    const st = qzSt(), today = sdToday(), S = qzS;
    // chấm theo nhóm (chỉ lần trả lời đầu tiên)
    const by = {};
    S.res.forEach(r => { if (r.first) { by[r.gi] = by[r.gi] || [0, 0]; by[r.gi][1]++; if (r.ok) by[r.gi][0]++; } });
    S.out = {};
    Object.entries(by).forEach(([gi, [ok, n]]) => {
        const g = st.g[gi], isNew = +gi === S.nw;
        if (isNew) { st.g[gi] = { s: 0, d: today, l: today }; S.out[gi] = 'new'; return; }
        if (ok >= n - 1) { g.s = Math.min(3, g.s + 1); g.d = today; S.out[gi] = 'up'; }
        else { g.s = 0; g.d = today; S.out[gi] = 'reset'; }
    });
    const first = S.res.filter(r => r.first), right = first.filter(r => r.ok).length;
    const L = st.log[today] || [0, 0]; st.log[today] = [L[0] + right, L[1] + first.length];
    sdSave(); try { rmMarkDay(); } catch (e) { }
    S.phase = 'end';
}

/* ----- Vẽ ----- */
function qzHtml() {
    const I = sdIndex(), st = qzSt(), p = qzPlan(), streak = qzStreak();
    const done = QZ_GROUPS.filter((x, i) => st.g[i] && st.g[i].s >= 3).length, started = QZ_GROUPS.filter((x, i) => st.g[i]).length;
    let h = '<section class="card qz-head"><div class="qz-stats">' +
        '<div><span class="qz-big num">🔥 ' + streak + '</span><span class="hint">ngày liên tiếp</span></div>' +
        '<div><span class="qz-big num">' + started + '/8</span><span class="hint">nhóm đã học</span></div>' +
        '<div><span class="qz-big num">' + done + '/8</span><span class="hint">nhóm đã thuộc (ôn đủ 3 lần)</span></div></div>' +
        qzChart() + '</section>';
    if (qzS) return h + qzSessionHtml();
    const nRev = p.review.length * 5, nNew = p.nw >= 0 ? 5 : 0;
    h += '<section class="card qz-today"><h3 class="card-h">Hôm nay</h3>';
    if (!nRev && !nNew) h += '<p>✅ Xong việc hôm nay rồi! Ngày mai quay lại nhé — ôn đúng lúc sắp quên mới là lúc nhớ lâu nhất.</p>' + qzNextHtml();
    else {
        h += '<ul class="qz-list">' + (nNew ? '<li>🆕 Học mới: <b>' + esc(QZ_GROUPS[p.nw][0]) + '</b> (5 từ)</li>' : '') +
            p.review.map(gi => '<li>🔁 Ôn: <b>' + esc(QZ_GROUPS[gi][0]) + '</b> <span class="hint">lần ' + (st.g[gi].s + 1) + (st.g[gi].s >= 3 ? ' (ôn tháng)' : '/3') + '</span></li>').join('') + '</ul>' +
            '<p class="hint">Khoảng ' + Math.max(2, Math.ceil((nRev + nNew) / 6)) + ' phút. Bạn tự gõ cách đọc — romaji (yokka) hoặc kana (よっか) đều được.</p>' +
            '<div class="row"><button type="button" class="btn pri" data-qz="start">▶ Bắt đầu</button></div>';
    }
    h += '</section>';
    // Từ hay quên
    const bad = Object.entries(st.bad || {}).filter(([k]) => I[k]).sort((a, b) => b[1] - a[1]).slice(0, 8);
    if (bad.length) h += '<section class="card"><h3 class="card-h">Từ hay quên nhất</h3><div class="sd-grid">' + bad.map(([k, n]) => sdTile(Object.assign({}, I[k], { t: QZ_MN[k] || I[k].t }))).join('') + '</div></section>';
    return h;
}
function qzNextHtml() {
    const st = qzSt(), rows = [];
    QZ_GROUPS.forEach((g, i) => { const x = st.g[i]; if (!x) return; const gap = x.s < 3 ? QZ_GAP[x.s] : 30, d = addDays(parseYmd(x.d), gap); rows.push([d, g[0]]); });
    rows.sort((a, b) => a[0] - b[0]);
    return rows.length ? '<p class="hint">Lịch ôn sắp tới: ' + rows.slice(0, 4).map(([d, t]) => esc(t) + ' — ' + d.getDate() + '/' + (d.getMonth() + 1)).join(' · ') + '</p>' : '';
}
function qzChart() {
    const L = qzSt().log, days = []; for (let i = 13; i >= 0; i--) days.push(ymd(addDays(new Date(), -i)));
    return '<div class="qz-chart" aria-label="Tỉ lệ nhớ đúng 14 ngày gần nhất">' + days.map(d => {
        const v = L[d], pct = v && v[1] ? Math.round(v[0] / v[1] * 100) : 0;
        return '<div class="qz-col" title="' + d + (v ? ': ' + v[0] + '/' + v[1] : ': không học') + '"><span class="qz-bar' + (v ? '' : ' none') + '" style="height:' + (v ? Math.max(6, pct) : 4) + '%"></span><span class="qz-d">' + +d.slice(8) + '</span></div>';
    }).join('') + '</div><p class="hint qz-cap">Cột = % tự nhớ ra đúng mỗi ngày (14 ngày gần nhất). Mục tiêu: cột cao dần, không đứt quãng.</p>';
}
function qzSessionHtml() {
    const S = qzS, I = sdIndex();
    if (S.phase === 'learn') {
        const keys = QZ_GROUPS[S.nw][1];
        return '<section class="card qz-box"><div class="row"><span class="lbl">Bước 1 · Học mới: ' + esc(QZ_GROUPS[S.nw][0]) + '</span><button type="button" class="btn sm r" data-qz="quit">Dừng</button></div>' +
            '<p>Với mỗi từ: bấm 🔊, <b>đọc to 2 lần</b>, đọc mẹo nhớ và <b>tưởng tượng hình ảnh</b> trong 5 giây. Xong cả 5 từ thì sang bước tự gõ.</p>' +
            '<div class="qz-learn">' + keys.map(k => { const x = I[k]; return '<div class="qz-lc"><span class="sd-w jp" lang="ja">' + esc(x.w) + '</span><span class="sd-r jp" lang="ja">' + esc(x.r) + '</span><span class="sd-v">' + esc(x.v) + '</span><span class="qz-mn">' + sdJa(QZ_MN[k] || x.t || '') + '</span><button type="button" class="sd-au" data-sdau="' + k + '" aria-label="Nghe">🔊</button></div>'; }).join('') + '</div>' +
            '<div class="row"><button type="button" class="btn pri" data-qz="toquiz">Đã đọc xong → Tự gõ</button></div></section>';
    }
    if (S.phase === 'end') {
        const first = S.res.filter(r => r.first), right = first.filter(r => r.ok).length;
        const msg = { new: 'đã học, ôn lại ngày mai', up: 'nhớ tốt → lên bậc', reset: 'quên nhiều → học lại, ôn ngày mai' };
        return '<section class="card qz-box"><h3>' + (right === first.length ? '🎉 ' : '👍 ') + 'Tự nhớ ra ' + right + '/' + first.length + '</h3>' +
            '<ul class="qz-list">' + Object.entries(S.out).map(([gi, o]) => '<li><b>' + esc(QZ_GROUPS[gi][0]) + '</b>: ' + msg[o] + '</li>').join('') + '</ul>' + qzNextHtml() +
            '<p class="hint">Quên là bình thường — mỗi lần nhớ lại sau khi quên, trí nhớ được củng cố chắc hơn. Ngày mai chỉ cần vài phút.</p>' +
            '<div class="row"><button type="button" class="btn pri" data-qz="quit">Xong</button></div></section>';
    }
    const q = S.qs[S.i], x = I[q.k], a = S.ans;
    let h = '<section class="card qz-box"><div class="row"><span class="lbl">' + (S.retry ? 'Hỏi lại từ sai' : 'Tự gõ') + ' · ' + (S.i + 1) + '/' + S.qs.length + '</span><button type="button" class="btn sm r" data-qz="quit">Dừng</button></div>' +
        '<div class="kj-qbox"><span class="kj-qc jp" lang="ja">' + esc(x.w) + '</span><p>' + esc(x.v) + '</p></div>';
    if (!a) {
        h += '<form class="qz-form" data-qzform="1"><input id="qzIn" class="qz-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="yokka / よっか" aria-label="Cách đọc">' +
            '<button type="submit" class="btn pri">Kiểm tra</button><button type="button" class="btn" data-qz="idk">Không nhớ</button></form>' +
            (S.err ? '<p class="qz-err">' + esc(S.err) + '</p>' : '') + '<p class="hint">Nói to trong đầu trước, rồi mới gõ.</p>';
    } else {
        h += '<p class="rm-why ' + (a.ok ? 'ok-t' : 'ng-t') + '">' + (a.ok ? '✓ Đúng! ' : a.idk ? '💡 Đáp án: ' : '✗ Chưa đúng' + (a.kana ? ' (bạn gõ: <span class="jp" lang="ja">' + esc(a.kana) + '</span>)' : '') + '. Đáp án: ') +
            '<b class="jp" lang="ja">' + esc(x.r) + '</b> <button type="button" class="sd-au" data-sdau="' + q.k + '" aria-label="Nghe">🔊</button></p>' +
            (QZ_MN[q.k] || x.t ? '<p class="qz-mn">💡 ' + sdJa(QZ_MN[q.k] || x.t) + '</p>' : '') +
            (a.ok ? '' : '<p class="hint">Đọc to đáp án 3 lần rồi bấm tiếp — từ này sẽ được hỏi lại cuối buổi.</p>') +
            '<div class="row"><button type="button" class="btn pri" data-qz="next" id="qzNext">Tiếp →</button></div>';
    }
    return h + '</section>';
}

/* ----- Sự kiện ----- */
function qzRe() { const y = window.scrollY; rmRender(); window.scrollTo(0, y); }
function qzBind() {
    const v = $('view'); if (!v) return;
    v.querySelectorAll('[data-qz]').forEach(b => b.onclick = () => {
        const a = b.dataset.qz;
        if (a === 'start') { qzStart(); qzRe(); qzFocus(true); }
        else if (a === 'quit') { qzS = null; qzRe(); }
        else if (a === 'toquiz') { qzS.phase = 'quiz'; qzRe(); qzFocus(true); }
        else if (a === 'idk') qzAnswer('', true);
        else if (a === 'next') {
            const S = qzS; S.ans = null; S.err = ''; S.i++;
            if (S.i >= S.qs.length) {
                if (!S.retry && S.again.length) { S.retry = true; S.qs = sdShuffle(S.again); S.i = 0; }
                else qzFinish();
            }
            qzRe(); qzFocus(true);
        }
    });
    const f = v.querySelector('[data-qzform]');
    if (f) {
        f.onsubmit = e => { e.preventDefault(); const val = $('qzIn').value.trim(); if (!val) { qzS.err = 'Hãy gõ cách đọc trước (hoặc bấm “Không nhớ”).'; qzRe(); qzFocus(); return; } qzAnswer(val, false); };
        $('qzIn').oninput = () => { const e = v.querySelector('.qz-err'); if (e) e.remove(); qzS.err = ''; };
    }
}
function qzFocus(scroll) {
    const el = document.querySelector('.qz-box'); if (el && scroll) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const i = $('qzIn') || $('qzNext'); if (i) try { i.focus({ preventScroll: true }); } catch (e) { }
}
function qzAnswer(val, idk) {
    const S = qzS, q = S.qs[S.i], x = sdIndex()[q.k], c = idk ? { ok: false, kana: '' } : qzCheck(val, x), st = qzSt();
    S.ans = { ok: c.ok, kana: c.kana, idk };
    S.res.push({ k: q.k, gi: q.gi, ok: c.ok, first: !S.retry });
    if (!c.ok) { st.bad[q.k] = (st.bad[q.k] || 0) + 1; if (!S.retry) S.again.push(q); }
    try { sdGrade(q.k, c.ok); } catch (e) { }
    sdSave(); qzRe(); sdPlay(q.k); qzFocus();
}
