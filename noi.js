/* ===================== Luyện nói với AI (tab "Luyện nói AI") =====================
   Hai chế độ:
   1) Nhập vai theo tình huống (data/noi-scenes.js): AI nói trước bằng giọng của máy, bạn thu âm trả lời (nhận dạng giọng nói của trình duyệt, ja-JP),
      chương trình so với câu mẫu, tô chỗ thiếu/thừa và cho điểm. Không cần key, không gửi dữ liệu đi đâu.
   2) Trò chuyện tự do với Claude: bạn dán API key của Anthropic (lưu trong trình duyệt này), nói hoặc gõ, Claude đáp lại bằng tiếng Nhật đơn giản,
      kèm dịch tiếng Việt, câu sửa lại và giải thích lỗi.
   Lưu trên trình duyệt: hvn.noi = { mode, key, model, lvl, topic, vi, auto }. Phải nạp TRƯỚC script.js. */

const NOI_CHAT_ON = false;   // false = tạm ẩn chế độ chat với Claude (cần API key); đổi thành true để hiện lại
const NOI_SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const NOI_MODELS = [['claude-haiku-5-5', 'Haiku 5.5 · nhanh, rẻ (nên dùng)'], ['claude-sonnet-5-5', 'Sonnet 5.5 · sửa lỗi kỹ hơn'], ['claude-opus-5-5', 'Opus 5.5 · mạnh nhất, đắt nhất']];
const NOI_TOPICS = ['Trò chuyện tự do', 'Tự giới thiệu', 'Gọi món ở nhà hàng', 'Mua sắm', 'Hỏi đường', 'Nói về sở thích', 'Hẹn bạn đi chơi', 'Đi khám bệnh', 'Ở khách sạn', 'Phỏng vấn xin việc làm thêm'];
let noiCfg = (() => { try { return Object.assign({ mode: 'scene', key: '', model: 'claude-haiku-5-5', lvl: 'N5', topic: 0, vi: true, auto: true, autoAns: true, voice: 'male', voiceName: '', pitch: 1 }, JSON.parse(localStorage.getItem('hvn.noi') || '{}')); } catch (e) { return { mode: 'scene', key: '', model: 'claude-haiku-5-5', lvl: 'N5', topic: 0, vi: true, auto: true }; } })();
const noiSave = () => { try { localStorage.setItem('hvn.noi', JSON.stringify(noiCfg)); } catch (e) { } };

if (!NOI_CHAT_ON) noiCfg.mode = 'scene';
let noiS = null;     // phiên nhập vai: { i, turn, phase, log, tries, scores, shown }  (null = đang ở danh sách)
let noiC = null;     // phiên chat với Claude: { log, msgs, busy, err }
let noiRec = null;   // bộ nhận dạng giọng nói đang chạy
let noiListening = false, noiSpeaking = false, noiDraft = '', noiMsg = '', noiTok = 0;   // noiTok: bỏ qua sự kiện kết thúc của câu đọc đã bị thay

/* ---------- Danh sách tình huống: 6 tình huống thường gặp (data/noi-scenes.js) + 25 trạm Lộ trình N5 ----------
   Mỗi trạm dựng từ bài hội thoại Kaiwa của trạm đó (RM_KAIWA_TEXT): AI nói lời của người thứ nhất, bạn nói lời của người thứ hai. */
/* Mỗi cấp một file tình huống: [số cấp, tên, dữ liệu]. Học lên N3: thêm file data/noi-scenes-n3.js (const NOI_SCENES_N3 = [...]) rồi thêm một dòng [3, 'N3', ...] vào đây. */
const NOI_LEVELS = () => [[5, 'N5', typeof NOI_SCENES === 'object' ? NOI_SCENES : []], [4, 'N4', typeof NOI_SCENES_N4 === 'object' ? NOI_SCENES_N4 : []]];
let noiShow = 'all';   // bộ lọc cấp của trang Luyện nói: mỗi lần mở trang là Tất cả
let noiAllCache = null;
function noiAll() {
    if (noiAllCache) return noiAllCache;
    const base = [], st = [];
    NOI_LEVELS().forEach(([lv, , src]) => src.forEach(x => base.push(Object.assign({ rec: lv === 5, lvl: lv }, x))));
    if (typeof RM_KAIWA_TEXT === 'object') for (let n = 1; n <= 25; n++) {
        const K = RM_KAIWA_TEXT[n]; if (!K) continue;
        const sp = []; K.l.forEach(l => { if (!sp.includes(l[0])) sp.push(l[0]); });
        const you = sp[1] || sp[0], turns = []; let ai = null;
        K.l.forEach(([w, ja, vi], li) => {
            if (w !== you) { ai = [ja, vi, li]; return; }
            if (ai && turns.length < 6) { const p = plainJa(ja); turns.push({ ai: ai[0], aiVi: ai[1], ans: [ja], vi, hint: 'Bắt đầu bằng: ' + p.slice(0, 6) + '…', aiIdx: ai[2], ansIdx: li }); }
            ai = null;
        });
        if (turns.length < 3) continue;
        const tv = typeof RM_TALKVID === 'object' && RM_TALKVID[n] && RM_TALKVID[n].t.length === K.l.length ? n : 0;   // có file thu âm nam/nữ (audio/talk) khớp từng câu
        st.push({ id: 'tram-' + n, grp: 'tram', lvl: 5, tv, ico: '📍', vi: 'Trạm ' + n + ' · ' + K.t.split(/[,&]/)[0].trim(), ja: '', ai: sp[0], you, intro: K.t + (K.g ? ' · Ngữ pháp: ' + K.g : ''), turns });
    }
    if (typeof NOI_TRAM_N4 === 'object') NOI_TRAM_N4.forEach(x => st.push(Object.assign({ rec: false }, x)));   // N4: 25 trạm (bài 26–50), soạn theo ngữ pháp và từ vựng từng trạm
    return noiAllCache = base.concat(st);
}

