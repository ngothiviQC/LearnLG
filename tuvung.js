/* ===================== Từ vựng 25 bài (tab "Từ vựng 25 bài" trong Lộ trình N5) =====================
   909 từ Minna no Nihongo I (data/tuvung-data.js: TV_LESSONS; âm thanh data/tuvung-audio.js + tv/v<bài>.mp3).
   Hai phần: "Quiz hôm nay" (tự gõ cách đọc từ nghĩa tiếng Việt, ôn ngắt quãng 1 → 3 → 7 ngày rồi 30 ngày/lần)
   và "Danh sách từ" theo bài (nghe, che cách đọc). Gõ romaji hoặc kana; dùng qzKana của sodem-quiz.js.
   Mỗi bài chia thành các phần ~10 từ; mỗi ngày học 1 (hoặc 2) phần mới theo thứ tự bài.
   Lưu: hvn.tv = { g: { 'bài-phần': { s, d, l } }, log, bad, per, L, cover, tab }. Phải nạp sau sodem-quiz.js, trước script.js. */

let tv = (() => { try { return Object.assign({ g: {}, log: {}, bad: {}, per: 1, L: 1, cover: false, tab: 'quiz' }, JSON.parse(localStorage.getItem('hvn.tv') || '{}')); } catch (e) { return { g: {}, log: {}, bad: {}, per: 1, L: 1, cover: false, tab: 'quiz' }; } })();
const tvSave = () => { try { localStorage.setItem('hvn.tv', JSON.stringify(tv)); } catch (e) { } };
const TV_GAP = [1, 2, 4];
let tvS = null, tvOpen = {}, tvIdx = null, tvChunks = null, tvByV = null;

