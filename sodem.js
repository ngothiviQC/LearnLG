/* ===================== Số đếm & Thời gian (tab trong Lộ trình N5) =====================
   Nội dung Phụ lục sách Minna no Nihongo I: số đếm, giờ – phút, thứ – ngày – tháng, mốc thời gian, khoảng thời gian,
   16 trợ số từ và quy tắc biến âm. Dữ liệu: data/sodem-data.js (SD_GROUPS), âm thanh: data/sodem-audio.js + sd/<nhóm>.mp3.
   Cách học: học QUY LUẬT + thuộc các ô đỏ (đặc biệt); nghe – đọc to – che – trắc nghiệm (đáp án nhiễu là lỗi sai hay gặp) –
   nói với đồ vật thật; ôn ngắt quãng kiểu Leitner (hộp 0–5, khoảng ôn 0-1-2-4-7-15 ngày, hộp ≥ 3 = đã thuộc).
   Lưu trên trình duyệt: hvn.sd = { b: { id: [hộp, ngày ôn cuối] }, tab, cover }. Phải nạp TRƯỚC script.js. */

const SD_INT = [0, 1, 2, 4, 7, 15];
const SD_GAMES_ON = false;   // mục Trò chơi (sodem-game.js) đang ẩn theo yêu cầu; đổi thành true để hiện lại
let sd = (() => { try { return Object.assign({ b: {}, tab: 'quiz', cover: false }, JSON.parse(localStorage.getItem('hvn.sd') || '{}')); } catch (e) { return { b: {}, tab: 'quiz', cover: false }; } })();
const sdSave = () => { try { localStorage.setItem('hvn.sd', JSON.stringify(sd)); } catch (e) { } };
let sdQ = null;          // bài luyện đang làm: { qs: [{ k, m, opts, ans }], i, picks: [], shown }
let sdOpen = {};         // ô đã lật khi đang che cách đọc
let sdIdx = null;        // id -> { ...mục, g, si }
function sdIndex() {
    if (sdIdx || typeof SD_GROUPS === 'undefined') return sdIdx || {};
    sdIdx = {};
    SD_GROUPS.forEach(g => g.sec.forEach((s, si) => s.items.forEach(x => { sdIdx[x.k] = Object.assign({ g: g.id, si }, x); })));
    return sdIdx;
}
const sdItems = gid => SD_GROUPS.filter(g => !gid || g.id === gid).reduce((a, g) => a.concat(...g.sec.map(s => s.items)), []);
const sdToday = () => ymd(new Date());
const sdBox = k => sd.b[k] ? sd.b[k][0] : -1;
const sdOk = k => sdBox(k) >= 3;
function sdDue(k) {
    const b = sd.b[k]; if (!b) return true;
    return (parseYmd(sdToday()) - parseYmd(b[1])) / 864e5 >= SD_INT[b[0]];
}
function sdGrade(k, ok) {
    const b = sd.b[k], t = sdToday();
    if (!ok) sd.b[k] = [0, t];
    else if (!b) sd.b[k] = [1, t];
    else sd.b[k] = [b[1] === t ? b[0] : Math.min(5, b[0] + 1), t];   // mỗi ngày chỉ lên 1 hộp: phải nhớ qua nhiều ngày mới tính là thuộc
    sdSave(); try { rmMarkDay(); } catch (e) { }
}
const sdShuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Ưu tiên: đang sai → chưa học mà đặc biệt → đến hạn → chưa học → còn lại
function sdPick(items, n) {
    const pr = x => { const b = sdBox(x.k); return b === 0 ? 0 : b < 0 ? (x.x ? 1 : 3) : sdDue(x.k) ? 2 : 4; };
    return sdShuffle(items).sort((a, b) => pr(a) - pr(b)).slice(0, n);
}
const sdDueCount = gid => sdItems(gid).filter(x => sd.b[x.k] && sdDue(x.k)).length;