/* ---------- Giọng nói: đọc (TTS) & nghe (nhận dạng) ---------- */
// Giọng nam trầm: ưu tiên giọng nam tiếng Nhật của máy (iOS: Otoya; Windows: Ichiro; Android/Chrome: giọng có "male"), hạ cao độ xuống thấp
function noiVoice() { try { return speechSynthesis.getVoices().find(v => /^ja/i.test(v.lang)) || null; } catch (e) { return null; } }
const noiAu = new Audio(); noiAu.preload = 'none';
let noiTimer = 0; const noiBlobs = {};
// iPad/iPhone chỉ cho phát âm thanh khi lệnh phát nằm ngay trong lần chạm của người dùng. Phát đoạn im lặng ở lần chạm đầu để "mở khóa" thẻ audio và giọng đọc,
// sau đó các lần phát tự động (AI nói, đọc đáp án) mới có tiếng.
let noiUnlocked = false;
function noiUnlock() {
    if (noiUnlocked) return; noiUnlocked = true;
    try { noiAu.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='; const p = noiAu.play(); p && p.catch && p.catch(() => { noiUnlocked = false; }); } catch (e) { noiUnlocked = false; }
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { }
}
// Đoạn thu âm (giọng nam/nữ của Video tình huống) của câu AI hoặc câu mẫu; null nếu tình huống này không có file thu
function noiClip(S, T, who, j) {
    if (S.rec) return { file: 'audio/noi/' + S.id + '-' + S.turns.indexOf(T) + (who === 'ai' ? 'a' : 'b' + (j > 0 ? j : 0)) + '.mp3', st: 0, en: null };   // 6 tình huống thường gặp: mỗi câu một file (audio/noi), giọng nữ/nam xen kẽ
    const idx = who === 'ai' ? T.aiIdx : T.ansIdx, v = S.tv && typeof RM_TALKVID === 'object' ? RM_TALKVID[S.tv] : null, seg = v && idx != null ? v.t[idx] : null;
    return seg ? { file: v.audio, st: seg[0], en: seg[1] } : null;
}
const noiBlobUrl = {};
function noiBlob(file) {
    if (!noiBlobs[file]) noiBlobs[file] = fetch(audioUrl(file)).then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(b => (noiBlobUrl[file] = URL.createObjectURL(b))).catch(e => { delete noiBlobs[file]; throw e; });
    return noiBlobs[file];
}
// Tải sẵn file thu để lần phát sau nằm ngay trong lần chạm của người dùng (iPad chặn phát nếu phải chờ tải)
function noiPreload(S, T) {
    try {
        if (S.rec) S.turns.forEach(t => { noiBlob(noiClip(S, t, 'ai').file).catch(() => { }); t.ans.forEach((a, j) => noiBlob(noiClip(S, t, 'ans', j).file).catch(() => { })); });
        else { const c = noiClip(S, T, 'ai'); if (c) noiBlob(c.file).catch(() => { }); }
    } catch (e) { }
}
function noiPlayClip(c, done) {
    const my = noiTok;
    const end = () => { if (my !== noiTok) return; clearInterval(noiTimer); noiSpeaking = false; const d = done; done = null; noiRefresh(); d && d(); };
    // không rơi về giọng đọc của máy (Eddy…): báo lỗi và để người học bấm 🔊 Nghe lại
    const fail = () => { if (my !== noiTok) return; clearInterval(noiTimer); noiMsg = 'Chưa phát được giọng AI. Bấm 🔊 Nghe lại (kiểm tra âm lượng và gạt tắt chế độ im lặng).'; end(); };
    const start = u => {
        if (my !== noiTok) return;
        const a = noiAu, go = () => {
            if (my !== noiTok) return;
            try { a.currentTime = Math.max(0, c.st - 0.12); } catch (e) { }
            a.playbackRate = pref.rate; a.onended = end;
            a.play().then(() => { clearInterval(noiTimer); noiTimer = setInterval(() => { if (my !== noiTok) return clearInterval(noiTimer); if (c.en != null && a.currentTime >= c.en + 0.25) { a.pause(); end(); } }, 40); }).catch(fail);
        };
        if (a.src !== u) { a.src = u; a.addEventListener('loadedmetadata', go, { once: true }); a.load(); } else go();
    };
    noiSpeaking = true; noiRefresh();
    if (noiBlobUrl[c.file]) start(noiBlobUrl[c.file]); else noiBlob(c.file).then(start).catch(fail);
}
/* ---------- Thu âm thật, tự chấm: không phụ thuộc nhận dạng giọng nói (iPad hay không bật được) ---------- */
let noiMR = null, noiRecording = false;
async function noiRecStart() {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) { noiMsg = 'Trình duyệt này chưa hỗ trợ thu âm. Bạn bấm "Bỏ qua" hoặc gõ câu trả lời ở ô bên dưới.'; noiRefresh(); return; }
    noiStop(); try { stopAudio(); } catch (e) { }
    if (noiS && noiS.phase === 'ai') noiS.phase = 'ready';   // đang nghe AI nói mà bấm thu âm: coi như đã tới lượt bạn
    try {
        const st = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mt = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) || '';
        const mr = new MediaRecorder(st, mt ? { mimeType: mt } : {}), ch = []; noiMR = mr;
        mr.ondataavailable = e => { if (e.data && e.data.size) ch.push(e.data); };
        mr.onstop = () => {
            st.getTracks().forEach(t => t.stop()); noiRecording = false; if (noiMR === mr) noiMR = null;
            if (noiS && ch.length && noiS.phase === 'ready') { if (noiS.mine) URL.revokeObjectURL(noiS.mine); noiS.mine = URL.createObjectURL(new Blob(ch, { type: mr.mimeType || mt || 'audio/mp4' })); noiS.phase = 'self'; }
            noiRefresh();
        };
        mr.start(); noiRecording = true; noiMsg = ''; noiRefresh();
    } catch (e) {
        noiMsg = e && e.name === 'NotAllowedError' ? 'Chưa được cấp quyền micro. Trên iPad: Cài đặt → Safari → Micrô → chọn Hỏi hoặc Cho phép, rồi tải lại trang.' : 'Không bật được micro (' + ((e && e.name) || 'lỗi') + ').';
        noiRefresh();
    }
}
function noiRecStop() { try { if (noiMR && noiMR.state !== 'inactive') noiMR.stop(); } catch (e) { } }
function noiStop() {
    noiSRT.forEach(t => clearTimeout(t)); noiSRT = [];
    if (noiMR) { const m = noiMR; noiMR = null; noiRecording = false; m.onstop = () => { try { m.stream.getTracks().forEach(t => t.stop()); } catch (e) { } }; try { if (m.state !== 'inactive') m.stop(); } catch (e) { } }
    try { if (noiRec) { noiRec.onresult = noiRec.onerror = noiRec.onend = null; noiRec.abort(); } } catch (e) { }
    noiRec = null; noiListening = false;
    clearInterval(noiTimer); try { noiAu.onended = null; noiAu.pause(); } catch (e) { }
    noiTok++; try { speechSynthesis.cancel(); } catch (e) { } noiSpeaking = false;
}
function noiSay(text, done, vo, clip) {
    noiStop(); try { stopAudio(); } catch (e) { }
    if (clip) return noiPlayClip(clip, done);
    noiTTS(text, done, vo);
}
function noiTTS(text, done, vo) {
    if (!('speechSynthesis' in window)) { noiMsg = 'Trình duyệt này không đọc được thành tiếng — bạn đọc câu ở trên rồi trả lời nhé.'; done && done(); return; }
    const u = new SpeechSynthesisUtterance(kanaJa(text)), v = vo || noiVoice();
    u.lang = v ? v.lang : 'ja-JP'; if (v) u.voice = v;
    u.rate = pref.rate === 1 ? 0.95 : 0.75;
    if (!v) { let n = 0; try { n = speechSynthesis.getVoices().length; } catch (e) { } if (n) { noiMsg = 'Máy chưa có giọng đọc tiếng Nhật nên không phát được. Bạn đọc câu ở trên rồi trả lời nhé.'; done && done(); return; } }
    const my = noiTok, fin = () => { if (my !== noiTok) return; noiSpeaking = false; const d = done; done = null; noiRefresh(); d && d(); };
    u.onend = u.onerror = fin; noiSpeaking = true; speechSynthesis.speak(u); noiRefresh();
}
// Nghe 1 câu: onFinal(danh sách các cách nhận dạng, tốt nhất trước) khi xong; onInterim(text) khi đang nói.
// Safari trên iPad tự dừng ngay ở chỗ ngắt giọng đầu tiên và lần bật thứ hai hay kết thúc mà không có chữ nào, nên:
// nghe liên tục, ghép mọi đoạn, tự dừng sau 2 giây im lặng; nhả phiên âm thanh đang phát; nếu phiên kết thúc tức thì mà không có kết quả thì bật lại một lần.
let noiSRT = [], noiSRCont = true;   // noiSRCont: dùng chế độ nghe liên tục (đổi sang một lần nếu máy không chạy)
function noiListen(onFinal, onInterim) {
    if (!NOI_SR) { noiMsg = 'Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy dùng Chrome / Edge / Safari, hoặc gõ câu trả lời vào ô bên dưới.'; noiRefresh(); return; }
    noiStop();
    try { noiAu.pause(); noiAu.removeAttribute('src'); noiAu.load(); } catch (e) { }   // nhả phiên phát âm thanh để micro dùng được
    const t0 = Date.now(); let tries = 0, lastErr = '';
    const errTxt = { 'not-allowed': 'Chưa được cấp quyền micro. Trên iPad: Cài đặt → Safari → Micrô → Hỏi/Cho phép, rồi tải lại trang.', 'service-not-allowed': 'Trình duyệt không cho dùng nhận dạng giọng nói. Trên iPad hãy bật Cài đặt → Siri (Nghe Siri) hoặc Đọc chính tả ở Cài đặt → Cài đặt chung → Bàn phím.', 'no-speech': 'Không nghe thấy tiếng nào.', 'audio-capture': 'Không tìm thấy micro.', 'network': 'Nhận dạng giọng nói cần có mạng.' };
    const begin = () => {
        const r = new NOI_SR(); noiRec = r;
        r.lang = 'ja-JP'; r.interimResults = true; r.continuous = noiSRCont; r.maxAlternatives = 5;
        let cur = '', single = [], errored = false, sil = 0, wd = 0;
        // iPad đôi khi không gọi onend sau stop(): sau 1,5 giây tự kết thúc để không kẹt ở "đang nghe"
        // Nếu onend không tới: hủy hẳn phiên cũ (abort) trước khi coi như kết thúc, nếu không phiên cũ vẫn giữ micro và lần "Bấm để nói" sau không nhận được tiếng
        const finish = () => { clearTimeout(sil); try { r.stop(); } catch (e) { } const hd = setTimeout(() => { if (noiRec === r) { const f = r.onend; try { r.onresult = r.onerror = null; r.onend = null; r.abort(); } catch (e) { } try { f && f(); } catch (e) { } } }, 1500); noiSRT.push(hd); };
        const bump = () => { clearTimeout(sil); sil = setTimeout(finish, 2000); noiSRT.push(sil); };
        r.onresult = e => {
            const parts = []; for (let i = 0; i < e.results.length; i++) parts.push(e.results[i][0].transcript);
            cur = parts.join(''); single = [];
            if (e.results.length === 1) for (let k = 0; k < e.results[0].length; k++) single.push(e.results[0][k].transcript);
            onInterim && onInterim(cur); bump();
        };
        r.onerror = e => {
            if (e.error === 'aborted') return;
            lastErr = e.error; errored = e.error !== 'no-speech';
            noiMsg = (errTxt[e.error] || ('Lỗi nhận dạng giọng nói: ' + e.error)) + ' Bạn có thể bấm "🎙️ Thu âm & tự chấm" để luyện không cần nhận dạng.';
        };
        r.onend = () => {
            clearTimeout(sil); clearTimeout(wd); if (noiRec !== r) return; noiRec = null; noiListening = false;
            try { r.onresult = r.onerror = null; r.abort(); } catch (e) { }   // nhả hẳn micro trước lần nghe tiếp theo
            if (cur) { const alts = [cur].concat(single.filter(x => x !== cur)); noiMsg = ''; onFinal(alts); return; }
            noiSRCont = !noiSRCont;   // không ra chữ: lần sau thử chế độ còn lại
            if (!errored && tries < 1 && Date.now() - t0 < 3000) { tries++; setTimeout(() => { if (!noiRec && !noiListening) { try { begin(); noiListening = true; noiRefresh(); } catch (e) { noiRefresh(); } } }, 350); return; }
            if (!noiMsg) noiMsg = 'Chưa nhận được giọng nói (' + (lastErr || 'phiên kết thúc không có chữ') + ', ' + Math.round((Date.now() - t0) / 100) / 10 + 's). Bạn thử lại, hoặc bấm "🎙️ Thu âm & tự chấm" để luyện không cần nhận dạng.';
            noiRefresh();
        };
        wd = setTimeout(() => { if (noiRec === r) finish(); }, noiSRCont ? 8000 : 6000); noiSRT.push(wd);   // quá lâu không ra chữ thì dừng
        try { r.start(); } catch (e) { noiRec = null; noiListening = false; noiMsg = 'Không bật được micro, thử lại sau vài giây.'; noiRefresh(); }
    };
    noiMsg = ''; noiListening = true; noiRefresh();
    setTimeout(() => { if (noiListening && !noiRec) begin(); }, 500);   // chờ micro/phiên âm thanh của lần trước được nhả hẳn
}