function tvIndex() {
    if (tvIdx || typeof TV_LESSONS === 'undefined') return tvIdx || {};
    tvIdx = {}; tvChunks = []; tvByV = {};
    TV_LESSONS.forEach(L => {
        L.items.forEach(x => { tvIdx[x.k] = Object.assign({ L: L.no }, x); (tvByV[x.v] = tvByV[x.v] || []).push(x.k); });
        // mỗi phần học = một nhóm chủ đề; nhóm < 4 từ ghép với nhóm liền trước, nhóm > 12 từ chia đôi
        const qs = {}; L.items.forEach(x => { qs[x.k] = !!x.q; });
        const parts = [];
        (L.groups || [{ t: 'Bài ' + L.no, keys: L.items.map(x => x.k) }]).forEach(g => {
            const keys = g.keys.filter(k => qs[k]); if (!keys.length) return;
            const prev = parts[parts.length - 1];
            if (keys.length < 4 && prev && prev.keys.length + keys.length <= 13) { prev.keys = prev.keys.concat(keys); prev.t += ' + ' + g.t.replace(/^\S+\s/, ''); return; }
            if (keys.length > 12) { const h = Math.ceil(keys.length / 2); parts.push({ t: g.t + ' (1)', keys: keys.slice(0, h) }, { t: g.t + ' (2)', keys: keys.slice(h) }); return; }
            parts.push({ t: g.t, keys });
        });
        parts.forEach((p, c) => tvChunks.push({ id: L.no + '-' + c, L: L.no, part: c + 1, parts: parts.length, t: p.t, keys: p.keys }));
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
function tvPlan() {
    tvIndex();
    const today = sdToday(), review = tvChunks.filter(c => tvDue(c.id)).map(c => c.id);
    // từ mới: lấy các nhóm chủ đề kế tiếp cho tới khi đủ ~10 (hoặc ~20) từ trong ngày
    let left = tv.per * 10 - tvChunks.filter(c => tv.g[c.id] && tv.g[c.id].l === today).reduce((n, c) => n + c.keys.length, 0);
    const nw = [];
    for (const c of tvChunks) {
        if (left < 4) break; if (tv.g[c.id]) continue;
        if (nw.length && c.keys.length > left + 3) break;
        nw.push(c.id); left -= c.keys.length;
    }
    return { review, nw };
}
function tvStreak() { let d = new Date(), n = 0; if (!tv.log[ymd(d)]) d = addDays(d, -1); while (tv.log[ymd(d)]) { n++; d = addDays(d, -1); } return n; }

/* ----- Vẽ ----- */
function tvBody() {
    const I = tvIndex(); if (typeof TV_LESSONS === 'undefined') return '<p class="hint">Đang tải…</p>';
    const total = Object.keys(I).length;
    let h = '<p class="hint">' + total + ' từ của 25 bài Minna no Nihongo I, có âm thanh. Mỗi ngày học ít một và ôn lại đúng lúc sắp quên — bạn tự gõ cách đọc bằng romaji hoặc kana (ví dụ たべます gõ <b>tabemasu</b>, コーヒー gõ <b>koohii</b> hoặc <b>ko-hi-</b>).</p>' +
        '<div class="chips"><button type="button" class="chip sd-qchip" data-tvtab="quiz" aria-pressed="' + (tv.tab === 'quiz') + '">📝 Quiz hôm nay</button><button type="button" class="chip" data-tvtab="list" aria-pressed="' + (tv.tab === 'list') + '">📚 Danh sách từ theo bài</button></div>';
    return h + (tv.tab === 'list' ? tvListHtml() : tvQuizHome());
}
function tvQuizHome() {
    const p = tvPlan(), learned = tvChunks.filter(c => tv.g[c.id]), words = learned.reduce((n, c) => n + c.keys.length, 0), sure = tvChunks.filter(c => tv.g[c.id] && tv.g[c.id].s >= 3).reduce((n, c) => n + c.keys.length, 0);
    const allQ = tvChunks.reduce((n, c) => n + c.keys.length, 0);
    let h = '<section class="card qz-head"><div class="qz-stats">' +
        '<div><span class="qz-big num">🔥 ' + tvStreak() + '</span><span class="hint">ngày liên tiếp</span></div>' +
        '<div><span class="qz-big num">' + words + '</span><span class="hint">từ đã học / ' + allQ + '</span></div>' +
        '<div><span class="qz-big num">' + sure + '</span><span class="hint">từ đã thuộc (ôn đủ 3 lần)</span></div></div>' + tvChart() + '</section>';
    if (tvS) return h + tvSessionHtml();
    const nRev = p.review.reduce((n, id) => n + tvChunk(id).keys.length, 0), nNew = p.nw.reduce((n, id) => n + tvChunk(id).keys.length, 0);
    h += '<section class="card qz-today"><div class="row"><h3 class="card-h">Hôm nay</h3><span class="r hint">Từ mới mỗi ngày:</span>' +
        [1, 2].map(n => '<button type="button" class="chip" data-tvper="' + n + '" aria-pressed="' + (tv.per === n) + '">~' + n * 10 + ' từ</button>').join('') + '</div>';
    if (!nRev && !nNew) h += '<p>✅ Xong việc hôm nay rồi! Ngày mai quay lại nhé — ôn đúng lúc sắp quên mới là lúc nhớ lâu nhất.</p>' + tvNextHtml();
    else h += '<ul class="qz-list">' + p.nw.map(id => '<li>🆕 Học mới: <b>' + tvName(tvChunk(id)) + '</b> (' + tvChunk(id).keys.length + ' từ)</li>').join('') +
        p.review.map(id => '<li>🔁 Ôn: <b>' + tvName(tvChunk(id)) + '</b> <span class="hint">lần ' + (tv.g[id].s + 1) + (tv.g[id].s >= 3 ? ' (ôn tháng)' : '/3') + '</span></li>').join('') + '</ul>' +
        '<p class="hint">' + (nNew + nRev) + ' từ, khoảng ' + Math.max(2, Math.ceil((nNew + nRev) / 5)) + ' phút.</p><div class="row"><button type="button" class="btn pri" data-tv="start">▶ Bắt đầu</button></div>';
    h += '</section>';
    const bad = Object.entries(tv.bad).filter(([k]) => tvIdx[k]).sort((a, b) => b[1] - a[1]).slice(0, 10);
    if (bad.length) h += '<section class="card"><h3 class="card-h">Từ hay quên nhất</h3><div class="sd-grid">' + bad.map(([k]) => tvTile(tvIdx[k], false)).join('') + '</div></section>';
    return h;
}
function tvNextHtml() {
    const rows = tvChunks.filter(c => tv.g[c.id]).map(c => { const g = tv.g[c.id]; return [addDays(parseYmd(g.d), g.s < 3 ? TV_GAP[g.s] : 30), tvName(c)]; }).sort((a, b) => a[0] - b[0]);
    return rows.length ? '<p class="hint">Lịch ôn sắp tới: ' + rows.slice(0, 4).map(([d, t]) => esc(t) + ' — ' + d.getDate() + '/' + (d.getMonth() + 1)).join(' · ') + '</p>' : '';
}
function tvChart() {
    const days = []; for (let i = 13; i >= 0; i--) days.push(ymd(addDays(new Date(), -i)));
    return '<div class="qz-chart">' + days.map(d => { const v = tv.log[d], pct = v && v[1] ? Math.round(v[0] / v[1] * 100) : 0;
        return '<div class="qz-col" title="' + d + (v ? ': ' + v[0] + '/' + v[1] : ': không học') + '"><span class="qz-bar' + (v ? '' : ' none') + '" style="height:' + (v ? Math.max(6, pct) : 4) + '%"></span><span class="qz-d">' + +d.slice(8) + '</span></div>'; }).join('') +
        '</div><p class="hint qz-cap">Cột = % tự nhớ ra đúng mỗi ngày (14 ngày gần nhất).</p>';
}
function tvTile(x, hide) {
    return '<div class="sd-tile">' + (x.w ? '<span class="sd-w jp" lang="ja">' + esc(x.w) + '</span>' : '') +
        (hide ? '<button type="button" class="sd-r sd-hid" data-tvopen="' + x.k + '">？</button>' : '<span class="sd-r jp" lang="ja">' + esc(x.r) + '</span>') +
        '<span class="sd-v">' + esc(x.v) + '</span><button type="button" class="sd-au" data-tvau="' + x.k + '" aria-label="Nghe">🔊</button></div>';
}
function tvListHtml() {
    const L = TV_LESSONS.find(l => l.no === tv.L) || TV_LESSONS[0];
    return '<div class="chips tv-ls">' + TV_LESSONS.map(l => '<button type="button" class="chip" data-tvl="' + l.no + '" aria-pressed="' + (l.no === L.no) + '">Bài ' + l.no + '</button>').join('') + '</div>' +
        '<section class="card sd-tool"><div class="row"><b>Bài ' + L.no + ' · ' + L.items.length + ' từ · ' + (L.groups || []).length + ' chủ đề</b><button type="button" class="btn sm r" data-tv="cover" aria-pressed="' + !!tv.cover + '">' + (tv.cover ? '👁 Hiện cách đọc' : '🙈 Che cách đọc') + '</button></div>' +
        '<p class="hint">Khi che: nhìn chữ Hán / nghĩa, nói to cách đọc rồi bấm ？ để kiểm tra.</p></section>' +
        (L.groups || [{ t: '', keys: L.items.map(x => x.k) }]).map(g => '<section class="sd-sec"><div class="kj-gh"><h3>' + esc(g.t) + '</h3><span class="num hint">' + g.keys.length + ' từ</span></div>' +
            '<div class="sd-grid tv-grid">' + g.keys.map(k => tvTile(tvIdx[k], tv.cover && !tvOpen[k])).join('') + '</div></section>').join('');
}
function tvSessionHtml() {
    const S = tvS;
    if (S.phase === 'learn') {
        const c = tvChunk(S.nw[S.li]);
        return '<section class="card qz-box"><div class="row"><span class="lbl">Bước 1 · Học mới: ' + tvName(c) + '</span><button type="button" class="btn sm r" data-tv="quit">Dừng</button></div>' +
            '<p>Bấm 🔊 từng từ, <b>đọc to 2 lần</b>, đặt từ vào một câu ngắn trong đầu. Xong thì sang bước tự gõ.</p>' +
            '<div class="qz-learn">' + c.keys.map(k => { const x = tvIdx[k]; return '<div class="qz-lc">' + (x.w ? '<span class="sd-w jp" lang="ja">' + esc(x.w) + '</span>' : '') + '<span class="sd-r jp" lang="ja">' + esc(x.r) + '</span><span class="sd-v">' + esc(x.v) + '</span><button type="button" class="sd-au" data-tvau="' + k + '" aria-label="Nghe">🔊</button></div>'; }).join('') + '</div>' +
            '<div class="row"><button type="button" class="btn pri" data-tv="learned">' + (S.li + 1 < S.nw.length ? 'Phần tiếp →' : 'Đã đọc xong → Tự gõ') + '</button></div></section>';
    }
    if (S.phase === 'end') {
        const first = S.res.filter(r => r.first), right = first.filter(r => r.ok).length, msg = { new: 'đã học, ôn lại ngày mai', up: 'nhớ tốt → lên bậc', reset: 'quên nhiều → học lại, ôn ngày mai' };
        return '<section class="card qz-box"><h3>' + (right === first.length ? '🎉 ' : '👍 ') + 'Tự nhớ ra ' + right + '/' + first.length + '</h3><ul class="qz-list">' +
            Object.entries(S.out).map(([id, o]) => '<li><b>' + tvName(tvChunk(id)) + '</b>: ' + msg[o] + '</li>').join('') + '</ul>' + tvNextHtml() +
            '<p class="hint">Quên là bình thường — mỗi lần nhớ lại sau khi quên, trí nhớ được củng cố chắc hơn.</p><div class="row"><button type="button" class="btn pri" data-tv="quit">Xong</button></div></section>';
    }
    const q = S.qs[S.i], x = tvIdx[q.k], a = S.ans, dup = (tvByV[x.v] || []).length > 1;
    let h = '<section class="card qz-box"><div class="row"><span class="lbl">' + (S.retry ? 'Hỏi lại từ sai' : 'Tự gõ') + ' · ' + (S.i + 1) + '/' + S.qs.length + ' · ' + tvName(tvChunk(q.c)) + '</span><button type="button" class="btn sm r" data-tv="quit">Dừng</button></div>' +
        '<div class="kj-qbox"><span class="tv-qv">' + esc(x.v) + '</span>' + (x.w && (dup || a) ? '<p class="jp" lang="ja">' + esc(x.w) + '</p>' : '<p class="hint">Gõ từ tiếng Nhật có nghĩa này</p>') + '</div>';
    if (!a) h += '<form class="qz-form" data-tvform="1"><input id="tvIn" class="qz-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="romaji / かな" aria-label="Cách đọc">' +
        '<button type="submit" class="btn pri">Kiểm tra</button><button type="button" class="btn" data-tv="idk">Không nhớ</button></form>' + (S.err ? '<p class="qz-err">' + esc(S.err) + '</p>' : '');
    else h += '<p class="rm-why ' + (a.ok ? 'ok-t' : 'ng-t') + '">' + (a.ok ? '✓ Đúng! ' : a.idk ? '💡 Đáp án: ' : '✗ Chưa đúng' + (a.kana ? ' (bạn gõ: <span class="jp" lang="ja">' + esc(a.kana) + '</span>)' : '') + '. Đáp án: ') +
        '<b class="jp" lang="ja">' + esc(x.r) + '</b>' + (x.w ? ' <span class="jp" lang="ja">' + esc(x.w) + '</span>' : '') + ' <button type="button" class="sd-au" data-tvau="' + q.k + '" aria-label="Nghe">🔊</button></p>' +
        (a.ok ? '' : '<p class="hint">Đọc to đáp án 3 lần rồi bấm tiếp — từ này sẽ được hỏi lại cuối buổi.</p>') +
        '<div class="row"><button type="button" class="btn pri" data-tv="next" id="tvNext">Tiếp →</button></div>';
    return h + '</section>';
}

/* ----- Buổi học ----- */
function tvStart() {
    const p = tvPlan(), rq = [], nq = [];
    p.review.forEach(id => tvChunk(id).keys.forEach(k => rq.push({ k, c: id })));
    p.nw.forEach(id => tvChunk(id).keys.forEach(k => nq.push({ k, c: id })));
    tvS = { phase: p.nw.length ? 'learn' : 'quiz', li: 0, nw: p.nw, qs: sdShuffle(rq).concat(sdShuffle(nq)), i: 0, res: [], ans: null, again: [], retry: false };
}
function tvFinish() {
    const S = tvS, today = sdToday(), by = {};
    S.res.forEach(r => { if (r.first) { by[r.c] = by[r.c] || [0, 0]; by[r.c][1]++; if (r.ok) by[r.c][0]++; } });
    S.out = {};
    Object.entries(by).forEach(([id, [ok, n]]) => {
        const g = tv.g[id];
        if (S.nw.includes(id)) { tv.g[id] = { s: 0, d: today, l: today }; S.out[id] = 'new'; return; }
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
    v.querySelectorAll('[data-tvtab]').forEach(b => b.onclick = () => { tv.tab = b.dataset.tvtab; tvSave(); tvRe(); });
    v.querySelectorAll('[data-tvl]').forEach(b => b.onclick = () => { tv.L = +b.dataset.tvl; tvOpen = {}; tvSave(); tvRe(); });
    v.querySelectorAll('[data-tvper]').forEach(b => b.onclick = () => { tv.per = +b.dataset.tvper; tvSave(); tvRe(); });
    v.querySelectorAll('[data-tvau]').forEach(b => b.onclick = e => { e.stopPropagation(); tvPlay(b.dataset.tvau, b); });
    v.querySelectorAll('[data-tvopen]').forEach(b => b.onclick = () => { tvOpen[b.dataset.tvopen] = true; tvRe(); tvPlay(b.dataset.tvopen); });
    v.querySelectorAll('[data-tv]').forEach(b => b.onclick = () => {
        const a = b.dataset.tv;
        if (a === 'cover') { tv.cover = !tv.cover; tvOpen = {}; tvSave(); tvRe(); }
        else if (a === 'start') { tvStart(); tvRe(); tvFocus(true); }
        else if (a === 'quit') { tvS = null; tvRe(); }
        else if (a === 'learned') { if (tvS.li + 1 < tvS.nw.length) tvS.li++; else tvS.phase = 'quiz'; tvRe(); tvFocus(true); }
        else if (a === 'idk') tvAnswer('', true);
        else if (a === 'next') {
            const S = tvS; S.ans = null; S.err = ''; S.i++;
            if (S.i >= S.qs.length) { if (!S.retry && S.again.length) { S.retry = true; S.qs = sdShuffle(S.again); S.i = 0; } else tvFinish(); }
            tvRe(); tvFocus(true);
        }
    });
    const f = v.querySelector('[data-tvform]');
    if (f) {
        f.onsubmit = e => { e.preventDefault(); const val = $('tvIn').value.trim(); if (!val) { tvS.err = 'Hãy gõ cách đọc trước (hoặc bấm “Không nhớ”).'; tvRe(); tvFocus(); return; } tvAnswer(val, false); };
        $('tvIn').oninput = () => { const e = v.querySelector('.qz-err'); if (e) e.remove(); tvS.err = ''; };
    }
}