/* Đáp án nhiễu: lỗi sai hay gặp (n) trước, rồi mục cùng phần, rồi cùng nhóm */
function sdOpts(x, field) {
    const I = sdIndex(), g = SD_GROUPS.find(G => G.id === x.g), right = x[field], bad = new Set([right].concat(field === 'r' ? (x.alt || []) : []));
    const out = [right];
    const add = v => { if (v && !bad.has(v) && !out.includes(v) && out.length < 4) out.push(v); };
    if (field === 'r') (x.n || []).slice(0, 2).forEach(add);
    sdShuffle(g.sec[x.si].items).forEach(y => { if (y.k !== x.k) add(y[field]); });
    sdShuffle(sdItems(x.g)).forEach(y => { if (y.k !== x.k) add(y[field]); });
    return sdShuffle(out);
}
function sdStart(gid, mode, due) {
    const I = sdIndex();
    let pool = sdItems(gid);
    if (due) { const d = pool.filter(x => sd.b[x.k] && sdDue(x.k)); pool = d.length >= 5 ? d : pool; }
    const qs = sdPick(pool, 10).map(it => {
        const x = I[it.k], m = mode === 'mix' ? (Math.random() < .35 && SD_AUDIO_OK() ? 'l' : 'r') : mode;
        return { k: x.k, m, opts: m === 's' ? [] : sdOpts(x, m === 'l' ? 'w' : 'r'), ans: m === 'l' ? x.w : x.r };
    });
    sdQ = { qs, i: 0, picks: [], shown: false, gid, mode, due };
}
const SD_AUDIO_OK = () => typeof SD_AUDIO === 'object';

/* Âm thanh: đoạn trong sd/<nhóm>.mp3; không có thì dùng giọng của máy */
function sdPlay(k, btn) {
    const x = sdIndex()[k]; if (!x) return;
    const a = SD_AUDIO_OK() ? SD_AUDIO[k] : null;
    btn = btn || document.createElement('i');
    const fb = () => { try { speak(x.r, 'ja', null); } catch (e) { } };
    if (!a) { try { rmStop(); stopAudio(); } catch (e) { } fb(); return; }
    rmPlaySeg('sd/' + a[0] + '.mp3', a[1], a[2], btn, fb);
}

