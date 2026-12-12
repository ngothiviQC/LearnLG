/* ===================== Thành phần từ: tiền tố + gốc + hậu tố → hình ảnh → nghĩa dùng =====================
   Mô hình giải thích cho mọi từ (xem khối "Cách đọc nghĩa một từ" trong tuvung-mindmap.html):
     ① Gốc = hành động / hình ảnh nền      ② Tiền tố = hướng hoặc cách      ③ Hậu tố = loại từ (danh, động, tính)
     ④ Hình ảnh (nghĩa đen) = ② + ①        ⑤ Nghĩa dùng = ẩn dụ + ngữ cảnh chuyên ngành, đây mới là nghĩa để dịch.
   Từ nào có mục trong PARTS thì hiện bản phân tích đầy đủ. Từ chưa có mục thì trang tự tách theo gốc/tiền tố/hậu tố của unit. */

/* Nghĩa ngắn của tiền tố và hậu tố thường gặp (khoá viết thường, bỏ dấu gạch) dùng cho phần tự tách. */
const PX = {
  a: 'hướng tới, đang ở trạng thái', ad: 'hướng tới, thêm vào', anti: 'chống lại', auto: 'tự', bi: 'hai', co: 'cùng', col: 'cùng', com: 'cùng, hoàn toàn',
  con: 'cùng, hoàn toàn', cor: 'cùng', de: 'xuống, bỏ đi, ngược lại', dis: 'không, tách ra', e: 'ra ngoài', em: 'đưa vào', en: 'đưa vào, làm cho',
  ex: 'ra ngoài', fore: 'trước', il: 'không', im: 'không / vào trong', in: 'vào trong / không', inter: 'giữa, lẫn nhau', ir: 'không', micro: 'nhỏ',
  mid: 'giữa', mis: 'sai', multi: 'nhiều', non: 'không', ob: 'chống lại, hướng tới', out: 'vượt, ra ngoài', over: 'quá, phủ lên', per: 'xuyên qua, hoàn toàn',
  post: 'sau', pre: 'trước', pro: 'về phía trước, ủng hộ', re: 'lại, ngược lại', semi: 'nửa', sub: 'dưới, phụ', super: 'trên, vượt', syn: 'cùng nhau',
  tra: 'xuyên qua (= trans)', trans: 'qua, sang bên kia', un: 'không, làm ngược lại', under: 'dưới, thiếu', uni: 'một', up: 'lên'
};
const SX = {
  able: 'có thể được', age: 'tập hợp, kết quả', al: 'thuộc về', ance: 'trạng thái, hành động', ant: 'người / vật làm', ary: 'thuộc về, nơi', ate: 'làm cho',
  ee: 'người nhận', ence: 'trạng thái, hành động', er: 'người / vật làm', ful: 'đầy', ian: 'người thuộc', ible: 'có thể được', ic: 'thuộc về', ify: 'làm cho',
  ion: 'sự, hành động (danh từ)', ation: 'sự, hành động (danh từ)', ise: 'làm cho', ism: 'chủ nghĩa, hệ thống', ist: 'người theo', ity: 'tính chất', ive: 'có tính, thiên về (tính từ)',
  ize: 'làm cho', less: 'không có', ment: 'kết quả, phương tiện', ness: 'trạng thái', or: 'người / vật làm', ory: 'thuộc về, nơi', ous: 'có nhiều', tion: 'sự, hành động (danh từ)',
  ure: 'hành động, kết quả', y: 'có, thuộc về'
};

