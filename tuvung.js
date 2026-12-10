/* ===================== Từ vựng trong trạm (mục “Từ vựng” của mỗi trạm, Giai đoạn 1 · Lộ trình N5) =====================
   1.289 từ Minna no Nihongo I (bài 1–25) + 727 từ N4 bài 26–50 (data/tuvung-n4.js): từ của bài + phần “Từ và thông tin tham khảo” (data/tuvung-data.js: TV_LESSONS, groups theo chủ đề,
   ref = 1 là từ tham khảo; âm thanh data/tuvung-audio.js + tv/v<bài>.mp3, tv/r<bài>.mp3). Mỗi chủ đề có nút “Học & tự gõ”:
   xem từ → tự gõ cách đọc từ nghĩa tiếng Việt (romaji hoặc kana, qzKana của sodem-quiz.js). Chủ đề đã học được ôn lại sau
   1 → 3 → 7 ngày rồi 30 ngày/lần (nút “Ôn ngay” ở đầu mục). Lưu: hvn.tv = { g: { 'bài-phần': { s, d, l } }, log, bad, cover }.
   Phải nạp sau sodem-quiz.js, trước script.js. */

let tv = (() => { try { return Object.assign({ g: {}, log: {}, bad: {}, cover: false }, JSON.parse(localStorage.getItem('hvn.tv') || '{}')); } catch (e) { return { g: {}, log: {}, bad: {}, cover: false }; } })();
const tvSave = () => { try { localStorage.setItem('hvn.tv', JSON.stringify(tv)); } catch (e) { } };
const TV_GAP = [1, 2, 4];
let tvS = null, tvOpen = {}, tvIdx = null, tvChunks = null, tvByV = null, tvGC = {};

function tvIndex() {
    if (tvIdx || typeof TV_LESSONS === 'undefined') return tvIdx || {};
    tvIdx = {}; tvChunks = []; tvByV = {};
    TV_LESSONS.forEach(L => {
        L.items.forEach(x => { tvIdx[x.k] = Object.assign({ L: L.no }, x); (tvByV[x.v] = tvByV[x.v] || []).push(x.k); });
        // mỗi phần học = một nhóm chủ đề; nhóm < 4 từ ghép với nhóm liền trước, nhóm > 12 từ chia đôi
        const qs = {}; L.items.forEach(x => { qs[x.k] = !!x.q; });
        const parts = [];
        (L.groups || [{ t: 'Bài ' + L.no, keys: L.items.map(x => x.k) }]).forEach((g, gi) => {
            const keys = g.keys.filter(k => qs[k]); if (!keys.length) return;
            const prev = parts[parts.length - 1];
            if (keys.length < 4 && prev && !!prev.ref === !!g.ref && prev.keys.length + keys.length <= 13) { prev.keys = prev.keys.concat(keys); prev.t += ' + ' + g.t.replace(/^\S+\s/, ''); prev.gs.push(gi); return; }
            if (keys.length > 12) { const h = Math.ceil(keys.length / 2); parts.push({ t: g.t + ' (1)', keys: keys.slice(0, h), ref: g.ref, gs: [gi] }, { t: g.t + ' (2)', keys: keys.slice(h), ref: g.ref, gs: [gi] }); return; }
            parts.push({ t: g.t, keys, ref: g.ref, gs: [gi] });
        });
        parts.forEach((p, c) => { const id = L.no + '-' + c; tvChunks.push({ id, L: L.no, part: c + 1, parts: parts.length, t: p.t, keys: p.keys, ref: p.ref });
            p.gs.forEach(gi => { (tvGC[L.no + ':' + gi] = tvGC[L.no + ':' + gi] || []).push(id); }); });
    });
    return tvIdx;
}
const tvChunk = id => tvChunks.find(c => c.id === id);
const tvName = c => 'Bài ' + c.L + ' · ' + (c.t || ('phần ' + c.part));

