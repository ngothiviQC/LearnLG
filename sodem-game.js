/* ===================== Trò chơi Số đếm & Thời gian (tab "🎮 Trò chơi" trong sodem.js) =====================
   1. Đồng hồ: nghe giờ (sd/gc.mp3) rồi kéo kim / bấm nút cho đúng.
   2. Cửa hàng: nhìn giỏ hàng, tính tổng, chọn cách đọc đúng (sd/gs.mp3).
   3. Lật thẻ: 6 cặp chữ ↔ cách đọc, tính giờ, lưu kỷ lục ở sd.best.
   Dữ liệu: data/sodem-games.js (SD_CLOCK, SD_SHOP_ITEMS, SD_SHOP). Phải nạp sau sodem.js, trước script.js. */

let sdGame = null;   // { t: 'clock' | 'shop' | 'match', ... }
const SD_ROUNDS = 10;
const SD_SETS = [
    ['Ngày dễ nhầm', ['ngay-d1', 'ngay-d2', 'ngay-d4', 'ngay-d8', 'ngay-d9', 'ngay-d20', 'ngay-d5', 'ngay-d6', 'ngay-d14', 'kh-d1']],
    ['Giờ & tháng 4-7-9', ['gio-h4', 'gio-h7', 'gio-h9', 'ngay-m4', 'ngay-m7', 'ngay-m9', 'kh-h4', 'kh-h9']],
    ['Số trăm, nghìn', ['so-300', 'so-600', 'so-800', 'so-3000', 'so-8000', 'so-nanbyaku', 'so-nanzen', 'so-1000']],
    ['Phút', ['gio-m1', 'gio-m3', 'gio-m4', 'gio-m6', 'gio-m8', 'gio-m10', 'gio-m20', 'gio-nanpun']],
    ['Hôm qua · năm nay', ['moc-1-2', 'moc-5-1', 'moc-5-2', 'moc-5-0', 'moc-4-5', 'moc-3-4', 'moc-0-0', 'moc-0-4', 'moc-2-2']],
    ['本 · 匹 · 杯', ['tro-hon-1', 'tro-hon-3', 'tro-hon-6', 'tro-hiki-3', 'tro-hiki-8', 'tro-hai-1', 'tro-hai-3', 'tro-hon-nan']],
    ['つ · 人', ['tro-tsu-1', 'tro-tsu-2', 'tro-tsu-4', 'tro-tsu-8', 'tro-tsu-10', 'tro-nin-1', 'tro-nin-2', 'tro-nin-4']],
    ['Ngẫu nhiên (ô đỏ)', null],
];
const sdGData = () => typeof SD_CLOCK !== 'undefined';

/* Phát một đoạn âm thanh theo khóa (gc-H-M, gs-tổng) */
function sdPlayKey(k, text, btn) {
    const a = SD_AUDIO_OK() ? SD_AUDIO[k] : null; btn = btn || document.createElement('i');
    const fb = () => { try { speak(text, 'ja', null); } catch (e) { } };
    if (!a) { fb(); return; }
    rmPlaySeg('sd/' + a[0] + '.mp3', a[1], a[2], btn, fb);
}
const sdFmt = n => n.toLocaleString('vi-VN');

/* ---------- Khởi tạo ---------- */
function sdGameStart(t, set) {
    if (t === 'clock') {
        const qs = sdShuffle(SD_CLOCK.map((x, i) => i)).slice(0, SD_ROUNDS);
        sdGame = { t, qs, i: 0, h: 12, m: 0, res: [], done: null, hint: false };
    } else if (t === 'shop') {
        sdGame = { t, qs: sdShuffle(SD_SHOP.map((x, i) => i)).slice(0, SD_ROUNDS), i: 0, res: [], pick: null, opts: null };
        sdShopOpts();
    } else if (t === 'match') {
        const I = sdIndex(); set = set == null ? (sdGame && sdGame.set) || 0 : set;
        let keys = SD_SETS[set][1];
        // mỗi ván không có 2 thẻ trùng chữ hoặc trùng cách đọc (ví dụ 1日 ついたち và 1日 いちにち), nếu không sẽ không biết ghép thẻ nào
        const seenW = {}, seenR = {}, uniq = k => { const x = I[k]; if (!x || seenW[x.w] || seenR[x.r]) return false; seenW[x.w] = seenR[x.r] = 1; return true; };
        keys = (keys ? sdShuffle(keys) : sdShuffle(sdItems().filter(x => x.x)).map(x => x.k)).filter(uniq).slice(0, 6);
        const cards = sdShuffle([].concat(...keys.map(k => [{ k, f: 'w' }, { k, f: 'r' }])));
        sdGame = { t, set, cards, open: [], got: {}, moves: 0, t0: 0, t1: 0, lock: false };
    }
}
function sdShopOpts() {
    const q = SD_SHOP[sdGame.qs[sdGame.i]];
    sdGame.opts = sdShuffle([q[2]].concat(sdShuffle(q[3]).slice(0, 3)));
    sdGame.pick = null;
}