/* ----- Nội dung ----- */
const SD_TIPS = {
    so: 'Người Việt có lợi thế: số Nhật gần với Hán Việt — いち Nhất, に Nhị, さん Tam, し Tứ, ご Ngũ, ろく Lục, しち Thất, はち Bát, きゅう Cửu, じゅう Thập, ひゃく Bách, せん Thiên, まん Vạn. Cả phần này chỉ có 7 ô đặc biệt: 300, 600, 800, 3.000, 8.000, 何百, 何千.',
    gio: 'Câu thần chú: Giờ “YO – SHICHI – KU” (よじ・しちじ・くじ). Phút “2-5-7-9 Phù (ふん), còn lại Pù (ぷん)”.',
    ngay: 'Ngày 1–10 KHÔNG dùng いち, に, さん… mà dùng số đếm cổ: hi – fu – mi – yo – i – mu – na – ya – ko – to (giống ひとつ, ふたつ, みっつ…). Học trợ số từ つ trước thì ngày 2–10 gần như có sẵn. Tháng: “SHI – SHICHI – KU” (しがつ・しちがつ・くがつ).',
    moc: 'Học theo BẢNG 5 cột (trước nữa · trước · này · sau · sau nữa) chứ không học rời. Tuần và tháng theo Hán Việt: Tiên (せん) – Kim (こん) – Lai (らい) – Tái lai (さらい). Chỉ thuộc riêng các ô đỏ: けさ, まいつき, おととし, きょねん, ことし.',
    kh: 'Khoảng thời gian = mốc thời gian + かん (間): 2時 にじ → 2時間 にじかん. Cẩn thận: 1日 “1 ngày” = いちにち, 2か月 = にかげつ ≠ 2月 にがつ.',
    tro: 'Không cần thuộc 176 ô: 5 trợ số từ 番, 枚, 台 (và 何 của chúng) đọc y như số thường. つ và 人 là 2 hàng đặc biệt phải thuộc lòng. Các hàng còn lại chỉ đổi âm ở số 1, 3, 6, 8, 10 và 何 — xem tab “Quy tắc biến âm”.',
};
const SD_STEPS = [
    ['Nghe & đọc to', '5 phút', 'Bấm 🔊 từng ô, đọc to theo 2 lần. Nhớ bằng tai và miệng, không chỉ bằng mắt.'],
    ['Che & nhớ lại', '5 phút', 'Bật “Che cách đọc”, nhìn chữ, nói to cách đọc rồi bấm ô để kiểm tra. Ô nào sai → đọc lại 3 lần.'],
    ['Trắc nghiệm có bẫy', '5 phút', '“Luyện nhóm này”: đáp án sai là lỗi người học hay mắc (さんほん, よんじ, よっか/ようか…). Làm đúng = tránh được bẫy khi đi thi.'],
    ['Nói với đồ vật thật', '5 phút', 'Nhìn đồng hồ đọc giờ, xem lịch đọc thứ – ngày – tháng, đếm bút, cốc, sách trên bàn, đọc giá trên hóa đơn.'],
    ['Ôn ngắt quãng', 'mỗi ngày', 'Bấm “Ôn hôm nay”: mục sai quay lại ngay hôm sau, mục đúng quay lại sau 1 → 2 → 4 → 7 → 15 ngày. Đúng ở 3 ngày khác nhau = đã thuộc (ô xanh).'],
];
const SD_PLAN = [
    ['Ngày 1', 'Số đếm', 'so'], ['Ngày 2', 'Giờ & phút', 'gio'], ['Ngày 3', 'Thứ · tháng · ngày', 'ngay'], ['Ngày 4', 'Hôm qua · tuần sau…', 'moc'],
    ['Ngày 5', 'Bao lâu', 'kh'], ['Ngày 6', 'Trợ số từ つ 人 番 枚 台 歳 冊 着', 'tro'], ['Ngày 7', 'Trợ số từ 個 足 軒 階 本 杯 匹 回 + Quy tắc biến âm', 'bien'],
];

