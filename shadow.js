/* ===================== Shadowing từng câu (trang bài "Luyện câu") =====================
   Nghe từng câu mẫu (bản ghi người Nhật trong audio/bN.mp3, mốc ở data/clips.js; không có thì giọng máy),
   bấm "Nói theo" để nói lại: nhận dạng giọng nói ja-JP của trình duyệt, so với câu mẫu theo từng ký tự, tô chỗ thiếu/thừa và cho điểm.
   Điểm cao nhất của từng câu lưu ở localStorage 'hvn.shadow' = { "<bài>": { "<câu>": điểm% } }. Phải nạp TRƯỚC script.js. */
const SH_SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const shSave = (() => { try { return JSON.parse(localStorage.getItem('hvn.shadow')) || {}; } catch (e) { return {}; } })();
const shPersist = () => { try { localStorage.setItem('hvn.shadow', JSON.stringify(shSave)); } catch (e) { } };
let shS = null;   // { no, k (câu đang chọn), rec, listening, res }
const SHX = {
    vi: { tab: 'Chế độ', write: 'Luyện viết', shadow: 'Shadowing', hint: 'Bấm một câu để nghe mẫu, rồi bấm “Nói theo” và nói lại thật giống.', listen: '🔊 Nghe mẫu', speak: '🎤 Nói theo', stop: '⏹ Dừng',
          meaning: 'Nghĩa', replay: '▶ Nghe lại giọng bạn', noSR: 'Trình duyệt này không có nhận dạng giọng nói (dùng Chrome / Safari mới). Vẫn có thể nghe mẫu và tự nói theo.', micErr: 'Không mở được micro. Cho phép dùng micro rồi thử lại.',
          none: 'Chưa nghe thấy gì, thử lại nhé.', heard: 'Máy nghe là', cmp: 'So với câu mẫu', best: 'Điểm cao nhất', ok: 'Rất tốt!', near: 'Gần đúng rồi', no: 'Chưa khớp, nghe lại và thử nữa', next: 'Câu tiếp', prev: 'Câu trước', listening: 'Đang nghe… hãy nói' },
    ja: { tab: 'モード', write: '書く練習', shadow: 'シャドーイング', hint: '文をタップして手本を聞き、「まねして言う」で同じように言ってみましょう。', listen: '🔊 手本を聞く', speak: '🎤 まねして言う', stop: '⏹ 止める',
          meaning: 'ベトナム語訳', replay: '▶ 自分の声を聞く', noSR: 'このブラウザは音声認識に対応していません（最新のChrome / Safariをお使いください）。手本を聞いて自分で言う練習はできます。', micErr: 'マイクを使えません。許可してからもう一度お試しください。',
          none: '聞き取れませんでした。もう一度どうぞ。', heard: '認識結果', cmp: '手本との比較', best: 'ベストスコア', ok: 'とても上手です！', near: 'おしい！', no: 'もう一度聞いてやってみましょう', next: '次の文', prev: '前の文', listening: '聞いています… 話してください' }
};
const shT = k => (SHX[pref.ui === 'ja' ? 'ja' : 'vi'])[k];
const shNorm = s => toHira(String(s).normalize('NFKC').replace(/[\s、。，．,.!?！？「」『』…・〜~"'()（）]/g, '').toLowerCase());
function shSim(a, b) {   // 2·LCS / (|a|+|b|)
    a = [...a]; b = [...b]; if (!a.length || !b.length) return 0;
    let prev = new Array(b.length + 1).fill(0);
    for (let i = 1; i <= a.length; i++) { const cur = [0]; for (let j = 1; j <= b.length; j++) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]); prev = cur; }
    return 2 * prev[b.length] / (a.length + b.length);
}
// Nhận dạng giọng nói trả về chữ Hán còn câu mẫu có thể ghi kana: đổi chữ Hán sang cách đọc theo chính các câu của bài (漢字（かんじ）)
function shDict(set) {
    const D = {}; const re = /([一-鿿々〆ヶ]+)([぀-ゟ]*)（([぀-ヿー・]+)）/g;
    set.items.forEach(it => { let m; re.lastIndex = 0; while ((m = re.exec(it[2] || ''))) { const rd = !m[2] ? m[3] : (m[3].endsWith(m[2]) && m[3].length > m[2].length ? m[3].slice(0, -m[2].length) : null); if (rd && !D[m[1]]) D[m[1]] = rd; } });
    return D;
}
function shKana(text, D) {
    return String(text).replace(/[一-鿿々〆ヶ]+/g, run => {
        let out = '', i = 0;
        while (i < run.length) { let hit = null; for (let n = Math.min(6, run.length - i); n >= 1; n--) { const k = run.substr(i, n); if (D[k]) { hit = [k, D[k]]; break; } } if (hit) { out += hit[1]; i += hit[0].length; } else { out += run[i]; i++; } }
        return out;
    });
}
function shScore(alts, ansRuby, D) {
    const refs = [plainJa(ansRuby), kanaJa(ansRuby)];
    let best = { s: 0, said: alts[0] || '' };
    alts.forEach(raw => [raw, shKana(raw, D)].forEach(said => refs.forEach(ref => { const s = shSim(shNorm(said), shNorm(ref)); if (s > best.s) best = { s, said: raw }; })));
    return { pct: Math.round(best.s * 100), said: best.said };
}
const shDiff = (said, ref) => diffTokens([...String(said).normalize('NFKC').replace(/[\s、。，．,.!?！？]/g, '')], [...String(ref).replace(/[\s、。，．,.!?！？]/g, '')], (x, y) => toHira(x) === toHira(y), '');

function shStop() {
    if (shS && shS.rec) { try { shS.rec.abort(); } catch (e) { } shS.rec = null; }
    if (shS) shS.listening = false;
    if (shS && shS.mr && shS.mr.state !== 'inactive') { try { shS.mr.stop(); } catch (e) { } }
    if (shS && shS.stream) { shS.stream.getTracks().forEach(t => t.stop()); shS.stream = null; }
    stopAudio();
}
const shBest = (no, k) => (shSave[no] || {})[k];
const shTabs = () => seg(shT('tab'), 'data-wtab', [['write', shT('write')], ['shadow', shT('shadow')]], pref.wtab === 'shadow' ? 'shadow' : 'write');

function shPlay(set, k) {
    const it = set.items[k], tts = () => speak(plainJa(it[2]), 'ja', 'ja');
    if (set.no && it[3] !== 1) playClip('ja', set.no, k, tts); else tts();
}
function shStart(set, k) {
    if (!SH_SR) return;
    shStop(); const S = shS; S.res = null; S.listening = true; S.audioUrl = null; S.err = '';
    const D = shDict(set), it = set.items[k];
    const rec = new SH_SR(); rec.lang = 'ja-JP'; rec.interimResults = false; rec.maxAlternatives = 5; rec.continuous = false; S.rec = rec;
    // thu âm song song để nghe lại giọng mình (nếu cho phép)
    const chunks = [];
    if (navigator.mediaDevices && window.MediaRecorder) navigator.mediaDevices.getUserMedia({ audio: true }).then(st => {
        if (shS !== S || !S.listening) { st.getTracks().forEach(t => t.stop()); return; }
        S.stream = st; const mr = new MediaRecorder(st); S.mr = mr; mr.ondataavailable = e => chunks.push(e.data);
        mr.onstop = () => { if (chunks.length) { S.audioUrl = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })); if (shS === S && S.k === k && !S.listening) renderShadowJa(set); } };
        mr.start();
    }).catch(() => { });
    rec.onresult = e => { const alts = []; for (const r of e.results) for (let j = 0; j < r.length; j++) alts.push(r[j].transcript); S.res = alts.length ? shScore(alts, it[2], D) : null; if (S.res) { const b = shBest(set.no, k); if (b == null || S.res.pct > b) { (shSave[set.no] = shSave[set.no] || {})[k] = S.res.pct; shPersist(); } } };
    rec.onerror = e => { S.err = e.error === 'no-speech' ? 'none' : (e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'micErr' : 'none'); };
    rec.onend = () => { if (shS !== S) return; S.listening = false; S.rec = null; if (S.mr && S.mr.state !== 'inactive') { try { S.mr.stop(); } catch (e) { } } if (S.stream) { S.stream.getTracks().forEach(t => t.stop()); S.stream = null; } if (!S.res && !S.err) S.err = 'none'; if (route === 'bai-' + set.no) renderShadowJa(set); };
    try { rec.start(); } catch (e) { S.listening = false; S.err = 'micErr'; }
    renderShadowJa(set);
}