/* Bản phân tích đầy đủ. p = [phần chữ, vai trò, nghĩa]; lit = hình ảnh nghĩa đen; why = vì sao nghĩa đen đi tới nghĩa dùng. */
const PARTS = {
  project: { p: [['pro-', 'Tiền tố', 'về phía trước'], ['ject', 'Gốc', 'ném']], lit: 'ném ra phía trước',
    why: 'Ném cái gì ra trước mặt thì thành "chiếu" (hình ảnh chiếu lên tường). Ném một ý tưởng ra phía trước, về tương lai, thì thành kế hoạch, rồi thành dự án. Dùng như động từ: dự báo, chiếu.' },
  projector: { p: [['pro-', 'Tiền tố', 'về phía trước'], ['ject', 'Gốc', 'ném'], ['-or', 'Hậu tố', 'vật làm việc đó']], lit: 'vật ném (hình) ra phía trước',
    why: 'Máy ném ánh sáng và hình ảnh ra màn chiếu.' },
  eject: { p: [['e-', 'Tiền tố', 'ra ngoài'], ['ject', 'Gốc', 'ném']], lit: 'ném ra ngoài',
    why: 'Giữ nguyên nghĩa đen: đẩy ra khỏi chỗ chứa, như rút USB hoặc đẩy đĩa ra.' },
  trajectory: { p: [['tra-', 'Tiền tố', 'xuyên qua'], ['ject', 'Gốc', 'ném'], ['-ory', 'Hậu tố', 'thuộc về (danh từ)']], lit: 'đường vật bị ném bay xuyên qua',
    why: 'Đường bay của vật bị ném chính là quỹ đạo.' },
  /* a- Hy Lạp: không */
  asynchronous: { p: [['a-', 'Tiền tố', 'không (Hy Lạp)'], ['syn-', 'Tiền tố', 'cùng'], ['chron', 'Gốc', 'thời gian'], ['-ous', 'Hậu tố', 'có tính']], lit: 'không cùng thời gian',
    why: 'Hai việc không chạy cùng nhịp thời gian, tức là không đồng bộ: việc này không phải chờ việc kia xong.' },
  anonymous: { p: [['an-', 'Tiền tố', 'không (Hy Lạp, đứng trước nguyên âm)'], ['onym', 'Gốc', 'tên'], ['-ous', 'Hậu tố', 'có tính']], lit: 'không có tên',
    why: 'a- đổi thành an- khi gặp nguyên âm cho dễ đọc. Không có tên thì là ẩn danh.' },
  atypical: { p: [['a-', 'Tiền tố', 'không (Hy Lạp)'], ['typ', 'Gốc', 'kiểu mẫu'], ['-ical', 'Hậu tố', 'thuộc về']], lit: 'không thuộc kiểu mẫu',
    why: 'Không giống kiểu mẫu thông thường nên là không điển hình.' },
  asymmetric: { p: [['a-', 'Tiền tố', 'không (Hy Lạp)'], ['sym-', 'Tiền tố', 'cùng'], ['metr', 'Gốc', 'đo'], ['-ic', 'Hậu tố', 'thuộc về']], lit: 'không cùng số đo',
    why: 'Hai bên không cùng số đo nên không đối xứng. Trong mã hoá, hai khoá khác nhau nên gọi là bất đối xứng.' },
  /* a- Anh cổ (= on, in): đang ở trạng thái */
  alive: { p: [['a-', 'Tiền tố', 'đang ở (Anh cổ on)'], ['live', 'Gốc', 'sự sống']], lit: 'đang ở trong sự sống',
    why: 'Từ cổ "on life": đang ở trong sự sống, tức là còn sống. Trong phần mềm: dịch vụ còn chạy.' },
  asleep: { p: [['a-', 'Tiền tố', 'đang ở (Anh cổ on)'], ['sleep', 'Gốc', 'giấc ngủ']], lit: 'đang ở trong giấc ngủ',
    why: 'Từ cổ "on sleep": đang ở trong giấc ngủ. Ứng dụng chạy nền được gọi là đang ngủ theo cách nói bóng.' },
  afloat: { p: [['a-', 'Tiền tố', 'đang ở (Anh cổ on)'], ['float', 'Gốc', 'nổi']], lit: 'đang ở trạng thái nổi',
    why: 'Đang nổi trên mặt nước, nói bóng là còn trụ vững, chưa chìm.' },
  ablaze: { p: [['a-', 'Tiền tố', 'đang ở (Anh cổ on)'], ['blaze', 'Gốc', 'ngọn lửa']], lit: 'đang ở trong ngọn lửa',
    why: 'Đang cháy rực, nói bóng là rực sáng hoặc tràn ngập.' },
  /* a- Anh cổ (= on, in): ở vị trí, hướng */
  ahead: { p: [['a-', 'Tiền tố', 'ở, trên (Anh cổ on)'], ['head', 'Gốc', 'đầu']], lit: 'ở phía đầu',
    why: 'Đầu là phần đi trước, nên ở phía đầu là ở phía trước.' },
  abroad: { p: [['a-', 'Tiền tố', 'ở, trên (Anh cổ on)'], ['broad', 'Gốc', 'rộng']], lit: 'ở nơi rộng lớn bên ngoài',
    why: 'Ban đầu là "ra ngoài rộng", sau chuyên thành ở nước ngoài.' },
  across: { p: [['a-', 'Tiền tố', 'ở, trên (Anh cổ on)'], ['cross', 'Gốc', 'chữ thập, vắt ngang']], lit: 'nằm vắt ngang',
    why: 'Nằm vắt ngang qua một thứ thì thành đi xuyên qua hoặc ở phía bên kia.' },
  around: { p: [['a-', 'Tiền tố', 'ở, trên (Anh cổ on)'], ['round', 'Gốc', 'vòng tròn']], lit: 'ở theo dạng vòng',
    why: 'Ở theo hình vòng quanh một thứ nên là xung quanh.' },
  /* un-: nghĩa tuỳ loại gốc đi kèm */
  unstable: { p: [['un-', 'Tiền tố', 'không (đi với tính từ)'], ['stable', 'Gốc', 'ổn định']], lit: 'không ổn định', why: 'un- đi với tính từ nên mang nghĩa "không".' },
  unknown: { p: [['un-', 'Tiền tố', 'không (đi với phân từ)'], ['known', 'Gốc', 'được biết']], lit: 'không được biết', why: 'known là phân từ của know. un- + phân từ thì là "không được".' },
  undo: { p: [['un-', 'Tiền tố', 'làm ngược lại (đi với động từ)'], ['do', 'Gốc', 'làm']], lit: 'làm ngược lại điều đã làm', why: 'un- đi với động từ thì đảo ngược việc đó, không phải "không làm". Vì vậy undo là hoàn tác.' },
  unlock: { p: [['un-', 'Tiền tố', 'làm ngược lại (đi với động từ)'], ['lock', 'Gốc', 'khoá']], lit: 'làm ngược lại việc khoá', why: 'Đảo ngược hành động khoá thì là mở khoá.' },
  /* de-: ba nghĩa */
  decline: { p: [['de-', 'Tiền tố', 'đi xuống'], ['clin', 'Gốc', 'nghiêng'], ['-e', 'Hậu tố', 'dạng động từ']], lit: 'nghiêng xuống', why: 'Nghiêng đi tức là không nhận, nên là từ chối. Với số liệu, nghiêng xuống là suy giảm.' },
  demote: { p: [['de-', 'Tiền tố', 'đi xuống'], ['mote', 'Gốc', 'di chuyển']], lit: 'chuyển xuống', why: 'Chuyển ai xuống bậc thấp hơn thì là hạ cấp.' },
  detect: { p: [['de-', 'Tiền tố', 'bỏ đi'], ['tect', 'Gốc', 'che, phủ']], lit: 'bỏ lớp che đi', why: 'Gỡ lớp che thì thấy được thứ bên dưới, tức là phát hiện.' },
  detach: { p: [['de-', 'Tiền tố', 'tách khỏi'], ['attach', 'Gốc', 'gắn vào']], lit: 'tách khỏi chỗ đã gắn', why: 'Ngược lại với attach (gắn vào).' },
  define: { p: [['de-', 'Tiền tố', 'trọn vẹn'], ['fin', 'Gốc', 'giới hạn, ranh giới'], ['-e', 'Hậu tố', 'dạng động từ']], lit: 'vạch ranh giới cho trọn vẹn', why: 'Vạch rõ ranh giới của một thứ thì thành định nghĩa nó.' },
  /* port: hai gốc khác nhau */
  port: { p: [['port', 'Gốc', 'cổng, bến (Latinh portus)']], lit: 'nơi tàu hoặc dữ liệu ra vào', why: 'Đây là gốc "cổng, bến", khác với gốc "mang" của import, export. Bến là nơi tàu ra vào, cổng kết nối là nơi dữ liệu ra vào.' },
  portal: { p: [['port', 'Gốc', 'cổng (Latinh porta)'], ['-al', 'Hậu tố', 'thuộc về']], lit: 'lối cổng', why: 'Cổng thông tin là lối vào một hệ thống.' },
  passport: { p: [['pass', 'Gốc', 'đi qua'], ['port', 'Gốc', 'cổng, bến']], lit: 'giấy đi qua cổng', why: 'Giấy để đi qua cổng của một nước.' },
  airport: { p: [['air', 'Gốc', 'không khí, bầu trời'], ['port', 'Gốc', 'cổng, bến']], lit: 'bến của máy bay', why: 'Giống seaport là bến của tàu thuỷ.' },
  import: { p: [['im-', 'Tiền tố', 'vào trong'], ['port', 'Gốc', 'mang (Latinh portare)']], lit: 'mang vào', why: 'Mang dữ liệu hoặc hàng hoá vào hệ thống.' },
  export: { p: [['ex-', 'Tiền tố', 'ra ngoài'], ['port', 'Gốc', 'mang (Latinh portare)']], lit: 'mang ra ngoài', why: 'Mang dữ liệu hoặc hàng hoá ra khỏi hệ thống.' },
  support: { p: [['sup-', 'Tiền tố', 'dưới (dạng của sub-)'], ['port', 'Gốc', 'mang (Latinh portare)']], lit: 'mang từ phía dưới lên', why: 'Đỡ từ bên dưới thì thành hỗ trợ.' },
  report: { p: [['re-', 'Tiền tố', 'trở lại'], ['port', 'Gốc', 'mang (Latinh portare)']], lit: 'mang tin trở lại', why: 'Mang thông tin trở lại cho người cần biết thì thành báo cáo.' },
  important: { p: [['im-', 'Tiền tố', 'vào trong'], ['port', 'Gốc', 'mang (Latinh portare)'], ['-ant', 'Hậu tố', 'có tính chất']], lit: 'mang theo hệ quả vào sự việc', why: 'Thứ mang theo hệ quả thì có sức nặng, tức là quan trọng.' },
  portable: { p: [['port', 'Gốc', 'mang (Latinh portare)'], ['-able', 'Hậu tố', 'có thể được']], lit: 'có thể mang đi', why: 'Nhỏ gọn để mang theo, hoặc chạy được trên nhiều nền tảng.' },
  portfolio: { p: [['port', 'Gốc', 'mang (Latinh portare)'], ['folio', 'Gốc', 'tờ giấy']], lit: 'cặp mang giấy tờ', why: 'Ban đầu là cặp đựng giấy tờ, tranh. Nay là hồ sơ năng lực.' },
  /* pro- và một số từ thay thế */
  provide: { p: [['pro-', 'Tiền tố', 'trước'], ['vid', 'Gốc', 'nhìn'], ['-e', 'Hậu tố', 'dạng động từ']], lit: 'nhìn trước', why: 'Nhìn trước để lo liệu thì thành cung cấp.' },
  produce: { p: [['pro-', 'Tiền tố', 'ra phía trước'], ['duce', 'Gốc', 'dẫn']], lit: 'dẫn ra phía trước', why: 'Đưa một thứ ra thì thành tạo ra, sản xuất.' },
  telegraph: { p: [['tele-', 'Tiền tố', 'xa'], ['graph', 'Gốc', 'viết']], lit: 'viết đi xa', why: 'Gửi chữ đi xa bằng tín hiệu điện.' },
  continue: { p: [['con-', 'Tiền tố', 'cùng, liền nhau'], ['tin', 'Gốc', 'giữ'], ['-ue', 'Hậu tố', 'dạng động từ']], lit: 'giữ liền với nhau', why: 'Giữ cho liền mạch thì thành tiếp tục.' },
  corrode: { p: [['cor-', 'Tiền tố', 'hoàn toàn'], ['rod', 'Gốc', 'gặm'], ['-e', 'Hậu tố', 'dạng động từ']], lit: 'gặm mòn hoàn toàn', why: 'Kim loại bị gặm mòn dần là bị ăn mòn.' },
  corrupt: { p: [['cor-', 'Tiền tố', 'hoàn toàn'], ['rupt', 'Gốc', 'vỡ']], lit: 'vỡ hoàn toàn', why: 'Vỡ hết cấu trúc thì là hỏng, như tệp bị hỏng.' },
  reject: { p: [['re-', 'Tiền tố', 'lại, ngược lại'], ['ject', 'Gốc', 'ném']], lit: 'ném trả lại',
    why: 'Ai đưa gì cho bạn mà bạn ném trả lại thì nghĩa là bạn không nhận: từ chối. Đối tượng bị ném trả thường là đề nghị, dữ liệu, bản build.' },
  rejection: { p: [['re-', 'Tiền tố', 'lại, ngược lại'], ['ject', 'Gốc', 'ném'], ['-ion', 'Hậu tố', 'sự, hành động']], lit: 'việc ném trả lại',
    why: 'Thêm -ion để biến động từ reject thành danh từ chỉ hành động.' },
  inject: { p: [['in-', 'Tiền tố', 'vào trong'], ['ject', 'Gốc', 'ném']], lit: 'ném vào trong',
    why: 'Đẩy mạnh một thứ vào bên trong: tiêm thuốc, hoặc "tiêm" mã SQL vào ô nhập liệu.' },
  injection: { p: [['in-', 'Tiền tố', 'vào trong'], ['ject', 'Gốc', 'ném'], ['-ion', 'Hậu tố', 'sự, hành động']], lit: 'việc ném vào trong',
    why: 'Danh từ của inject. Trong bảo mật, SQL injection là kiểu tấn công đẩy câu lệnh lạ vào hệ thống.' },
  object: { p: [['ob-', 'Tiền tố', 'chắn trước mặt, chống lại'], ['ject', 'Gốc', 'ném']], lit: 'ném ra chắn trước mặt',
    why: 'Danh từ: thứ bị ném ra trước mắt mình thì thành "vật thể" (nhấn trọng âm đầu: OB-ject). Động từ: ném lời ra chắn lại, tức phản đối (nhấn trọng âm sau: ob-JECT). Cùng một hình ảnh, hai nghĩa vì hai từ loại.' },
  objection: { p: [['ob-', 'Tiền tố', 'chống lại'], ['ject', 'Gốc', 'ném'], ['-ion', 'Hậu tố', 'sự, hành động']], lit: 'việc ném lời chắn lại',
    why: 'Danh từ của object (động từ): ý kiến phản đối.' },
  subject: { p: [['sub-', 'Tiền tố', 'dưới'], ['ject', 'Gốc', 'ném']], lit: 'bị ném xuống dưới, đặt bên dưới',
    why: 'Cái được đặt xuống làm nền để bàn tới thì thành chủ đề, môn học, chủ ngữ. Động từ: bắt ai chịu tác động, nên subject to = chịu sự chi phối của.' },
  projection: { p: [['pro-', 'Tiền tố', 'về phía trước'], ['ject', 'Gốc', 'ném'], ['-ion', 'Hậu tố', 'sự, hành động']], lit: 'việc ném ra phía trước',
    why: 'Ném hình ra màn thì là chiếu; ném con số ra tương lai thì là dự báo.' },
  objective: { p: [['ob-', 'Tiền tố', 'trước mặt'], ['ject', 'Gốc', 'ném'], ['-ive', 'Hậu tố', 'có tính, thuộc loại']], lit: 'thứ đặt ra trước mặt để nhắm tới',
    why: 'Danh từ: đích đặt trước mặt để nhắm tới là mục tiêu. Tính từ: nhìn sự việc như một vật đặt trước mặt, không pha cảm xúc, nên là khách quan.' },
  adjective: { p: [['ad-', 'Tiền tố', 'thêm vào'], ['ject', 'Gốc', 'ném'], ['-ive', 'Hậu tố', 'có tính, thuộc loại']], lit: 'thứ ném thêm vào (danh từ)',
    why: 'Tính từ là từ "ném thêm vào" danh từ để bổ nghĩa cho nó.' }
};