function sdBody() {
    const I = sdIndex(); if (typeof SD_GROUPS === 'undefined') return '<p class="hint">Đang tải…</p>';
    const all = sdItems(), ok = all.filter(x => sdOk(x.k)).length, due = sdDueCount(), seen = all.filter(x => sd.b[x.k]).length;
    let h = '<div class="sd-hero"><div class="kj-hero-t"><p class="hint">Toàn bộ Phụ lục sách Minna no Nihongo I (số đếm, cách nói thời gian, trợ số từ) có âm thanh. Ô <b class="sd-xmark">đỏ ★</b> là cách đọc đặc biệt — chỉ cần thuộc lòng những ô này, phần còn lại đọc theo quy luật.</p>' +
        '<div class="prog"><span class="num">Đã thuộc ' + ok + '/' + all.length + '</span><div class="bar"><i style="width:' + (ok / all.length * 100) + '%;background:var(--ok)"></i></div></div></div>' +
        '<div class="kj-actions"><button type="button" class="btn pri" data-sd="today">⚡ Ôn hôm nay' + (due ? ' (' + due + ' mục đến hạn)' : '') + '</button>' +
        '<span class="hint">' + (seen ? 'Đã luyện ' + seen + ' mục' : 'Chưa luyện mục nào') + '</span></div></div>';
    // Cách học
    h += '<details class="card rm-fold sd-how"' + (seen ? '' : ' open') + '><summary><b>Cách học thuộc phần này</b><span class="hint">20 phút mỗi ngày · 7 ngày học mới, sau đó chỉ ôn</span></summary>' +
        '<p class="sd-why"><b>Vì sao khó nhớ?</b> Phụ lục có gần 470 cách đọc nhưng khoảng 80% theo quy luật. Học thuộc từng dòng sẽ nhanh quên và lẫn vào nhau. Hãy học <b>quy luật</b> trước, rồi chỉ thuộc lòng các <b>ô đỏ</b> (ngoại lệ), và luyện <b>nói ra miệng</b> thường xuyên.</p>' +
        '<ol class="sd-steps">' + SD_STEPS.map(([t, m, d]) => '<li><b>' + t + '</b> <span class="num hint">' + m + '</span><p>' + d + '</p></li>').join('') + '</ol>' +
        '<div class="sd-plan">' + SD_PLAN.map(([d, t, id]) => {
            const g = SD_GROUPS.find(G => G.id === id), its = g ? sdItems(id) : [], o = its.filter(x => sdOk(x.k)).length;
            return '<button type="button" class="sd-day' + (sd.tab === id ? ' on' : '') + '" data-sdtab="' + id + '"><span class="lbl">' + d + '</span><b>' + esc(t) + '</b>' + (g ? '<span class="num hint">' + o + '/' + its.length + '</span>' : '') + '</button>';
        }).join('') + '</div></details>';
    // Thanh chọn nhóm
    h += '<div class="chips sd-tabs">' + (typeof qzHtml === 'function' ? '<button type="button" class="chip sd-qchip" data-sdtab="quiz" aria-pressed="' + (sd.tab === 'quiz') + '">📝 Quiz hôm nay</button>' : '') + SD_GROUPS.map(g => {
        const its = sdItems(g.id), o = its.filter(x => sdOk(x.k)).length;
        return '<button type="button" class="chip" data-sdtab="' + g.id + '" aria-pressed="' + (sd.tab === g.id) + '"><span class="jp" lang="ja">' + g.jp + '</span> ' + esc(g.name) + ' <span class="num">' + o + '/' + its.length + '</span></button>';
    }).join('') + '<button type="button" class="chip" data-sdtab="bien" aria-pressed="' + (sd.tab === 'bien') + '">🔁 Quy tắc biến âm</button>' +
        (SD_GAMES_ON && typeof sdGameHtml === 'function' ? '<button type="button" class="chip sd-gchip" data-sdtab="game" aria-pressed="' + (sd.tab === 'game') + '">🎮 Trò chơi</button>' : '') + '</div>';
    if (sdQ) h += sdQuizHtml();
    if (sd.tab === 'quiz' && typeof qzHtml === 'function') return h + qzHtml();
    if (sd.tab === 'bien') return h + sdBienHtml();
    if (sd.tab === 'game' && SD_GAMES_ON && typeof sdGameHtml === 'function') return h + sdGameHtml();
    if (sd.tab === 'game') sd.tab = 'quiz';
    if (sd.tab === 'quiz' && typeof qzHtml === 'function') return h + qzHtml();
    const g = SD_GROUPS.find(G => G.id === sd.tab) || SD_GROUPS[0];
    h += '<section class="card sd-tool"><p class="sd-tip">💡 ' + sdJa(SD_TIPS[g.id] || '') + '</p><div class="row">' +
        '<button type="button" class="btn sm" data-sd="cover" aria-pressed="' + !!sd.cover + '">' + (sd.cover ? '👁 Hiện cách đọc' : '🙈 Che cách đọc') + '</button>' +
        '<span class="lbl r">Luyện nhóm này · 10 câu</span>' +
        '<button type="button" class="btn sm pri" data-sdgo="r">📖 Đọc</button><button type="button" class="btn sm" data-sdgo="l">🎧 Nghe</button><button type="button" class="btn sm" data-sdgo="s">🗣 Nói</button></div></section>';
    g.sec.forEach((s, si) => {
        h += '<section class="sd-sec"><div class="kj-gh"><h3>' + esc(s.t) + '</h3><span class="num hint">' + s.items.filter(x => sdOk(x.k)).length + '/' + s.items.length + '</span></div>' +
            (s.d ? '<p class="hint sd-d">' + sdJa(s.d) + '</p>' : '') + '<div class="sd-grid' + (g.id === 'tro' || g.id === 'kh' ? ' sm' : '') + (s.mix ? ' wide' : '') + '">' + s.items.map(sdTile).join('') + '</div></section>';
    });
    return h;
}
const sdJa = s => esc(s).replace(/([぀-ヿー一-鿿々～]+)/g, '<span class="jp" lang="ja">$1</span>');
function sdTile(x) {
    const hide = sd.cover && !sdOpen[x.k], b = sdBox(x.k);
    return '<div class="sd-tile' + (x.x ? ' x' : '') + (b >= 3 ? ' ok' : b === 0 ? ' ng' : '') + '"' + (x.t ? ' title="' + esc(x.t) + '"' : '') + '>' +
        '<span class="sd-w jp" lang="ja">' + esc(x.w) + '</span>' +
        (hide ? '<button type="button" class="sd-r sd-hid" data-sdopen="' + x.k + '">？</button>'
            : '<span class="sd-r jp" lang="ja">' + esc(x.r) + (x.alt ? '<small> · ' + esc(x.alt.join(' · ')) + '</small>' : '') + '</span>') +
        '<span class="sd-v">' + esc(x.v) + '</span>' +
        (x.t && !hide ? '<span class="sd-t">' + sdJa(x.t) + '</span>' : '') +
        '<button type="button" class="sd-au" data-sdau="' + x.k + '" aria-label="Nghe">🔊</button></div>';
}