/* ---------- Vẽ ---------- */
function sdGameHtml() {
    if (!sdGData()) return '<p class="hint">Đang tải…</p>';
    let h = '<div class="sdg-pick">' + [
        ['clock', '🕘', 'Đồng hồ', 'Nghe giờ, kéo kim cho đúng'],
        ['shop', '🛒', 'Cửa hàng', 'Tính tiền, chọn cách đọc tổng'],
        ['match', '🃏', 'Lật thẻ', 'Ghép chữ với cách đọc, đua giờ'],
    ].map(([id, ic, t, d]) => '<button type="button" class="sdg-card' + (sdGame && sdGame.t === id ? ' on' : '') + '" data-sdg="' + id + '"><span class="sdg-ic">' + ic + '</span><b>' + t + '</b><span class="hint">' + d + '</span></button>').join('') + '</div>';
    if (!sdGame) return h + '<p class="hint">Chọn một trò để bắt đầu. Mỗi lượt 10 câu; câu nào sai thì đọc to đáp án 3 lần trước khi bấm tiếp.</p>';
    if (sdGame.t === 'clock') h += sdClockHtml();
    if (sdGame.t === 'shop') h += sdShopHtml();
    if (sdGame.t === 'match') h += sdMatchHtml();
    return h;
}
const sdScore = G => G.res.filter(Boolean).length;
function sdEndHtml(G, name) {
    const s = sdScore(G), k = name, best = (sd.best = sd.best || {})[k] || 0;
    if (s > best) { sd.best[k] = s; sdSave(); }
    return '<section class="card sdg-box"><h3>' + (s >= 9 ? '🏆 ' : s >= 6 ? '👍 ' : '💪 ') + 'Đúng ' + s + '/' + G.qs.length + '</h3><p class="hint">Kỷ lục: ' + Math.max(s, best) + '/' + SD_ROUNDS + '</p>' +
        '<div class="row"><button type="button" class="btn pri" data-sdg="' + G.t + '">Chơi lại</button><button type="button" class="btn sm" data-sdgx="close">Đóng</button></div></section>';
}

