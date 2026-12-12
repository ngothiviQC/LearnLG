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
  adjective: { p: [['ad-', 'Tiền tố', 'thêm vào'], ['ject', 'Gốc', 'ném'], ['-ive', 'Hậu tố', 'có tính, thuộc loại']], lit: 'thứ ném thêm vào (danh từ)',
    why: 'Tính từ là từ "ném thêm vào" danh từ để bổ nghĩa cho nó.' }
};

/* Họ từ ject, xếp nhánh theo hướng của tiền tố để thấy: gốc giống nhau, hướng khác nhau thì nghĩa khác nhau. */
UNITS.push({ id: 'u96', no: 96, kind: 'Gốc từ', affix: 'ject', meaning: 'ném', origin: 'gốc Latinh jacere (ném)',
  tip: 'Cùng gốc ject = ném, đổi tiền tố là đổi hướng ném: re- ném lại → reject (từ chối); pro- ném ra trước → project (dự án, kế hoạch ném về tương lai); ob- ném chắn trước mặt → object (vật thể, hoặc phản đối). Nghĩa dùng đi xa nghĩa đen vì người ta mượn hình ảnh "ném" cho ý tưởng, lời nói, đề nghị.',
  branches: [
    { id: 'out', name: 'Ném ra trước, ra ngoài', color: 'a', words: [
      { w: 'project', ipa: '/ˈprɑːdʒekt/', pos: 'n, v', vi: 'dự án; chiếu, dự báo', short: 'dự án', ex: 'Each project has its own test plan.', exVi: 'Mỗi dự án có kế hoạch test riêng.', qa: 'Tên công việc bạn đang làm. Thêm tên dự án vào mọi bug report.' },
      { w: 'projector', ipa: '/prəˈdʒektər/', pos: 'n', vi: 'máy chiếu', short: 'máy chiếu', ex: 'Test the slides on the projector before the demo.', exVi: 'Hãy thử các slide trên máy chiếu trước buổi demo.', qa: 'Demo cho khách: kiểm tra độ phân giải và tỉ lệ màn hình trước.' },
      { w: 'eject', ipa: '/iˈdʒekt/', pos: 'v', vi: 'đẩy ra, rút ra', short: 'đẩy ra', ex: 'The app crashes when you eject the SD card.', exVi: 'Ứng dụng bị crash khi bạn rút thẻ SD ra.', qa: 'Test rút thiết bị lúc đang ghi dữ liệu: có mất dữ liệu không.' },
      { w: 'trajectory', ipa: '/trəˈdʒektəri/', pos: 'n', vi: 'quỹ đạo, hướng đi', short: 'quỹ đạo', ex: 'The chart shows the growth trajectory of crash reports.', exVi: 'Biểu đồ cho thấy xu hướng tăng của các báo cáo crash.', qa: 'Đọc biểu đồ xu hướng lỗi theo từng bản phát hành.' }] },
    { id: 'back', name: 'Ném lại, ném vào', color: 'b', words: [
      { w: 'reject', ipa: '/rɪˈdʒekt/', pos: 'v', vi: 'từ chối, bác bỏ', short: 'từ chối', ex: 'The form rejects a phone number that contains letters.', exVi: 'Form từ chối số điện thoại có chứa chữ cái.', qa: 'Test validation: dữ liệu sai phải bị từ chối kèm thông báo rõ ràng.' },
      { w: 'rejection', ipa: '/rɪˈdʒekʃn/', pos: 'n', vi: 'sự từ chối', short: 'sự từ chối', ex: 'A clear rejection message helps users fix the input.', exVi: 'Thông báo từ chối rõ ràng giúp người dùng sửa lại dữ liệu.', qa: 'Đọc lại câu thông báo lỗi: có nói rõ lý do từ chối không.' },
      { w: 'inject', ipa: '/ɪnˈdʒekt/', pos: 'v', vi: 'tiêm vào, chèn vào', short: 'tiêm vào', ex: 'Try to inject SQL into the search box.', exVi: 'Hãy thử tiêm SQL vào ô tìm kiếm.', qa: 'Test bảo mật: SQL injection, chèn script vào ô nhập liệu.' },
      { w: 'injection', ipa: '/ɪnˈdʒekʃn/', pos: 'n', vi: 'sự tiêm, tấn công chèn mã', short: 'chèn mã', ex: 'Input sanitizing blocks injection attacks.', exVi: 'Việc làm sạch dữ liệu nhập chặn được các cuộc tấn công chèn mã.', qa: 'Danh sách test bảo mật cơ bản luôn có mục injection.' }] },
    { id: 'face', name: 'Ném chắn, ném xuống', color: 'c', words: [
      { w: 'object', ipa: '/ˈɑːbdʒekt/', pos: 'n, v', vi: 'vật thể; phản đối', short: 'vật thể; phản đối', ex: 'Developers may object to a bug report.', exVi: 'Lập trình viên có thể phản đối một báo cáo lỗi.', qa: 'Danh từ nhấn âm đầu (OB-ject), động từ nhấn âm sau (ob-JECT). Trong lập trình, object là đối tượng.' },
      { w: 'objection', ipa: '/əbˈdʒekʃn/', pos: 'n', vi: 'sự phản đối', short: 'sự phản đối', ex: 'Raise any objection before the release.', exVi: 'Hãy nêu mọi ý kiến phản đối trước khi phát hành.', qa: 'Họp quyết định phát hành: nói rõ lý do phản đối.' },
      { w: 'subject', ipa: '/ˈsʌbdʒekt/', pos: 'n, adj, v', vi: 'chủ đề; đối tượng; chịu', short: 'chủ đề', ex: 'The subject of the email is missing.', exVi: 'Tiêu đề của email bị thiếu.', qa: 'Trường Subject của email. "Subject to change" = có thể thay đổi.' },
      { w: 'adjective', ipa: '/ˈædʒektɪv/', pos: 'n', vi: 'tính từ', short: 'tính từ', ex: 'Use a precise adjective to describe the bug.', exVi: 'Hãy dùng tính từ chính xác để mô tả lỗi.', qa: 'Viết bug report: tránh tính từ mơ hồ như "weird", "bad".' }] }
  ] });