/* ----- Quy tắc biến âm: bảng các trợ số từ ở số 1, 3, 6, 8, 10, 何 ----- */
const SD_RULES = [
    ['Hàng K (か・き・く・け・こ)', '1 · 6 · 8 · 10 nuốt âm thành っ', 'いっこ・ろっこ・はっこ・じゅっこ — 個, 回, 階, 軒, か月'],
    ['Hàng S / T (さ・し・そ・ちゃ…)', '1 · 8 · 10 nuốt âm thành っ (6 giữ nguyên)', 'いっさつ・はっさつ・じゅっさつ, nhưng ろくさつ — 冊, 歳, 足, 着, 週間'],
    ['Hàng H (は・ひ・ふ・ほ)', '1 · 6 · 8 · 10 → っ + âm P;  3 · 何 → âm B', 'いっぽん・ろっぽん・はっぽん・じゅっぽん / さんぼん・なんぼん — 本, 杯, 匹, 百 (さんびゃく). Riêng 分: さんぷん, よんぷん (P).'],
    ['Số 3 và 何 làm đục âm đầu', 'さん / なん + k → g, s → z, h → b', '階 さんがい, 軒 さんげん, 足 さんぞく, 千 さんぜん, 何階 なんがい'],
    ['Số 4 đọc よ', 'trước じ, にん, ねん, じかん', 'よじ (4 giờ), よにん (4 người), よねん (4 năm), よじかん (4 tiếng). Riêng tháng 4 = しがつ.'],
    ['Không biến âm', 'đọc y như số thường', '番, 枚, 台: いちばん, さんまい, はちだい…'],
];
function sdBienHtml() {
    const I = sdIndex(), ONE = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう', 'じゅう'];
    let h = '<section class="card"><h3 class="card-h">6 quy tắc thay cho việc học thuộc 176 ô</h3><div class="sd-rules">' +
        SD_RULES.map(([a, b, c], i) => '<div class="sd-rule"><span class="sd-rn num">' + (i + 1) + '</span><div><b>' + sdJa(a) + '</b><p class="sd-rb">' + sdJa(b) + '</p><p class="hint">' + sdJa(c) + '</p></div></div>').join('') + '</div></section>';
    const g = SD_GROUPS.find(G => G.id === 'tro'), cols = [1, 3, 6, 8, 10, 'nan'];
    h += '<section class="card"><h3 class="card-h">Bảng đối chiếu (ô tô màu = đổi âm)</h3><div class="sd-tblw"><table class="sd-tbl"><thead><tr><th></th>' + cols.map(c => '<th>' + (c === 'nan' ? '何' : c) + '</th>').join('') + '</tr></thead><tbody>' +
        g.sec.filter(s => s.c !== 'tsu' && s.c !== 'nin').map(s => {
            const base = s.items[1].r.slice(1);   // 2 + base, ví dụ にほん → ほん
            return '<tr><th><span class="jp" lang="ja">' + s.t.split(' — ')[0] + '</span> <small>' + esc(s.t.split(' — ')[1]) + '</small></th>' + cols.map(c => {
                const x = I['tro-' + s.c + '-' + c]; if (!x) return '<td></td>';
                const plain = (c === 'nan' ? 'なん' : ONE[c]) + base, ch = x.r !== plain;
                return '<td' + (ch ? ' class="ch"' : '') + '><button type="button" class="sd-cell jp" lang="ja" data-sdau="' + x.k + '">' + esc(x.r) + '</button></td>';
            }).join('') + '</tr>';
        }).join('') + '</tbody></table></div><p class="hint">Bấm vào ô để nghe. Hàng つ và 人 là hai hàng đặc biệt, xem trong tab Trợ số từ.</p></section>';
    return h;
}