/* — Đồng hồ — */
function sdClockSvg(h, m, tgt) {
    const pt = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [100 + r * Math.cos(a), 100 + r * Math.sin(a)]; };
    let s = '<svg class="sdg-clock" viewBox="0 0 200 200" id="sdClock" aria-label="Đồng hồ: kéo kim để chỉnh giờ"><circle cx="100" cy="100" r="94" class="sdc-face"/>';
    for (let i = 0; i < 60; i++) { const [x1, y1] = pt(i * 6, i % 5 ? 88 : 83), [x2, y2] = pt(i * 6, 92); s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="sdc-tick' + (i % 5 ? '' : ' b') + '"/>'; }
    for (let i = 1; i <= 12; i++) { const [x, y] = pt(i * 30, 72); s += '<text x="' + x + '" y="' + y + '" class="sdc-n">' + i + '</text>'; }
    const hand = (id, deg, len, cls) => { const [x, y] = pt(deg, len); return '<line id="' + id + '" x1="100" y1="100" x2="' + x + '" y2="' + y + '" class="' + cls + '"/>'; };
    if (tgt) s += hand('', (tgt.h % 12 + tgt.m / 60) * 30, 48, 'sdc-ghost') + hand('', tgt.m * 6, 74, 'sdc-ghost');
    s += hand('sdH', (h % 12 + m / 60) * 30, 48, 'sdc-h') + hand('sdM', m * 6, 74, 'sdc-m') + '<circle cx="100" cy="100" r="5" class="sdc-c"/></svg>';
    return s;
}
function sdClockHtml() {
    const G = sdGame; if (G.i >= G.qs.length) return sdEndHtml(G, 'clock');
    const q = SD_CLOCK[G.qs[G.i]], tgt = { h: q[0], m: q[1] }, done = G.done != null;
    let h = '<section class="card sdg-box"><div class="row"><span class="lbl">🕘 Đồng hồ · câu ' + (G.i + 1) + '/' + G.qs.length + ' · đúng ' + sdScore(G) + '</span><button type="button" class="btn sm r" data-sdgx="close">Đóng</button></div>' +
        '<div class="sdg-clockw"><div class="sdg-cl">' + sdClockSvg(G.h, G.m, done && !G.done ? tgt : null) + '</div><div class="sdg-side">' +
        '<button type="button" class="sd-big" id="sdgAu" data-sdgx="hear" aria-label="Nghe lại">🔊</button>' +
        '<p class="hint">Nghe giờ rồi <b>kéo kim dài (phút)</b> và <b>kim ngắn (giờ)</b>, hoặc dùng nút bên dưới.</p>' +
        (G.hint || done ? '<p class="sdg-say jp" lang="ja">' + esc(q[2]) + '</p>' : '<button type="button" class="btn sm" data-sdgx="hint">💡 Hiện chữ</button>') +
        '<div class="sdg-adj"><span>Giờ</span><button type="button" class="btn sm" data-sdadj="h:-1"' + (done ? ' disabled' : '') + '>−</button><b class="num" id="sdHv">' + G.h + '</b><button type="button" class="btn sm" data-sdadj="h:1"' + (done ? ' disabled' : '') + '>+</button>' +
        '<span>Phút</span><button type="button" class="btn sm" data-sdadj="m:-5"' + (done ? ' disabled' : '') + '>−</button><b class="num" id="sdMv">' + String(G.m).padStart(2, '0') + '</b><button type="button" class="btn sm" data-sdadj="m:5"' + (done ? ' disabled' : '') + '>+</button></div></div></div>';
    if (!done) h += '<div class="row"><button type="button" class="btn pri" data-sdgx="check">Kiểm tra</button></div>';
    else h += '<p class="rm-why ' + (G.done ? 'ok-t' : 'ng-t') + '">' + (G.done ? '✓ Đúng! ' : '✗ Chưa đúng — kim mờ là giờ đúng. ') + '<span class="jp" lang="ja">' + esc(q[2]) + '</span> = ' + q[0] + ' giờ ' + (q[1] === 30 ? 'rưỡi' : q[1] ? q[1] + ' phút' : 'đúng') + '</p>' +
        '<div class="row"><button type="button" class="btn pri" data-sdgx="next">' + (G.i + 1 < G.qs.length ? 'Câu tiếp →' : 'Xem kết quả') + '</button></div>';
    return h + '</section>';
}

/* — Cửa hàng — */
function sdShopHtml() {
    const G = sdGame; if (G.i >= G.qs.length) return sdEndHtml(G, 'shop');
    const q = SD_SHOP[G.qs[G.i]], done = G.pick != null;
    let h = '<section class="card sdg-box"><div class="row"><span class="lbl">🛒 Cửa hàng · câu ' + (G.i + 1) + '/' + G.qs.length + ' · đúng ' + sdScore(G) + '</span><button type="button" class="btn sm r" data-sdgx="close">Đóng</button></div>' +
        '<div class="sdg-shop"><ul class="sdg-basket">' + q[0].map(([i, n]) => { const it = SD_SHOP_ITEMS[i]; return '<li><span class="sdg-em">' + it[0] + '</span><span><b class="jp" lang="ja">' + it[1] + '</b> <small class="hint">' + it[2] + '</small></span><span class="num">' + it[3] + '円 × ' + n + '</span></li>'; }).join('') + '</ul>' +
        '<p class="sdg-ask"><span class="jp" lang="ja">ぜんぶで いくらですか。</span> <small class="hint">Tất cả bao nhiêu tiền?</small></p></div><div class="rm-opts">' +
        G.opts.map((o, oi) => '<button type="button" class="rm-opt' + (!done ? '' : o === q[2] ? ' right' : o === G.pick ? ' wrong' : '') + '" data-sdshop="' + oi + '"' + (done ? ' disabled' : '') + '><span class="jp" lang="ja">' + esc(o) + '</span></button>').join('') + '</div>';
    if (done) {
        const ok = G.pick === q[2];
        h += '<p class="rm-why ' + (ok ? 'ok-t' : 'ng-t') + '">' + (ok ? '✓ Đúng! ' : '✗ Chưa đúng. ') + q[0].map(([i, n]) => SD_SHOP_ITEMS[i][3] + (n > 1 ? '×' + n : '')).join(' + ') + ' = <b>' + sdFmt(q[1]) + '円</b> = <span class="jp" lang="ja">' + esc(q[2]) + '</span> ' +
            '<button type="button" class="sd-au" data-sdgx="hear">🔊</button></p><div class="row"><button type="button" class="btn pri" data-sdgx="next">' + (G.i + 1 < G.qs.length ? 'Khách tiếp theo →' : 'Xem kết quả') + '</button></div>';
    }
    return h + '</section>';
}