/* Nạp nhanh phân tích từ dạng chữ. Mỗi dòng: từ | phần~phần~phần | hình ảnh (nghĩa đen) | vì sao (có thể để trống)
   Mỗi phần viết: chữ=Vai trò=nghĩa, với vai trò P (tiền tố), G (gốc), H (hậu tố). Từ đã có sẵn trong PARTS thì giữ bản cũ. */
function addParts(src) {
  const R = { P: 'Tiền tố', G: 'Gốc', H: 'Hậu tố' };
  src.split('\n').forEach(l => {
    l = l.trim(); if (!l || l[0] === '#') return;
    const f = l.split('|'), w = f[0].trim(); if (PARTS[w]) return;
    const p = f[1].split('~').map(x => { const q = x.split('='); return [q[0].trim(), R[q[1].trim()], q.slice(2).join('=').trim()]; });
    PARTS[w] = { p, lit: (f[2] || '').trim(), why: (f[3] || '').trim() };
    if (!PARTS[w].why) delete PARTS[w].why;
  });
}

/* Họ từ ject, xếp nhánh theo hướng của tiền tố để thấy: gốc giống nhau, hướng khác nhau thì nghĩa khác nhau. */
UNITS.push({ id: 'u96', no: 96, kind: 'Gốc từ', affix: 'ject', meaning: 'ném', origin: 'gốc Latinh jacere (ném)',
  tip: 'Gốc ject chỉ có một nghĩa: ném. Tiền tố không đổi nghĩa của gốc, chỉ thêm hướng cho hành động ném, nên mỗi nhánh là một tiền tố: re- ném lại → reject (từ chối); pro- ném ra trước → project (dự án, kế hoạch ném về tương lai); ob- ném chắn trước mặt → object (vật thể, hoặc phản đối). Còn có in- (inject, tiêm vào), e- (eject, đẩy ra), sub- (subject, đặt dưới), ad- (adjective, thêm vào). Nghĩa dùng đi xa nghĩa đen vì người ta mượn hình ảnh "ném" cho ý tưởng, lời nói, đề nghị.',
  branches: [
    { id: 'pro', name: 'pro-: ném ra trước', color: 'a', words: [
      { w: 'project', ipa: '/ˈprɑːdʒekt/', pos: 'n, v', vi: 'dự án; chiếu, dự báo', short: 'dự án', ex: 'Each project has its own test plan.', exVi: 'Mỗi dự án có kế hoạch test riêng.', qa: 'Tên công việc bạn đang làm. Thêm tên dự án vào mọi bug report.' },
      { w: 'projector', ipa: '/prəˈdʒektər/', pos: 'n', vi: 'máy chiếu', short: 'máy chiếu', ex: 'Test the slides on the projector before the demo.', exVi: 'Hãy thử các slide trên máy chiếu trước buổi demo.', qa: 'Demo cho khách: kiểm tra độ phân giải và tỉ lệ màn hình trước.' },
      { w: 'projection', ipa: '/prəˈdʒekʃn/', pos: 'n', vi: 'sự dự báo; sự chiếu', short: 'dự báo', ex: 'The projection shows the bug count falling by half.', exVi: 'Bản dự báo cho thấy số lỗi giảm một nửa.', qa: 'Báo cáo tiến độ test: dự báo số lỗi còn lại trước ngày phát hành.' }] },
    { id: 're', name: 're-: ném trả lại', color: 'b', words: [
      { w: 'reject', ipa: '/rɪˈdʒekt/', pos: 'v', vi: 'từ chối, bác bỏ', short: 'từ chối', ex: 'The form rejects a phone number that contains letters.', exVi: 'Form từ chối số điện thoại có chứa chữ cái.', qa: 'Test validation: dữ liệu sai phải bị từ chối kèm thông báo rõ ràng.' },
      { w: 'rejection', ipa: '/rɪˈdʒekʃn/', pos: 'n', vi: 'sự từ chối', short: 'sự từ chối', ex: 'A clear rejection message helps users fix the input.', exVi: 'Thông báo từ chối rõ ràng giúp người dùng sửa lại dữ liệu.', qa: 'Đọc lại câu thông báo lỗi: có nói rõ lý do từ chối không.' }] },
    { id: 'ob', name: 'ob-: ném chắn trước', color: 'c', words: [
      { w: 'object', ipa: '/ˈɑːbdʒekt/', pos: 'n, v', vi: 'vật thể; phản đối', short: 'vật thể; phản đối', ex: 'Developers may object to a bug report.', exVi: 'Lập trình viên có thể phản đối một báo cáo lỗi.', qa: 'Danh từ nhấn âm đầu (OB-ject), động từ nhấn âm sau (ob-JECT). Trong lập trình, object là đối tượng.' },
      { w: 'objection', ipa: '/əbˈdʒekʃn/', pos: 'n', vi: 'sự phản đối', short: 'sự phản đối', ex: 'Raise any objection before the release.', exVi: 'Hãy nêu mọi ý kiến phản đối trước khi phát hành.', qa: 'Họp quyết định phát hành: nói rõ lý do phản đối.' },
      { w: 'objective', ipa: '/əbˈdʒektɪv/', pos: 'n, adj', vi: 'mục tiêu; khách quan', short: 'mục tiêu', ex: 'State the objective of the test.', exVi: 'Hãy nêu mục tiêu của bài test.', qa: 'Báo lỗi cần khách quan: chỉ nêu sự thật, không đánh giá người viết code.' }] }
  ] });