/* ----- So khớp câu trả lời ----- */
const TV_VOW = (() => {
    const m = {}, rows = { a: 'あかさたなはまやらわがざだばぱぁゃ', i: 'いきしちにひみりぎじぢびぴぃ', u: 'うくすつぬふむゆるぐずづぶぷぅゅ', e: 'えけせてねへめれげぜでべぺぇ', o: 'おこそとのほもよろをごぞどぼぽぉょ' };
    Object.entries(rows).forEach(([v, s]) => [...s].forEach(c => { m[c] = v; }));
    return m;
})();
const TV_VK = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' };
function tvNorm(s) {
    s = String(s || '').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/[\s・、。]/g, '');
    let o = '';
    for (const c of s) { if (c === 'ー') { const v = TV_VOW[o.slice(-1)]; o += v ? TV_VK[v] : ''; } else o += c; }
    return o;
}
const tvForms = r => [r.replace(/\[[^\]]*\]/g, ''), r.replace(/[\[\]]/g, '')].map(tvNorm);
function tvCheck(input, x) {
    const ok = new Set();
    (tvByV[x.v] || [x.k]).forEach(k => tvForms(tvIdx[k].r).forEach(f => ok.add(f)));
    input = String(input).replace(/-/g, 'ー');   // ko-hi- → コーヒー (dấu gạch = trường âm)
    const a = tvNorm(qzKana(input)), b = tvNorm(qzKana(input, true));
    return { ok: ok.has(a) || ok.has(b), kana: qzKana(input) };
}

/* ----- Lịch ôn ----- */
const tvDays = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 864e5);
function tvDue(id) { const g = tv.g[id]; if (!g) return false; return tvDays(g.d, sdToday()) >= (g.s < 3 ? TV_GAP[g.s] : 30); }
function tvStreak() { let d = new Date(), n = 0; if (!tv.log[ymd(d)]) d = addDays(d, -1); while (tv.log[ymd(d)]) { n++; d = addDays(d, -1); } return n; }