/* — Lật thẻ — */
function sdMatchHtml() {
    const G = sdGame, I = sdIndex(), n = G.cards.length / 2, got = Object.keys(G.got).length, fin = got === n;
    const best = (sd.best || {})['match' + G.set];
    let h = '<section class="card sdg-box"><div class="row"><span class="lbl">🃏 Lật thẻ · ' + got + '/' + n + ' cặp · ' + G.moves + ' lượt</span>' +
        (best ? '<span class="hint">Kỷ lục bộ này: ' + best + ' giây</span>' : '') + '<button type="button" class="btn sm r" data-sdgx="close">Đóng</button></div>' +
        '<div class="chips">' + SD_SETS.map(([t], i) => '<button type="button" class="chip" data-sdset="' + i + '" aria-pressed="' + (G.set === i) + '">' + esc(t) + '</button>').join('') + '</div>';
    if (fin) {
        const sec = Math.round((G.t1 - G.t0) / 1000);
        h += '<p class="rm-why ok-t">🏆 Xong trong <b>' + sec + ' giây</b>, ' + G.moves + ' lượt lật' + (G.newRec ? ' — kỷ lục mới!' : '') + '</p>';
    } else h += '<p class="hint">Lật 2 thẻ: một thẻ chữ (4日) và một thẻ cách đọc (よっか) cùng nghĩa là ghép được. Đồng hồ bắt đầu chạy từ lần lật đầu tiên.</p>';
    h += '<div class="sdg-grid">' + G.cards.map((c, i) => {
        const x = I[c.k], up = G.got[c.k] || G.open.includes(i);
        return '<button type="button" class="sdg-tile' + (up ? ' up' : '') + (G.got[c.k] ? ' got' : '') + '" data-sdcard="' + i + '"' + (up ? ' disabled' : '') + '>' +
            (up ? '<span class="jp' + (c.f === 'r' ? ' rd' : '') + '" lang="ja">' + esc(c.f === 'w' ? x.w : x.r) + '</span>' + (G.got[c.k] && c.f === 'w' ? '<small>' + esc(x.v) + '</small>' : '') : '<span class="sdg-back">?</span>') + '</button>';
    }).join('') + '</div>';
    if (fin) h += '<div class="row"><button type="button" class="btn pri" data-sdg="match">Chơi lại bộ này</button></div>';
    return h + '</section>';
}

