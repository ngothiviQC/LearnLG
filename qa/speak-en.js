/* ===================== Luyện nói tiếng Anh với AI (trang english.html, mục #noi) =====================
   Cùng cách chơi với tab "Luyện nói AI" của phần tiếng Nhật:
   AI nói trước bằng giọng đọc của máy (en-US), bạn nói trả lời bằng micro (nhận dạng giọng nói của trình duyệt, en-US),
   chương trình so với câu mẫu, tô từ thừa (đỏ) / từ thiếu (xanh), cho điểm và đọc đáp án.
   Dự phòng: "Thu âm & tự chấm" (nghe lại giọng mình rồi tự chấm) và ô gõ câu trả lời. Không cần key, không gửi dữ liệu đi đâu.
   Lưu trên trình duyệt: eng-ai.noi.v1 (tốc độ đọc, tự đọc đáp án), eng-ai.noi.best (điểm cao nhất mỗi tình huống).
   Nạp TRƯỚC script chính của english.html (cần IV = câu hỏi phỏng vấn, dùng lúc chạy). */
(function () {
    'use strict';
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const $ = id => document.getElementById(id);
    const load = (k, d) => { try { return Object.assign(Array.isArray(d) ? [] : {}, JSON.parse(localStorage.getItem(k) || 'null') || d); } catch (e) { return d; } };
    const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
    let cfg = load('eng-ai.noi.v1', { rate: 0.95, autoAns: true });

    /* ---------- Dữ liệu tình huống ---------- */
    const SHORT = [
        { id: 'chao-ai', ico: '👋', vi: 'Làm quen với AI', intro: 'Bạn mở đầu cuộc trò chuyện: nói vai trò, việc cần nhờ và yêu cầu về định dạng.', turns: [
            { ai: "Hi! I'm your AI assistant. What can I help you with today?", aiVi: 'Chào bạn! Tôi là trợ lý AI. Hôm nay tôi giúp gì được cho bạn?', ans: ["Hi! I'm a QA engineer. I need help writing test cases for a login page."], vi: 'Xin chào! Tôi là kỹ sư QA. Tôi cần giúp viết test case cho trang đăng nhập.', hint: 'Bắt đầu bằng: "Hi! I\'m a QA engineer…"' },
            { ai: 'Sure. Is it a web page or a mobile app?', aiVi: 'Được. Đó là trang web hay ứng dụng di động?', ans: ["It's a mobile banking app for Android and iOS."], vi: 'Đó là ứng dụng ngân hàng di động cho Android và iOS.', hint: 'Bắt đầu bằng: "It\'s a mobile…"' },
            { ai: 'Do you want positive and negative cases, or only positive ones?', aiVi: 'Bạn muốn cả case tích cực và tiêu cực, hay chỉ tích cực?', ans: ['Both, please. Put them in a table with a priority column.'], vi: 'Cả hai nhé. Đưa vào một bảng có cột độ ưu tiên.', hint: 'Bắt đầu bằng: "Both, please…"' },
            { ai: 'Here you go. Would you like me to add boundary values too?', aiVi: 'Của bạn đây. Bạn có muốn tôi thêm cả giá trị biên không?', ans: ['Yes, please. That would be great. Thank you!'], vi: 'Có, làm ơn. Vậy thì tuyệt. Cảm ơn bạn!', hint: 'Bắt đầu bằng: "Yes, please…"' }] },
        { id: 'tim-loi', ico: '🐞', vi: 'Nhờ AI tìm nguyên nhân lỗi', intro: 'Bạn mô tả triệu chứng lỗi thật rõ: hành động, thời điểm, môi trường, thông báo lỗi.', turns: [
            { ai: 'What problem are you seeing?', aiVi: 'Bạn đang gặp vấn đề gì?', ans: ['The app crashes every time I tap the Pay button.'], vi: 'Ứng dụng bị đóng mỗi lần tôi bấm nút Thanh toán.', hint: 'Bắt đầu bằng: "The app crashes…"' },
            { ai: 'When did it start, and which devices are affected?', aiVi: 'Nó bắt đầu từ khi nào và thiết bị nào bị ảnh hưởng?', ans: ['It started after the latest update, and only on Android 13.'], vi: 'Nó bắt đầu sau lần cập nhật mới nhất và chỉ trên Android 13.', hint: 'Bắt đầu bằng: "It started after…"' },
            { ai: 'Can you share the error message?', aiVi: 'Bạn gửi thông báo lỗi được không?', ans: ['Sure. The message says connection timed out.'], vi: 'Được. Thông báo ghi là connection timed out.', hint: 'Bắt đầu bằng: "Sure. The message…"' },
            { ai: 'It may be a server timeout. Could you check the response time?', aiVi: 'Có thể là server bị timeout. Bạn kiểm tra thời gian phản hồi được không?', ans: ["OK. I'll check the network tab and tell you the result."], vi: 'Được. Tôi sẽ kiểm tra tab Network và báo kết quả cho bạn.', hint: 'Bắt đầu bằng: "OK. I\'ll check…"' }] },
        { id: 'viet-email', ico: '✉️', vi: 'Viết email với AI', intro: 'Bạn giao việc cho AI: người nhận, giọng điệu, độ dài, lời kêu gọi hành động.', turns: [
            { ai: 'Who is the email for, and what is it about?', aiVi: 'Email gửi cho ai và nói về việc gì?', ans: ['It is for our vendor. I need the API documentation by Friday.'], vi: 'Gửi cho nhà cung cấp. Tôi cần tài liệu API trước thứ Sáu.', hint: 'Bắt đầu bằng: "It is for our vendor…"' },
            { ai: 'Would you like a formal or a casual tone?', aiVi: 'Bạn muốn giọng trang trọng hay thân mật?', ans: ['Formal, please, but keep it friendly.'], vi: 'Trang trọng nhé, nhưng vẫn thân thiện.', hint: 'Bắt đầu bằng: "Formal, please…"' },
            { ai: 'How long should the email be?', aiVi: 'Email nên dài bao nhiêu?', ans: ['Please keep it under one hundred words.'], vi: 'Làm ơn giữ dưới một trăm từ.', hint: 'Bắt đầu bằng: "Please keep it…"' },
            { ai: 'Here is the draft. Do you want to change anything?', aiVi: 'Đây là bản nháp. Bạn có muốn đổi gì không?', ans: ['Please add a clear call to action at the end.'], vi: 'Làm ơn thêm lời kêu gọi hành động rõ ràng ở cuối.', hint: 'Bắt đầu bằng: "Please add a clear…"' }] },
        { id: 'pv-mo-dau', ico: '🎙️', vi: 'Phỏng vấn QA: mở đầu', long: true, free: true, intro: 'Bốn câu mở đầu quen thuộc. Mỗi người trả lời khác nhau, nên chỉ cần nói thành câu đầy đủ; câu mẫu chỉ để tham khảo.', turns: [
            { ai: 'Tell me about yourself.', aiVi: 'Hãy giới thiệu về bản thân.', ans: ["I'm a QA engineer with two years of experience. I test web and mobile applications, and I'm learning automation testing with Selenium and Java."], vi: 'Tôi là kỹ sư QA có hai năm kinh nghiệm, test web và mobile, đang học automation với Selenium và Java.', hint: 'Bắt đầu bằng: "I\'m a QA engineer with…"' },
            { ai: 'Why do you want to work as a QA engineer?', aiVi: 'Vì sao bạn muốn làm QA?', ans: ['I enjoy finding problems early. I like to protect users and help the team release a good product.'], vi: 'Tôi thích tìm lỗi sớm, bảo vệ người dùng và giúp nhóm phát hành sản phẩm tốt.', hint: 'Bắt đầu bằng: "I enjoy finding…"' },
            { ai: 'What is your biggest strength?', aiVi: 'Điểm mạnh lớn nhất của bạn là gì?', ans: ['My biggest strength is attention to detail. I always check edge cases and write clear bug reports.'], vi: 'Điểm mạnh nhất là sự tỉ mỉ: luôn kiểm tra trường hợp biên và viết bug report rõ ràng.', hint: 'Bắt đầu bằng: "My biggest strength is…"' },
            { ai: 'Do you have any questions for us?', aiVi: 'Bạn có câu hỏi nào cho chúng tôi không?', ans: ['Yes. What does a typical sprint look like for the QA team?'], vi: 'Có. Một sprint điển hình của nhóm QA diễn ra thế nào?', hint: 'Bắt đầu bằng: "Yes. What does…"' }] }
    ];
    const GROUPS = [['Phỏng vấn QA · Yêu cầu & quy trình', '📋', [1, 2, 3]], ['Phỏng vấn QA · Web & API', '🌐', [4, 5, 6, 7, 8]], ['Phỏng vấn QA · Mobile', '📱', [9, 10, 11, 12]],
        ['Phỏng vấn QA · Teamwork & Soft skill', '🤝', [13, 14, 25]], ['Phỏng vấn QA · Quản lý (1)', '📊', [15, 16, 17, 18]], ['Phỏng vấn QA · Quản lý (2)', '🧭', [19, 22, 23, 24]]];
    let cache = null;
    function scenes() {
        if (cache) return cache;
        const iv = typeof IV === 'object' ? IV : [], out = SHORT.map(s => Object.assign({ grp: s.id.startsWith('pv') ? 'pv' : 'ai' }, s));
        GROUPS.forEach((g, k) => {
            const turns = g[2].map(no => iv.find(x => x[1] === no)).filter(Boolean).map(x => ({
                ai: x[2], aiVi: x[3], ans: [x[4]], vi: 'Ý chính: ' + x[5].slice(0, 4).join('; ') + '.', hint: 'Bắt đầu bằng: "' + x[4].split(' ').slice(0, 6).join(' ') + '…"', long: true
            }));
            if (turns.length) out.push({ id: 'pv-' + (k + 1), grp: 'pv', ico: g[1], vi: g[0], long: true, intro: 'AI là người phỏng vấn. Bạn có thể đọc theo câu mẫu hoặc trả lời bằng lời của mình: máy chấm theo từ khóa và thứ tự câu.', turns });
        });
        return cache = out;
    }

    /* ---------- Chấm câu ---------- */
    const CONTR = { "i'm": 'i am', "it's": 'it is', "i'll": 'i will', "i've": 'i have', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'cannot', "won't": 'will not', "that's": 'that is', "what's": 'what is', "let's": 'let us', "isn't": 'is not', "aren't": 'are not', "you're": 'you are', "we're": 'we are', "they're": 'they are', "i'd": 'i would', "there's": 'there is', "wasn't": 'was not', "couldn't": 'could not', "wouldn't": 'would not', "shouldn't": 'should not', "here's": 'here is', "he's": 'he is', "she's": 'she is' };
    const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
    const STOP = new Set('the and for with that this from have your you are was were will would can could our their there then than into about also not but all any each more most such when what which while how why who its has had been being they them his her him she over under after before just only very some many much to of in on at as by is be an or if so do does did i we a it me my us'.split(' '));
    function toks(s) {
        const t = String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean), o = [];
        t.forEach(w => { w = w.replace(/^'+|'+$/g, ''); if (!w) return; if (w === 'ok') w = 'okay'; if (/^\d+$/.test(w) && +w <= 20) w = NUMW[+w]; (CONTR[w] || w).split(' ').forEach(x => o.push(x)); });
        return o;
    }
    const stem = w => w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w;
    const same = (a, b) => a === b || stem(a) === stem(b);
    function lcsOps(a, b) {   // trả về mảng [loại, từ]: '=' trùng, '-' thừa (bạn nói), '+' thiếu (câu mẫu)
        const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
        for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = same(a[i], b[j]) ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
        const ops = []; let i = 0, j = 0;
        while (i < n && j < m) { if (same(a[i], b[j])) { ops.push(['=', a[i]]); i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) { ops.push(['-', a[i++]]); } else { ops.push(['+', b[j++]]); } }
        while (i < n) ops.push(['-', a[i++]]); while (j < m) ops.push(['+', b[j++]]);
        return { ops, lcs: d[0][0] };
    }
    function scoreOne(said, ref, long) {
        const a = toks(said), b = toks(ref); if (!a.length || !b.length) return { s: 0, ops: [], cov: 0, n: a.length };
        const r = lcsOps(a, b), sim = 2 * r.lcs / (a.length + b.length);
        const kw = [...new Set(b.filter(w => w.length > 3 && !STOP.has(w)).map(stem))], us = new Set(a.map(stem));
        const cov = kw.length ? kw.filter(k => us.has(k)).length / kw.length : sim;
        return { s: long ? 0.5 * sim + 0.5 * cov : sim, ops: r.ops, cov, n: a.length };
    }
    function score(alts, S, T) {
        const long = !!(T.long || S.long);
        let best = { s: -1, said: alts[0] || '', ans: T.ans[0], ops: [], cov: 0, n: 0 };
        alts.forEach(said => T.ans.forEach(an => { const r = scoreOne(said, an, long); if (r.s > best.s) best = Object.assign(r, { said, ans: an }); }));
        if (best.s < 0) best.s = 0;
        let s = best.s;
        if (S.free && best.n >= 5) s = Math.max(s, Math.min(0.9, 0.5 + 0.02 * best.n));   // câu tuỳ mỗi người: nói thành câu đầy đủ là được
        const hi = long ? 0.6 : 0.8, lo = long ? 0.4 : 0.55;
        return Object.assign(best, { s, pct: Math.round(s * 100), verdict: s >= hi ? 'ok' : s >= lo ? 'near' : 'no' });
    }
    const diffHtml = ops => ops.map(o => o[0] === '=' ? esc(o[1]) : o[0] === '-' ? '<del>' + esc(o[1]) + '</del>' : '<ins>' + esc(o[1]) + '</ins>').join(' ');
    const VERDICT = { ok: ['🎉', 'Rất tốt!'], near: ['👍', 'Gần đúng rồi'], no: ['🔁', 'Chưa khớp, thử lại nhé'] };

    /* ---------- Giọng nói: đọc, nghe, thu âm ---------- */
    let tok = 0, speaking = false, listening = false, recording = false, rec = null, mr = null, timers = [], msg = '', draft = '';
    let S = null;   // phiên: { i, turn, phase, log, scores, shown, mine }  (null = đang ở danh sách)
    const voice = () => { try { const v = speechSynthesis.getVoices(); return v.find(x => /^en[-_]US/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null; } catch (e) { return null; } };
    function stopAll() {
        timers.forEach(clearTimeout); timers = [];
        if (mr) { const m = mr; mr = null; recording = false; m.onstop = () => { try { m.stream.getTracks().forEach(t => t.stop()); } catch (e) { } }; try { if (m.state !== 'inactive') m.stop(); } catch (e) { } }
        try { if (rec) { rec.onresult = rec.onerror = rec.onend = null; rec.abort(); } } catch (e) { }
        rec = null; listening = false; tok++; try { speechSynthesis.cancel(); } catch (e) { } speaking = false;
    }
    function say(text, done) {
        stopAll();
        if (!('speechSynthesis' in window)) { msg = 'Trình duyệt này không đọc được thành tiếng. Bạn đọc câu ở trên rồi trả lời nhé.'; done && done(); return; }
        const u = new SpeechSynthesisUtterance(text), v = voice(); u.lang = v ? v.lang : 'en-US'; if (v) u.voice = v; u.rate = cfg.rate;
        const my = tok, fin = () => { if (my !== tok) return; speaking = false; const d = done; done = null; refresh(); d && d(); };
        u.onend = u.onerror = fin; speaking = true; speechSynthesis.speak(u); refresh();
    }
    const ERR = { 'not-allowed': 'Chưa được cấp quyền micro. Hãy cho phép micro cho trang này rồi tải lại.', 'service-not-allowed': 'Trình duyệt không cho dùng nhận dạng giọng nói ở đây.', 'network': 'Nhận dạng giọng nói cần kết nối mạng.', 'audio-capture': 'Không tìm thấy micro.' };
    function listen(onFinal) {
        if (!SR) { msg = 'Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy dùng Chrome hoặc Edge, hoặc gõ câu trả lời vào ô bên dưới.'; refresh(); return; }
        stopAll(); listening = true; msg = ''; refresh();
        const r = new SR(); rec = r; r.lang = 'en-US'; r.interimResults = true; r.continuous = true; r.maxAlternatives = 3;
        let cur = '', errored = false, sil = 0, wd = 0;
        const finish = () => { clearTimeout(sil); try { r.stop(); } catch (e) { } timers.push(setTimeout(() => { if (rec === r) { try { r.onend && r.onend(); } catch (e) { } } }, 1500)); };
        r.onresult = e => {
            clearTimeout(wd); cur = Array.prototype.map.call(e.results, x => x[0].transcript).join(' ').trim();
            const el = $('spInterim'); if (el) el.textContent = cur ? '“' + cur + '”' : '';
            clearTimeout(sil); sil = setTimeout(finish, 2200); timers.push(sil);
        };
        r.onerror = e => { if (e.error === 'aborted') return; errored = e.error !== 'no-speech'; msg = (ERR[e.error] || 'Lỗi nhận dạng giọng nói: ' + e.error) + ' Bạn có thể bấm "Thu âm & tự chấm" hoặc gõ câu trả lời.'; };
        r.onend = () => {
            clearTimeout(sil); clearTimeout(wd); if (rec !== r) return; rec = null; listening = false;
            if (cur) { msg = ''; onFinal([cur]); return; }
            if (!msg) msg = 'Chưa nghe được giọng nói' + (errored ? '' : ' (không có tiếng)') + '. Bạn thử lại, hoặc bấm "Thu âm & tự chấm", hoặc gõ câu trả lời.';
            refresh();
        };
        wd = setTimeout(() => { if (rec === r) finish(); }, 9000); timers.push(wd);
        try { r.start(); } catch (e) { rec = null; listening = false; msg = 'Không bật được micro, thử lại sau vài giây.'; refresh(); }
    }
    async function recStart() {
        if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) { msg = 'Trình duyệt này chưa hỗ trợ thu âm. Bạn bấm "Bỏ qua" hoặc gõ câu trả lời.'; refresh(); return; }
        stopAll(); if (S && S.phase === 'ai') S.phase = 'ready';
        try {
            const st = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mt = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) || '';
            const m = new MediaRecorder(st, mt ? { mimeType: mt } : {}), ch = []; mr = m;
            m.ondataavailable = e => { if (e.data && e.data.size) ch.push(e.data); };
            m.onstop = () => { st.getTracks().forEach(t => t.stop()); recording = false; if (mr === m) mr = null; if (S && ch.length && S.phase === 'ready') { if (S.mine) URL.revokeObjectURL(S.mine); S.mine = URL.createObjectURL(new Blob(ch, { type: m.mimeType || mt || 'audio/webm' })); S.phase = 'self'; } refresh(); };
            m.start(); recording = true; msg = ''; refresh();
        } catch (e) { msg = e && e.name === 'NotAllowedError' ? 'Chưa được cấp quyền micro. Hãy cho phép micro cho trang này rồi tải lại.' : 'Không bật được micro (' + ((e && e.name) || 'lỗi') + ').'; refresh(); }
    }

    /* ---------- Giao diện ---------- */
    const app = () => $('app');
    function refresh() { if (!document.getElementById('spRoot')) return; const t = $('spTxt'); if (t) draft = t.value; render(); const t2 = $('spTxt'); if (t2) t2.value = draft; }
    const rateChips = () => '<span class="sp-chips">' + [[0.75, 'Chậm'], [0.95, 'Bình thường']].map(r => '<button type="button" class="sp-chip" data-sp="rate:' + r[0] + '" aria-pressed="' + (cfg.rate === r[0]) + '">' + r[1] + '</button>').join('') + '</span>';
    function listHtml() {
        const best = load('eng-ai.noi.best', {}), all = scenes();
        const card = (s, i) => '<button type="button" class="sp-sc" data-sp="open:' + i + '"><span class="sp-ico" aria-hidden="true">' + s.ico + '</span><b>' + esc(s.vi) + '</b><span class="sp-hint">' + esc(s.intro) + '</span><span class="sp-hint">' + s.turns.length + ' lượt' + (s.long ? ' · câu dài' : '') + '</span>' + (best[s.id] != null ? '<span class="sp-best">Điểm tốt nhất: ' + best[s.id] + '%</span>' : '') + '</button>';
        const sec = (t, sub, g) => '<section class="sp-card"><h2>' + t + '</h2><p class="sp-hint">' + sub + '</p><div class="sp-grid">' + all.map((s, i) => [s, i]).filter(x => x[0].grp === g).map(x => card(x[0], x[1])).join('') + '</div></section>';
        return sec('Nói chuyện với AI', 'Hội thoại ngắn: AI hỏi, bạn nói câu nhờ việc bằng tiếng Anh.', 'ai') + sec('Phỏng vấn QA với AI', '23 câu hỏi phỏng vấn trong tình huống 19. AI đóng vai nhà tuyển dụng, bạn trả lời bằng giọng của mình.', 'pv');
    }
    function sceneHtml() {
        const sc = scenes()[S.i], T = sc.turns[S.turn];
        let h = '<section class="sp-card"><div class="sp-row"><button type="button" class="sp-btn sm" data-sp="list">← Các tình huống</button><b>' + sc.ico + ' ' + esc(sc.vi) + '</b><span class="sp-hint">Lượt ' + Math.min(S.turn + 1, sc.turns.length) + '/' + sc.turns.length + '</span><span class="sp-r">' + rateChips() + '</span></div><p class="sp-hint">' + esc(sc.intro) + ' AI hỏi, bạn là người trả lời.</p><div class="sp-log" aria-live="polite">';
        S.log.forEach(m => {
            if (m.who === 'ai') h += '<div class="sp-b ai"><div class="sp-who">AI <button type="button" class="sp-spk" data-sp="sayai:' + m.t + '" aria-label="Nghe lại">🔊</button></div>' + esc(m.en) + '<div class="sp-vi">' + esc(m.vi) + '</div></div>';
            else h += '<div class="sp-b me ' + m.verdict + '"><div class="sp-who">Bạn · ' + m.pct + '%</div>' + esc(m.said) + '</div>';
        });
        h += '</div>';
        if (S.phase === 'done') return h + doneHtml(sc) + '</section>';
        const last = S.log[S.log.length - 1], r = last && last.who === 'me' && S.phase === 'result' ? last : null;
        const ansBox = (ans) => '<p class="sp-line"><span class="sp-lbl">Câu mẫu</span> ' + esc(ans) + ' <button type="button" class="sp-btn sm" data-sp="sayans:0">🔊 Nghe đáp án</button></p><p class="sp-vi">' + esc(T.vi) + '</p>';
        if (r && r.self) {
            h += '<div class="sp-fb ' + r.verdict + '"><b>' + (r.pct >= 100 ? '🎉 Bạn tự chấm: nói đúng' : '👍 Bạn tự chấm: gần đúng') + '</b><p class="sp-line"><span class="sp-lbl">Bạn nói</span> <audio controls src="' + r.mine + '"></audio></p>' + ansBox(r.ans) + '</div>';
        } else if (r) {
            const vt = VERDICT[r.verdict];
            h += '<div class="sp-fb ' + r.verdict + '"><b>' + vt[0] + ' ' + vt[1] + ' · ' + r.pct + '%</b>' +
                '<p class="sp-line"><span class="sp-lbl">Bạn nói</span> <span class="sp-mine">' + diffHtml(r.ops) + '</span></p>' + ansBox(r.ans) +
                '<label class="sp-ck"><input type="checkbox" data-sp-set="autoAns"' + (cfg.autoAns ? ' checked' : '') + '> Tự đọc đáp án sau khi chấm</label>' +
                '<p class="sp-hint">Chữ <del>đỏ</del> là phần bạn nói thừa hoặc khác mẫu, chữ <ins>xanh</ins> là phần còn thiếu. Với câu dài, điểm tính cả theo từ khóa nên bạn có thể diễn đạt bằng lời của mình.</p></div>';
        }
        if (S.phase === 'self') {
            h += '<div class="sp-fb"><b>🎧 Nghe lại giọng của bạn rồi tự chấm</b><p class="sp-line"><span class="sp-lbl">Bạn nói</span> <audio controls src="' + S.mine + '"></audio></p>' + ansBox(T.ans[0]) + '</div>';
        }
        h += '<div class="sp-ctl">';
        if (S.phase === 'self') h += '<button type="button" class="sp-btn pri" data-sp="selfgrade:100">✅ Tôi nói đúng</button><button type="button" class="sp-btn" data-sp="selfgrade:70">👍 Gần đúng</button><button type="button" class="sp-btn" data-sp="selfredo">🔁 Thu lại</button>';
        else if (S.phase === 'result') h += '<button type="button" class="sp-btn pri" data-sp="next">' + (S.turn + 1 >= sc.turns.length ? 'Xem kết quả →' : 'Câu tiếp theo →') + '</button><button type="button" class="sp-btn" data-sp="retry">🎤 Nói lại</button>' + (r && r.verdict !== 'ok' ? '<button type="button" class="sp-btn sm" data-sp="accept" title="Dùng khi bạn nói đúng nhưng máy nghe sai">Tôi nói đúng, tính là đạt</button>' : '') + '<button type="button" class="sp-btn sm" data-sp="prompt">🤖 Chép prompt cho AI</button>';
        else if (recording) h += '<button type="button" class="sp-mic on" data-sp="recstop">⏹ Đang thu âm… bấm để dừng</button>';
        else {
            if (SR) h += '<button type="button" class="sp-mic' + (listening ? ' on' : '') + '" data-sp="mic">' + (listening ? '⏹ Đang nghe… bấm để dừng' : S.phase === 'ai' ? '🎤 Bấm để nói (AI đang nói…)' : '🎤 Bấm để nói') + '</button>';
            h += '<button type="button" class="' + (SR ? 'sp-btn' : 'sp-mic') + '" data-sp="rec">🎙️ Thu âm &amp; tự chấm</button><button type="button" class="sp-btn sm" data-sp="replay"' + (speaking ? ' disabled' : '') + '>🔊 Nghe lại</button><button type="button" class="sp-btn sm" data-sp="hint">💡 Gợi ý</button><button type="button" class="sp-btn sm" data-sp="skip">Bỏ qua</button>';
        }
        h += '</div>';
        if (listening) h += '<p class="sp-hint">Hãy nói câu trả lời bằng tiếng Anh… (nói xong đợi 2 giây, hoặc bấm ⏹)</p><p class="sp-interim" id="spInterim"></p>';
        if (S.shown && S.phase !== 'result') h += '<p class="sp-tip">💡 ' + esc(T.hint) + '<br><span class="sp-hint">' + esc(T.vi) + '</span></p>';
        if (msg) h += '<p class="sp-warn">' + esc(msg) + '</p>';
        if (S.phase !== 'result' && S.phase !== 'self') h += '<form class="sp-form" data-sp-form="1"><input id="spTxt" type="text" lang="en" autocomplete="off" placeholder="Hoặc gõ câu trả lời (tiếng Anh)…"><button type="submit" class="sp-btn">Gửi</button></form>';
        return h + '</section>';
    }
    function doneHtml(sc) {
        const v = S.scores, avg = Math.round(v.reduce((a, b) => a + b, 0) / Math.max(1, v.length));
        const best = load('eng-ai.noi.best', {}); if (!(best[sc.id] >= avg)) { best[sc.id] = avg; save('eng-ai.noi.best', best); }
        return '<div class="sp-fb ' + (avg >= 80 ? 'ok' : avg >= 55 ? 'near' : 'no') + '"><b>' + (avg >= 80 ? '🏆 Xuất sắc!' : avg >= 55 ? '👏 Khá tốt!' : '💪 Cố gắng thêm nhé!') + ' · Điểm trung bình ' + avg + '%</b><ol class="sp-sum">' + sc.turns.map((T, k) => '<li>' + esc(T.ai) + ' <b>' + (v[k] == null ? '—' : v[k] + '%') + '</b></li>').join('') + '</ol></div>' +
            '<div class="sp-ctl"><button type="button" class="sp-btn pri" data-sp="again">🔁 Luyện lại tình huống này</button><button type="button" class="sp-btn" data-sp="list">Chọn tình huống khác</button></div>';
    }
    function render() {
        const warn = SR ? '' : '<p class="sp-warn">⚠️ Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Bạn vẫn luyện được bằng cách gõ câu trả lời; để nói bằng micro hãy mở bằng Chrome hoặc Edge.</p>';
        app().innerHTML = '<div id="spRoot" class="sp"><div class="sp-hero"><span class="eyebrow">Luyện nói</span><h1>Luyện nói tiếng Anh với AI</h1><p>Không có bạn để nói cùng? AI hỏi trước, bạn nói trả lời, rồi nhận phản hồi ngay: từ nào thừa, từ nào thiếu và bao nhiêu điểm. Giọng nói chỉ xử lý trong trình duyệt của bạn.</p></div>' + warn + (S ? sceneHtml() : listHtml()) + '</div>';
        if (S && S.phase !== 'done') { const b = app().querySelector('.sp-b:last-child'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'nearest' }); }
    }
    function ask() {
        const sc = scenes()[S.i], T = sc.turns[S.turn];
        S.log.push({ who: 'ai', en: T.ai, vi: T.aiVi, t: S.turn }); S.phase = 'ai'; S.shown = false; msg = ''; render();
        say(T.ai, () => { if (S && S.phase === 'ai') { S.phase = 'ready'; refresh(); } });
    }
    function evaluate(alts) {
        const sc = scenes()[S.i], T = sc.turns[S.turn], r = score(alts.filter(Boolean).length ? alts : [''], sc, T);
        S.log.push({ who: 'me', said: r.said, ans: r.ans, ops: r.ops, pct: r.pct, verdict: r.verdict }); S.phase = 'result'; draft = ''; render();
        if (cfg.autoAns) say(r.ans, null);
    }
    function aiPrompt(sc, T, mine) {
        return 'Act as an interviewer for a QA engineer position. You asked me: "' + T.ai + '"\n\nMy answer: "' + (mine || '') + '"\n\nPlease give feedback on my grammar, clarity and content in simple English, show a better version of my answer, and ask me one follow-up question.';
    }
    function click(e) {
        const el = e.target.closest('[data-sp]'); if (!el) return;
        const [a, p] = el.dataset.sp.split(':'), sc = S ? scenes()[S.i] : null, T = sc ? sc.turns[S.turn] : null;
        if (a === 'open') { stopAll(); msg = ''; draft = ''; S = { i: +p, turn: 0, phase: 'ai', log: [], scores: [], shown: false }; ask(); }
        else if (a === 'list') { stopAll(); S = null; msg = ''; render(); window.scrollTo(0, 0); }
        else if (a === 'again') { stopAll(); S = { i: S.i, turn: 0, phase: 'ai', log: [], scores: [], shown: false }; ask(); }
        else if (a === 'rate') { cfg.rate = +p; save('eng-ai.noi.v1', cfg); refresh(); }
        else if (a === 'mic') { if (listening) { try { rec.stop(); } catch (x) { } return; } if (S.phase === 'ai') S.phase = 'ready'; listen(evaluate); }
        else if (a === 'rec') recStart();
        else if (a === 'recstop') { try { if (mr && mr.state !== 'inactive') mr.stop(); } catch (x) { } }
        else if (a === 'replay') say(T.ai, () => { if (S && S.phase === 'ai') S.phase = 'ready'; refresh(); });
        else if (a === 'sayai') say(sc.turns[+p].ai, null);
        else if (a === 'sayans') say(T.ans[+p || 0], null);
        else if (a === 'hint') { S.shown = !S.shown; refresh(); }
        else if (a === 'skip') { S.scores.push(0); S.log.push({ who: 'me', said: '(bỏ qua)', ans: T.ans[0], ops: [], pct: 0, verdict: 'no' }); S.phase = 'result'; render(); say(T.ans[0], null); }
        else if (a === 'retry') { stopAll(); S.log.pop(); S.phase = 'ready'; msg = ''; refresh(); }
        else if (a === 'accept') { const l = S.log[S.log.length - 1]; l.pct = 100; l.verdict = 'ok'; S.cur = 100; refresh(); }
        else if (a === 'next') { stopAll(); const l = S.log[S.log.length - 1]; S.scores.push(l ? l.pct : 0); S.turn++; if (S.turn >= sc.turns.length) { S.phase = 'done'; render(); } else ask(); }
        else if (a === 'selfgrade') { stopAll(); const pct = +p; S.log.push({ who: 'me', said: '(tự chấm)', ans: T.ans[0], mine: S.mine, self: true, ops: [], pct, verdict: pct >= 100 ? 'ok' : 'near' }); S.phase = 'result'; render(); if (cfg.autoAns) say(T.ans[0], null); }
        else if (a === 'selfredo') { S.phase = 'ready'; refresh(); }
        else if (a === 'prompt') { const l = S.log[S.log.length - 1], txt = aiPrompt(sc, T, l && l.said !== '(bỏ qua)' ? l.said : ''); const ok = () => { const t = $('toast'); if (t) { t.textContent = 'Đã chép prompt. Dán vào Claude hoặc ChatGPT để được nhận xét sâu hơn.'; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 2200); } }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, () => { }); }
    }
    function submit(e) {
        const f = e.target.closest('[data-sp-form]'); if (!f) return; e.preventDefault();
        const v = ($('spTxt') || {}).value || ''; if (!v.trim() || !S) return; stopAll(); if (S.phase === 'ai') S.phase = 'ready'; draft = ''; evaluate([v.trim()]);
    }
    function change(e) { const k = e.target.dataset && e.target.dataset.spSet; if (k) { cfg[k] = e.target.checked; save('eng-ai.noi.v1', cfg); } }

    /* ---------- Lối vào từ english.html ---------- */
    function injectCss() {
        if ($('spCss')) return; const st = document.createElement('style'); st.id = 'spCss';
        st.textContent = '.sp{display:grid;gap:14px}.sp-hero{display:grid;gap:8px}.sp-hero h1{font-size:clamp(24px,5vw,34px)}.sp-hero p{margin:0;color:var(--muted);max-width:64ch}' +
            '.sp-card{background:var(--sheet);border:1px solid var(--line);border-radius:12px;padding:16px 18px;display:grid;gap:12px}.sp-card h2{font-size:18px}' +
            '.sp-hint{font-size:13px;color:var(--muted);margin:0}.sp-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.sp-r{margin-left:auto}' +
            '.sp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}' +
            '.sp-sc{text-align:left;display:grid;gap:4px;align-content:start;background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:12px 14px;cursor:pointer;color:inherit;font:inherit}.sp-sc:hover{border-color:var(--print)}' +
            '.sp-ico{font-size:22px}.sp-best{font:600 12px var(--f-mono);color:var(--ok)}' +
            '.sp-btn,.sp-chip{font:inherit;font-weight:600;font-size:13.5px;border:1px solid var(--print);color:var(--print);background:var(--sheet);border-radius:999px;padding:7px 15px;cursor:pointer}.sp-btn:hover,.sp-chip:hover{background:var(--print-soft)}.sp-btn.sm{padding:4px 11px;font-size:12.5px}.sp-btn.pri{background:var(--print);color:var(--sheet)}.sp-btn:disabled{opacity:.5;cursor:default}' +
            '.sp-chips{display:inline-flex;gap:6px}.sp-chip{padding:3px 11px;font-size:12.5px;border-color:var(--line);color:var(--ink)}.sp-chip[aria-pressed="true"]{border-color:var(--print);color:var(--print);background:var(--print-soft)}' +
            '.sp-log{display:grid;gap:8px}.sp-b{max-width:88%;padding:9px 13px;border-radius:12px;border:1px solid var(--line)}.sp-b.ai{justify-self:start;background:var(--ai-soft);border-color:var(--ai)}.sp-b.me{justify-self:end;background:var(--print-soft);border-color:var(--print)}.sp-b.me.no{background:var(--bad-soft);border-color:var(--bad)}' +
            '.sp-who{font:600 10.5px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);display:flex;gap:8px;align-items:center}.sp-spk{border:0;background:none;cursor:pointer;font-size:13px;padding:0}.sp-vi{font-size:13px;color:var(--muted);font-style:italic;margin-top:3px}' +
            '.sp-fb{border:1px solid var(--line);border-left:4px solid var(--print);border-radius:10px;padding:12px 14px;display:grid;gap:8px;background:var(--paper)}.sp-fb.ok{border-left-color:var(--ok);background:var(--ok-soft)}.sp-fb.near{border-left-color:#b58a00}.sp-fb.no{border-left-color:var(--bad);background:var(--bad-soft)}' +
            '.sp-line{margin:0;font-size:14.5px}.sp-lbl{font:600 10.5px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-right:6px}.sp-mine del{color:var(--bad);text-decoration:line-through}.sp-mine ins{color:var(--ok);text-decoration:none;font-weight:600;border-bottom:1px dotted var(--ok)}' +
            '.sp-ck{font-size:13px;color:var(--muted)}.sp-ctl{display:flex;gap:8px;flex-wrap:wrap;align-items:center}' +
            '.sp-mic{font:inherit;font-weight:700;font-size:15px;border:0;border-radius:999px;padding:11px 22px;background:var(--print);color:var(--sheet);cursor:pointer}.sp-mic.on{background:var(--bad);animation:spPulse 1.2s infinite}@keyframes spPulse{50%{opacity:.75}}' +
            '.sp-interim{margin:0;font-style:italic;color:var(--ink);min-height:1.4em}.sp-tip{margin:0;background:var(--print-soft);border-radius:8px;padding:8px 12px;font-size:14px}.sp-warn{margin:0;background:var(--bad-soft);color:var(--ink);border-radius:8px;padding:8px 12px;font-size:13.5px}' +
            '.sp-form{display:flex;gap:8px}.sp-form input{flex:1;min-width:0;font:inherit;font-size:14px;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:8px 10px}.sp-sum{margin:6px 0 0;padding-left:20px;display:grid;gap:4px;font-size:14px}' +
            '@media (prefers-reduced-motion:reduce){.sp-mic.on{animation:none}}';
        document.head.appendChild(st);
    }
    window.noiRender = function () { injectCss(); const a = app(); a.onclick = click; a.onsubmit = submit; a.onchange = change; if (!S) msg = ''; render(); };
    window.noiLeave = function () { stopAll(); S = null; };
    window.noiAvailable = true;
})();