/* ----- Vẽ: mục Từ vựng trong trạm n ----- */
function tvStationTitle(n) {
    const L = (typeof TV_LESSONS === 'object') ? TV_LESSONS.find(l => l.no === n) : null; if (!L) return null;
    const main = L.items.filter(x => !x.ref).length, ref = L.items.length - main;
    return 'Từ vựng (' + main + ' từ' + (ref ? ' + ' + ref + ' từ tham khảo' : '') + ' · ' + L.groups.length + ' chủ đề)';
}
function tvState(id) {
    const g = tv.g[id]; if (!g) return ['', 'Chưa học'];
    if (tvDue(id)) return ['due', 'Đến hạn ôn'];
    if (g.s >= 3) return ['ok', 'Đã thuộc ✓'];
    return ['on', 'Đã học · ôn lần ' + (g.s + 1) + '/3'];
}
function tvStationHtml(n) {
    tvIndex(); const L = TV_LESSONS.find(l => l.no === n); if (!L) return '';
    const due = tvChunks.filter(c => (c.L > 25) === (n > 25) && tvDue(c.id)), dueW = due.reduce((s, c) => s + c.keys.length, 0);
    let h = '<div class="tv-top"><span>🔥 ' + tvStreak() + ' ngày liên tiếp</span>' +
        (due.length ? '<span class="tv-due">🔁 ' + due.length + ' chủ đề (' + dueW + ' từ) đến hạn ôn</span><button type="button" class="btn sm pri" data-tv="review">Ôn ngay</button>' : '<span class="hint">Không có chủ đề nào đến hạn ôn hôm nay.</span>') +
        '<button type="button" class="btn sm r" data-tv="cover" aria-pressed="' + !!tv.cover + '">' + (tv.cover ? '👁 Hiện cách đọc' : '🙈 Che cách đọc') + '</button></div>' +
        '<p class="hint">Cách học: chọn một chủ đề → bấm <b>📝 Học &amp; tự gõ</b> (xem từ, nghe, rồi tự gõ cách đọc bằng romaji như <b>tabemasu</b> hoặc kana). Chủ đề đã học sẽ tự đến hạn ôn sau 1, 3, 7 ngày.</p>';
    // buổi học/quiz chỉ hiện ở đúng trạm đã bắt đầu nó; mở trạm khác thì kết quả cũ được đóng lại
    if (tvS && tvS.n !== n && tvS.phase === 'end') tvS = null;
    if (tvS && tvS.n === n) h += tvSessionHtml();
    else h += (tvS ? '<p class="hint tv-other">Bạn đang có một buổi học dở ở Bài ' + tvS.n + ' — mở lại trạm đó để làm tiếp, hoặc bắt đầu quiz mới ở đây.</p>' : '') + tvLessonQuizCard(n, L);
    let refHead = false;
    L.groups.forEach((g, gi) => {
        if (g.ref && !refHead) { refHead = true; h += '<div class="tv-refh"><b>📖 Từ và thông tin tham khảo</b><span class="hint">Từ mở rộng theo chủ đề của bài — học thêm khi đã nắm từ chính.</span></div>'; }
        const ids = tvGC[n + ':' + gi] || [];
        const btns = ids.map(id => { const [cls, txt] = tvState(id), c = tvChunk(id);
            return '<span class="tv-st ' + cls + '">' + txt + '</span><button type="button" class="btn sm" data-tvgo="' + id + '">📝 ' + (tv.g[id] ? 'Tự gõ lại' : 'Học & tự gõ') + (ids.length > 1 || c.keys.length !== g.keys.length ? ' (' + c.keys.length + ' từ)' : '') + '</button>'; }).join('');
        h += '<section class="tv-grp' + (g.ref ? ' ref' : '') + '"><div class="tv-gh"><h4>' + esc(g.t) + '</h4><span class="num hint">' + g.keys.length + ' từ</span>' + btns + '</div>' +
            '<div class="sd-grid tv-grid">' + g.keys.map(k => tvTile(tvIdx[k], tv.cover && !tvOpen[k])).join('') + '</div></section>';
    });
    return h;
}
/* ----- Quiz cả bài: gõ cách đọc hoặc nghe → chọn nghĩa; không đổi lịch ôn, chỉ lưu điểm cao nhất ----- */
const tvLqPool = (L, scope) => L.items.filter(x => x.q && (scope === 'all' || !x.ref));
function tvLessonQuizCard(n, L) {
    const scope = tv.lqScope || 'main', cnt = tv.lqN || 20, pool = tvLqPool(L, scope), N = Math.min(pool.length, cnt === 'all' ? pool.length : cnt);
    const best = (tv.best || {})[n] || {}, hasRef = L.items.some(x => x.ref);
    const bt = (k, lab) => best[k] ? '<span class="hint">' + lab + ': cao nhất ' + best[k] + '%</span>' : '';
    return '<section class="card tv-lq"><div class="row"><h4 class="tv-lqh">📝 Quiz cả bài ' + n + '</h4>' + bt('t', 'Gõ') + bt('l', 'Nghe') + '</div>' +
        '<div class="row"><span class="lbl">Phạm vi</span><button type="button" class="chip" data-tvlqs="main" aria-pressed="' + (scope === 'main') + '">Từ chính</button>' +
        (hasRef ? '<button type="button" class="chip" data-tvlqs="all" aria-pressed="' + (scope === 'all') + '">Cả từ tham khảo</button>' : '') +
        '<span class="lbl">Số câu</span><button type="button" class="chip" data-tvlqn="20" aria-pressed="' + (cnt === 20) + '">20</button><button type="button" class="chip" data-tvlqn="all" aria-pressed="' + (cnt === 'all') + '">Tất cả (' + pool.length + ')</button></div>' +
        '<div class="row"><button type="button" class="btn pri" data-tvlq="t:' + n + '">✍️ Gõ cách đọc (' + N + ' câu)</button><button type="button" class="btn" data-tvlq="l:' + n + '">🎧 Nghe → chọn nghĩa (' + N + ' câu)</button></div></section>';
}
function tvStartLesson(type, n) {
    const L = TV_LESSONS.find(l => l.no === n), scope = tv.lqScope || 'main', cnt = tv.lqN || 20;
    let pool = sdShuffle(tvLqPool(L, scope)); if (cnt !== 'all') pool = pool.slice(0, cnt);
    const qs = pool.map(x => {
        if (type !== 'l') return { k: x.k, c: null };
        const others = sdShuffle(tvLqPool(L, scope).filter(y => y.v !== x.v)).map(y => y.v).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
        return { k: x.k, c: null, opts: sdShuffle([x.v].concat(others)) };
    });
    tvS = { n, lq: { n, type }, phase: 'quiz', li: 0, nw: [], due: [], qs, i: 0, res: [], ans: null, again: [], retry: false };
    rmOpen.v = true;
}
function tvNextHtml() {
    const rows = tvChunks.filter(c => tv.g[c.id]).map(c => { const g = tv.g[c.id]; return [addDays(parseYmd(g.d), g.s < 3 ? TV_GAP[g.s] : 30), tvName(c)]; }).sort((a, b) => a[0] - b[0]);
    return rows.length ? '<p class="hint">Lịch ôn sắp tới: ' + rows.slice(0, 4).map(([d, t]) => esc(t) + ' — ' + d.getDate() + '/' + (d.getMonth() + 1)).join(' · ') + '</p>' : '';
}
function tvTile(x, hide) {
    return '<div class="sd-tile">' + (x.w ? '<span class="sd-w jp" lang="ja">' + esc(x.w) + '</span>' : '') +
        (hide ? '<button type="button" class="sd-r sd-hid" data-tvopen="' + x.k + '">？</button>' : '<span class="sd-r jp" lang="ja">' + esc(x.r) + '</span>') +
        '<span class="sd-v">' + esc(x.v) + '</span><button type="button" class="sd-au" data-tvau="' + x.k + '" aria-label="Nghe">🔊</button></div>';
}
function tvSessionHtml() {
    const S = tvS;
    if (S.phase === 'learn') {
        const c = tvChunk(S.nw[S.li]);
        return '<section class="card qz-box"><div class="row"><span class="lbl">Bước 1 · Học mới: ' + esc(tvName(c)) + '</span><button type="button" class="btn sm r" data-tv="quit">Dừng</button></div>' +
            '<p>Bấm 🔊 từng từ, <b>đọc to 2 lần</b>, đặt từ vào một câu ngắn trong đầu. Xong thì sang bước tự gõ.</p>' +
            '<div class="qz-learn">' + c.keys.map(k => { const x = tvIdx[k]; return '<div class="qz-lc">' + (x.w ? '<span class="sd-w jp" lang="ja">' + esc(x.w) + '</span>' : '') + '<span class="sd-r jp" lang="ja">' + esc(x.r) + '</span><span class="sd-v">' + esc(x.v) + '</span><button type="button" class="sd-au" data-tvau="' + k + '" aria-label="Nghe">🔊</button></div>'; }).join('') + '</div>' +
            '<div class="row"><button type="button" class="btn pri" data-tv="learned">Đã đọc xong → Tự gõ</button></div></section>';
    }
    if (S.phase === 'end' && S.lq) {
        const first = S.res.filter(r => r.first), right = first.filter(r => r.ok).length, pct = Math.round(right / Math.max(1, first.length) * 100);
        const wrong = first.filter(r => !r.ok).map(r => tvIdx[r.k]);
        return '<section class="card qz-box"><h3>' + (pct >= 90 ? '🏆 ' : pct >= 70 ? '👍 ' : '💪 ') + 'Quiz bài ' + S.lq.n + ' (' + (S.lq.type === 'l' ? 'nghe' : 'gõ') + '): đúng ' + right + '/' + first.length + ' · ' + pct + '%</h3>' +
            (S.lq.newBest ? '<p class="ok-t">Điểm cao nhất mới!</p>' : '') +
            (wrong.length ? '<p class="hint">Từ cần ôn lại — bấm 🔊 và đọc to mỗi từ 3 lần:</p><div class="sd-grid tv-grid">' + wrong.map(x => tvTile(x, false)).join('') + '</div>' : '<p class="ok-t">Tuyệt vời, đúng hết!</p>') +
            '<div class="row"><button type="button" class="btn pri" data-tvlq="' + S.lq.type + ':' + S.lq.n + '">Làm lại (câu khác)</button><button type="button" class="btn sm" data-tv="quit">Xong</button></div></section>';
    }
    if (S.phase === 'end') {
        const first = S.res.filter(r => r.first), right = first.filter(r => r.ok).length, msg = { new: 'đã học, ôn lại ngày mai', up: 'nhớ tốt → lên bậc', reset: 'quên nhiều → học lại, ôn ngày mai', prac: 'luyện thêm (lịch ôn giữ nguyên)' };
        return '<section class="card qz-box"><h3>' + (right === first.length ? '🎉 ' : '👍 ') + 'Tự nhớ ra ' + right + '/' + first.length + '</h3><ul class="qz-list">' +
            Object.entries(S.out).map(([id, o]) => '<li><b>' + esc(tvName(tvChunk(id))) + '</b>: ' + msg[o] + '</li>').join('') + '</ul>' + tvNextHtml() +
            '<p class="hint">Quên là bình thường — mỗi lần nhớ lại sau khi quên, trí nhớ được củng cố chắc hơn.</p><div class="row"><button type="button" class="btn pri" data-tv="quit">Xong</button></div></section>';
    }
    const q = S.qs[S.i], x = tvIdx[q.k], a = S.ans, dup = (tvByV[x.v] || []).length > 1, isL = S.lq && S.lq.type === 'l';
    const where = S.lq ? 'Quiz bài ' + S.lq.n : tvName(tvChunk(q.c));
    let h = '<section class="card qz-box"><div class="row"><span class="lbl">' + (S.retry ? 'Hỏi lại từ sai' : isL ? 'Nghe' : 'Tự gõ') + ' · ' + (S.i + 1) + '/' + S.qs.length + ' · ' + esc(where) +
        (S.lq ? ' · đúng ' + S.res.filter(r => r.ok).length : '') + '</span><button type="button" class="btn sm r" data-tv="quit">Dừng</button></div>';
    if (isL) {
        h += '<div class="kj-qbox"><button type="button" class="sd-big" id="tvQAu" data-tvau="' + q.k + '" aria-label="Nghe lại">🔊</button><p>' + (a ? '<b class="jp" lang="ja">' + esc(x.r) + '</b>' + (x.w ? ' <span class="jp" lang="ja">' + esc(x.w) + '</span>' : '') : 'Nghe rồi chọn nghĩa đúng') + '</p></div>' +
            '<div class="rm-opts">' + q.opts.map((o, oi) => '<button type="button" class="rm-opt' + (!a ? '' : o === x.v ? ' right' : o === a.pick ? ' wrong' : '') + '" data-tvmc="' + oi + '"' + (a ? ' disabled' : '') + '>' + esc(o) + '</button>').join('') + '</div>';
        if (a) h += '<p class="rm-why ' + (a.ok ? 'ok-t' : 'ng-t') + '">' + (a.ok ? '✓ Đúng!' : '✗ Chưa đúng — nghe lại và đọc to 3 lần.') + '</p><div class="row"><button type="button" class="btn pri" data-tv="next" id="tvNext">Tiếp →</button></div>';
        return h + '</section>';
    }
    h += '<div class="kj-qbox"><span class="tv-qv">' + esc(x.v) + '</span>' + (x.w && (dup || a) ? '<p class="jp" lang="ja">' + esc(x.w) + '</p>' : '<p class="hint">Gõ từ tiếng Nhật có nghĩa này</p>') + '</div>';
    if (!a) h += '<form class="qz-form" data-tvform="1"><input id="tvIn" class="qz-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="romaji / かな" aria-label="Cách đọc">' +
        '<button type="submit" class="btn pri">Kiểm tra</button><button type="button" class="btn" data-tv="idk">Không nhớ</button></form>' + (S.err ? '<p class="qz-err">' + esc(S.err) + '</p>' : '');
    else h += '<p class="rm-why ' + (a.ok ? 'ok-t' : 'ng-t') + '">' + (a.ok ? '✓ Đúng! ' : a.idk ? '💡 Đáp án: ' : '✗ Chưa đúng' + (a.kana ? ' (bạn gõ: <span class="jp" lang="ja">' + esc(a.kana) + '</span>)' : '') + '. Đáp án: ') +
        '<b class="jp" lang="ja">' + esc(x.r) + '</b>' + (x.w ? ' <span class="jp" lang="ja">' + esc(x.w) + '</span>' : '') + ' <button type="button" class="sd-au" data-tvau="' + q.k + '" aria-label="Nghe">🔊</button></p>' +
        (a.ok ? '' : '<p class="hint">Đọc to đáp án 3 lần rồi bấm tiếp — từ này sẽ được hỏi lại cuối buổi.</p>') +
        '<div class="row"><button type="button" class="btn pri" data-tv="next" id="tvNext">Tiếp →</button></div>';
    return h + '</section>';
}