/* ---------- Chấm câu (chế độ nhập vai) ---------- */
const noiNorm = s => toHira(String(s).normalize('NFKC').replace(/[\s、。，．,.!?！？「」『』…・〜~"'()（）]/g, '').toLowerCase()).replace(/[0-9]/g, d => '〇一二三四五六七八九'[d]);
function noiSim(a, b) {   // 2·LCS / (|a|+|b|), 0..1
    a = [...a]; b = [...b]; if (!a.length || !b.length) return 0;
    let prev = new Array(b.length + 1).fill(0);
    for (let i = 1; i <= a.length; i++) { const cur = [0]; for (let j = 1; j <= b.length; j++) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]); prev = cur; }
    return 2 * prev[b.length] / (a.length + b.length);
}
// Với mỗi cách nhận dạng × mỗi đáp án (dạng có kanji và dạng kana) lấy điểm cao nhất
/* Nhận dạng giọng nói trả về chữ Hán (私…) còn câu mẫu có thể viết kana (わたし…): đổi chữ Hán sang cách đọc trước khi so, để không bị trừ điểm oan.
   Từ điển kanji → cách đọc lấy từ chính dữ liệu của trang (mọi chỗ ghi dạng 漢字（かんじ）), chọn cách đọc gặp nhiều nhất. */
let noiDict = null;
function noiKanaDict() {
    if (noiDict) return noiDict;
    const cnt = {}, seed = { '私': 'わたし', '今日': 'きょう', '明日': 'あした', '昨日': 'きのう', '何': 'なん', '日本': 'にほん', '日本語': 'にほんご', '学生': 'がくせい', '会社員': 'かいしゃいん', '先生': 'せんせい', '友達': 'ともだち', '名前': 'なまえ', '大好': 'だいす', '好': 'す', '時': 'じ', '分': 'ふん', '人': 'じん' };
    Object.keys(seed).forEach(k => { cnt[k] = { [seed[k]]: 0.5 }; });
    const src = [typeof LESSONS !== 'undefined' && LESSONS, typeof RM_KAIWA_TEXT !== 'undefined' && RM_KAIWA_TEXT, typeof NOI_SCENES !== 'undefined' && NOI_SCENES, typeof GRAMMAR !== 'undefined' && GRAMMAR, typeof RM_LESSONS !== 'undefined' && RM_LESSONS, typeof TV_LESSONS !== 'undefined' && TV_LESSONS, typeof SD_GROUPS !== 'undefined' && SD_GROUPS].filter(Boolean);
    let txt = ''; try { txt = src.map(x => JSON.stringify(x)).join(' '); } catch (e) { }
    const re = /([一-鿿々〆ヶ]+)([぀-ゟ]*)（([぀-ヿー・]+)）/g; let m;
    while ((m = re.exec(txt))) {
        const k = m[1], tail = m[2], r = m[3];
        const rd = !tail ? r : (r.endsWith(tail) && r.length > tail.length ? r.slice(0, -tail.length) : null); if (!rd) continue;
        (cnt[k] = cnt[k] || {})[rd] = ((cnt[k] || {})[rd] || 0) + 1;
    }
    noiDict = {}; Object.keys(cnt).forEach(k => { noiDict[k] = Object.entries(cnt[k]).sort((a, b) => b[1] - a[1])[0][0]; });
    return noiDict;
}
function noiKana(text) {
    const D = noiKanaDict();
    return String(text).replace(/[一-鿿々〆ヶ]+/g, run => {
        let out = '', i = 0;
        while (i < run.length) { let hit = null; for (let n = Math.min(6, run.length - i); n >= 1; n--) { const k = run.substr(i, n); if (D[k]) { hit = [k, D[k]]; break; } } if (hit) { out += hit[1]; i += hit[0].length; } else { out += run[i]; i++; } }
        return out;
    });
}
function noiScore(alts, turn) {
    let best = { s: 0, said: alts[0] || '', ref: plainJa(turn.ans[0]), ans: turn.ans[0] };
    best.raw = best.said;
    alts.forEach(raw => [raw, noiKana(raw)].forEach(said => turn.ans.forEach(an => [plainJa(an), kanaJa(an)].forEach(ref => {
        const s = noiSim(noiNorm(said), noiNorm(ref)); if (s > best.s) best = { s, said, raw, ref, ans: an };
    }))));
    const n = noiNorm(best.said).length;
    let verdict = best.s >= .85 ? 'ok' : best.s >= .6 ? 'near' : 'no';
    if (turn.free && verdict === 'no' && n >= 4 && best.s >= .3) verdict = 'near';   // câu tuỳ mỗi người: chỉ cần nói thành câu
    if (turn.free && verdict === 'near' && best.s >= .5) verdict = 'ok';
    return Object.assign(best, { verdict, pct: Math.round(best.s * 100) });
}
const noiDiff = (said, ref) => diffTokens([...String(said).normalize('NFKC').replace(/[\s、。，．,.!?！？]/g, '')], [...String(ref).replace(/[\s、。，．,.!?！？]/g, '')], (x, y) => toHira(x) === toHira(y), '');
const noiVerdictTxt = { ok: ['🎉', 'Rất tốt!'], near: ['👍', 'Gần đúng rồi'], no: ['🔁', 'Chưa khớp — thử lại nhé'] };

/* ---------- Giao diện chung ---------- */
const noiRuby = s => '<span class="jp" lang="ja">' + rubyHtml(s) + '</span>';
function noiHead() {   // dùng trong tab Lộ trình N5: tiêu đề đã có ở đầu khung nên chỉ cần mô tả và nút chọn chế độ
    const sc = !!NOI_SR;
    return '<section class="card noi-top"><div>' +
        '<p class="hint">Không có bạn để nói cùng? Hãy nói chuyện với AI: nó nói trước, bạn thu âm trả lời, rồi nhận phản hồi ngay.</p></div>' +
        (NOI_CHAT_ON ? '<div class="chips">' + [['scene', '🎭 Nhập vai theo tình huống'], ['chat', '💬 Trò chuyện tự do với Claude']].map(m => '<button type="button" class="chip" data-noi="mode:' + m[0] + '" aria-pressed="' + (noiCfg.mode === m[0]) + '">' + m[1] + '</button>').join('') + '</div>' : '') +
        (sc ? '' : '<p class="noi-warn">⚠️ Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Bạn vẫn luyện được bằng cách gõ câu trả lời; để thu âm hãy mở bằng Chrome, Edge hoặc Safari.</p>') + '</section>';
}
const noiRate = () => '<span class="chips">' + [[0.75, 'Chậm'], [1, 'Bình thường']].map(r => '<button type="button" class="chip" data-rate="' + r[0] + '" aria-pressed="' + (pref.rate === r[0]) + '">' + r[1] + '</button>').join('')+ '</span>';
const noiActive = () => route === 'noi';
function noiBody() {
    if (typeof NOI_SCENES === 'undefined') return '<section class="card"><p>Đang tải dữ liệu…</p></section>';
    return '<div class="noi">' + noiHead() + (noiCfg.mode === 'chat' ? noiChatHtml() : noiS ? noiSceneHtml() : noiListHtml()) + '</div>';
}
function renderNoiPage() {   // trang riêng #noi: tình huống của mọi cấp
    const v = $('view'); if (!v) return;
    v.innerHTML = '<div class="sec-h"><h2>Luyện nói với AI <span class="jp" lang="ja">会話練習</span></h2><span class="hint">Thu âm · nhận phản hồi ngay</span></div>' + noiBody();
}
function renderNoi() {   // vẽ lại cả Lộ trình N5 (tab Luyện nói nằm trong đó), giữ nguyên bản nháp đang gõ
    const d = $('noiTxt'); if (d) noiDraft = d.value;
    renderNoiPage();
    const t2 = $('noiTxt'); if (t2) t2.value = noiDraft;
}
// Vẽ lại không làm mất bản nháp đang gõ
function noiRefresh() { if (noiActive()) renderNoi(); }
function noiScrollEnd() { const b = document.querySelectorAll('.noi-b'); if (b.length) b[b.length - 1].scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }

/* ---------- Chế độ 1: nhập vai ---------- */
function noiListHtml() {
    const best = load('hvn.noi.best', {}), all = noiAll();
    all.filter(x => x.rec).forEach(x => noiBlob(noiClip(x, x.turns[0], 'ai').file).catch(() => { }));   // tải sẵn câu mở đầu để phát ngay khi bấm vào tình huống
    const card = (s, i) => '<button type="button" class="noi-sc" data-noi="open:' + i + '"><span class="noi-ico" aria-hidden="true">' + s.ico + '</span><b>' + esc(s.vi) + '</b>' + (s.ja ? '<span class="jp" lang="ja">' + rubyHtml(s.ja) + '</span>' : '') + '<span class="hint">' + esc(s.intro) + '</span>' + (s.gram ? '<span class="noi-best">' + esc(s.gram) + '</span>' : '') +
        '<span class="hint">' + s.turns.length + ' lượt</span>' + (best[s.id] != null ? '<span class="noi-best">Điểm tốt nhất: ' + best[s.id] + '%</span>' : '') + '</button>';
    const sec = (title, sub, f) => { const l = all.map((s, i) => [s, i]).filter(x => f(x[0])); return l.length ? '<section class="card"><h3 class="card-h">' + title + '</h3><p class="hint">' + sub + '</p><div class="noi-grid">' + l.map(x => card(x[0], x[1])).join('') + '</div></section>' : ''; };
    const lvs = NOI_LEVELS().filter(x => x[2].length), show = noiShow;
    const chips = '<div class="chips noi-lv" role="group" aria-label="Chọn cấp">' + [['all', 'Tất cả']].concat(lvs.map(x => [String(x[0]), x[1]])).map(c => '<button type="button" class="chip" data-noi="lv:' + c[0] + '" aria-pressed="' + (show === c[0]) + '">' + c[1] + '</button>').join('') + '</div>';
    return chips + lvs.filter(x => show === 'all' || show === String(x[0])).map(([lv, nm]) =>
        sec(nm + ' · Tình huống thường gặp', lv === 5 ? 'Hội thoại ngắn ở trình độ N5. Nghe AI nói, rồi bạn trả lời bằng giọng của mình.' : 'Mỗi tình huống gắn với mẫu ngữ pháp của cấp ' + nm + ' (ghi dưới tên tình huống). Câu của AI và đáp án mẫu được đọc bằng giọng tiếng Nhật của máy.', s => !s.grp && s.lvl === lv) +
        sec(nm + ' · Theo 25 trạm Lộ trình ' + nm, lv === 5 ? 'Mỗi trạm là bài hội thoại của đúng trạm đó: AI nói vai thứ nhất, bạn nói vai thứ hai. Học xong trạm nào thì luyện nói trạm đó.' : 'Mỗi trạm (bài ' + (lv === 4 ? '26–50' : '') + ') là một hội thoại ngắn dùng đúng ngữ pháp và từ vựng của trạm đó. Học xong trạm nào thì luyện nói trạm đó.', s => s.grp === 'tram' && s.lvl === lv)).join('');
}
function noiSceneHtml() {
    const S = noiAll()[noiS.i], T = S.turns[noiS.turn], s = noiS;
    let h = '<section class="card"><div class="row"><button type="button" class="btn sm" data-noi="list">← Các tình huống</button><b>' + S.ico + ' ' + esc(S.vi) + '</b><span class="hint">Lượt ' + Math.min(s.turn + 1, S.turns.length) + '/' + S.turns.length + '</span><span class="r">' + noiRate() + '</span></div>' +
        '<p class="hint">' + esc(S.intro) + ' Bạn là <b>' + esc(plainJa(S.you).replace(/（.*?）/g, '')) + '</b>, AI là <b>' + esc(S.ai.replace(/（.*?）/g, '')) + '</b>.</p><div class="noi-log" aria-live="polite">';
    s.log.forEach(m => {
        if (m.who === 'ai') h += '<div class="noi-b ai"><div class="noi-who">' + esc(S.ai.replace(/（.*?）/g, '')) + '</div>' + noiRuby(m.ja) + '<div class="noi-vi">' + esc(m.vi) + '</div></div>';
        else h += '<div class="noi-b me ' + m.verdict + '"><div class="noi-who">Bạn · ' + m.pct + '%</div><span class="jp" lang="ja">' + esc(m.said) + '</span></div>';
    });
    h += '</div>';
    if (s.phase === 'done') return h + noiDoneHtml(S) + '</section>';
    const last = s.log[s.log.length - 1], r = last && last.who === 'me' && s.phase === 'result' ? last : null;
    if (r && r.self) {
        h += '<div class="noi-fb ' + r.verdict + '"><b>' + (r.pct >= 100 ? '🎉 Bạn tự chấm: nói đúng' : '👍 Bạn tự chấm: gần đúng') + '</b><p class="noi-line"><span class="lbl">Bạn nói</span> <audio controls src="' + r.mine + '"></audio></p>' +
            '<p class="noi-line"><span class="lbl">Câu mẫu</span> ' + noiRuby(r.ans) + ' <button type="button" class="btn sm" data-noi="sayans:main">🔊 Nghe đáp án</button></p><p class="noi-vi">' + esc(T.vi) + '</p>' +
            '<label class="noi-ck"><input type="checkbox" data-noi-set="autoAns"' + (noiCfg.autoAns ? ' checked' : '') + '> Tự đọc đáp án sau khi chấm</label></div>';
    } else if (r) {
        const vt = noiVerdictTxt[r.verdict];
        h += '<div class="noi-fb ' + r.verdict + '"><b>' + vt[0] + ' ' + vt[1] + ' · ' + r.pct + '%</b>' +
            '<p class="noi-line"><span class="lbl">Bạn nói</span> <span class="jp mine" lang="ja">' + noiDiff(r.cmp || r.said, r.ref) + '</span></p>' +
            '<p class="noi-line"><span class="lbl">Câu mẫu</span> ' + noiRuby(r.ans) + ' <button type="button" class="btn sm" data-noi="sayans:main">🔊 Nghe đáp án</button></p><p class="noi-vi">' + esc(T.vi) + '</p>' +
            (T.ans.length > 1 ? '<details class="noi-more"><summary>Các cách nói khác</summary>' + T.ans.filter(a => a !== r.ans).map(a => '<div>' + noiRuby(a) + ' <button type="button" class="noi-spk" data-noi="sayans:' + T.ans.indexOf(a) + '" aria-label="Nghe">🔊</button></div>').join('') + '</details>' : '') +
            '<label class="noi-ck"><input type="checkbox" data-noi-set="autoAns"' + (noiCfg.autoAns ? ' checked' : '') + '> Tự đọc đáp án sau khi chấm</label><p class="hint">Chữ <del>đỏ</del> là phần bạn nói thừa/sai, chữ <ins>xanh</ins> là phần còn thiếu.</p></div>';
    }
    if (s.phase === 'self') {
        h += '<div class="noi-fb"><b>🎧 Nghe lại giọng của bạn rồi tự chấm</b><p class="noi-line"><span class="lbl">Bạn nói</span> <audio controls src="' + s.mine + '"></audio></p>' +
            '<p class="noi-line"><span class="lbl">Câu mẫu</span> ' + noiRuby(T.ans[0]) + ' <button type="button" class="btn sm" data-noi="sayans:0">🔊 Nghe đáp án</button></p><p class="noi-vi">' + esc(T.vi) + '</p></div>';
    }
    h += '<div class="noi-ctl">';
    if (s.phase === 'self') {
        h += '<button type="button" class="btn pri" data-noi="selfgrade:100">✅ Tôi nói đúng</button><button type="button" class="btn" data-noi="selfgrade:70">👍 Gần đúng</button><button type="button" class="btn" data-noi="selfredo">🔁 Thu lại</button>';
    } else if (s.phase === 'result') {
        h += '<button type="button" class="btn pri" data-noi="next">' + (s.turn + 1 >= S.turns.length ? 'Xem kết quả →' : 'Câu tiếp theo →') + '</button>' +
            '<button type="button" class="btn" data-noi="retry">🎤 Nói lại</button>' + (r && r.verdict !== 'ok' ? '<button type="button" class="btn sm" data-noi="accept" title="Dùng khi bạn nói đúng nhưng máy nghe sai">Tôi nói đúng, tính là đạt</button>' : '');
    } else {
        if (noiRecording) h += '<button type="button" class="noi-mic on" data-noi="recstop">⏹ Đang thu âm… bấm để dừng</button>';
        else {
            if (NOI_SR) h += '<button type="button" class="noi-mic' + (noiListening ? ' on' : '') + '" data-noi="mic">' + (noiListening ? '⏹ Đang nghe… bấm để dừng' : s.phase === 'ai' ? '🎤 Bấm để nói (AI đang nói…)' : '🎤 Bấm để nói') + '</button>';
            h += '<button type="button" class="' + (NOI_SR ? 'btn' : 'noi-mic') + '" data-noi="rec">🎙️ Thu âm &amp; tự chấm</button>' +
                '<button type="button" class="btn sm" data-noi="replay"' + (noiSpeaking ? ' disabled' : '') + '>🔊 Nghe lại</button><button type="button" class="btn sm" data-noi="hint">💡 Gợi ý</button><button type="button" class="btn sm" data-noi="skip">Bỏ qua</button>';
        }
    }
    h += '</div>';
    if (noiListening) h += '<p class="hint" id="noiInterim">Hãy nói câu trả lời… (nói xong thì đợi 2 giây, hoặc bấm ⏹)</p>';
    if (s.shown && s.phase !== 'result') h += '<p class="noi-hint">💡 ' + esc(T.hint) + '<br><span class="hint">' + esc(T.vi) + '</span></p>';
    if (noiMsg) h += '<p class="noi-warn">' + esc(noiMsg) + '</p>';
    if (s.phase !== 'result' && s.phase !== 'self') h += noiTypeForm('Hoặc gõ câu trả lời (tiếng Nhật)…');
    return h + '</section>';
}
const noiTypeForm = ph => '<form class="noi-form" data-noi-form="1"><input id="noiTxt" type="text" lang="ja" autocomplete="off" placeholder="' + esc(ph) + '"><button type="submit" class="btn">Gửi</button></form>';
function noiDoneHtml(S) {
    const sc = noiS.scores, avg = Math.round(sc.reduce((a, b) => a + b, 0) / Math.max(1, sc.length));
    const best = load('hvn.noi.best', {}); if (!(best[S.id] >= avg)) { best[S.id] = avg; save('hvn.noi.best', best); }
    return '<div class="noi-fb ' + (avg >= 85 ? 'ok' : avg >= 60 ? 'near' : 'no') + '"><b>' + (avg >= 85 ? '🏆 Xuất sắc!' : avg >= 60 ? '👏 Khá tốt!' : '💪 Cố gắng thêm nhé!') + ' · Điểm trung bình ' + avg + '%</b>' +
        '<ol class="noi-sum">' + S.turns.map((T, k) => '<li><span class="jp" lang="ja">' + rubyHtml(T.ans[0]) + '</span> <b>' + (sc[k] == null ? '—' : sc[k] + '%') + '</b></li>').join('') + '</ol></div>' +
        '<div class="noi-ctl"><button type="button" class="btn pri" data-noi="again">🔁 Luyện lại tình huống này</button><button type="button" class="btn" data-noi="list">Chọn tình huống khác</button></div>';
}
function noiOpen(i) { noiStop(); noiMsg = ''; noiDraft = ''; noiS = { i, turn: 0, phase: 'ai', log: [], scores: [], shown: false }; noiPreload(noiAll()[i], noiAll()[i].turns[0]); noiAsk(); }
function noiAsk() {   // AI nói lượt hiện tại
    const S = noiAll()[noiS.i], T = S.turns[noiS.turn];
    noiS.log.push({ who: 'ai', ja: T.ai, vi: T.aiVi }); noiS.phase = 'ai'; noiS.shown = false; noiMsg = ''; renderNoi(); noiScrollEnd();
    noiSay(T.ai, () => { if (noiS && noiS.phase === 'ai') { noiS.phase = 'ready'; noiRefresh(); } }, null, noiClip(S, T, 'ai'));
}
function noiEval(alts) {
    const S = noiAll()[noiS.i], T = S.turns[noiS.turn], r = noiScore(alts.filter(Boolean).length ? alts : [''], T);
    noiS.log.push({ who: 'me', said: r.raw || r.said, cmp: r.said, ref: r.ref, ans: r.ans, pct: r.pct, verdict: r.verdict });
    noiS.phase = 'result'; noiS.cur = r.pct; noiDraft = ''; renderNoi(); noiScrollEnd();
    if (noiCfg.autoAns) noiSay(r.ans, null, null, noiClip(S, T, 'ans', T.ans.indexOf(r.ans)));
}
function noiNextTurn() {
    const S = noiAll()[noiS.i]; noiS.scores[noiS.turn] = noiS.cur == null ? 0 : noiS.cur; noiS.cur = null; noiS.turn++;
    if (noiS.turn >= S.turns.length) { noiStop(); noiS.phase = 'done'; renderNoi(); window.scrollTo(0, 0); return; }
    noiAsk();
}

/* ---------- Chế độ 2: trò chuyện tự do với Claude ---------- */
function noiSystem() {
    const topic = NOI_TOPICS[noiCfg.topic] || NOI_TOPICS[0];
    return 'You are a warm, patient Japanese conversation partner for a Vietnamese learner at JLPT ' + noiCfg.lvl + ' level. Scenario: ' + (noiCfg.topic ? 'role-play "' + topic + '" (you play the other person, e.g. the shop staff, waiter, friend or interviewer)' : 'free everyday chat') + '.\n' +
        'Rules:\n- Reply in very simple Japanese using only ' + noiCfg.lvl + ' grammar and vocabulary, 1-2 short sentences, and almost always end with a question so the conversation keeps going.\n' +
        '- Write every kanji word followed immediately by its reading in full-width parentheses, e.g. 学生（がくせい）, 食（た）べます, 今日（きょう）. Do not add readings to words already in kana.\n' +
        '- The learner\'s messages come from speech recognition or typing: ignore punctuation, spaces, and kanji-vs-kana choice, and do not blame likely recognition glitches. Only correct real grammar mistakes, wrong word choice, or unnatural phrasing.\n' +
        '- Output ONLY one JSON object, no markdown, with keys: "reply" (your Japanese reply), "vi" (Vietnamese translation of the reply), "fix" (a natural corrected version of the learner\'s last sentence in the same furigana format, or "" if it was already fine), "note" (one or two short Vietnamese sentences explaining the correction, or a brief praise/tip; "" if nothing to say).\n' +
        '- If the learner writes in Vietnamese, answer their question briefly in "note", and keep "reply" in Japanese.\n- The first user message "[START]" means: greet the learner and ask the first question; "fix" and "note" are "".';
}
function noiChatHtml() {
    const c = noiC, set = '<details class="noi-set"' + (noiCfg.key ? '' : ' open') + '><summary>⚙️ Cài đặt' + (noiCfg.key ? '' : ' — cần dán API key để bắt đầu') + '</summary>' +
        '<label class="noi-f"><span>API key của Anthropic</span><input type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" value="' + esc(noiCfg.key) + '" data-noi-set="key"></label>' +
        '<p class="hint">Key chỉ lưu trong trình duyệt này (localStorage) và chỉ gửi tới api.anthropic.com. Đừng nhập key trên máy dùng chung, và nên đặt hạn mức chi tiêu thấp ở console.anthropic.com. Lấy key tại console.anthropic.com → API Keys. Mỗi lượt trò chuyện tốn rất ít (Haiku: chưa tới 1 xu).</p>' +
        '<div class="noi-sets"><label class="noi-f"><span>Mô hình</span><select data-noi-set="model">' + NOI_MODELS.map(m => '<option value="' + m[0] + '"' + (noiCfg.model === m[0] ? ' selected' : '') + '>' + m[1] + '</option>').join('') + '</select></label>' +
        '<label class="noi-f"><span>Trình độ</span><select data-noi-set="lvl">' + ['N5', 'N4'].map(v => '<option' + (noiCfg.lvl === v ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></label>' +
        '<label class="noi-f"><span>Chủ đề</span><select data-noi-set="topic">' + NOI_TOPICS.map((v, i) => '<option value="' + i + '"' + (noiCfg.topic === i ? ' selected' : '') + '>' + esc(v) + '</option>').join('') + '</select></label></div>' +
        '<div class="row"><label class="noi-ck"><input type="checkbox" data-noi-set="vi"' + (noiCfg.vi ? ' checked' : '') + '> Hiện bản dịch tiếng Việt</label><label class="noi-ck"><input type="checkbox" data-noi-set="auto"' + (noiCfg.auto ? ' checked' : '') + '> Tự đọc câu trả lời của AI</label>' +
        (noiCfg.key ? '<button type="button" class="btn sm" data-noi="delkey">Xóa key</button>' : '') + '</div></details>';
    if (!noiCfg.key) return '<section class="card">' + set + '<p class="hint">Chưa có key thì bạn vẫn có thể luyện ở chế độ <b>Nhập vai theo tình huống</b> (miễn phí, không cần key).</p></section>';
    if (!c) return '<section class="card">' + set + '<div class="noi-ctl"><button type="button" class="btn pri" data-noi="chatstart">▶ Bắt đầu trò chuyện · ' + esc(NOI_TOPICS[noiCfg.topic]) + ' · ' + noiCfg.lvl + '</button></div></section>';
    let h = '<section class="card">' + set + '<div class="row"><b>💬 ' + esc(NOI_TOPICS[noiCfg.topic]) + ' · ' + noiCfg.lvl + '</b><span class="r">' + noiRate() + ' <button type="button" class="btn sm" data-noi="chatend">Kết thúc</button></span></div><div class="noi-log" aria-live="polite">';
    c.log.forEach((m, k) => {
        if (m.who === 'ai') h += '<div class="noi-b ai"><div class="noi-who">Claude <button type="button" class="noi-spk" data-noi="say:' + k + '" aria-label="Nghe lại">🔊</button></div>' + noiRuby(m.ja) + (noiCfg.vi && m.vi ? '<div class="noi-vi">' + esc(m.vi) + '</div>' : '') + '</div>';
        else {
            h += '<div class="noi-b me"><div class="noi-who">Bạn</div><span class="jp" lang="ja">' + esc(m.said) + '</span>';
            if (m.fix || m.note) h += '<div class="noi-fix">' + (m.fix ? '<div>✏️ Nói tự nhiên hơn: ' + noiRuby(m.fix) + '</div>' : '') + (m.note ? '<div class="noi-note">' + esc(m.note) + '</div>' : '') + '</div>';
            else if (m.checked) h += '<div class="noi-fix ok">✅ Tốt!</div>';
            h += '</div>';
        }
    });
    if (c.busy) h += '<div class="noi-b ai"><span class="noi-dots"><i></i><i></i><i></i></span></div>';
    h += '</div>';
    if (c.err) h += '<p class="noi-warn">' + esc(c.err) + (c.retry ? ' <button type="button" class="btn sm" data-noi="chatretry">Thử lại</button>' : '') + '</p>';
    if (noiMsg) h += '<p class="noi-warn">' + esc(noiMsg) + '</p>';
    h += '<div class="noi-ctl"><button type="button" class="noi-mic' + (noiListening ? ' on' : '') + '" data-noi="chatmic"' + (c.busy ? ' disabled' : '') + '>' + (noiListening ? '⏹ Đang nghe… bấm để dừng' : '🎤 Bấm để nói') + '</button></div>';
    if (noiListening) h += '<p class="hint" id="noiInterim">Hãy nói câu trả lời… (nói xong thì đợi 2 giây, hoặc bấm ⏹)</p>';
    return h + noiTypeForm('Hoặc gõ tiếng Nhật (hay tiếng Việt nếu cần hỏi)…') + '</section>';
}
function noiParse(txt) {
    const m = String(txt).match(/\{[\s\S]*\}/);
    try { const j = JSON.parse(m ? m[0] : txt); return { ja: String(j.reply || '').trim(), vi: String(j.vi || '').trim(), fix: String(j.fix || '').trim(), note: String(j.note || '').trim() }; }
    catch (e) { return { ja: String(txt).trim(), vi: '', fix: '', note: '' }; }
}
async function noiCall() {
    const c = noiC; c.busy = true; c.err = ''; c.retry = false; renderNoi(); noiScrollEnd();
    try {
        const r = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-api-key': noiCfg.key.trim(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
            body: JSON.stringify({ model: noiCfg.model, max_tokens: 800, system: noiSystem(), messages: c.msgs.slice(-24) }),
        });
        if (!r.ok) {
            let em = ''; try { em = (await r.json()).error.message; } catch (e) { }
            throw new Error(r.status === 401 ? 'API key không đúng hoặc đã bị thu hồi (401).' : r.status === 429 ? 'Đang gửi quá nhanh hoặc hết hạn mức (429). Đợi một chút rồi thử lại.' : r.status === 404 ? 'Mô hình "' + noiCfg.model + '" không dùng được với key này (404). Hãy chọn mô hình khác ở Cài đặt.' : 'Lỗi từ máy chủ (' + r.status + ')' + (em ? ': ' + em : ''));
        }
        const data = await r.json(), tx = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
        const p = noiParse(tx); c.msgs.push({ role: 'assistant', content: tx });
        const lastMe = c.log[c.log.length - 1];
        if (lastMe && lastMe.who === 'me') { lastMe.fix = p.fix; lastMe.note = p.note; lastMe.checked = !p.fix && !p.note; }
        c.log.push({ who: 'ai', ja: p.ja, vi: p.vi }); c.busy = false; renderNoi(); noiScrollEnd();
        if (noiCfg.auto && p.ja) noiSay(p.ja);
    } catch (e) {
        c.busy = false; c.retry = true;
        c.err = e instanceof TypeError ? 'Không kết nối được tới Anthropic (mất mạng, hoặc trình duyệt/tiện ích chặn yêu cầu).' : e.message;
        renderNoi();
    }
}
function noiChatSend(text) {
    text = String(text || '').trim(); if (!text || !noiC || noiC.busy) return;
    noiStop(); noiC.log.push({ who: 'me', said: text }); noiC.msgs.push({ role: 'user', content: text }); noiDraft = ''; noiCall();
}
function noiChatStart() {
    noiStop(); noiMsg = ''; noiDraft = ''; noiC = { log: [], msgs: [{ role: 'user', content: '[START]' }], busy: false, err: '' }; noiCall();
}

/* ---------- Sự kiện ---------- */
function noiSubmit(text) {
    text = String(text || '').trim(); if (!text) return;
    if (noiCfg.mode === 'chat') return noiChatSend(text);
    if (noiS && (noiS.phase === 'ready' || noiS.phase === 'ai')) { noiStop(); noiEval([text]); }
}
function noiMic() {
    if (noiListening && !noiRec) { noiStop(); noiListening = false; noiRefresh(); return; }   // bấm dừng trong lúc đang chờ bật micro
    if (noiListening) { const r0 = noiRec; try { r0 && r0.stop(); } catch (e) { } setTimeout(() => { if (noiRec === r0 && noiListening) { try { r0.onresult = r0.onerror = r0.onend = null; r0.abort(); } catch (e) { } noiRec = null; noiListening = false; noiMsg = 'Chưa nhận được giọng nói. Bạn thử lại, hoặc bấm "🎙️ Thu âm & tự chấm".'; noiRefresh(); } }, 1500); return; }
    const chat = noiCfg.mode === 'chat';
    if (!chat) { if (!noiS) return; if (noiS.phase === 'ai') { noiStop(); noiS.phase = 'ready'; } }
    noiListen(alts => { if (chat) noiChatSend(alts[0]); else noiEval(alts); }, txt => { const el = $('noiInterim'); if (el) el.textContent = '… ' + txt; });
}
document.addEventListener('click', e => {
    const b = e.target.closest('[data-noi]'); if (!b) return;
    noiUnlock();
    const [a, v] = b.dataset.noi.split(':');
    if (a === 'mode') { noiStop(); noiCfg.mode = v; noiSave(); noiMsg = ''; renderNoi(); }
    else if (a === 'lv') { noiShow = v; renderNoi(); }
    else if (a === 'open') noiOpen(+v);
    else if (a === 'list') { noiStop(); noiS = null; noiMsg = ''; renderNoi(); window.scrollTo(0, 0); }
    else if (a === 'again') noiOpen(noiS.i);
    else if (a === 'mic' || a === 'chatmic') noiMic();
    else if (a === 'replay') { const S = noiAll()[noiS.i], T = S.turns[noiS.turn]; noiSay(T.ai, null, null, noiClip(S, T, 'ai')); }
    else if (a === 'sayans') { const T = noiAll()[noiS.i].turns[noiS.turn], last = noiS.log[noiS.log.length - 1]; const t = v === 'main' ? (last && last.ans) : T.ans[+v]; if (t) noiSay(t, null, null, noiClip(noiAll()[noiS.i], T, 'ans', v === 'main' ? T.ans.indexOf(last && last.ans) : +v)); }
    else if (a === 'hint') { noiS.shown = !noiS.shown; renderNoi(); }
    else if (a === 'skip') { noiStop(); noiS.cur = 0; noiNextTurn(); }
    else if (a === 'rec') noiRecStart();
    else if (a === 'recstop') noiRecStop();
    else if (a === 'selfredo') { noiS.phase = 'ready'; noiMsg = ''; renderNoi(); }
    else if (a === 'selfgrade') {
        const T = noiAll()[noiS.i].turns[noiS.turn], pct = +v;
        noiS.log.push({ who: 'me', said: '🎙️ Bản thu âm của bạn', ref: '', ans: T.ans[0], pct, verdict: pct >= 100 ? 'ok' : 'near', self: true, mine: noiS.mine });
        noiS.phase = 'result'; noiS.cur = pct; renderNoi(); noiScrollEnd();
        if (noiCfg.autoAns) noiSay(T.ans[0], null, null, noiClip(noiAll()[noiS.i], T, 'ans', 0));
    }
    else if (a === 'retry') { const lm = noiS.log[noiS.log.length - 1]; noiStop(); noiS.phase = 'ready'; noiS.cur = null; noiMsg = (lm && lm.self) ? '' : 'Bấm 🎤 để nói lại.'; renderNoi(); }
    else if (a === 'next') noiNextTurn();
    else if (a === 'accept') { const last = noiS.log[noiS.log.length - 1]; if (last && last.who === 'me') { last.verdict = 'ok'; last.pct = 100; noiS.cur = 100; } renderNoi(); }
    else if (a === 'chatstart') noiChatStart();
    else if (a === 'chatend') { noiStop(); noiC = null; noiMsg = ''; renderNoi(); }
    else if (a === 'chatretry') { if (noiC && !noiC.busy) noiCall(); }
    else if (a === 'delkey') { noiCfg.key = ''; noiC = null; noiSave(); renderNoi(); }
    else if (a === 'say') { const m = noiC && noiC.log[+v]; if (m) noiSay(m.ja); }
});
document.addEventListener('change', e => {
    const el = e.target.closest('[data-noi-set]'); if (!el) return;
    const k = el.dataset.noiSet;
    if (k === 'vi' || k === 'auto' || k === 'autoAns') noiCfg[k] = el.checked; else if (k === 'topic') noiCfg.topic = +el.value; else noiCfg[k] = el.value;
    noiSave(); renderNoi();
});
document.addEventListener('submit', e => {
    const f = e.target.closest('[data-noi-form]'); if (!f) return;
    e.preventDefault(); const i = f.querySelector('input'); noiSubmit(i.value); i.value = '';
});


// Chạm xuống một tình huống là bắt đầu tải file thu của nó (trước khi nhấc tay), để câu AI nói trước phát được ngay
document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('[data-noi^="open:"]'); if (!b) return; const S = noiAll()[+b.dataset.noi.split(':')[1]]; if (S) noiPreload(S, S.turns[0]); }, { passive: true });