/* ----- Bài luyện ----- */
function sdQuizHtml() {
    const Q = sdQ, I = sdIndex(), MODE = { r: 'Đọc', l: 'Nghe', s: 'Nói', mix: 'Ôn hôm nay' };
    const title = Q.due ? 'Ôn hôm nay' : 'Luyện ' + MODE[Q.mode] + ' · ' + (SD_GROUPS.find(g => g.id === Q.gid) || {}).name;
    if (Q.i >= Q.qs.length) {
        const good = Q.qs.filter((q, i) => Q.picks[i] === true || Q.picks[i] === q.ans).length;
        const wrong = Q.qs.filter((q, i) => !(Q.picks[i] === true || Q.picks[i] === q.ans)).map(q => I[q.k]);
        return '<section class="card kj-quiz sd-quiz"><h3>' + esc(title) + ' — đúng ' + good + '/' + Q.qs.length + '</h3>' +
            (wrong.length ? '<p class="hint">Cần ôn lại (sẽ quay lại vào ngày mai) — bấm 🔊 và đọc to mỗi ô 3 lần:</p><div class="sd-grid">' + wrong.map(x => sdTile(Object.assign({}, x))).join('') + '</div>' : '<p class="ok-t">Tuyệt vời, đúng hết!</p>') +
            '<div class="row"><button type="button" class="btn pri" data-sd="again">Luyện 10 câu khác</button><button type="button" class="btn sm" data-sd="close">Đóng</button></div></section>';
    }
    const q = Q.qs[Q.i], x = I[q.k], pick = Q.picks[Q.i], done = pick != null;
    let h = '<section class="card kj-quiz sd-quiz"><div class="row"><span class="lbl">' + esc(title) + ' · câu ' + (Q.i + 1) + '/' + Q.qs.length + '</span><button type="button" class="btn sm r" data-sd="close">Đóng</button></div>';
    if (q.m === 'l') {
        h += '<div class="kj-qbox"><button type="button" class="sd-big" data-sdau="' + x.k + '" id="sdQAu">🔊</button><p>Nghe rồi chọn đúng chữ / số</p></div>';
    } else {
        h += '<div class="kj-qbox"><span class="kj-qc jp" lang="ja">' + esc(x.w) + '</span><p>' + esc(x.v) + ' — ' + (q.m === 's' ? 'nói to cách đọc rồi bấm “Xem đáp án”' : 'đọc là gì?') + '</p></div>';
    }
    if (q.m === 's') {
        if (!Q.shown) h += '<div class="row"><button type="button" class="btn pri" data-sd="show">Xem đáp án</button></div>';
        else {
            h += '<p class="sd-ans jp" lang="ja">' + esc(x.r) + (x.alt ? ' <small>· ' + esc(x.alt.join(' · ')) + '</small>' : '') + ' <button type="button" class="sd-au" data-sdau="' + x.k + '">🔊</button></p>' + (x.t ? '<p class="hint">' + sdJa(x.t) + '</p>' : '');
            if (!done) h += '<div class="row"><button type="button" class="btn sd-yes" data-sdself="1">✓ Mình nói đúng</button><button type="button" class="btn sd-no" data-sdself="0">✗ Chưa đúng</button></div>';
        }
    } else {
        h += '<div class="rm-opts">' + q.opts.map((o, oi) => {
            const cls = !done ? '' : o === q.ans ? ' right' : o === pick ? ' wrong' : '';
            const lab = q.m === 'l' ? '<span class="jp" lang="ja">' + esc(o) + '</span>' + (done ? ' <small class="hint">' + esc((sdItems(x.g).find(y => y.w === o) || {}).v || '') + '</small>' : '') : '<span class="jp" lang="ja">' + esc(o) + '</span>';
            return '<button type="button" class="rm-opt' + cls + '" data-sdq="' + oi + '"' + (done ? ' disabled' : '') + '>' + lab + '</button>';
        }).join('') + '</div>';
    }
    if (done) {
        const ok = pick === true || pick === q.ans;
        h += '<p class="rm-why ' + (ok ? 'ok-t' : 'ng-t') + '">' + (ok ? '✓ Đúng. ' : '✗ Chưa đúng. ') + '<span><b class="jp" lang="ja">' + esc(x.w) + '</b> = <b class="jp" lang="ja">' + esc(x.r) + '</b> · ' + esc(x.v) +
            (x.t ? ' — ' + sdJa(x.t) : x.x && !ok ? ' — cách đọc đặc biệt, đọc to 3 lần cho nhớ.' : '') + '</span> <button type="button" class="sd-au" data-sdau="' + x.k + '">🔊</button></p>' +
            '<div class="row"><button type="button" class="btn pri" data-sd="next">' + (Q.i + 1 < Q.qs.length ? 'Câu tiếp →' : 'Xem kết quả') + '</button></div>';
    }
    return h + '</section>';
}