/* ----- Buổi học: một chủ đề (học mới hoặc tự gõ lại) hoặc ôn các chủ đề đến hạn ----- */
function tvStart(ids) {
    const nw = ids.filter(id => !tv.g[id]), qs = [];
    ids.forEach(id => tvChunk(id).keys.forEach(k => qs.push({ k, c: id })));
    tvS = { n: (rmLv === 4 ? rm.sel4 : rm.sel) || tvChunk(ids[0]).L, phase: nw.length ? 'learn' : 'quiz', li: 0, nw, due: ids.filter(tvDue), qs: sdShuffle(qs), i: 0, res: [], ans: null, again: [], retry: false };
    rmOpen.v = true;
}
function tvFinish() {
    const S = tvS, today = sdToday(), by = {};
    if (S.lq) {   // quiz cả bài: chỉ ghi điểm, không đổi lịch ôn
        const first = S.res.filter(r => r.first), right = first.filter(r => r.ok).length, pct = Math.round(right / Math.max(1, first.length) * 100);
        tv.best = tv.best || {}; const b = tv.best[S.lq.n] = tv.best[S.lq.n] || {};
        S.lq.newBest = !!b[S.lq.type] && pct > b[S.lq.type]; if (!b[S.lq.type] || pct > b[S.lq.type]) b[S.lq.type] = pct;
        const L = tv.log[today] || [0, 0]; tv.log[today] = [L[0] + right, L[1] + first.length];
        tvSave(); try { rmMarkDay(); } catch (e) { }
        S.phase = 'end'; return;
    }
    S.res.forEach(r => { if (r.first) { by[r.c] = by[r.c] || [0, 0]; by[r.c][1]++; if (r.ok) by[r.c][0]++; } });
    S.out = {};
    Object.entries(by).forEach(([id, [ok, n]]) => {
        const g = tv.g[id];
        if (S.nw.includes(id)) { tv.g[id] = { s: 0, d: today, l: today }; S.out[id] = 'new'; return; }
        if (!S.due.includes(id)) { if (ok < Math.ceil(n * 0.8)) { g.s = 0; g.d = today; S.out[id] = 'reset'; } else S.out[id] = 'prac'; return; }
        if (ok >= Math.ceil(n * 0.8)) { g.s = Math.min(3, g.s + 1); g.d = today; S.out[id] = 'up'; } else { g.s = 0; g.d = today; S.out[id] = 'reset'; }
    });
    const first = S.res.filter(r => r.first), L = tv.log[today] || [0, 0];
    tv.log[today] = [L[0] + first.filter(r => r.ok).length, L[1] + first.length];
    tvSave(); try { rmMarkDay(); } catch (e) { }
    S.phase = 'end';
}
function tvPlay(k, btn) {
    const x = tvIndex()[k]; if (!x) return; btn = btn || document.createElement('i');
    const a = typeof TV_AUDIO === 'object' ? TV_AUDIO[k] : null, fb = () => { try { speak(x.r.replace(/[\[\]～]/g, ''), 'ja', null); } catch (e) { } };
    if (!a) { fb(); return; }
    rmPlaySeg('tv/' + a[0] + '.mp3', a[1], a[2], btn, fb);
}
// Câu nghe: tự phát âm thanh khi hiện câu mới
function tvAutoHear() { const S = tvS; if (!S || !S.lq || S.lq.type !== 'l' || S.phase !== 'quiz' || S.ans) return; const q = S.qs[S.i]; if (q) tvPlay(q.k, document.getElementById('tvQAu')); }
function tvRe() { const y = window.scrollY; rmRender(); window.scrollTo(0, y); }
function tvFocus(scroll) {
    const el = document.querySelector('.qz-box'); if (el && scroll) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const i = $('tvIn') || $('tvNext'); if (i) try { i.focus({ preventScroll: true }); } catch (e) { }
}
function tvAnswer(val, idk) {
    const S = tvS, q = S.qs[S.i], x = tvIdx[q.k], c = idk ? { ok: false, kana: '' } : tvCheck(val, x);
    S.ans = { ok: c.ok, kana: c.kana, idk };
    S.res.push({ k: q.k, c: q.c, ok: c.ok, first: !S.retry });
    if (!c.ok) { tv.bad[q.k] = (tv.bad[q.k] || 0) + 1; if (!S.retry) S.again.push(q); }
    tvSave(); tvRe(); tvPlay(q.k); tvFocus();
}
function tvBind() {
    const v = $('view'); if (!v || typeof TV_LESSONS === 'undefined') return;
    v.querySelectorAll('[data-tvau]').forEach(b => b.onclick = e => { e.stopPropagation(); tvPlay(b.dataset.tvau, b); });
    v.querySelectorAll('[data-tvopen]').forEach(b => b.onclick = () => { tvOpen[b.dataset.tvopen] = true; tvRe(); tvPlay(b.dataset.tvopen); });
    v.querySelectorAll('[data-tvgo]').forEach(b => b.onclick = () => { tvStart([b.dataset.tvgo]); tvRe(); tvFocus(true); });
    // Quiz cả bài
    v.querySelectorAll('[data-tvlqs]').forEach(b => b.onclick = () => { tv.lqScope = b.dataset.tvlqs; tvSave(); tvRe(); });
    v.querySelectorAll('[data-tvlqn]').forEach(b => b.onclick = () => { tv.lqN = b.dataset.tvlqn === 'all' ? 'all' : +b.dataset.tvlqn; tvSave(); tvRe(); });
    v.querySelectorAll('[data-tvlq]').forEach(b => b.onclick = () => { const [t, n] = b.dataset.tvlq.split(':'); tvStartLesson(t, +n); tvRe(); tvFocus(true); tvAutoHear(); });
    v.querySelectorAll('[data-tvmc]').forEach(b => b.onclick = () => {
        const S = tvS, q = S.qs[S.i], x = tvIdx[q.k], pick = q.opts[+b.dataset.tvmc], ok = pick === x.v;
        S.ans = { ok, pick }; S.res.push({ k: q.k, c: null, ok, first: !S.retry });
        if (!ok) { tv.bad[q.k] = (tv.bad[q.k] || 0) + 1; if (!S.retry) S.again.push(q); }
        tvSave(); tvRe(); tvPlay(q.k); tvFocus();
    });
    v.querySelectorAll('[data-tv]').forEach(b => b.onclick = () => {
        const a = b.dataset.tv;
        if (a === 'cover') { tv.cover = !tv.cover; tvOpen = {}; tvSave(); tvRe(); }
        else if (a === 'review') { tvStart(tvChunks.filter(c => (c.L > 25) === (rmLv === 4) && tvDue(c.id)).map(c => c.id)); tvRe(); tvFocus(true); }
        else if (a === 'quit') { tvS = null; tvRe(); }
        else if (a === 'learned') { tvS.phase = 'quiz'; tvRe(); tvFocus(true); }
        else if (a === 'idk') tvAnswer('', true);
        else if (a === 'next') {
            const S = tvS; S.ans = null; S.err = ''; S.i++;
            if (S.i >= S.qs.length) { if (!S.retry && S.again.length) { S.retry = true; S.qs = sdShuffle(S.again); S.i = 0; } else tvFinish(); }
            tvRe(); tvFocus(true); tvAutoHear();
        }
    });
    const f = v.querySelector('[data-tvform]');
    if (f) {
        f.onsubmit = e => { e.preventDefault(); const val = $('tvIn').value.trim(); if (!val) { tvS.err = 'Hãy gõ cách đọc trước (hoặc bấm “Không nhớ”).'; tvRe(); tvFocus(); return; } tvAnswer(val, false); };
        $('tvIn').oninput = () => { const e = v.querySelector('.qz-err'); if (e) e.remove(); tvS.err = ''; };
    }
}