/* ---------- Sự kiện ---------- */
function sdGameRe() { const y = window.scrollY; rmRender(); window.scrollTo(0, y); }
function sdGameHear() {
    const G = sdGame, b = document.getElementById('sdgAu') || document.querySelector('.sdg-box .sd-au');
    if (G.t === 'clock') { const q = SD_CLOCK[G.qs[G.i]]; sdPlayKey('gc-' + q[0] + '-' + q[1], q[2], b); }
    if (G.t === 'shop') { const q = SD_SHOP[G.qs[G.i]]; sdPlayKey('gs-' + q[1], q[2], b); }
}
function sdClockSet(h, m) {
    sdGame.h = ((h - 1 + 12) % 12) + 1; sdGame.m = (m + 60) % 60;
    const pt = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [100 + r * Math.cos(a), 100 + r * Math.sin(a)]; };
    const H = document.getElementById('sdH'), M = document.getElementById('sdM');
    if (H) { const [x, y] = pt((sdGame.h % 12 + sdGame.m / 60) * 30, 48); H.setAttribute('x2', x); H.setAttribute('y2', y); }
    if (M) { const [x, y] = pt(sdGame.m * 6, 74); M.setAttribute('x2', x); M.setAttribute('y2', y); }
    const hv = document.getElementById('sdHv'), mv = document.getElementById('sdMv');
    if (hv) hv.textContent = sdGame.h; if (mv) mv.textContent = String(sdGame.m).padStart(2, '0');
}
function sdGameBind() {
    const v = $('view'); if (!v) return;
    v.querySelectorAll('[data-sdg]').forEach(b => b.onclick = () => { sdGameStart(b.dataset.sdg); sdGameRe(); const el = document.querySelector('.sdg-box'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (sdGame.t === 'clock') sdGameHear(); });
    v.querySelectorAll('[data-sdgx]').forEach(b => b.onclick = () => {
        const a = b.dataset.sdgx, G = sdGame;
        if (a === 'close') { sdGame = null; sdGameRe(); }
        else if (a === 'hear') sdGameHear();
        else if (a === 'hint') { G.hint = true; sdGameRe(); }
        else if (a === 'check') {
            const q = SD_CLOCK[G.qs[G.i]]; G.done = G.h === q[0] && G.m === q[1]; G.res.push(G.done);
            try { rmMarkDay(); } catch (e) { } sdGameRe(); sdGameHear();
        } else if (a === 'next') {
            G.i++;
            if (G.t === 'clock') { G.done = null; G.hint = false; G.h = 12; G.m = 0; }
            if (G.t === 'shop' && G.i < G.qs.length) sdShopOpts();
            sdGameRe(); if (G.t === 'clock' && G.i < G.qs.length) sdGameHear();
        }
    });
    v.querySelectorAll('[data-sdadj]').forEach(b => b.onclick = () => { const [f, d] = b.dataset.sdadj.split(':'); f === 'h' ? sdClockSet(sdGame.h + +d, sdGame.m) : sdClockSet(sdGame.h, sdGame.m + +d); });
    const svg = document.getElementById('sdClock');
    if (svg && sdGame && sdGame.t === 'clock' && sdGame.done == null) {
        let drag = null;
        const ang = e => { const r = svg.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; return { a: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, d: Math.hypot(x, y) / (r.width / 2) }; };
        svg.onpointerdown = e => {
            const p = ang(e), mDeg = sdGame.m * 6, hDeg = (sdGame.h % 12 + sdGame.m / 60) * 30, diff = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
            drag = diff(p.a, mDeg) <= diff(p.a, hDeg) ? (diff(p.a, hDeg) < 20 && p.d < .55 ? 'h' : 'm') : 'h';
            svg.setPointerCapture(e.pointerId); move(e); e.preventDefault();
        };
        const move = e => {
            if (!drag) return; const p = ang(e);
            if (drag === 'm') sdClockSet(sdGame.h, Math.round(p.a / 30) * 5 % 60);
            else sdClockSet(Math.round((p.a - sdGame.m / 2) / 30) || 12, sdGame.m);
        };
        svg.onpointermove = move;
        svg.onpointerup = svg.onpointercancel = () => { drag = null; };
    }
    v.querySelectorAll('[data-sdshop]').forEach(b => b.onclick = () => {
        const G = sdGame, q = SD_SHOP[G.qs[G.i]]; G.pick = G.opts[+b.dataset.sdshop]; G.res.push(G.pick === q[2]);
        try { rmMarkDay(); } catch (e) { } sdGameRe(); sdGameHear();
    });
    v.querySelectorAll('[data-sdset]').forEach(b => b.onclick = () => { sdGameStart('match', +b.dataset.sdset); sdGameRe(); });
    v.querySelectorAll('[data-sdcard]').forEach(b => b.onclick = () => {
        const G = sdGame, i = +b.dataset.sdcard; if (G.lock || G.open.length >= 2) return;
        if (!G.t0) G.t0 = Date.now();
        G.open.push(i);
        if (G.open.length === 2) {
            G.moves++;
            const [a, c] = G.open.map(j => G.cards[j]);
            if (a.k === c.k && a.f !== c.f) {
                G.got[a.k] = true; G.open = []; sdPlay(a.k);
                if (Object.keys(G.got).length === G.cards.length / 2) {
                    G.t1 = Date.now(); const sec = Math.round((G.t1 - G.t0) / 1000); sd.best = sd.best || {};
                    if (!sd.best['match' + G.set] || sec < sd.best['match' + G.set]) { G.newRec = !!sd.best['match' + G.set]; sd.best['match' + G.set] = sec; sdSave(); }
                    try { rmMarkDay(); } catch (e) { }
                }
            } else { G.lock = true; setTimeout(() => { G.open = []; G.lock = false; if (sdGame === G) sdGameRe(); }, 1000); }
        } else sdPlay(G.cards[i].k);
        sdGameRe();
    });
}