function sdBind() {
    const v = $('view'); if (!v) return;
    if (typeof sdGameBind === 'function') sdGameBind();
    if (typeof qzBind === 'function') qzBind();
    v.querySelectorAll('[data-sdtab]').forEach(b => b.onclick = () => { sd.tab = b.dataset.sdtab; sdOpen = {}; sdSave(); rmRe(); });
    v.querySelectorAll('[data-sdau]').forEach(b => b.onclick = e => { e.stopPropagation(); sdPlay(b.dataset.sdau, b); });
    v.querySelectorAll('[data-sdopen]').forEach(b => b.onclick = () => { sdOpen[b.dataset.sdopen] = true; rmRe(); sdPlay(b.dataset.sdopen); });
    v.querySelectorAll('[data-sdgo]').forEach(b => b.onclick = () => { sdStart(sd.tab, b.dataset.sdgo, false); sdShow(); });
    v.querySelectorAll('[data-sdq]').forEach(b => b.onclick = () => {
        const q = sdQ.qs[sdQ.i], o = q.opts[+b.dataset.sdq]; sdQ.picks[sdQ.i] = o; sdGrade(q.k, o === q.ans); rmRe(); sdPlay(q.k);
    });
    v.querySelectorAll('[data-sdself]').forEach(b => b.onclick = () => { const q = sdQ.qs[sdQ.i], ok = b.dataset.sdself === '1'; sdQ.picks[sdQ.i] = ok; sdGrade(q.k, ok); rmRe(); });
    v.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => {
        const a = b.dataset.sd;
        if (a === 'cover') { sd.cover = !sd.cover; sdOpen = {}; sdSave(); rmRe(); }
        else if (a === 'today') { sdStart(null, 'mix', true); sdShow(); }
        else if (a === 'again') { sdStart(sdQ.gid, sdQ.mode, sdQ.due); sdShow(); }
        else if (a === 'close') { sdQ = null; rmRe(); }
        else if (a === 'show') { sdQ.shown = true; rmRe(); sdPlay(sdQ.qs[sdQ.i].k); }
        else if (a === 'next') { sdQ.i++; sdQ.shown = false; sdShow(); }
    });
}
// Vẽ lại, cuộn tới khung luyện; câu Nghe thì tự phát âm thanh
function sdShow() {
    rmRe();
    const el = document.querySelector('.sd-quiz'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const q = sdQ && sdQ.qs[sdQ.i];
    if (q && q.m === 'l') { const b = document.getElementById('sdQAu'); sdPlay(q.k, b); }
}