function renderShadowJa(set) {
    if (!shS || shS.no !== set.no) { shStop(); shS = { no: set.no, k: 0, rec: null, listening: false, res: null, err: '' }; }
    const S = shS, k = S.k, it = set.items[k], n = set.items.length;
    const old = $('view').querySelector('.sh-list'), keep = old ? old.scrollTop : null;
    let h = lessonCrumbs(set.no) + '<section class="card"><div class="wtop"><div style="flex:1;min-width:0"><h2>' + esc(set.title) + '</h2>' +
        (set.jt ? '<div class="jt jp" lang="ja">' + rubyHtml(set.jt) + '</div>' : '') + (set.sub ? '<div class="sub" lang="vi">' + esc(set.sub) + '</div>' : '') + '</div></div>' +
        ctrlShadowRow() + '<p class="hint">' + shT('hint') + '</p>';
    h += '<div class="sh-list">' + set.items.map((x, j) => {
        const b = shBest(set.no, j);
        return '<button type="button" class="sh-row' + (j === k ? ' on' : '') + '" data-shk="' + j + '"><span class="sh-n">' + (j + 1) + '</span><span class="jp sh-t" lang="ja">' + rubyHtml(x[2]) + '</span>' +
            (b != null ? '<span class="sh-b ' + (b >= 85 ? 'ok' : b >= 60 ? 'mid' : 'ng') + '">' + b + '%</span>' : '') + '</button>';
    }).join('') + '</div></section>';
    h += '<section class="card"><div class="row"><span class="lbl">' + (k + 1) + ' / ' + n + '</span><span class="chips r"><button type="button" class="btn sm" data-shn="-1"' + (k === 0 ? ' disabled' : '') + '>' + shT('prev') + '</button><button type="button" class="btn sm" data-shn="1"' + (k === n - 1 ? ' disabled' : '') + '>' + shT('next') + '</button></span></div>' +
        '<p class="vi prompt jp" lang="ja">' + rubyHtml(it[2]) + '</p>' +
        '<p class="vi" lang="vi"><span class="lbl">' + shT('meaning') + ':</span> ' + esc(it[0]) + '</p>' +
        '<div class="row"><button type="button" class="btn sm" id="shL" aria-pressed="' + (playing === 'ja') + '">' + shT('listen') + '</button>' +
        (SH_SR ? '<button type="button" class="btn pri sm" id="shM">' + (S.listening ? shT('stop') : shT('speak')) + '</button>' : '') + rateChips() + '<span class="hint saymsg" role="status"></span></div>';
    if (!SH_SR) h += '<p class="hint">' + shT('noSR') + '</p>';
    if (S.listening) h += '<p class="hint" role="status">' + shT('listening') + '</p>';
    if (S.err && !S.listening) h += '<p class="hint" role="status">' + shT(S.err) + '</p>';
    if (S.res && !S.listening) {
        const v = S.res.pct >= 85 ? 'ok' : S.res.pct >= 60 ? 'mid' : 'ng';
        h += '<div class="fb ' + v + '" role="status"><span class="v ' + v + '-t">' + S.res.pct + '% · ' + shT(v === 'ok' ? 'ok' : v === 'mid' ? 'near' : 'no') + '</span>' +
            '<div><span class="lbl">' + shT('heard') + '</span><div class="mine" lang="ja">' + esc(S.res.said) + '</div></div>' +
            (S.res.pct < 100 ? '<div><span class="lbl">' + shT('cmp') + '</span><div class="mine" lang="ja">' + shDiff(S.res.said, plainJa(it[2])) + '</div></div>' : '') +
            (S.audioUrl ? '<div><button type="button" class="btn sm" id="shR">' + shT('replay') + '</button></div>' : '') +
            '<span class="hint">' + shT('best') + ': ' + shBest(set.no, k) + '%</span></div>';
    }
    h += '</section>';
    $('view').innerHTML = h;
    const nl = $('view').querySelector('.sh-list'); if (nl) { if (keep != null) nl.scrollTop = keep; else { const on = nl.querySelector('.on'); if (on) nl.scrollTop = Math.max(0, on.offsetTop - 60); } }
    const go = (j, play) => { if (j < 0 || j >= n) return; shStop(); S.k = j; S.res = null; S.err = ''; S.audioUrl = null; renderShadowJa(set); if (play) shPlay(set, j); };
    $('view').querySelectorAll('[data-shk]').forEach(b => b.onclick = () => go(+b.dataset.shk, true));
    $('view').querySelectorAll('[data-shn]').forEach(b => b.onclick = () => go(k + +b.dataset.shn, false));
    $('shL').onclick = () => { if (playing === 'ja') { stopAudio(); return; } shPlay(set, k); };
    const m = $('shM'); if (m) m.onclick = () => { if (S.listening) { shStop(); renderShadowJa(set); } else shStart(set, k); };
    const r = $('shR'); if (r) r.onclick = () => { stopAudio(); AUD.src = S.audioUrl; AUD.playbackRate = 1; AUD.play().catch(() => { }); };
    wireShCommon(set);
}
function ctrlShadowRow() {
    return '<div class="settings">' + shTabs() + '<span class="r">' + sw('', pref.furi, 'Furigana', 'furi') + '</span></div>';
}
// Gắn nút chuyển chế độ và công tắc furigana (dùng cho cả hai chế độ)
function wireShCommon(set) {
    $('view').querySelectorAll('[data-wtab]').forEach(b => b.onclick = () => { shStop(); pref.wtab = b.dataset.wtab; savePref(); render(); });
    const f = $('furi'); if (f) f.onclick = () => { pref.furi = !pref.furi; savePref(); render(); };
}
window.addEventListener('pagehide', () => { try { shStop(); } catch (e) { } });
