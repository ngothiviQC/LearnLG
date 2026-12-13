/* ===================== Dữ liệu: mỗi unit một gốc từ / tiền tố / hậu tố =====================
   Muốn thêm unit mới: copy một khối trong UNITS, đổi id, affix, meaning và các nhánh. Giao diện tự dàn lại.
   Mỗi nhánh nên có 3–4 từ để sơ đồ không bị chen. Trường short = nghĩa ngắn (≤ 13 ký tự) dùng cho chế độ tự kiểm tra. */
const UNITS = [
  { id: 'u62', no: 62, kind: 'Gốc từ', affix: 'phon', meaning: 'âm thanh, giọng nói', origin: 'gốc Hy Lạp phōnē',
    tip: 'Thấy "phon" trong một từ, hãy nghĩ ngay tới âm thanh. tele (xa) + phon = âm thanh truyền đi xa. micro (nhỏ) + phon = thiết bị bắt âm nhỏ. homo (giống) + phon = giống âm.',
    branches: [
      { id: 'dev', name: 'Thiết bị nghe – nói', color: 'a', words: [
        { w: 'earphones', ipa: '/ˈɪrfoʊnz/', pos: 'n', vi: 'tai nghe nhét tai (thường có dây)', short: 'tai nghe nhét', book: true,
          ex: 'The sound stops when I unplug the earphones.', exVi: 'Âm thanh tắt khi tôi rút tai nghe ra.',
          qa: 'Test cắm và rút tai nghe lúc đang phát: âm thanh có chuyển loa ngoài và không bị crash không.' },
        { w: 'headphones', ipa: '/ˈhedfoʊnz/', pos: 'n', vi: 'tai nghe chụp đầu', short: 'tai nghe chụp', book: true,
          ex: 'Audio should switch to the headphones as soon as they connect.', exVi: 'Âm thanh phải chuyển sang tai nghe ngay khi chúng kết nối.',
          qa: 'Kiểm tra tai nghe Bluetooth: ghép đôi, mất kết nối giữa chừng, âm lượng sau khi kết nối lại.' },
        { w: 'microphone', ipa: '/ˈmaɪkrəfoʊn/', pos: 'n', vi: 'micro, thiết bị thu âm', short: 'micro', book: true,
          ex: 'The app must ask for microphone permission before recording.', exVi: 'Ứng dụng phải xin quyền micro trước khi ghi âm.',
          qa: 'Test quyền: cho phép, từ chối, rồi thu hồi quyền trong cài đặt. Bạn hay gặp "mic" khi viết bug.' },
        { w: 'speakerphone', ipa: '/ˈspiːkərfoʊn/', pos: 'n', vi: 'chế độ loa ngoài khi gọi', short: 'loa ngoài',
          ex: 'The call should not drop when I turn on the speakerphone.', exVi: 'Cuộc gọi không được rớt khi tôi bật loa ngoài.',
          qa: 'Bật loa ngoài giữa cuộc gọi, xoay màn hình, nhận thông báo khác: âm thanh có bị ngắt không.' } ] },
      { id: 'tel', name: 'Điện thoại & số điện thoại', color: 'b', words: [
        { w: 'phone', ipa: '/foʊn/', pos: 'n, v', vi: 'điện thoại; gọi điện', short: 'điện thoại',
          ex: 'The layout breaks on small phones.', exVi: 'Giao diện bị vỡ trên điện thoại màn hình nhỏ.',
          qa: 'Hay viết trong bug report: "reproduced on phone, not on tablet".' },
        { w: 'smartphone', ipa: '/ˈsmɑːrtfoʊn/', pos: 'n', vi: 'điện thoại thông minh', short: 'đt thông minh',
          ex: 'We test the release on five smartphones.', exVi: 'Chúng tôi test bản phát hành trên năm điện thoại thông minh.',
          qa: 'Ma trận thiết bị: hãng, đời máy, kích thước màn hình, phiên bản hệ điều hành.' },
        { w: 'telephone', ipa: '/ˈtelɪfoʊn/', pos: 'n', vi: 'điện thoại bàn (từ trang trọng)', short: 'đt bàn',
          ex: 'Enter a telephone number with the country code.', exVi: 'Hãy nhập số điện thoại kèm mã quốc gia.',
          qa: 'Nhãn trường trên form thường dùng "Telephone" thay cho "Phone". Hai từ này cùng nghĩa.' },
        { w: 'phone number', ipa: '/ˈfoʊn ˌnʌmbər/', pos: 'n', vi: 'số điện thoại', short: 'số đt',
          ex: 'The form rejects a phone number that contains letters.', exVi: 'Form từ chối số điện thoại có chứa chữ cái.',
          qa: 'Test validation: thiếu số, thừa số, có khoảng trắng, có dấu +, ký tự đặc biệt.' } ] },
      { id: 'snd', name: 'Ngữ âm & từ đồng âm', color: 'c', words: [
        { w: 'phonics', ipa: '/ˈfɑːnɪks/', pos: 'n', vi: 'phương pháp dạy đọc bằng ngữ âm', short: 'dạy đọc âm', book: true,
          ex: 'Phonics helps beginners connect letters to sounds.', exVi: 'Phương pháp ngữ âm giúp người mới nối chữ cái với âm.',
          qa: 'Ít gặp trong công việc QA. Nhớ để hiểu cả họ từ phon.' },
        { w: 'phonetic', ipa: '/fəˈnetɪk/', pos: 'adj', vi: 'thuộc ngữ âm; theo cách phát âm', short: 'thuộc ngữ âm',
          ex: 'The search supports phonetic matching, so "Jon" also finds "John".', exVi: 'Tìm kiếm hỗ trợ khớp theo phát âm, nên "Jon" cũng tìm ra "John".',
          qa: 'Test tìm kiếm tên người: các tên đọc giống nhau nhưng viết khác.' },
        { w: 'phoneme', ipa: '/ˈfoʊniːm/', pos: 'n', vi: 'âm vị, đơn vị âm nhỏ nhất', short: 'âm vị',
          ex: 'The voice assistant misses one phoneme and hears a different word.', exVi: 'Trợ lý giọng nói nghe thiếu một âm vị nên hiểu thành từ khác.',
          qa: 'Test nhận dạng giọng nói: giọng vùng miền, nói nhanh, có tiếng ồn xung quanh.' },
        { w: 'homophone', ipa: '/ˈhɑːməfoʊn/', pos: 'n', vi: 'từ đồng âm khác nghĩa', short: 'từ đồng âm',
          ex: '"Their" and "there" are homophones, so a spell checker may miss the mistake.', exVi: '"Their" và "there" là từ đồng âm, nên bộ kiểm tra chính tả có thể bỏ sót lỗi.',
          qa: 'Khi review văn bản giao diện tiếng Anh, đọc kỹ các cặp từ đồng âm: there/their, to/too, its/it\'s.' } ] }
    ] }
];
/* ===================== Các unit bổ sung (soạn theo ngữ cảnh QA) ===================== */
const W = (w, ipa, pos, vi, short, ex, exVi, qa) => ({ w, ipa, pos, vi, short, ex, exVi, qa });
const MORE = [
  { id: 'u13', no: 13, kind: 'Tiền tố', affix: 'dis-', meaning: 'không, ngược lại, tách ra', origin: 'gốc Latinh dis',
    tip: 'dis- đảo ngược hoặc bỏ ý của từ gốc: able → disable (làm cho không dùng được), connect → disconnect (ngắt kết nối), appear → disappear (biến mất).',
    branches: [
      { id: 'off', name: 'Tắt & ngắt', color: 'a', words: [
        W('disable', '/dɪsˈeɪbəl/', 'v', 'tắt, vô hiệu hoá', 'vô hiệu hoá', 'The Submit button stays disabled until all fields are valid.', 'Nút Gửi vẫn bị vô hiệu hoá cho đến khi mọi trường hợp lệ.', 'Kiểm tra trạng thái nút: bị tắt khi thiếu dữ liệu, bật lại khi đủ.'),
        W('disconnect', '/ˌdɪskəˈnekt/', 'v', 'ngắt kết nối', 'ngắt kết nối', 'The app should show a message when the network disconnects.', 'Ứng dụng phải hiện thông báo khi mạng bị ngắt.', 'Test bật chế độ máy bay giữa lúc đang thao tác.'),
        W('discontinue', '/ˌdɪskənˈtɪnjuː/', 'v', 'ngừng, ngưng hỗ trợ', 'ngừng hỗ trợ', 'This API version will be discontinued next year.', 'Phiên bản API này sẽ ngừng hỗ trợ vào năm sau.', 'Đọc release note để biết tính năng nào bị ngừng và cần test hồi quy.'),
        W('dismiss', '/dɪsˈmɪs/', 'v', 'đóng, bỏ qua (thông báo)', 'đóng thông báo', 'Users can dismiss the banner by tapping the X.', 'Người dùng đóng biểu ngữ bằng cách bấm dấu X.', 'Test banner có đóng được không và có hiện lại sau khi tải lại trang không.')] },
      { id: 'feel', name: 'Cảm xúc người dùng', color: 'b', words: [
        W('dislike', '/dɪsˈlaɪk/', 'v, n', 'không thích', 'không thích', 'Several users dislike the new menu layout.', 'Vài người dùng không thích bố cục menu mới.', 'Gặp trong phản hồi người dùng và đánh giá trên cửa hàng ứng dụng.'),
        W('disagree', '/ˌdɪsəˈɡriː/', 'v', 'không đồng ý', 'không đồng ý', 'The developer disagrees that this is a bug.', 'Lập trình viên không đồng ý rằng đây là lỗi.', 'Khi tranh luận bug hay feature, hãy kèm bằng chứng và tài liệu yêu cầu.'),
        W('dissatisfied', '/dɪsˈsætɪsfaɪd/', 'adj', 'không hài lòng', 'không hài lòng', 'Customers were dissatisfied with the slow checkout.', 'Khách hàng không hài lòng vì thanh toán chậm.', 'Liên quan test hiệu năng: thời gian phản hồi vượt ngưỡng.'),
        W('disappointed', '/ˌdɪsəˈpɔɪntɪd/', 'adj', 'thất vọng', 'thất vọng', 'Users were disappointed when the feature was removed.', 'Người dùng thất vọng khi tính năng bị gỡ.', 'Hay thấy trong đánh giá 1 sao. Đọc chúng để tìm lỗi bị bỏ sót.')] },
      { id: 'show', name: 'Hiện ra & biến mất', color: 'c', words: [
        W('display', '/dɪˈspleɪ/', 'v, n', 'hiển thị; màn hình', 'hiển thị', 'The price does not display correctly on small screens.', 'Giá không hiển thị đúng trên màn hình nhỏ.', 'Từ rất hay dùng trong bug report về giao diện.'),
        W('discover', '/dɪˈskʌvər/', 'v', 'phát hiện', 'phát hiện', 'I discovered a crash while testing the login page.', 'Tôi phát hiện một lỗi crash khi test trang đăng nhập.', 'Mở đầu mô tả bug: Discovered in build 2.4.1 on Android 14.'),
        W('disclose', '/dɪsˈkloʊz/', 'v', 'tiết lộ', 'tiết lộ', 'The error message must not disclose internal server details.', 'Thông báo lỗi không được tiết lộ chi tiết nội bộ của máy chủ.', 'Security test: lỗi có để lộ stack trace hoặc đường dẫn không.'),
        W('disappear', '/ˌdɪsəˈpɪr/', 'v', 'biến mất', 'biến mất', 'The cart items disappear after I refresh the page.', 'Các món trong giỏ biến mất sau khi tôi tải lại trang.', 'Mẫu câu rất phổ biến trong Steps to reproduce.')] }
    ] },
  { id: 'u31', no: 31, kind: 'Tiền tố', affix: 'pre-', meaning: 'trước', origin: 'gốc Latinh prae',
    tip: 'pre- = trước: view → preview (xem trước), condition → precondition (điều kiện có trước), vent → prevent (đến trước để chặn).',
    branches: [
      { id: 'before', name: 'Chuẩn bị trước', color: 'a', words: [
        W('precondition', '/ˌpriːkənˈdɪʃən/', 'n', 'điều kiện có trước', 'điều kiện trước', 'The precondition is that the user is already logged in.', 'Điều kiện trước là người dùng đã đăng nhập.', 'Mỗi test case nên ghi rõ Precondition.'),
        W('prerequisite', '/ˌpriːˈrekwəzɪt/', 'n', 'yêu cầu tiên quyết', 'yêu cầu trước', 'A test account is a prerequisite for this test.', 'Cần có tài khoản test trước khi chạy bài test này.', 'Có trong test plan: môi trường, dữ liệu, quyền truy cập.'),
        W('preview', '/ˈpriːvjuː/', 'n, v', 'xem trước', 'xem trước', 'The image preview does not load on slow networks.', 'Ảnh xem trước không tải được khi mạng chậm.', 'Test preview ảnh, tệp và email trước khi gửi.'),
        W('preload', '/ˌpriːˈloʊd/', 'v', 'tải trước', 'tải trước', 'The app preloads the next page to feel faster.', 'Ứng dụng tải trước trang kế tiếp để chạy nhanh hơn.', 'Test hiệu năng: tải trước có tốn dữ liệu di động không.')] },
      { id: 'guard', name: 'Dự đoán & ngăn chặn', color: 'b', words: [
        W('predict', '/prɪˈdɪkt/', 'v', 'dự đoán', 'dự đoán', 'We cannot predict every way users will break the app.', 'Chúng ta không thể dự đoán mọi cách người dùng làm hỏng ứng dụng.', 'Đây là lý do cần exploratory testing.'),
        W('prepare', '/prɪˈper/', 'v', 'chuẩn bị', 'chuẩn bị', 'Please prepare test data before the regression run.', 'Hãy chuẩn bị dữ liệu test trước đợt chạy hồi quy.', 'Chuẩn bị dữ liệu: tài khoản, đơn hàng, ảnh mẫu.'),
        W('prevent', '/prɪˈvent/', 'v', 'ngăn chặn', 'ngăn chặn', 'Validation should prevent invalid dates.', 'Validation phải ngăn các ngày không hợp lệ.', 'Test chặn dữ liệu xấu: ngày 31/02, chuỗi quá dài.'),
        W('precaution', '/prɪˈkɔːʃən/', 'n', 'biện pháp phòng ngừa', 'phòng ngừa', 'As a precaution, back up the database before the test.', 'Để phòng ngừa, hãy sao lưu cơ sở dữ liệu trước khi test.', 'Nên làm trước khi test trên môi trường dùng chung.')] },
      { id: 'early', name: 'Có sẵn & trước đó', color: 'c', words: [
        W('preset', '/ˈpriːset/', 'n, adj', 'cài đặt sẵn', 'cài sẵn', 'The preset filters are not saved after logout.', 'Các bộ lọc cài sẵn không được lưu sau khi đăng xuất.', 'Test các giá trị mặc định.'),
        W('previous', '/ˈpriːviəs/', 'adj', 'trước đó', 'trước đó', 'The bug did not exist in the previous version.', 'Lỗi này không có ở phiên bản trước.', 'So sánh với build trước để xác định hồi quy.'),
        W('premature', '/ˌpriːməˈtʃʊr/', 'adj', 'quá sớm', 'quá sớm', 'It is premature to release before the retest.', 'Phát hành trước khi test lại là quá sớm.', 'Dùng khi đề xuất hoãn release.'),
        W('prefix', '/ˈpriːfɪks/', 'n', 'tiền tố', 'tiền tố', 'Add a prefix such as TC_ to every test case ID.', 'Thêm tiền tố như TC_ vào mã của mọi test case.', 'Đặt tên mã: BUG-, TC-, REQ-.')] }
    ] },
  { id: 'u33', no: 33, kind: 'Tiền tố', affix: 're-', meaning: 'lại, trở lại', origin: 'gốc Latinh re',
    tip: 're- = lại: test → retest (test lại), load → reload (tải lại), open → reopen (mở lại).',
    branches: [
      { id: 'again', name: 'Làm lại & thử lại', color: 'a', words: [
        W('retest', '/ˌriːˈtest/', 'v', 'test lại', 'test lại', 'Please retest the fix on the staging server.', 'Hãy test lại bản sửa trên máy chủ staging.', 'Sau khi dev đóng bug, QA retest rồi mới Close.'),
        W('rerun', '/ˌriːˈrʌn/', 'v', 'chạy lại', 'chạy lại', 'Rerun the failed tests to check whether they are flaky.', 'Chạy lại các test thất bại để xem chúng có chập chờn không.', 'Test flaky: chạy lại vài lần xem kết quả có đổi không.'),
        W('reproduce', '/ˌriːprəˈduːs/', 'v', 'tái hiện', 'tái hiện', 'I cannot reproduce the bug on my device.', 'Tôi không tái hiện được lỗi trên thiết bị của mình.', 'Cụm quen thuộc: cannot reproduce, Steps to reproduce.'),
        W('retry', '/ˌriːˈtraɪ/', 'v', 'thử lại', 'thử lại', 'The app should retry the request when the network drops.', 'Ứng dụng nên thử lại yêu cầu khi mạng bị rớt.', 'Test cơ chế retry: số lần thử, thời gian chờ.')] },
      { id: 'back', name: 'Khôi phục & khởi động', color: 'b', words: [
        W('reload', '/ˌriːˈloʊd/', 'v', 'tải lại', 'tải lại', 'The error goes away after I reload the page.', 'Lỗi biến mất sau khi tôi tải lại trang.', 'Ghi trong bug: có còn lỗi sau khi reload không.'),
        W('restore', '/rɪˈstɔːr/', 'v', 'khôi phục', 'khôi phục', 'Restore the default settings and try again.', 'Khôi phục cài đặt mặc định rồi thử lại.', 'Test sao lưu và khôi phục dữ liệu.'),
        W('reset', '/ˌriːˈset/', 'v, n', 'đặt lại', 'đặt lại', 'The password reset email never arrives.', 'Email đặt lại mật khẩu không bao giờ đến.', 'Luồng quên mật khẩu: link hết hạn, dùng lại link cũ.'),
        W('restart', '/ˌriːˈstɑːrt/', 'v', 'khởi động lại', 'khởi động lại', 'The crash happens after I restart the app.', 'Lỗi crash xảy ra sau khi tôi khởi động lại ứng dụng.', 'Test dữ liệu còn nguyên sau khi restart.')] },
      { id: 'look', name: 'Xem lại & mở lại', color: 'c', words: [
        W('review', '/rɪˈvjuː/', 'v, n', 'xem xét, đánh giá', 'xem xét', 'Please review my test cases before the sprint starts.', 'Hãy xem lại các test case của tôi trước khi sprint bắt đầu.', 'Review test case, review code, review yêu cầu.'),
        W('revise', '/rɪˈvaɪz/', 'v', 'sửa đổi', 'sửa đổi', 'We revised the requirement after the demo.', 'Chúng tôi sửa lại yêu cầu sau buổi demo.', 'Khi yêu cầu đổi, cập nhật test case tương ứng.'),
        W('rework', '/ˌriːˈwɜːrk/', 'v, n', 'làm lại', 'làm lại', 'Poor requirements lead to a lot of rework.', 'Yêu cầu kém dẫn tới phải làm lại nhiều.', 'Một chỉ số chất lượng: bao nhiêu việc phải rework.'),
        W('reopen', '/ˌriːˈoʊpən/', 'v', 'mở lại', 'mở lại', 'I reopened the ticket because the bug is still there.', 'Tôi mở lại ticket vì lỗi vẫn còn.', 'Trạng thái Reopened trong Jira.')] }
    ] },
  { id: 'u39', no: 39, kind: 'Tiền tố', affix: 'un-', meaning: 'không (đi với tính từ, phân từ) · ngược lại (đi với động từ)', core: 'không / ngược', origin: 'tiếng Anh cổ: un- (không) và on-/un- (đảo ngược) là hai tiền tố khác nguồn',
    tip: 'un- viết giống nhau nhưng có hai nghĩa tuỳ gốc đi kèm. (1) un- + tính từ hoặc phân từ = không: unstable (không ổn định), unknown (không được biết). (2) un- + động từ = làm ngược lại: undo (làm lại từ đầu thành chưa làm), unlock (mở khoá). Gặp từ un-, hãy xem phần còn lại là tính từ hay động từ trước.',
    branches: [
      { id: 'adj', name: 'Không: + tính từ', color: 'a', m: 'không', words: [
        W('unable', '/ʌnˈeɪbəl/', 'adj', 'không thể', 'không thể', 'Users are unable to upload files larger than 5 MB.', 'Người dùng không thể tải lên tệp lớn hơn 5 MB.', 'Mẫu câu hay gặp: Unable to log in.'),
        W('unstable', '/ʌnˈsteɪbəl/', 'adj', 'không ổn định', 'không ổn định', 'The build is unstable, so we paused the testing.', 'Bản build không ổn định nên chúng tôi tạm dừng test.', 'Smoke test hỏng nghĩa là build không ổn định.'),
        W('unresponsive', '/ˌʌnrɪˈspɑːnsɪv/', 'adj', 'không phản hồi', 'không phản hồi', 'The screen becomes unresponsive after three taps.', 'Màn hình không phản hồi sau ba lần chạm.', 'Ứng dụng bị treo, đơ.'),
        W('unavailable', '/ˌʌnəˈveɪləbəl/', 'adj', 'không khả dụng', 'không khả dụng', 'The service is temporarily unavailable.', 'Dịch vụ tạm thời không khả dụng.', 'Mã 503 Service Unavailable.')] },
      { id: 'verb', name: 'Ngược: + động từ', color: 'b', m: 'làm ngược lại', words: [
        W('undo', '/ʌnˈduː/', 'v', 'hoàn tác', 'hoàn tác', 'The undo button should restore the deleted item.', 'Nút hoàn tác phải khôi phục mục đã xoá.', 'Test Ctrl+Z và hoàn tác nhiều bước.'),
        W('unlock', '/ʌnˈlɑːk/', 'v', 'mở khoá', 'mở khoá', 'The account stays locked even after the admin unlocks it.', 'Tài khoản vẫn bị khoá sau khi quản trị viên mở khoá.', 'Đăng nhập sai nhiều lần thì khoá, nhớ test cả bước mở khoá.'),
        W('uninstall', '/ˌʌnɪnˈstɔːl/', 'v', 'gỡ cài đặt', 'gỡ cài đặt', 'Uninstall the old version before you install the new one.', 'Hãy gỡ phiên bản cũ trước khi cài bản mới.', 'Test cài mới, nâng cấp, gỡ rồi cài lại.'),
        W('unsubscribe', '/ˌʌnsəbˈskraɪb/', 'v', 'huỷ đăng ký', 'huỷ đăng ký', 'The unsubscribe link in the email does not work.', 'Liên kết huỷ đăng ký trong email không hoạt động.', 'Kiểm tra mọi link trong email marketing.')] },
      { id: 'ed', name: 'Không: + phân từ -ed', color: 'c', m: 'không', words: [
        W('unexpected', '/ˌʌnɪkˈspektɪd/', 'adj', 'bất ngờ, không mong đợi', 'bất ngờ', 'An unexpected error occurred.', 'Đã xảy ra một lỗi không mong đợi.', 'Thông báo lỗi chung: test xem có kèm hướng xử lý không.'),
        W('unknown', '/ʌnˈnoʊn/', 'adj', 'không rõ', 'không rõ', 'The log shows an unknown error code.', 'Log hiện mã lỗi không xác định.', 'Gặp ở Unknown error và trạng thái Unknown.'),
        W('unsupported', '/ˌʌnsəˈpɔːrtɪd/', 'adj', 'không được hỗ trợ', 'không hỗ trợ', 'The file format is unsupported.', 'Định dạng tệp không được hỗ trợ.', 'Test tải tệp sai định dạng như exe, rar.'),
        W('unauthorized', '/ʌnˈɔːθəraɪzd/', 'adj', 'không được phép', 'không được phép', 'The API returns 401 Unauthorized without a token.', 'API trả về 401 Unauthorized khi thiếu token.', 'Test API: không token, token hết hạn, sai quyền.')] }
    ] },
  { id: 'u66', no: 66, kind: 'Gốc từ', affix: 'spect', meaning: 'nhìn, xem xét', origin: 'gốc Latinh specere',
    tip: 'spect = nhìn: in- (vào trong) + spect = nhìn kỹ vào; ex- (ra ngoài) + spect = nhìn ra phía trước, tức mong đợi; re- + spect = nhìn lại, tức tôn trọng.',
    branches: [
      { id: 'check', name: 'Kiểm tra & nhìn lại', color: 'a', words: [
        W('inspect', '/ɪnˈspekt/', 'v', 'kiểm tra kỹ', 'kiểm tra kỹ', 'Inspect the element to find the correct locator.', 'Hãy kiểm tra phần tử để tìm locator đúng.', 'Chuột phải rồi chọn Inspect trong DevTools.'),
        W('inspection', '/ɪnˈspekʃən/', 'n', 'cuộc kiểm tra, rà soát', 'rà soát', 'The code inspection found three security issues.', 'Đợt rà soát mã tìm ra ba vấn đề bảo mật.', 'Một dạng review kỹ thuật tĩnh trong ISTQB.'),
        W('retrospective', '/ˌretrəˈspektɪv/', 'n', 'buổi nhìn lại', 'buổi nhìn lại', 'We discussed the missed bugs in the sprint retrospective.', 'Chúng tôi bàn về các lỗi bị bỏ sót trong buổi retrospective của sprint.', 'Buổi họp cuối sprint trong Scrum.'),
        W('suspect', '/səˈspekt/', 'v', 'nghi ngờ', 'nghi ngờ', 'I suspect the cache is causing this problem.', 'Tôi nghi bộ nhớ đệm gây ra vấn đề này.', 'Nêu giả thuyết nguyên nhân lỗi: I suspect...')] },
      { id: 'expect', name: 'Kỳ vọng & góc nhìn', color: 'b', words: [
        W('expect', '/ɪkˈspekt/', 'v', 'mong đợi', 'mong đợi', 'Expected result: the order is saved.', 'Kết quả mong đợi: đơn hàng được lưu.', 'Luôn có cặp Expected result và Actual result.'),
        W('expectation', '/ˌekspekˈteɪʃən/', 'n', 'kỳ vọng', 'kỳ vọng', 'The app did not meet user expectations.', 'Ứng dụng không đáp ứng kỳ vọng của người dùng.', 'Nhiều lỗi nằm ở yêu cầu ngầm định của người dùng.'),
        W('aspect', '/ˈæspekt/', 'n', 'khía cạnh', 'khía cạnh', 'We tested every aspect of the payment flow.', 'Chúng tôi test mọi khía cạnh của luồng thanh toán.', 'Các khía cạnh: chức năng, hiệu năng, bảo mật.'),
        W('perspective', '/pərˈspektɪv/', 'n', 'góc nhìn', 'góc nhìn', 'Look at the bug from the user perspective.', 'Hãy nhìn lỗi từ góc độ người dùng.', 'Tư duy QA: đứng ở góc nhìn người dùng.')] },
      { id: 'honor', name: 'Tôn trọng & viễn cảnh', color: 'c', words: [
        W('respect', '/rɪˈspekt/', 'v', 'tôn trọng', 'tôn trọng', 'The layout should respect the font size chosen by the user.', 'Giao diện phải tôn trọng cỡ chữ người dùng đã chọn.', 'Hay gặp trong accessibility test.'),
        W('respectively', '/rɪˈspektɪvli/', 'adv', 'lần lượt', 'lần lượt', 'The pass and fail counts are 90 and 10, respectively.', 'Số test đạt và hỏng lần lượt là 90 và 10.', 'Dùng khi viết báo cáo kết quả.'),
        W('prospect', '/ˈprɑːspekt/', 'n', 'triển vọng, viễn cảnh', 'viễn cảnh', 'The prospect of a late release worries the team.', 'Viễn cảnh phát hành trễ làm cả nhóm lo.', 'Dùng trong họp đánh giá rủi ro.'),
        W('spectrum', '/ˈspektrəm/', 'n', 'dải, phổ', 'dải, phổ', 'Test a wide spectrum of devices, from cheap to premium.', 'Hãy test một dải thiết bị rộng, từ rẻ đến cao cấp.', 'Dải thiết bị, dải giá trị.')] }
    ] },
  { id: 'u67', no: 67, kind: 'Gốc từ', affix: 'struct', meaning: 'xây dựng, sắp xếp', origin: 'gốc Latinh struere',
    tip: 'struct = xây: con- (cùng nhau) + struct = xây lên; in- + struct = dựng kiến thức cho người khác, tức hướng dẫn; de- + struct = xây ngược lại, tức phá bỏ.',
    branches: [
      { id: 'build', name: 'Cấu trúc & hạ tầng', color: 'a', words: [
        W('structure', '/ˈstrʌktʃər/', 'n', 'cấu trúc', 'cấu trúc', 'The JSON structure is different from the specification.', 'Cấu trúc JSON khác với tài liệu đặc tả.', 'Test API: kiểm tra cấu trúc của response.'),
        W('construct', '/kənˈstrʌkt/', 'v', 'xây dựng, dựng', 'xây dựng', 'Construct the request with a valid header.', 'Hãy dựng yêu cầu với header hợp lệ.', 'Dựng request thủ công trong Postman.'),
        W('infrastructure', '/ˈɪnfrəstrʌktʃər/', 'n', 'hạ tầng', 'hạ tầng', 'One test failed because of an infrastructure problem.', 'Một test thất bại do sự cố hạ tầng.', 'Phân biệt lỗi ứng dụng với lỗi hạ tầng như máy chủ hay mạng.'),
        W('reconstruct', '/ˌriːkənˈstrʌkt/', 'v', 'dựng lại', 'dựng lại', 'We reconstructed the issue from the logs.', 'Chúng tôi dựng lại sự cố từ log.', 'Dựng lại hiện trường khi không tái hiện được lỗi.')] },
      { id: 'guide', name: 'Hướng dẫn', color: 'b', words: [
        W('instruct', '/ɪnˈstrʌkt/', 'v', 'chỉ dẫn', 'chỉ dẫn', 'The pop-up instructs users to enter a valid email.', 'Cửa sổ nhỏ hướng dẫn người dùng nhập email hợp lệ.', 'Kiểm tra câu chữ hướng dẫn trên giao diện.'),
        W('instruction', '/ɪnˈstrʌkʃən/', 'n', 'hướng dẫn', 'hướng dẫn', 'Follow the installation instructions in the README.', 'Làm theo hướng dẫn cài đặt trong README.', 'Test cài đặt đúng theo tài liệu.'),
        W('instructor', '/ɪnˈstrʌktər/', 'n', 'người hướng dẫn', 'giảng viên', 'Our instructor showed us how to write test cases.', 'Giảng viên chỉ chúng tôi cách viết test case.', 'Gặp khi học khoá QA.'),
        W('constructive', '/kənˈstrʌktɪv/', 'adj', 'mang tính xây dựng', 'xây dựng', 'Give constructive feedback in the code review.', 'Hãy góp ý mang tính xây dựng khi review code.', 'Viết bug lịch sự, tập trung vào sản phẩm.')] },
      { id: 'break', name: 'Phá bỏ & cản trở', color: 'c', words: [
        W('destroy', '/dɪˈstrɔɪ/', 'v', 'phá huỷ', 'phá huỷ', 'A bad script can destroy the test data.', 'Một script xấu có thể phá hỏng dữ liệu test.', 'Cẩn thận khi chạy script xoá trên môi trường dùng chung.'),
        W('destructive', '/dɪˈstrʌktɪv/', 'adj', 'có tính phá huỷ', 'phá huỷ', 'A destructive action needs a confirmation dialog.', 'Hành động có tính phá huỷ cần hộp thoại xác nhận.', 'Test xoá tài khoản: có hỏi xác nhận không.'),
        W('obstruct', '/əbˈstrʌkt/', 'v', 'cản trở, che', 'cản trở', 'The cookie banner obstructs the Pay button.', 'Biểu ngữ cookie che mất nút Thanh toán.', 'Lỗi giao diện: phần tử bị che.'),
        W('restructure', '/ˌriːˈstrʌktʃər/', 'v', 'tái cấu trúc', 'tái cấu trúc', 'The team restructured the test suite to run faster.', 'Nhóm tái cấu trúc bộ test để chạy nhanh hơn.', 'Refactor bộ automation.')] }
    ] },
  { id: 'u72', no: 72, kind: 'Hậu tố', affix: '-able/-ible', meaning: 'có thể được', origin: 'gốc Latinh -abilis, -ibilis',
    tip: '-able/-ible = có thể được làm gì: test → testable (kiểm thử được), use → usable (dùng được), flex → flexible (uốn được).',
    branches: [
      { id: 'qual', name: 'Chất lượng sản phẩm', color: 'a', words: [
        W('testable', '/ˈtestəbəl/', 'adj', 'có thể kiểm thử', 'test được', 'Every requirement must be testable.', 'Mọi yêu cầu phải kiểm thử được.', 'Yêu cầu mơ hồ như "chạy nhanh" thì không testable.'),
        W('usable', '/ˈjuːzəbəl/', 'adj', 'dùng được', 'dùng được', 'The form is barely usable on a phone.', 'Biểu mẫu gần như không dùng được trên điện thoại.', 'Liên quan usability test.'),
        W('reliable', '/rɪˈlaɪəbəl/', 'adj', 'đáng tin cậy', 'đáng tin cậy', 'Flaky tests are not reliable.', 'Test hay chập chờn thì không đáng tin.', 'Một thuộc tính chất lượng phần mềm.'),
        W('scalable', '/ˈskeɪləbəl/', 'adj', 'mở rộng được', 'mở rộng được', 'The system must be scalable for Black Friday traffic.', 'Hệ thống phải mở rộng được cho lượng truy cập ngày Black Friday.', 'Load test và stress test.')] },
      { id: 'access', name: 'Dễ dùng & tương thích', color: 'b', words: [
        W('accessible', '/əkˈsesəbəl/', 'adj', 'dễ tiếp cận', 'dễ tiếp cận', 'Buttons must be accessible by keyboard.', 'Các nút phải thao tác được bằng bàn phím.', 'Accessibility test: bàn phím, trình đọc màn hình.'),
        W('compatible', '/kəmˈpætəbəl/', 'adj', 'tương thích', 'tương thích', 'The app is not compatible with older browsers.', 'Ứng dụng không tương thích với trình duyệt cũ.', 'Compatibility test.'),
        W('flexible', '/ˈfleksəbəl/', 'adj', 'linh hoạt', 'linh hoạt', 'A flexible layout adapts to any screen size.', 'Bố cục linh hoạt thích ứng với mọi cỡ màn hình.', 'Responsive test.'),
        W('visible', '/ˈvɪzəbəl/', 'adj', 'nhìn thấy được', 'nhìn thấy', 'The error message is not visible on small screens.', 'Thông báo lỗi không nhìn thấy được trên màn hình nhỏ.', 'Trong Selenium: phần tử có visible hay không.')] },
      { id: 'accept', name: 'Chấp nhận & lặp lại', color: 'c', words: [
        W('acceptable', '/əkˈseptəbəl/', 'adj', 'chấp nhận được', 'chấp nhận được', 'A response time under two seconds is acceptable.', 'Thời gian phản hồi dưới hai giây là chấp nhận được.', 'Tiêu chí chấp nhận (acceptance criteria).'),
        W('reproducible', '/ˌriːprəˈduːsəbəl/', 'adj', 'tái hiện được', 'tái hiện được', 'The bug is reproducible on every attempt.', 'Lỗi tái hiện được ở mọi lần thử.', 'Ghi mức độ tái hiện: Always, Sometimes, Rarely.'),
        W('available', '/əˈveɪləbəl/', 'adj', 'có sẵn', 'có sẵn', 'The new feature is available in the latest build.', 'Tính năng mới có sẵn ở bản build mới nhất.', 'Kiểm tra môi trường test đã sẵn sàng chưa.'),
        W('predictable', '/prɪˈdɪktəbəl/', 'adj', 'dự đoán được', 'dự đoán được', 'The app should behave in a predictable way.', 'Ứng dụng nên hoạt động theo cách dự đoán được.', 'Kết quả test phải xác định, không ngẫu nhiên.')] }
    ] },
  { id: 'u89', no: 89, kind: 'Hậu tố', affix: '-less', meaning: 'không có, thiếu', origin: 'tiếng Anh cổ lēas',
    tip: '-less = không có: use + less = useless (không có ích), wire + less = wireless (không dây), flaw + less = flawless (không tì vết).',
    branches: [
      { id: 'vain', name: 'Vô ích & vô nghĩa', color: 'a', words: [
        W('useless', '/ˈjuːsləs/', 'adj', 'vô dụng', 'vô dụng', 'The error message is useless because it has no details.', 'Thông báo lỗi vô dụng vì không có chi tiết.', 'Test thông báo lỗi có thực sự hữu ích không.'),
        W('meaningless', '/ˈmiːnɪŋləs/', 'adj', 'vô nghĩa', 'vô nghĩa', 'Meaningless error codes confuse users.', 'Mã lỗi vô nghĩa làm người dùng rối.', 'Mã lỗi nên đi kèm mô tả dễ hiểu.'),
        W('worthless', '/ˈwɜːrθləs/', 'adj', 'vô giá trị', 'vô giá trị', 'A test that never fails is worthless.', 'Một test không bao giờ thất bại thì vô giá trị.', 'Test không bắt được lỗi thì không nên giữ.'),
        W('pointless', '/ˈpɔɪntləs/', 'adj', 'vô ích', 'vô ích', 'It is pointless to retest without a fix.', 'Test lại khi chưa có bản sửa là vô ích.', 'Chưa sửa thì chưa retest.')] },
      { id: 'flow', name: 'Liền mạch & không dây', color: 'b', words: [
        W('wireless', '/ˈwaɪərləs/', 'adj', 'không dây', 'không dây', 'The app loses data on a weak wireless signal.', 'Ứng dụng mất dữ liệu khi sóng không dây yếu.', 'Test mạng yếu và chuyển từ Wi-Fi sang 4G.'),
        W('seamless', '/ˈsiːmləs/', 'adj', 'liền mạch', 'liền mạch', 'Switching from Wi-Fi to 4G should be seamless.', 'Chuyển từ Wi-Fi sang 4G phải liền mạch.', 'Trải nghiệm không bị gián đoạn.'),
        W('effortless', '/ˈefərtləs/', 'adj', 'dễ dàng', 'dễ dàng', 'Checkout should feel effortless for new users.', 'Thanh toán phải dễ dàng với người dùng mới.', 'Dùng trong UX test.'),
        W('stateless', '/ˈsteɪtləs/', 'adj', 'không lưu trạng thái', 'phi trạng thái', 'REST APIs are stateless, so each request needs a token.', 'REST API không lưu trạng thái, nên mỗi yêu cầu cần token.', 'Câu hay gặp khi phỏng vấn QA về API.')] },
      { id: 'risk', name: 'Lỗi & rủi ro', color: 'c', words: [
        W('flawless', '/ˈflɔːləs/', 'adj', 'hoàn hảo, không tì vết', 'không tì vết', 'No release is flawless, so we test until the risk is low.', 'Không bản phát hành nào hoàn hảo, nên chúng tôi test đến khi rủi ro thấp.', 'Không có phần mềm nào hoàn toàn không lỗi.'),
        W('careless', '/ˈkerləs/', 'adj', 'cẩu thả', 'cẩu thả', 'A careless copy-paste caused the wrong price.', 'Một lần sao chép cẩu thả gây ra sai giá.', 'Lỗi do con người.'),
        W('endless', '/ˈendləs/', 'adj', 'vô tận', 'vô tận', 'The page shows an endless loading spinner.', 'Trang hiện vòng xoay tải vô tận.', 'Bug treo ở trạng thái loading.'),
        W('harmless', '/ˈhɑːrmləs/', 'adj', 'vô hại', 'vô hại', 'This warning is harmless and can be ignored.', 'Cảnh báo này vô hại và có thể bỏ qua.', 'Dùng khi phân loại mức độ nghiêm trọng.')] }
    ] }
];
UNITS.push(...MORE);
/* ===================== Đợt 2 ===================== */
const MORE2 = [
  { id: 'u20', no: 20, kind: 'Tiền tố', affix: 'inter-', meaning: 'giữa, lẫn nhau', origin: 'gốc Latinh inter',
    tip: 'inter- = giữa, qua lại: face (mặt) → interface (mặt tiếp giáp giữa hai bên), act → interact (tác động qua lại), national → international (giữa các quốc gia).',
    branches: [
      { id: 'ui', name: 'Giao diện & tương tác', color: 'a', words: [
        W('interface', '/ˈɪntərfeɪs/', 'n', 'giao diện', 'giao diện', 'The API interface changed without notice.', 'Giao diện API thay đổi mà không báo trước.', 'UI là giao diện người dùng, còn API là giao diện giữa hai hệ thống.'),
        W('interact', '/ˌɪntərˈækt/', 'v', 'tương tác', 'tương tác', 'Users interact with the app through gestures.', 'Người dùng tương tác với ứng dụng bằng cử chỉ.', 'Test thao tác: chạm, vuốt, kéo, nhấn giữ.'),
        W('interaction', '/ˌɪntərˈækʃən/', 'n', 'sự tương tác', 'sự tương tác', 'Each interaction should give visible feedback.', 'Mỗi lần tương tác phải có phản hồi nhìn thấy được.', 'Test các trạng thái hover, focus, loading.'),
        W('interactive', '/ˌɪntərˈæktɪv/', 'adj', 'có tương tác', 'có tương tác', 'The chart is interactive, so users can zoom in.', 'Biểu đồ có tương tác nên người dùng phóng to được.', 'Phần tử tương tác cần đủ lớn để chạm.')] },
      { id: 'gap', name: 'Gián đoạn & khoảng cách', color: 'b', words: [
        W('interrupt', '/ˌɪntəˈrʌpt/', 'v', 'ngắt, làm gián đoạn', 'làm gián đoạn', 'A phone call can interrupt the video playback.', 'Cuộc gọi đến có thể làm gián đoạn video đang phát.', 'Interruption testing: cuộc gọi, tin nhắn, pin yếu.'),
        W('intermittent', '/ˌɪntərˈmɪtənt/', 'adj', 'chập chờn, lúc có lúc không', 'chập chờn', 'This is an intermittent bug that appears once in ten runs.', 'Đây là lỗi chập chờn, mười lần chạy mới xuất hiện một lần.', 'Ghi rõ tần suất xuất hiện trong bug report.'),
        W('interval', '/ˈɪntərvəl/', 'n', 'khoảng thời gian', 'khoảng thời gian', 'The app syncs data at a fixed interval.', 'Ứng dụng đồng bộ dữ liệu theo một khoảng thời gian cố định.', 'Test cơ chế polling và tự động làm mới.'),
        W('interference', '/ˌɪntərˈfɪrəns/', 'n', 'nhiễu, sự can thiệp', 'nhiễu sóng', 'Signal interference breaks the Bluetooth connection.', 'Nhiễu sóng làm đứt kết nối Bluetooth.', 'Test ở nơi có nhiều thiết bị cùng phát sóng.')] },
      { id: 'link', name: 'Liên thông & quốc tế', color: 'c', words: [
        W('international', '/ˌɪntərˈnæʃənəl/', 'adj', 'quốc tế', 'quốc tế', 'International users see prices in their own currency.', 'Người dùng quốc tế thấy giá theo tiền tệ của họ.', 'Localization: ngày, tiền tệ, ngôn ngữ.'),
        W('interoperable', '/ˌɪntərˈɑːpərəbəl/', 'adj', 'có khả năng liên thông', 'liên thông', 'The two systems must be interoperable.', 'Hai hệ thống phải liên thông được với nhau.', 'Interoperability testing là một thuật ngữ trong ISTQB.'),
        W('interchange', '/ˈɪntərtʃeɪndʒ/', 'n, v', 'trao đổi, hoán đổi', 'trao đổi', 'The tool supports data interchange in JSON.', 'Công cụ hỗ trợ trao đổi dữ liệu bằng JSON.', 'Kiểm tra định dạng dữ liệu giữa các hệ thống.'),
        W('intermediate', '/ˌɪntərˈmiːdiət/', 'adj', 'trung gian, trung cấp', 'trung gian', 'The intermediate result is stored in a temporary file.', 'Kết quả trung gian được lưu trong một tệp tạm.', 'Dữ liệu trung gian cũng cần được dọn sau test.')] }
    ] },
  { id: 'u24', no: 24, kind: 'Tiền tố', affix: 'multi-', meaning: 'nhiều', origin: 'gốc Latinh multus',
    tip: 'multi- = nhiều: language → multilingual (nhiều ngôn ngữ), platform → multiplatform (nhiều nền tảng), step → multistep (nhiều bước).',
    branches: [
      { id: 'many', name: 'Nhiều hơn một', color: 'a', words: [
        W('multiple', '/ˈmʌltɪpəl/', 'adj', 'nhiều', 'nhiều', 'Multiple users reported the same crash.', 'Nhiều người dùng báo cùng một lỗi crash.', 'Gộp các bug trùng lặp thành một ticket.'),
        W('multiply', '/ˈmʌltɪplaɪ/', 'v', 'nhân lên', 'nhân lên', 'Retesting every device multiplies the effort.', 'Test lại trên mọi thiết bị làm công sức nhân lên nhiều lần.', 'Dùng ma trận thiết bị để chọn mẫu hợp lý.'),
        W('multitask', '/ˈmʌltitæsk/', 'v', 'làm nhiều việc cùng lúc', 'đa nhiệm', 'The app must survive when the user multitasks.', 'Ứng dụng phải chạy ổn khi người dùng chuyển đổi nhiều ứng dụng.', 'Đưa ứng dụng xuống nền rồi quay lại.'),
        W('multimedia', '/ˌmʌltiˈmiːdiə/', 'n', 'đa phương tiện', 'đa phương tiện', 'Multimedia files need extra storage.', 'Tệp đa phương tiện cần thêm dung lượng lưu trữ.', 'Test ảnh, âm thanh và video.')] },
      { id: 'wide', name: 'Đa nền tảng & vùng', color: 'b', words: [
        W('multiplatform', '/ˌmʌltiˈplætfɔːrm/', 'adj', 'đa nền tảng', 'đa nền tảng', 'The tool is multiplatform: Windows, macOS and Linux.', 'Công cụ chạy trên nhiều nền tảng: Windows, macOS và Linux.', 'Test chéo nền tảng.'),
        W('multilingual', '/ˌmʌltiˈlɪŋɡwəl/', 'adj', 'đa ngôn ngữ', 'đa ngôn ngữ', 'A multilingual site must not break on long translations.', 'Trang đa ngôn ngữ không được vỡ khi bản dịch dài.', 'Tiếng Đức hay dài, còn tiếng Nhật không có khoảng trắng giữa từ.'),
        W('multinational', '/ˌmʌltiˈnæʃənəl/', 'adj', 'đa quốc gia', 'đa quốc gia', 'A multinational client needs reports in several time zones.', 'Một khách hàng đa quốc gia cần báo cáo theo nhiều múi giờ.', 'Test múi giờ và định dạng ngày.'),
        W('multicurrency', '/ˌmʌltiˈkɜːrənsi/', 'adj', 'nhiều loại tiền tệ', 'nhiều tiền tệ', 'The shop supports multicurrency checkout.', 'Cửa hàng hỗ trợ thanh toán bằng nhiều loại tiền tệ.', 'Test tỉ giá và làm tròn số.')] },
      { id: 'layer', name: 'Nhiều người & nhiều bước', color: 'c', words: [
        W('multiuser', '/ˌmʌltiˈjuːzər/', 'adj', 'nhiều người dùng', 'nhiều người dùng', 'A multiuser system needs concurrency tests.', 'Hệ thống nhiều người dùng cần test đồng thời.', 'Hai người cùng sửa một bản ghi thì sao?'),
        W('multithreaded', '/ˌmʌltiˈθredɪd/', 'adj', 'đa luồng', 'đa luồng', 'Multithreaded code can cause race conditions.', 'Mã đa luồng có thể gây lỗi tranh chấp tài nguyên.', 'Race condition rất khó tái hiện.'),
        W('multistep', '/ˈmʌltistep/', 'adj', 'nhiều bước', 'nhiều bước', 'The multistep form saves progress on each page.', 'Biểu mẫu nhiều bước lưu tiến độ ở từng trang.', 'Test quay lại bước trước xem dữ liệu còn không.'),
        W('multiplayer', '/ˌmʌltiˈpleɪər/', 'adj, n', 'nhiều người chơi', 'nhiều người chơi', 'Lag in a multiplayer game ruins the match.', 'Độ trễ trong game nhiều người chơi làm hỏng trận đấu.', 'Test mạng yếu và mất kết nối giữa trận.')] }
    ] },
  { id: 'u28', no: 28, kind: 'Tiền tố', affix: 'over-', meaning: 'quá, vượt, phủ lên', origin: 'tiếng Anh cổ ofer',
    tip: 'over- = ở trên hoặc quá mức: load → overload (chất quá nặng), flow → overflow (chảy tràn), view → overview (nhìn bao quát từ trên).',
    branches: [
      { id: 'load', name: 'Quá tải & ghi đè', color: 'a', words: [
        W('overload', '/ˌoʊvərˈloʊd/', 'v, n', 'quá tải', 'quá tải', 'The server overloads when 5,000 users log in.', 'Máy chủ quá tải khi 5.000 người cùng đăng nhập.', 'Load test và stress test.'),
        W('overflow', '/ˌoʊvərˈfloʊ/', 'v, n', 'tràn', 'tràn', 'Long text overflows the button on small screens.', 'Chữ dài bị tràn khỏi nút trên màn hình nhỏ.', 'Lỗi giao diện rất hay gặp. Trong bảo mật còn có buffer overflow.'),
        W('overwrite', '/ˌoʊvərˈraɪt/', 'v', 'ghi đè', 'ghi đè', 'Saving twice overwrites the previous draft.', 'Lưu hai lần sẽ ghi đè bản nháp trước.', 'Test mất dữ liệu khi hai người cùng sửa.'),
        W('override', '/ˌoʊvərˈraɪd/', 'v', 'bỏ qua, ghi đè quy tắc', 'bỏ qua quy tắc', 'The admin can override the default limit.', 'Quản trị viên có thể bỏ qua giới hạn mặc định.', 'Test phân quyền: ai được phép override.')] },
      { id: 'look', name: 'Tổng quan & bỏ sót', color: 'b', words: [
        W('overview', '/ˈoʊvərvjuː/', 'n', 'tổng quan', 'tổng quan', 'Read the overview before writing test cases.', 'Hãy đọc phần tổng quan trước khi viết test case.', 'Hiểu bức tranh lớn trước khi vào chi tiết.'),
        W('overlook', '/ˌoʊvərˈlʊk/', 'v', 'bỏ sót, nhìn sót', 'bỏ sót', 'We overlooked an edge case in the discount rule.', 'Chúng tôi bỏ sót một trường hợp biên trong quy tắc giảm giá.', 'Nguyên nhân phổ biến của lỗi lọt ra production.'),
        W('overall', '/ˌoʊvərˈɔːl/', 'adj, adv', 'tổng thể', 'tổng thể', 'The overall pass rate is 96 percent.', 'Tỉ lệ đạt tổng thể là 96 phần trăm.', 'Dùng trong báo cáo kết quả test.'),
        W('overdue', '/ˌoʊvərˈduː/', 'adj', 'quá hạn', 'quá hạn', 'Three bug fixes are overdue.', 'Ba bản sửa lỗi đã quá hạn.', 'Theo dõi các ticket quá hạn trong Jira.')] },
      { id: 'cover', name: 'Chồng lên & quá mức', color: 'c', words: [
        W('overlap', '/ˌoʊvərˈlæp/', 'v, n', 'chồng lên nhau', 'chồng lên', 'The menu overlaps the content on tablets.', 'Menu chồng lên nội dung trên máy tính bảng.', 'Lỗi giao diện chồng chéo.'),
        W('overlay', '/ˈoʊvərleɪ/', 'n', 'lớp phủ', 'lớp phủ', 'The loading overlay never disappears.', 'Lớp phủ đang tải không bao giờ biến mất.', 'Kiểm tra lớp phủ có chặn thao tác bên dưới đúng không.'),
        W('overuse', '/ˌoʊvərˈjuːz/', 'v', 'dùng quá mức', 'dùng quá mức', 'Overusing the camera drains the battery.', 'Dùng camera quá nhiều làm hao pin.', 'Test tiêu hao pin và dữ liệu di động.'),
        W('overheat', '/ˌoʊvərˈhiːt/', 'v', 'quá nóng', 'quá nóng', 'The phone overheats during the stress test.', 'Điện thoại bị quá nóng khi test tải nặng.', 'Nên test trên thiết bị thật, không chỉ giả lập.')] }
    ] },
  { id: 'u50', no: 50, kind: 'Gốc từ', affix: 'form', meaning: 'hình dạng, hình thành', origin: 'gốc Latinh forma',
    tip: 'form = hình dạng: trans- (qua) + form = đổi hình dạng; per- (hoàn toàn) + form = làm cho thành hình, tức thực hiện; in- + form = đặt hình dạng vào đầu người khác, tức thông báo.',
    branches: [
      { id: 'shape', name: 'Biểu mẫu & định dạng', color: 'a', words: [
        W('form', '/fɔːrm/', 'n, v', 'biểu mẫu; hình thành', 'biểu mẫu', 'The form does not save when I press Enter.', 'Biểu mẫu không lưu khi tôi nhấn Enter.', 'Test form: trường bắt buộc, kiểu dữ liệu, độ dài.'),
        W('format', '/ˈfɔːrmæt/', 'n, v', 'định dạng', 'định dạng', 'The date format should match the user region.', 'Định dạng ngày phải khớp với khu vực của người dùng.', 'Định dạng ngày, số và tiền tệ.'),
        W('formula', '/ˈfɔːrmjələ/', 'n', 'công thức', 'công thức', 'The discount formula rounds up instead of down.', 'Công thức giảm giá làm tròn lên thay vì xuống.', 'Kiểm tra phép tính và cách làm tròn.'),
        W('formal', '/ˈfɔːrməl/', 'adj', 'chính thức, trang trọng', 'chính thức', 'Send a formal bug report to the vendor.', 'Hãy gửi báo cáo lỗi chính thức cho nhà cung cấp.', 'Email với khách hàng nên dùng văn phong trang trọng.')] },
      { id: 'change', name: 'Biến đổi & thực hiện', color: 'b', words: [
        W('transform', '/trænsˈfɔːrm/', 'v', 'biến đổi', 'biến đổi', 'The script transforms raw data into a report.', 'Script biến dữ liệu thô thành báo cáo.', 'Kiểm tra dữ liệu sau bước biến đổi (ETL).'),
        W('perform', '/pərˈfɔːrm/', 'v', 'thực hiện', 'thực hiện', 'Perform the steps in the exact order.', 'Hãy thực hiện các bước đúng thứ tự.', 'Dùng trong Steps to reproduce.'),
        W('performance', '/pərˈfɔːrməns/', 'n', 'hiệu năng', 'hiệu năng', 'Page performance drops after the update.', 'Hiệu năng trang giảm sau bản cập nhật.', 'Performance testing.'),
        W('conform', '/kənˈfɔːrm/', 'v', 'tuân thủ', 'tuân thủ', 'The app must conform to accessibility rules.', 'Ứng dụng phải tuân thủ quy tắc về khả năng tiếp cận.', 'Kiểm tra theo chuẩn như WCAG.')] },
      { id: 'info', name: 'Thông tin & nền tảng', color: 'c', words: [
        W('information', '/ˌɪnfərˈmeɪʃən/', 'n', 'thông tin', 'thông tin', 'Do not show personal information in logs.', 'Không hiện thông tin cá nhân trong log.', 'Bảo mật và riêng tư dữ liệu.'),
        W('inform', '/ɪnˈfɔːrm/', 'v', 'thông báo', 'thông báo', 'Inform the team when the build is ready.', 'Hãy báo cho nhóm khi bản build đã sẵn sàng.', 'Giao tiếp trong nhóm.'),
        W('platform', '/ˈplætfɔːrm/', 'n', 'nền tảng', 'nền tảng', 'The bug appears only on the Android platform.', 'Lỗi chỉ xuất hiện trên nền tảng Android.', 'Luôn ghi rõ nền tảng trong bug report.'),
        W('uniform', '/ˈjuːnɪfɔːrm/', 'adj', 'đồng nhất', 'đồng nhất', 'Buttons should have a uniform style across pages.', 'Các nút nên có kiểu dáng đồng nhất giữa các trang.', 'Kiểm tra tính nhất quán của giao diện.')] }
    ] },
  { id: 'u64', no: 64, kind: 'Gốc từ', affix: 'port', meaning: 'mang (portare) · cổng, bến (porta, portus)', core: 'mang / cổng', origin: 'hai gốc Latinh khác nhau: portare (mang) và porta, portus (cổng, bến)',
    tip: 'port có hai gốc Latinh khác nhau dù viết giống nhau. (1) portare = mang: import (mang vào), export (mang ra), transport (mang qua), support (mang từ dưới lên đỡ), portable (có thể mang đi). (2) porta, portus = cổng, bến: port (cổng kết nối, bến cảng), portal (cổng thông tin), passport (đi qua cổng), airport (bến bay). Hãy tự hỏi: từ này nói về mang đi hay về cái cổng?',
    branches: [
      { id: 'carry', name: 'Mang: đưa qua lại', color: 'a', m: 'mang', words: [
        W('import', '/ɪmˈpɔːrt/', 'v', 'nhập (dữ liệu)', 'nhập dữ liệu', 'The import fails when the CSV file has empty rows.', 'Việc nhập thất bại khi tệp CSV có dòng trống.', 'Test import: sai định dạng, tệp rỗng, tệp lớn.'),
        W('export', '/ɪkˈspɔːrt/', 'v', 'xuất (dữ liệu)', 'xuất dữ liệu', 'Export the report as PDF or Excel.', 'Hãy xuất báo cáo ra PDF hoặc Excel.', 'Kiểm tra dữ liệu xuất ra có khớp với màn hình không.'),
        W('transport', '/trænˈspɔːrt/', 'v', 'vận chuyển, truyền đi', 'truyền đi', 'HTTPS protects data during transport.', 'HTTPS bảo vệ dữ liệu trong lúc truyền đi.', 'Liên quan bảo mật tầng truyền tải.'),
        W('support', '/səˈpɔːrt/', 'v, n', 'hỗ trợ', 'hỗ trợ', 'The browser does not support this feature.', 'Trình duyệt không hỗ trợ tính năng này.', 'Lập ma trận hệ điều hành và trình duyệt được hỗ trợ.')] },
      { id: 'fig', name: 'Mang: nghĩa bóng', color: 'b', m: 'mang', words: [
        W('report', '/rɪˈpɔːrt/', 'v, n', 'báo cáo', 'báo cáo', 'Report the bug with logs and screenshots.', 'Hãy báo lỗi kèm log và ảnh chụp màn hình.', 'Bug report là sản phẩm hằng ngày của QA.'),
        W('important', '/ɪmˈpɔːrtənt/', 'adj', 'quan trọng', 'quan trọng', 'Fix the important bugs first.', 'Hãy sửa các lỗi quan trọng trước.', 'Liên quan độ ưu tiên của bug.'),
        W('portable', '/ˈpɔːrtəbəl/', 'adj', 'mang đi được, chuyển được', 'mang đi được', 'A portable test suite runs on any machine.', 'Bộ test mang đi được chạy trên máy nào cũng được.', 'Nên tránh đường dẫn cứng trong script.'),
        W('portfolio', '/pɔːrtˈfoʊlioʊ/', 'n', 'hồ sơ năng lực', 'hồ sơ năng lực', 'Add your automation projects to your portfolio.', 'Hãy thêm các dự án automation vào hồ sơ năng lực.', 'Dành cho QA khi xin việc.')] },
      { id: 'gate', name: 'Cổng, bến (gốc khác)', color: 'c', m: 'cổng, bến', words: [
        W('port', '/pɔːrt/', 'n', 'cổng', 'cổng', 'The service listens on port 8080.', 'Dịch vụ lắng nghe ở cổng 8080.', 'Test API: sai cổng, cổng bị chặn bởi tường lửa.'),
        W('portal', '/ˈpɔːrtəl/', 'n', 'cổng thông tin', 'cổng thông tin', 'The customer portal times out after ten minutes.', 'Cổng khách hàng hết phiên sau mười phút.', 'Test hết phiên đăng nhập (session timeout).'),
        W('passport', '/ˈpæspɔːrt/', 'n', 'hộ chiếu', 'hộ chiếu', 'Test the form with a passport number.', 'Hãy test form với số hộ chiếu.', 'Test trường số giấy tờ tuỳ thân.'),
        W('airport', '/ˈerpɔːrt/', 'n', 'sân bay', 'sân bay', 'Test the app on slow airport Wi-Fi.', 'Hãy test ứng dụng trên Wi-Fi chậm ở sân bay.', 'Test mạng yếu, mạng công cộng.')] }
    ] },
  { id: 'u81', no: 81, kind: 'Hậu tố', affix: '-ful', meaning: 'đầy, có nhiều', origin: 'tiếng Anh cổ full',
    tip: '-ful = đầy: help + ful = helpful (đầy sự giúp đỡ), care + ful = careful (đầy sự cẩn thận). Khác với -less, hai hậu tố này thường tạo cặp trái nghĩa: helpful / useless.',
    branches: [
      { id: 'good', name: 'Hữu ích & ý nghĩa', color: 'a', words: [
        W('helpful', '/ˈhelpfəl/', 'adj', 'hữu ích', 'hữu ích', 'The error message is helpful because it names the field.', 'Thông báo lỗi hữu ích vì nêu rõ tên trường.', 'Thông báo lỗi tốt phải chỉ ra cách sửa.'),
        W('useful', '/ˈjuːsfəl/', 'adj', 'có ích', 'có ích', 'A useful bug report includes exact steps.', 'Báo cáo lỗi có ích phải có các bước chính xác.', 'Chất lượng bug report.'),
        W('meaningful', '/ˈmiːnɪŋfəl/', 'adj', 'có ý nghĩa', 'có ý nghĩa', 'Use meaningful names for test cases.', 'Hãy đặt tên test case có ý nghĩa.', 'Đặt tên rõ ràng để người khác đọc hiểu.'),
        W('insightful', '/ˈɪnsaɪtfəl/', 'adj', 'sâu sắc', 'sâu sắc', 'Her retrospective notes were very insightful.', 'Ghi chú retrospective của cô ấy rất sâu sắc.', 'Một nhận xét giá trị trong buổi họp.')] },
      { id: 'skill', name: 'Thành công & cẩn thận', color: 'b', words: [
        W('successful', '/səkˈsesfəl/', 'adj', 'thành công', 'thành công', 'The login was successful, but the page stayed blank.', 'Đăng nhập thành công nhưng trang vẫn trống.', 'Test thông báo thành công và màn hình sau đó.'),
        W('careful', '/ˈkerfəl/', 'adj', 'cẩn thận', 'cẩn thận', 'Be careful with test data in production.', 'Hãy cẩn thận với dữ liệu test trên production.', 'Không tạo đơn thật khi test.'),
        W('powerful', '/ˈpaʊərfəl/', 'adj', 'mạnh mẽ', 'mạnh mẽ', 'The search filter is powerful but hard to use.', 'Bộ lọc tìm kiếm mạnh nhưng khó dùng.', 'Mạnh mà khó dùng là vấn đề UX.'),
        W('thoughtful', '/ˈθɔːtfəl/', 'adj', 'chu đáo', 'chu đáo', 'A thoughtful design explains each error.', 'Thiết kế chu đáo giải thích từng lỗi.', 'Đánh giá thiết kế.')] },
      { id: 'bad', name: 'Rủi ro & căng thẳng', color: 'c', words: [
        W('harmful', '/ˈhɑːrmfəl/', 'adj', 'có hại', 'có hại', 'Unvalidated input can be harmful to the database.', 'Dữ liệu nhập chưa kiểm tra có thể gây hại cho cơ sở dữ liệu.', 'Kiểm tra SQL injection.'),
        W('painful', '/ˈpeɪnfəl/', 'adj', 'khó chịu, mệt mỏi', 'mệt mỏi', 'Manual regression is painful, so we automate it.', 'Hồi quy thủ công rất mệt nên chúng tôi tự động hoá.', 'Lý do để làm automation.'),
        W('stressful', '/ˈstresfəl/', 'adj', 'căng thẳng', 'căng thẳng', 'Release night can be stressful for the team.', 'Đêm phát hành có thể căng thẳng với cả nhóm.', 'Chuẩn bị checklist release để bớt áp lực.'),
        W('doubtful', '/ˈdaʊtfəl/', 'adj', 'đáng ngờ', 'đáng ngờ', 'The result is doubtful, so rerun the test.', 'Kết quả đáng ngờ nên hãy chạy lại test.', 'Gặp ở test chập chờn (flaky).')] }
    ] },
  { id: 'u87', no: 87, kind: 'Hậu tố', affix: '-ity/-ty', meaning: 'tính chất, trạng thái', origin: 'gốc Latinh -itas',
    tip: '-ity/-ty biến tính từ thành danh từ chỉ tính chất: secure → security, stable → stability, usable → usability. Đây là hậu tố của hầu hết các đặc tính chất lượng phần mềm.',
    branches: [
      { id: 'attr', name: 'Đặc tính chất lượng', color: 'a', words: [
        W('quality', '/ˈkwɑːləti/', 'n', 'chất lượng', 'chất lượng', 'Quality is a team responsibility, not only QA.', 'Chất lượng là trách nhiệm của cả nhóm, không chỉ của QA.', 'Quality assurance và quality control khác nhau.'),
        W('security', '/sɪˈkjʊrəti/', 'n', 'bảo mật', 'bảo mật', 'A security test checks who can see which data.', 'Test bảo mật kiểm tra ai được xem dữ liệu nào.', 'Phân quyền, mã hoá, chống tấn công.'),
        W('usability', '/ˌjuːzəˈbɪləti/', 'n', 'tính dễ dùng', 'dễ dùng', 'Usability tests show where users get lost.', 'Test tính dễ dùng cho thấy người dùng bị lạc ở đâu.', 'Quan sát người dùng thật thao tác.'),
        W('reliability', '/rɪˌlaɪəˈbɪləti/', 'n', 'độ tin cậy', 'độ tin cậy', 'Reliability means the app works every time.', 'Độ tin cậy nghĩa là ứng dụng chạy đúng mọi lần.', 'Chạy lặp lại và chạy liên tục nhiều giờ.')] },
      { id: 'func', name: 'Chức năng & tương thích', color: 'b', words: [
        W('functionality', '/ˌfʌŋkʃəˈnæləti/', 'n', 'chức năng', 'chức năng', 'Check the main functionality before the details.', 'Hãy kiểm tra chức năng chính trước khi tới chi tiết.', 'Functional testing.'),
        W('compatibility', '/kəmˌpætəˈbɪləti/', 'n', 'tính tương thích', 'tương thích', 'Compatibility issues appear on older phones.', 'Lỗi tương thích xuất hiện trên điện thoại đời cũ.', 'Ma trận trình duyệt và thiết bị.'),
        W('accessibility', '/əkˌsesəˈbɪləti/', 'n', 'khả năng tiếp cận', 'tiếp cận', 'Accessibility means everyone can use the app.', 'Khả năng tiếp cận nghĩa là ai cũng dùng được ứng dụng.', 'Trình đọc màn hình và độ tương phản màu.'),
        W('availability', '/əˌveɪləˈbɪləti/', 'n', 'độ sẵn sàng', 'độ sẵn sàng', 'Availability is 99.9 percent per month.', 'Độ sẵn sàng là 99,9 phần trăm mỗi tháng.', 'Liên quan SLA và thời gian hoạt động (uptime).')] },
      { id: 'level', name: 'Mức độ & giới hạn', color: 'c', words: [
        W('priority', '/praɪˈɔːrəti/', 'n', 'mức ưu tiên', 'mức ưu tiên', 'Set the priority before sprint planning.', 'Hãy đặt mức ưu tiên trước buổi lên kế hoạch sprint.', 'Priority khác Severity.'),
        W('severity', '/sɪˈverəti/', 'n', 'mức nghiêm trọng', 'nghiêm trọng', 'Severity shows how badly a bug hurts the user.', 'Mức nghiêm trọng cho biết lỗi gây hại cho người dùng đến đâu.', 'Các mức: Blocker, Critical, Major, Minor.'),
        W('stability', '/stəˈbɪləti/', 'n', 'độ ổn định', 'độ ổn định', 'Stability testing runs the app for many hours.', 'Test độ ổn định chạy ứng dụng nhiều giờ liền.', 'Còn gọi là soak test.'),
        W('capacity', '/kəˈpæsəti/', 'n', 'dung lượng, sức chứa', 'sức chứa', 'Capacity planning predicts how many users the system can handle.', 'Lập kế hoạch sức chứa dự đoán hệ thống phục vụ được bao nhiêu người.', 'Liên quan load test.')] }
    ] },
  { id: 'u91', no: 91, kind: 'Hậu tố', affix: '-ment', meaning: 'kết quả, hành động', origin: 'gốc Latinh -mentum',
    tip: '-ment biến động từ thành danh từ: require → requirement, deploy → deployment, improve → improvement.',
    branches: [
      { id: 'proj', name: 'Yêu cầu & môi trường', color: 'a', words: [
        W('requirement', '/rɪˈkwaɪərmənt/', 'n', 'yêu cầu', 'yêu cầu', 'Each requirement needs at least one test case.', 'Mỗi yêu cầu cần ít nhất một test case.', 'Truy vết yêu cầu tới test case.'),
        W('environment', '/ɪnˈvaɪrənmənt/', 'n', 'môi trường', 'môi trường', 'The bug only happens in the staging environment.', 'Lỗi chỉ xảy ra ở môi trường staging.', 'Dev, staging, production là các môi trường quen thuộc.'),
        W('development', '/dɪˈveləpmənt/', 'n', 'phát triển', 'phát triển', 'Testing starts early in the development cycle.', 'Việc test bắt đầu sớm trong vòng đời phát triển.', 'Shift-left testing: test càng sớm càng tốt.'),
        W('deployment', '/dɪˈplɔɪmənt/', 'n', 'triển khai', 'triển khai', 'A failed deployment rolled back the release.', 'Một lần triển khai thất bại đã khiến bản phát hành bị hoàn lại.', 'Chạy smoke test sau mỗi lần deploy.')] },
      { id: 'better', name: 'Cải tiến & đính kèm', color: 'b', words: [
        W('improvement', '/ɪmˈpruːvmənt/', 'n', 'cải tiến', 'cải tiến', 'The new build shows a big performance improvement.', 'Bản build mới cải thiện hiệu năng rõ rệt.', 'Đề xuất cải tiến quy trình.'),
        W('enhancement', '/ɪnˈhænsmənt/', 'n', 'nâng cấp tính năng', 'nâng cấp', 'This ticket is an enhancement, not a bug.', 'Ticket này là đề xuất nâng cấp, không phải lỗi.', 'Loại ticket: Bug, Enhancement, Task.'),
        W('replacement', '/rɪˈpleɪsmənt/', 'n', 'sự thay thế', 'sự thay thế', 'Test the replacement of the old payment gateway.', 'Hãy test việc thay cổng thanh toán cũ.', 'Hồi quy sau khi thay thành phần.'),
        W('attachment', '/əˈtætʃmənt/', 'n', 'tệp đính kèm', 'tệp đính kèm', 'The upload fails when the attachment is too large.', 'Tải lên thất bại khi tệp đính kèm quá lớn.', 'Test dung lượng và định dạng tệp.')] },
      { id: 'mgmt', name: 'Quản lý & đo lường', color: 'c', words: [
        W('management', '/ˈmænɪdʒmənt/', 'n', 'quản lý', 'quản lý', 'Test management tools track every test run.', 'Công cụ quản lý test theo dõi mọi lần chạy test.', 'Jira và TestRail là hai ví dụ phổ biến.'),
        W('measurement', '/ˈmeʒərmənt/', 'n', 'phép đo', 'phép đo', 'Take a measurement of the page load time.', 'Hãy đo thời gian tải trang.', 'Số liệu hiệu năng.'),
        W('assessment', '/əˈsesmənt/', 'n', 'đánh giá', 'đánh giá', 'A risk assessment decides what to test first.', 'Đánh giá rủi ro quyết định cần test gì trước.', 'Test dựa trên rủi ro.'),
        W('agreement', '/əˈɡriːmənt/', 'n', 'thoả thuận', 'thoả thuận', 'Both teams reached an agreement on the fix.', 'Hai nhóm đã thống nhất cách sửa.', 'Thống nhất lỗi hay tính năng trước khi sửa.')] }
    ] }
];
UNITS.push(...MORE2);
/* ===================== Đợt 3 ===================== */
const MORE3 = [
  { id: 'u3', no: 3, kind: 'Tiền tố', affix: 'anti-', forms: ['anti','ant'], meaning: 'chống lại, đối lập', origin: 'gốc Hy Lạp anti',
    tip: 'anti- = chống lại: virus → antivirus (chống virus), spam → antispam (chống thư rác), clockwise → anticlockwise (ngược chiều kim đồng hồ).',
    branches: [
      { id: 'sec', name: 'Bảo mật & chống', color: 'a', words: [
        W('antivirus', '/ˌæntiˈvaɪrəs/', 'n', 'phần mềm diệt virus', 'diệt virus', 'The antivirus blocked our test installer.', 'Phần mềm diệt virus đã chặn bộ cài của chúng tôi.', 'Test cài đặt khi có phần mềm bảo vệ đang chạy.'),
        W('antimalware', '/ˌæntiˈmælwer/', 'n', 'phần mềm chống mã độc', 'chống mã độc', 'Antimalware tools scan every uploaded file.', 'Công cụ chống mã độc quét mọi tệp được tải lên.', 'Test tải lên tệp có mã giả lập độc hại (tệp EICAR).'),
        W('antispam', '/ˌæntiˈspæm/', 'adj', 'chống thư rác', 'chống thư rác', 'The antispam filter marked our test email as junk.', 'Bộ lọc chống thư rác đánh dấu email test của chúng tôi là rác.', 'Email test hay rơi vào thư mục spam.'),
        W('antifraud', '/ˌæntiˈfrɔːd/', 'adj', 'chống gian lận', 'chống gian lận', 'The antifraud system blocks suspicious payments.', 'Hệ thống chống gian lận chặn các thanh toán đáng ngờ.', 'Test thanh toán với thẻ test, nhiều lần liên tiếp.')] },
      { id: 'sw', name: 'Phần mềm & game', color: 'b', words: [
        W('antipattern', '/ˌæntiˈpætərn/', 'n', 'mẫu thiết kế sai lầm', 'mẫu sai lầm', 'Hard-coded waits are an antipattern in test automation.', 'Chờ cứng theo số giây là một mẫu sai lầm trong automation.', 'Nên dùng chờ có điều kiện (explicit wait).'),
        W('anticheat', '/ˌæntiˈtʃiːt/', 'adj', 'chống gian lận trong game', 'chống gian lận', 'The anticheat tool crashes on startup.', 'Công cụ chống gian lận trong game bị crash khi khởi động.', 'Test game online.'),
        W('antialiasing', '/ˌæntiˈeɪliəsɪŋ/', 'n', 'khử răng cưa', 'khử răng cưa', 'Turn on antialiasing to smooth the edges.', 'Hãy bật khử răng cưa để làm mịn các cạnh.', 'Test đồ hoạ trên nhiều độ phân giải.'),
        W('antiglare', '/ˌæntiˈɡler/', 'adj', 'chống chói', 'chống chói', 'An antiglare screen is easier to read outdoors.', 'Màn hình chống chói dễ đọc hơn khi ở ngoài trời.', 'Test độ tương phản ngoài sáng.')] },
      { id: 'opp', name: 'Ngược & đối lập', color: 'c', words: [
        W('anticlockwise', '/ˌæntiˈklɑːkwaɪz/', 'adv', 'ngược chiều kim đồng hồ', 'ngược kim đồng hồ', 'Rotate the phone anticlockwise to test landscape mode.', 'Xoay điện thoại ngược chiều kim đồng hồ để test chế độ ngang.', 'Test xoay màn hình hai chiều.'),
        W('antisocial', '/ˌæntiˈsoʊʃəl/', 'adj', 'không thích giao tiếp, phản xã hội', 'phản xã hội', 'Antisocial behavior is reported by the community filter.', 'Hành vi phản xã hội được bộ lọc cộng đồng báo cáo.', 'Test chức năng báo cáo nội dung xấu.'),
        W('antibiotic', '/ˌæntibaɪˈɑːtɪk/', 'n', 'thuốc kháng sinh', 'kháng sinh', 'The health app reminds users to take antibiotics.', 'Ứng dụng sức khoẻ nhắc người dùng uống kháng sinh.', 'Test lời nhắc theo múi giờ.'),
        W('antonym', '/ˈæntənɪm/', 'n', 'từ trái nghĩa', 'từ trái nghĩa', 'Enable and disable are antonyms.', 'Enable và disable là hai từ trái nghĩa.', 'Nhãn nút bật/tắt cần dùng cặp từ trái nghĩa rõ ràng.')] }
    ] },
  { id: 'u4', no: 4, kind: 'Tiền tố', affix: 'auto-', meaning: 'tự, tự động', origin: 'gốc Hy Lạp autos',
    tip: 'auto- = tự mình, tự động: save → autosave (tự lưu), fill → autofill (tự điền), correct → autocorrect (tự sửa).',
    branches: [
      { id: 'auto', name: 'Tự động hoá', color: 'a', words: [
        W('automatic', '/ˌɔːtəˈmætɪk/', 'adj', 'tự động', 'tự động', 'The app has an automatic logout after ten minutes.', 'Ứng dụng tự động đăng xuất sau mười phút.', 'Test hết phiên không hoạt động.'),
        W('automate', '/ˈɔːtəmeɪt/', 'v', 'tự động hoá', 'tự động hoá', 'We automate the smoke tests for every build.', 'Chúng tôi tự động hoá bộ smoke test cho mọi bản build.', 'Chọn test lặp lại nhiều để automate trước.'),
        W('automation', '/ˌɔːtəˈmeɪʃən/', 'n', 'sự tự động hoá', 'tự động hoá', 'Test automation saves time on regression.', 'Automation giúp tiết kiệm thời gian cho hồi quy.', 'Tên con đường học Automation Testing của bạn.'),
        W('autosave', '/ˈɔːtoʊseɪv/', 'n, v', 'tự động lưu', 'tự động lưu', 'Autosave should keep the draft after a crash.', 'Tự động lưu phải giữ được bản nháp sau khi crash.', 'Test mất điện, đóng đột ngột giữa lúc nhập.')] },
      { id: 'input', name: 'Tự điền & tự phát', color: 'b', words: [
        W('autofill', '/ˈɔːtoʊfɪl/', 'n, v', 'tự động điền', 'tự điền', 'Autofill puts the old address in the new form.', 'Tự động điền đặt địa chỉ cũ vào biểu mẫu mới.', 'Test trình duyệt tự điền sai trường.'),
        W('autocomplete', '/ˌɔːtoʊkəmˈpliːt/', 'n, v', 'gợi ý hoàn thành', 'gợi ý chữ', 'Autocomplete suggests names after two letters.', 'Gợi ý chữ hiện tên sau hai ký tự.', 'Test ký tự đặc biệt và chữ có dấu.'),
        W('autocorrect', '/ˌɔːtoʊkəˈrekt/', 'n, v', 'tự động sửa chữ', 'tự sửa chữ', 'Autocorrect changed the product code by mistake.', 'Tự sửa chữ đã đổi nhầm mã sản phẩm.', 'Test nhập mã, tên riêng trên điện thoại.'),
        W('autoplay', '/ˈɔːtoʊpleɪ/', 'n, v', 'tự động phát', 'tự động phát', 'Autoplay should stay muted on mobile data.', 'Tự động phát nên tắt tiếng khi dùng dữ liệu di động.', 'Test video, chính sách của trình duyệt.')] },
      { id: 'sys', name: 'Tự chạy & hệ thống', color: 'c', words: [
        W('autoscaling', '/ˈɔːtoʊskeɪlɪŋ/', 'n', 'tự động co giãn tài nguyên', 'tự co giãn', 'Autoscaling adds servers when traffic grows.', 'Tự co giãn thêm máy chủ khi lượng truy cập tăng.', 'Liên quan load test trên cloud.'),
        W('autonomous', '/ɔːˈtɑːnəməs/', 'adj', 'tự chủ, tự hành', 'tự hành', 'Autonomous cars need extensive safety testing.', 'Xe tự hành cần được kiểm thử an toàn rất kỹ.', 'Kiểm thử hệ thống nhúng và AI.'),
        W('autoupdate', '/ˈɔːtoʊʌpdeɪt/', 'n, v', 'tự động cập nhật', 'tự cập nhật', 'Autoupdate restarts the app at the wrong time.', 'Tự cập nhật khởi động lại ứng dụng vào lúc không đúng.', 'Test nâng cấp từ phiên bản cũ lên mới.'),
        W('autorefresh', '/ˈɔːtoʊrɪfreʃ/', 'n, v', 'tự làm mới', 'tự làm mới', 'Autorefresh clears the form while the user types.', 'Tự làm mới xoá biểu mẫu khi người dùng đang gõ.', 'Test làm mới trang giữa lúc nhập dữ liệu.')] }
    ] },
  { id: 'u38', no: 38, kind: 'Tiền tố', affix: 'trans-', meaning: 'qua, sang bên kia', origin: 'gốc Latinh trans',
    tip: 'trans- = qua, sang bên kia: fer (mang) → transfer (mang sang nơi khác), late (mang) → translate (mang nghĩa sang ngôn ngữ khác), act → transaction (việc làm qua lại giữa hai bên).',
    branches: [
      { id: 'deal', name: 'Giao dịch & chuyển giao', color: 'a', words: [
        W('transaction', '/trænˈzækʃən/', 'n', 'giao dịch', 'giao dịch', 'Each transaction must be recorded in the log.', 'Mỗi giao dịch phải được ghi vào log.', 'Test thanh toán: thành công, thất bại, hoàn tiền.'),
        W('transfer', '/trænsˈfɜːr/', 'v, n', 'chuyển, chuyển khoản', 'chuyển khoản', 'The bank transfer takes up to two days.', 'Việc chuyển khoản ngân hàng mất tối đa hai ngày.', 'Test chuyển tiền: số dư, hạn mức.'),
        W('transition', '/trænˈzɪʃən/', 'n', 'sự chuyển tiếp', 'chuyển tiếp', 'The page transition feels slow.', 'Hiệu ứng chuyển trang có cảm giác chậm.', 'Test chuyển màn hình và animation.'),
        W('transmit', '/trænzˈmɪt/', 'v', 'truyền đi', 'truyền đi', 'Data must be encrypted when it is transmitted.', 'Dữ liệu phải được mã hoá khi truyền đi.', 'Bảo mật dữ liệu khi truyền.')] },
      { id: 'lang', name: 'Dịch & trong suốt', color: 'b', words: [
        W('translate', '/ˈtrænzleɪt/', 'v', 'dịch', 'dịch', 'Translate every message into the user language.', 'Hãy dịch mọi thông báo sang ngôn ngữ của người dùng.', 'Localization test.'),
        W('translation', '/trænzˈleɪʃən/', 'n', 'bản dịch', 'bản dịch', 'The German translation is too long for the button.', 'Bản dịch tiếng Đức quá dài so với cái nút.', 'Chữ dài làm vỡ giao diện.'),
        W('transparent', '/trænˈspærənt/', 'adj', 'trong suốt, minh bạch', 'trong suốt', 'The icon background should be transparent.', 'Nền biểu tượng phải trong suốt.', 'Kiểm tra ảnh PNG có nền trong.'),
        W('transcript', '/ˈtrænskrɪpt/', 'n', 'bản ghi lại', 'bản ghi lại', 'Save the call transcript for later review.', 'Lưu bản ghi cuộc gọi để xem lại sau.', 'Test chuyển giọng nói thành chữ.')] },
      { id: 'pass', name: 'Tạm thời & chuyển đổi', color: 'c', words: [
        W('transient', '/ˈtrænʃənt/', 'adj', 'tạm thời, thoáng qua', 'tạm thời', 'A transient error disappears after a retry.', 'Lỗi tạm thời biến mất sau khi thử lại.', 'Phân biệt lỗi tạm thời với lỗi vĩnh viễn.'),
        W('transcode', '/trænsˈkoʊd/', 'v', 'chuyển mã', 'chuyển mã', 'The server transcodes uploaded videos to MP4.', 'Máy chủ chuyển mã các video tải lên sang MP4.', 'Test các định dạng video khác nhau.'),
        W('transmission', '/trænzˈmɪʃən/', 'n', 'sự truyền', 'sự truyền', 'Slow transmission causes timeouts.', 'Đường truyền chậm gây ra hết thời gian chờ.', 'Test mạng chậm.'),
        W('transpose', '/trænˈspoʊz/', 'v', 'hoán vị, đảo vị trí', 'đảo vị trí', 'Transposed digits caused a wrong phone number.', 'Hai chữ số bị đảo vị trí gây ra số điện thoại sai.', 'Lỗi nhập liệu hay gặp.')] }
    ] },
  { id: 'u51', no: 51, kind: 'Gốc từ', affix: 'funct', meaning: 'thực hiện, vận hành', origin: 'gốc Latinh fungi',
    tip: 'funct = thực hiện, vận hành: mal- (xấu) + function = vận hành xấu, tức trục trặc; non- + functional = không thuộc về chức năng; per- + functory = làm cho xong chuyện.',
    branches: [
      { id: 'does', name: 'Chức năng & vận hành', color: 'a', words: [
        W('function', '/ˈfʌŋkʃən/', 'n, v', 'chức năng; hàm; hoạt động', 'chức năng', 'The function returns null when the input is empty.', 'Hàm trả về null khi đầu vào rỗng.', 'Unit test cho từng hàm.'),
        W('functional', '/ˈfʌŋkʃənəl/', 'adj', 'thuộc chức năng', 'thuộc chức năng', 'Functional tests check what the system does.', 'Test chức năng kiểm tra hệ thống làm được gì.', 'Phân biệt functional và non-functional.'),
        W('functionally', '/ˈfʌŋkʃənəli/', 'adv', 'về mặt chức năng', 'về chức năng', 'The page works functionally but looks broken.', 'Trang hoạt động đúng về chức năng nhưng nhìn bị vỡ.', 'Phân biệt lỗi chức năng và lỗi giao diện.'),
        W('functioning', '/ˈfʌŋkʃənɪŋ/', 'adj', 'đang hoạt động', 'đang hoạt động', 'The payment module is not functioning after the update.', 'Mô-đun thanh toán không hoạt động sau bản cập nhật.', 'Mẫu câu hay dùng trong bug report.')] },
      { id: 'broken', name: 'Hỏng hóc & ngừng', color: 'b', words: [
        W('malfunction', '/ˌmælˈfʌŋkʃən/', 'n, v', 'trục trặc', 'trục trặc', 'A sensor malfunction caused the wrong reading.', 'Cảm biến trục trặc gây ra số đọc sai.', 'Lỗi phần cứng, kiểm tra trên thiết bị thật.'),
        W('dysfunction', '/dɪsˈfʌŋkʃən/', 'n', 'rối loạn chức năng', 'rối loạn', 'A dysfunction in the cache layer slows every page.', 'Trục trặc ở tầng cache làm chậm mọi trang.', 'Tìm nguyên nhân gốc của lỗi hiệu năng.'),
        W('dysfunctional', '/dɪsˈfʌŋkʃənəl/', 'adj', 'hoạt động sai', 'hoạt động sai', 'The dysfunctional button does nothing when tapped.', 'Nút bị hỏng không làm gì khi chạm vào.', 'Bấm mà không có phản hồi.'),
        W('defunct', '/dɪˈfʌŋkt/', 'adj', 'không còn hoạt động', 'đã ngừng', 'Remove tests for the defunct feature.', 'Hãy gỡ các test của tính năng đã ngừng hoạt động.', 'Dọn dẹp test cũ.')] },
      { id: 'kinds', name: 'Phân loại & đa năng', color: 'c', words: [
        W('nonfunctional', '/ˌnɑːnˈfʌŋkʃənəl/', 'adj', 'phi chức năng', 'phi chức năng', 'Performance is a nonfunctional requirement.', 'Hiệu năng là một yêu cầu phi chức năng.', 'Có trong chương trình ISTQB.'),
        W('multifunction', '/ˌmʌltiˈfʌŋkʃən/', 'adj', 'đa chức năng', 'đa chức năng', 'The multifunction remote controls the TV and the speaker.', 'Điều khiển đa chức năng điều khiển cả TV và loa.', 'Test thiết bị IoT.'),
        W('functionality', '/ˌfʌŋkʃəˈnæləti/', 'n', 'chức năng, tính năng', 'tính năng', 'The new functionality is hidden behind a feature flag.', 'Tính năng mới được ẩn sau một feature flag.', 'Test bật và tắt feature flag.'),
        W('perfunctory', '/pərˈfʌŋktəri/', 'adj', 'qua loa, đại khái', 'qua loa', 'A perfunctory review misses obvious bugs.', 'Việc review qua loa bỏ sót những lỗi hiển nhiên.', 'Tránh review cho có.')] }
    ] },
  { id: 'u59', no: 59, kind: 'Gốc từ', affix: 'mit/miss', meaning: 'gửi, cho đi', origin: 'gốc Latinh mittere',
    tip: 'mit/miss = gửi, cho đi: sub- (dưới) + mit = đưa lên cấp trên, tức nộp; per- (qua) + mit = cho đi qua, tức cho phép; message là thứ được gửi đi.',
    branches: [
      { id: 'send', name: 'Gửi & cam kết', color: 'a', words: [
        W('submit', '/səbˈmɪt/', 'v', 'nộp, gửi đi', 'nộp, gửi', 'The form cannot be submitted twice.', 'Biểu mẫu không được phép nộp hai lần.', 'Test bấm Submit nhiều lần liên tiếp.'),
        W('submission', '/səbˈmɪʃən/', 'n', 'sự nộp, bài nộp', 'bài nộp', 'A late submission is rejected by the system.', 'Bài nộp muộn bị hệ thống từ chối.', 'Test hạn chót và múi giờ.'),
        W('commit', '/kəˈmɪt/', 'v, n', 'cam kết; lưu thay đổi mã', 'commit mã', 'Commit your test scripts to the repository.', 'Hãy commit các script test lên kho mã.', 'Lệnh git commit.'),
        W('promise', '/ˈprɑːmɪs/', 'n, v', 'lời hứa; đối tượng Promise', 'lời hứa', 'The function returns a promise, not a value.', 'Hàm trả về một Promise, không phải một giá trị.', 'Gặp nhiều trong JavaScript và Playwright.')] },
      { id: 'allow', name: 'Cho phép & thông điệp', color: 'b', words: [
        W('permit', '/pərˈmɪt/', 'v', 'cho phép', 'cho phép', 'The app does not permit weak passwords.', 'Ứng dụng không cho phép mật khẩu yếu.', 'Test quy tắc mật khẩu.'),
        W('permission', '/pərˈmɪʃən/', 'n', 'quyền, sự cho phép', 'quyền', 'Ask for camera permission only when needed.', 'Chỉ xin quyền camera khi cần.', 'Test cho phép, từ chối, thu hồi quyền.'),
        W('message', '/ˈmesɪdʒ/', 'n', 'thông báo, tin nhắn', 'thông báo', 'Check the error message text and spelling.', 'Hãy kiểm tra nội dung và chính tả của thông báo lỗi.', 'Message là thứ được gửi đi.'),
        W('mission', '/ˈmɪʃən/', 'n', 'nhiệm vụ', 'nhiệm vụ', 'The mission of QA is to reduce product risk.', 'Nhiệm vụ của QA là giảm rủi ro cho sản phẩm.', 'Câu trả lời phỏng vấn QA hay dùng.')] },
      { id: 'skip', name: 'Bỏ sót & thừa nhận', color: 'c', words: [
        W('omit', '/oʊˈmɪt/', 'v', 'bỏ sót, bỏ qua', 'bỏ sót', 'Do not omit the expected result in a test case.', 'Đừng bỏ sót kết quả mong đợi trong test case.', 'Mỗi test case cần đủ các trường.'),
        W('emit', '/iˈmɪt/', 'v', 'phát ra', 'phát ra', 'The component emits an event after each click.', 'Thành phần phát ra một sự kiện sau mỗi lần bấm.', 'Event trong lập trình giao diện.'),
        W('admit', '/ədˈmɪt/', 'v', 'thừa nhận', 'thừa nhận', 'The developer admitted the bug was a regression.', 'Lập trình viên thừa nhận lỗi này là hồi quy.', 'Giữ thái độ xây dựng khi tranh luận bug.'),
        W('compromise', '/ˈkɑːmprəmaɪz/', 'v, n', 'thoả hiệp; làm tổn hại', 'xâm phạm', 'A compromised account must be locked at once.', 'Tài khoản bị xâm phạm phải được khoá ngay.', 'Kịch bản kiểm thử bảo mật.')] }
    ] },
  { id: 'u70', no: 70, kind: 'Gốc từ', affix: 'vert', meaning: 'quay, xoay', origin: 'gốc Latinh vertere',
    tip: 'vert/vers = quay, xoay: con- (cùng nhau) + vert = xoay sang dạng khác, tức chuyển đổi; re- + vert = quay lại; di- + verse = quay đi nhiều hướng, tức đa dạng.',
    branches: [
      { id: 'turn', name: 'Chuyển đổi & hoàn lại', color: 'a', words: [
        W('convert', '/kənˈvɜːrt/', 'v', 'chuyển đổi', 'chuyển đổi', 'Convert the date to UTC before comparing.', 'Hãy đổi ngày sang UTC trước khi so sánh.', 'Test múi giờ.'),
        W('conversion', '/kənˈvɜːrʒən/', 'n', 'sự chuyển đổi', 'sự chuyển đổi', 'The conversion rate dropped after the redesign.', 'Tỉ lệ chuyển đổi giảm sau khi thiết kế lại.', 'Chỉ số kinh doanh mà QA cũng nên hiểu.'),
        W('revert', '/rɪˈvɜːrt/', 'v', 'hoàn lại, quay về', 'hoàn lại', 'We reverted the release after the crash.', 'Chúng tôi hoàn lại bản phát hành sau sự cố crash.', 'Còn gọi là rollback.'),
        W('reverse', '/rɪˈvɜːrs/', 'adj, v', 'ngược lại', 'ngược lại', 'Test the sort in reverse order too.', 'Hãy test cả sắp xếp theo thứ tự ngược.', 'Sắp xếp tăng dần và giảm dần.')] },
      { id: 'ver', name: 'Phiên bản & hướng', color: 'b', words: [
        W('version', '/ˈvɜːrʒən/', 'n', 'phiên bản', 'phiên bản', 'The bug appears only in version 2.3.', 'Lỗi chỉ xuất hiện ở phiên bản 2.3.', 'Luôn ghi phiên bản trong bug report.'),
        W('versus', '/ˈvɜːrsəs/', 'prep', 'so với, đối lại', 'so với', 'Compare staging versus production data.', 'Hãy so sánh dữ liệu staging với production.', 'Viết tắt là vs.'),
        W('vertical', '/ˈvɜːrtɪkəl/', 'adj', 'theo chiều dọc', 'chiều dọc', 'A vertical scrollbar should appear for long lists.', 'Thanh cuộn dọc phải xuất hiện với danh sách dài.', 'Test cuộn trang và danh sách.'),
        W('inverse', '/ɪnˈvɜːrs/', 'adj, n', 'ngược, đảo ngược', 'đảo ngược', 'Test the inverse case: what if the value is negative?', 'Hãy test trường hợp ngược lại: nếu giá trị là số âm thì sao?', 'Tư duy test âm (negative testing).')] },
      { id: 'many', name: 'Đa dạng & bất lợi', color: 'c', words: [
        W('diverse', '/daɪˈvɜːrs/', 'adj', 'đa dạng', 'đa dạng', 'Use a diverse set of devices and users.', 'Hãy dùng một nhóm thiết bị và người dùng đa dạng.', 'Chọn thiết bị đại diện.'),
        W('diversity', '/daɪˈvɜːrsəti/', 'n', 'sự đa dạng', 'sự đa dạng', 'Device diversity makes Android testing hard.', 'Sự đa dạng của thiết bị làm việc test Android khó hơn.', 'Phân mảnh thiết bị.'),
        W('adverse', '/ædˈvɜːrs/', 'adj', 'bất lợi', 'bất lợi', 'Test under adverse conditions such as weak signal.', 'Hãy test trong điều kiện bất lợi như sóng yếu.', 'Test mạng yếu, pin yếu.'),
        W('divert', '/daɪˈvɜːrt/', 'v', 'chuyển hướng', 'chuyển hướng', 'Divert traffic to the backup server during the test.', 'Chuyển hướng lưu lượng sang máy chủ dự phòng trong lúc test.', 'Test chuyển đổi dự phòng (failover).')] }
    ] },
  { id: 'u78', no: 78, kind: 'Hậu tố', affix: '-er/-or', meaning: 'người hoặc vật làm', origin: 'gốc Latinh -or, tiếng Anh cổ -ere',
    tip: '-er/-or chỉ người hoặc vật thực hiện hành động: test → tester (người test), develop → developer, validate → validator (công cụ kiểm tra).',
    branches: [
      { id: 'who', name: 'Con người', color: 'a', words: [
        W('tester', '/ˈtestər/', 'n', 'người kiểm thử', 'người test', 'A good tester asks what could go wrong.', 'Một tester giỏi luôn hỏi điều gì có thể sai.', 'Chính là vai trò của bạn.'),
        W('developer', '/dɪˈveləpər/', 'n', 'lập trình viên', 'lập trình viên', 'Ask the developer to add logs for this case.', 'Hãy nhờ lập trình viên thêm log cho trường hợp này.', 'Làm việc cùng dev để tìm nguyên nhân.'),
        W('reviewer', '/rɪˈvjuːər/', 'n', 'người xem xét', 'người review', 'The reviewer found a missing null check.', 'Người review tìm ra chỗ thiếu kiểm tra null.', 'Review code và review tài liệu.'),
        W('administrator', '/ədˈmɪnɪstreɪtər/', 'n', 'quản trị viên', 'quản trị viên', 'Only an administrator can delete users.', 'Chỉ quản trị viên mới xoá được người dùng.', 'Test phân quyền cho nhóm quản trị.')] },
      { id: 'what', name: 'Thiết bị & phần mềm', color: 'b', words: [
        W('browser', '/ˈbraʊzər/', 'n', 'trình duyệt', 'trình duyệt', 'The layout breaks in an older browser.', 'Bố cục bị vỡ trong trình duyệt cũ.', 'Ghi tên và phiên bản trình duyệt khi báo lỗi.'),
        W('server', '/ˈsɜːrvər/', 'n', 'máy chủ', 'máy chủ', 'The server returns error 500 under heavy load.', 'Máy chủ trả về lỗi 500 khi tải nặng.', 'Mã 5xx là lỗi phía máy chủ.'),
        W('router', '/ˈraʊtər/', 'n', 'bộ định tuyến', 'bộ định tuyến', 'Restart the router and test the Wi-Fi again.', 'Hãy khởi động lại bộ định tuyến rồi test Wi-Fi lần nữa.', 'Loại trừ lỗi mạng trước khi báo lỗi.'),
        W('monitor', '/ˈmɑːnɪtər/', 'n, v', 'màn hình; giám sát', 'giám sát', 'Monitor the memory while the app runs for hours.', 'Hãy theo dõi bộ nhớ khi ứng dụng chạy nhiều giờ.', 'Tìm lỗi rò rỉ bộ nhớ.')] },
      { id: 'tool', name: 'Công cụ kiểm thử', color: 'c', words: [
        W('validator', '/ˈvælɪdeɪtər/', 'n', 'công cụ kiểm tra hợp lệ', 'kiểm tra hợp lệ', 'The HTML validator reports three errors.', 'Công cụ kiểm tra HTML báo ba lỗi.', 'Dùng cho cả JSON, XML, HTML.'),
        W('compiler', '/kəmˈpaɪlər/', 'n', 'trình biên dịch', 'biên dịch', 'The compiler shows a warning, not an error.', 'Trình biên dịch hiện cảnh báo chứ không phải lỗi.', 'Gặp khi học Java.'),
        W('emulator', '/ˈemjuleɪtər/', 'n', 'trình giả lập', 'giả lập', 'The bug does not appear on the emulator.', 'Lỗi không xuất hiện trên máy ảo.', 'Giả lập khác thiết bị thật.'),
        W('generator', '/ˈdʒenəreɪtər/', 'n', 'công cụ sinh dữ liệu', 'sinh dữ liệu', 'Use a data generator to create 1,000 test users.', 'Dùng công cụ sinh dữ liệu để tạo 1.000 người dùng test.', 'Tạo dữ liệu test hàng loạt.')] }
    ] },
  { id: 'u84', no: 84, kind: 'Hậu tố', affix: '-ion/-ation', meaning: 'hành động, kết quả', origin: 'gốc Latinh -io, -atio',
    tip: '-ion/-ation biến động từ thành danh từ chỉ hành động hay kết quả: validate → validation, register → registration, integrate → integration.',
    branches: [
      { id: 'check', name: 'Xác thực & cấu hình', color: 'a', words: [
        W('validation', '/ˌvæləˈdeɪʃən/', 'n', 'sự kiểm tra hợp lệ', 'kiểm tra hợp lệ', 'Input validation rejects emojis in the name field.', 'Việc kiểm tra đầu vào từ chối emoji trong trường tên.', 'Test các trường nhập liệu.'),
        W('verification', '/ˌverɪfɪˈkeɪʃən/', 'n', 'sự xác minh', 'xác minh', 'Email verification links expire after 24 hours.', 'Liên kết xác minh email hết hạn sau 24 giờ.', 'Test link hết hạn và dùng lại link.'),
        W('authentication', '/ɔːˌθentɪˈkeɪʃən/', 'n', 'xác thực danh tính', 'xác thực', 'Authentication fails when the password has a space.', 'Xác thực thất bại khi mật khẩu có khoảng trắng.', 'Authentication trả lời bạn là ai.'),
        W('configuration', '/kənˌfɪɡjəˈreɪʃən/', 'n', 'cấu hình', 'cấu hình', 'Check the configuration file before the run.', 'Hãy kiểm tra tệp cấu hình trước khi chạy.', 'Cấu hình sai gây nhiều lỗi lạ.')] },
      { id: 'flow', name: 'Đăng ký & tích hợp', color: 'b', words: [
        W('registration', '/ˌredʒɪˈstreɪʃən/', 'n', 'sự đăng ký', 'đăng ký', 'Registration should reject a duplicated email.', 'Đăng ký phải từ chối email đã tồn tại.', 'Test email trùng, mật khẩu yếu.'),
        W('notification', '/ˌnoʊtɪfɪˈkeɪʃən/', 'n', 'thông báo đẩy', 'thông báo', 'The push notification arrives twice.', 'Thông báo đẩy đến hai lần.', 'Test lúc ứng dụng đóng, mở, chạy nền.'),
        W('integration', '/ˌɪntɪˈɡreɪʃən/', 'n', 'sự tích hợp', 'tích hợp', 'Integration tests cover how modules work together.', 'Test tích hợp kiểm tra các mô-đun phối hợp với nhau.', 'Một mức kiểm thử trong ISTQB.'),
        W('authorization', '/ˌɔːθərəˈzeɪʃən/', 'n', 'phân quyền', 'phân quyền', 'Authorization decides what a user may access.', 'Phân quyền quyết định người dùng được truy cập những gì.', 'Authorization trả lời bạn được làm gì.')] },
      { id: 'state', name: 'Điều kiện & phiên', color: 'c', words: [
        W('regression', '/rɪˈɡreʃən/', 'n', 'hồi quy', 'hồi quy', 'Run regression tests after every fix.', 'Chạy test hồi quy sau mỗi lần sửa.', 'Một loại kiểm thử rất quen thuộc.'),
        W('session', '/ˈseʃən/', 'n', 'phiên làm việc', 'phiên', 'The session expires after thirty minutes.', 'Phiên hết hạn sau ba mươi phút.', 'Test hết phiên và đăng nhập lại.'),
        W('condition', '/kənˈdɪʃən/', 'n', 'điều kiện', 'điều kiện', 'State the exact condition that triggers the bug.', 'Hãy nêu rõ điều kiện chính xác làm lỗi xuất hiện.', 'Điều kiện giúp dev tái hiện lỗi.'),
        W('exception', '/ɪkˈsepʃən/', 'n', 'ngoại lệ', 'ngoại lệ', 'An unhandled exception crashes the app.', 'Một ngoại lệ không được xử lý làm ứng dụng sập.', 'Đọc stack trace để tìm nguyên nhân.')] }
    ] }
];
UNITS.push(...MORE3);
/* ===================== Đợt 4 ===================== */
const MORE4 = [
  { id: 'u12', no: 12, kind: 'Tiền tố', affix: 'de-', meaning: 'đảo ngược · đi xuống · bỏ đi, hoàn toàn', core: 'ngược / xuống / bỏ', origin: 'gốc Latinh de',
    tip: 'de- có ba nghĩa gốc Latinh: (1) đảo ngược một việc: encode → decode, activate → deactivate. (2) đi xuống: decrease (giảm xuống), degrade (hạ cấp bậc), decline (nghiêng xuống rồi nghĩa bóng là từ chối). (3) bỏ đi hoặc làm đến cùng: detect (bỏ lớp che để thấy), detach (tách ra), define (vạch giới hạn trọn vẹn). Lưu ý deploy không phải de-: nó đến từ dis- (mở ra, trải ra).',
    branches: [
      { id: 'rev', name: 'de-: đảo ngược', color: 'a', m: 'đảo ngược', words: [
        W('debug', '/diːˈbʌɡ/', 'v', 'gỡ lỗi', 'gỡ lỗi', 'Debug the script with a breakpoint.', 'Hãy gỡ lỗi script bằng một điểm dừng.', 'Việc hằng ngày của tester có biết code.'),
        W('deactivate', '/diːˈæktɪveɪt/', 'v', 'vô hiệu hoá', 'vô hiệu hoá', 'A deactivated account cannot log in.', 'Tài khoản bị vô hiệu hoá không đăng nhập được.', 'Test trạng thái tài khoản.'),
        W('decode', '/diːˈkoʊd/', 'v', 'giải mã', 'giải mã', 'Decode the token to read its claims.', 'Hãy giải mã token để đọc nội dung của nó.', 'Kiểm tra JWT khi test API.'),
        W('decrypt', '/diːˈkrɪpt/', 'v', 'giải mã hoá', 'giải mã hoá', 'Only the server can decrypt this field.', 'Chỉ máy chủ mới giải mã hoá được trường này.', 'Test bảo mật dữ liệu nhạy cảm.')] },
      { id: 'down', name: 'de-: đi xuống', color: 'b', m: 'đi xuống', words: [
        W('decrease', '/dɪˈkriːs/', 'v, n', 'giảm', 'giảm', 'Response time decreased after the fix.', 'Thời gian phản hồi giảm sau khi sửa.', 'So sánh số liệu hiệu năng trước và sau.'),
        W('degrade', '/dɪˈɡreɪd/', 'v', 'suy giảm', 'suy giảm', 'Performance degrades under heavy load.', 'Hiệu năng suy giảm khi tải nặng.', 'Test tải và độ ổn định.'),
        W('demote', '/ˌdiːˈmoʊt/', 'v', 'hạ cấp, giáng quyền', 'hạ cấp', 'Demote the user to read-only access.', 'Hãy hạ người dùng xuống quyền chỉ đọc.', 'Test thu hồi quyền khi đổi vai trò.'),
        W('decline', '/dɪˈklaɪn/', 'v, n', 'từ chối; suy giảm', 'từ chối', 'The bank declined the payment.', 'Ngân hàng từ chối khoản thanh toán.', 'Test thanh toán bị từ chối và thông báo cho người dùng.')] },
      { id: 'away', name: 'de-: bỏ đi, hoàn toàn', color: 'c', m: 'bỏ đi, trọn vẹn', words: [
        W('deprecate', '/ˈdeprəkeɪt/', 'v', 'khai tử dần', 'khai tử dần', 'The old API will be deprecated next year.', 'API cũ sẽ bị khai tử dần vào năm sau.', 'Test tương thích ngược khi API cũ còn dùng.'),
        W('detect', '/dɪˈtekt/', 'v', 'phát hiện', 'phát hiện', 'Automation can detect a layout shift.', 'Automation có thể phát hiện việc bố cục bị xê dịch.', 'Mục tiêu của kiểm thử là phát hiện lỗi.'),
        W('detach', '/dɪˈtætʃ/', 'v', 'tách ra, gỡ ra', 'tách ra', 'Detach the debugger before you measure performance.', 'Hãy gỡ trình gỡ lỗi ra trước khi đo hiệu năng.', 'Test rút hoặc ngắt giữa chừng.'),
        W('define', '/dɪˈfaɪn/', 'v', 'định nghĩa', 'định nghĩa', 'Define the expected result before you run it.', 'Hãy định nghĩa kết quả mong đợi trước khi chạy.', 'Mỗi test case cần kết quả rõ ràng.')] }
    ] },
  { id: 'u35', no: 35, kind: 'Tiền tố', affix: 'sub-', meaning: 'dưới, phụ', origin: 'gốc Latinh sub',
    tip: 'sub- = dưới, phụ: way (đường) → subway (đường hầm dưới đất), folder → subfolder (thư mục con), total → subtotal (tổng phụ).',
    branches: [
      { id: 'part', name: 'Phần con & cấp dưới', color: 'a', words: [
        W('subfolder', '/ˈsʌbfoʊldər/', 'n', 'thư mục con', 'thư mục con', 'Keep test data in a separate subfolder.', 'Hãy để dữ liệu test trong một thư mục con riêng.', 'Tổ chức dự án automation.'),
        W('subset', '/ˈsʌbset/', 'n', 'tập con', 'tập con', 'Run a subset of tests for a quick check.', 'Chạy một tập con các test để kiểm tra nhanh.', 'Chọn test cho smoke test.'),
        W('subtotal', '/ˈsʌbtoʊtl/', 'n', 'tổng phụ', 'tổng phụ', 'The subtotal excludes tax and shipping.', 'Tổng phụ chưa gồm thuế và phí vận chuyển.', 'Test tính tiền giỏ hàng.'),
        W('subtask', '/ˈsʌbtæsk/', 'n', 'việc con', 'việc con', 'Add a subtask for retesting the bug.', 'Thêm một việc con để test lại lỗi.', 'Dùng trong Jira.')] },
      { id: 'sys', name: 'Hệ thống & đăng ký', color: 'b', words: [
        W('subsystem', '/ˈsʌbsɪstəm/', 'n', 'hệ thống con', 'hệ thống con', 'Each subsystem has its own test plan.', 'Mỗi hệ thống con có kế hoạch test riêng.', 'Phân chia phạm vi test.'),
        W('subscribe', '/səbˈskraɪb/', 'v', 'đăng ký nhận', 'đăng ký nhận', 'Users subscribe to the newsletter on the footer.', 'Người dùng đăng ký nhận bản tin ở chân trang.', 'Test đăng ký và huỷ đăng ký.'),
        W('subscription', '/səbˈskrɪpʃən/', 'n', 'gói đăng ký', 'gói đăng ký', 'The subscription renews every month.', 'Gói đăng ký tự gia hạn mỗi tháng.', 'Test gia hạn, huỷ, hoàn tiền.'),
        W('subdomain', '/ˈsʌbdoʊmeɪn/', 'n', 'tên miền phụ', 'tên miền phụ', 'Staging runs on its own subdomain.', 'Staging chạy trên một tên miền phụ riêng.', 'Phân biệt các môi trường.')] },
      { id: 'under', name: 'Bên dưới & ngầm', color: 'c', words: [
        W('subtitle', '/ˈsʌbtaɪtl/', 'n', 'phụ đề', 'phụ đề', 'The subtitle overlaps the video controls.', 'Phụ đề đè lên các nút điều khiển video.', 'Test video đa ngôn ngữ.'),
        W('subtle', '/ˈsʌtl/', 'adj', 'tinh vi, khó thấy', 'tinh vi', 'A subtle bug appears only after an hour.', 'Một lỗi tinh vi chỉ xuất hiện sau một giờ.', 'Lỗi khó tái hiện.'),
        W('subway', '/ˈsʌbweɪ/', 'n', 'tàu điện ngầm', 'tàu điện ngầm', 'The map app loses signal in the subway.', 'Ứng dụng bản đồ mất sóng trong tàu điện ngầm.', 'Test mất mạng đột ngột.'),
        W('submenu', '/ˈsʌbmenjuː/', 'n', 'menu con', 'menu con', 'The submenu closes when the mouse moves away.', 'Menu con đóng lại khi chuột di đi chỗ khác.', 'Test hover và bàn phím.')] }
    ] },
  { id: 'u36', no: 36, kind: 'Tiền tố', affix: 'super-', meaning: 'vượt trên, rất', origin: 'gốc Latinh super',
    tip: 'super- = vượt trên: user → superuser (người dùng quyền cao nhất), market → supermarket, script → superscript (chỉ số trên).',
    branches: [
      { id: 'top', name: 'Quyền cao nhất', color: 'a', words: [
        W('superuser', '/ˈsuːpərjuːzər/', 'n', 'người dùng quyền cao nhất', 'quyền cao nhất', 'A superuser can see every account.', 'Siêu người dùng xem được mọi tài khoản.', 'Test phân quyền, tránh lộ dữ liệu.'),
        W('supervisor', '/ˈsuːpərvaɪzər/', 'n', 'người giám sát', 'người giám sát', 'The supervisor approves the refund.', 'Người giám sát duyệt yêu cầu hoàn tiền.', 'Test quy trình nhiều cấp duyệt.'),
        W('supervise', '/ˈsuːpərvaɪz/', 'v', 'giám sát', 'giám sát', 'A senior tester will supervise the new hires.', 'Một tester cấp cao sẽ giám sát nhân viên mới.', 'Mô tả vai trò trong nhóm.'),
        W('superior', '/suːˈpɪriər/', 'adj', 'vượt trội', 'vượt trội', 'The new version has superior performance.', 'Phiên bản mới có hiệu năng vượt trội.', 'So sánh hai bản build.')] },
      { id: 'big', name: 'Rất lớn & trên cùng', color: 'b', words: [
        W('supermarket', '/ˈsuːpərmɑːrkɪt/', 'n', 'siêu thị', 'siêu thị', 'The supermarket app shows stock by store.', 'Ứng dụng siêu thị hiện tồn kho theo cửa hàng.', 'Test ứng dụng bán lẻ.'),
        W('superset', '/ˈsuːpərset/', 'n', 'tập cha', 'tập cha', 'Regression is a superset of the smoke tests.', 'Test hồi quy là tập cha của smoke test.', 'Quan hệ giữa các bộ test.'),
        W('superscript', '/ˈsuːpərskrɪpt/', 'n', 'chỉ số trên', 'chỉ số trên', 'The superscript hides after saving.', 'Chỉ số trên biến mất sau khi lưu.', 'Test định dạng văn bản.'),
        W('supersede', '/ˌsuːpərˈsiːd/', 'v', 'thay thế', 'thay thế', 'The new rule supersedes the old one.', 'Quy tắc mới thay thế quy tắc cũ.', 'Cập nhật test case theo yêu cầu mới.')] },
      { id: 'more', name: 'Hơn thường & dư', color: 'c', words: [
        W('superfluous', '/suːˈpɜːrfluəs/', 'adj', 'thừa', 'thừa', 'Remove superfluous steps from the test case.', 'Hãy bỏ các bước thừa khỏi test case.', 'Viết test case ngắn gọn.'),
        W('supernatural', '/ˌsuːpərˈnætʃrəl/', 'adj', 'siêu nhiên', 'siêu nhiên', 'The game has a supernatural theme.', 'Trò chơi có chủ đề siêu nhiên.', 'Test game.'),
        W('superhuman', '/ˌsuːpərˈhjuːmən/', 'adj', 'phi thường', 'phi thường', 'Do not expect superhuman speed from manual testing.', 'Đừng mong tốc độ phi thường từ test thủ công.', 'Cân nhắc automation.'),
        W('superimpose', '/ˌsuːpərɪmˈpoʊz/', 'v', 'chồng lên', 'chồng lên', 'The logo is superimposed on the photo.', 'Logo được chồng lên bức ảnh.', 'Test các phần tử đè lên nhau.')] }
    ] },
  { id: 'u43', no: 43, kind: 'Gốc từ', affix: 'act', meaning: 'làm, hành động', origin: 'gốc Latinh agere, actum',
    tip: 'act = làm, hành động: re- (lại) + act = phản ứng lại; inter- (giữa) + act = tác động qua lại; ex- (ra) + act = chính xác (được kéo ra đúng).',
    branches: [
      { id: 'do', name: 'Hành động & sự kiện', color: 'a', words: [
        W('action', '/ˈækʃən/', 'n', 'hành động', 'hành động', 'Log every user action in the audit trail.', 'Ghi lại mọi hành động của người dùng vào nhật ký.', 'Test nhật ký kiểm toán.'),
        W('active', '/ˈæktɪv/', 'adj', 'đang hoạt động', 'đang hoạt động', 'Only active users receive the email.', 'Chỉ người dùng đang hoạt động nhận email.', 'Test lọc theo trạng thái.'),
        W('activate', '/ˈæktɪveɪt/', 'v', 'kích hoạt', 'kích hoạt', 'Activate the account from the email link.', 'Hãy kích hoạt tài khoản từ liên kết trong email.', 'Test link kích hoạt hết hạn.'),
        W('activity', '/ækˈtɪvəti/', 'n', 'hoạt động', 'hoạt động', 'Suspicious activity triggers a lock.', 'Hoạt động đáng ngờ làm tài khoản bị khoá.', 'Test quy tắc bảo mật.')] },
      { id: 'back', name: 'Phản hồi & tương tác', color: 'b', words: [
        W('react', '/riˈækt/', 'v', 'phản ứng', 'phản ứng', 'The page should react to a window resize.', 'Trang phải phản ứng khi cửa sổ đổi kích thước.', 'Test responsive.'),
        W('reaction', '/riˈækʃən/', 'n', 'phản ứng', 'phản ứng', 'Users had a negative reaction to the new menu.', 'Người dùng phản ứng tiêu cực với menu mới.', 'Thu thập phản hồi người dùng.'),
        W('interact', '/ˌɪntərˈækt/', 'v', 'tương tác', 'tương tác', 'Users interact with the chart by hovering.', 'Người dùng tương tác với biểu đồ bằng cách rê chuột.', 'Test hover, kéo thả.'),
        W('interactive', '/ˌɪntərˈæktɪv/', 'adj', 'có tương tác', 'có tương tác', 'The interactive map zooms with two fingers.', 'Bản đồ tương tác phóng to bằng hai ngón tay.', 'Test cử chỉ trên di động.')] },
      { id: 'exact', name: 'Chính xác & thực tế', color: 'c', words: [
        W('exact', '/ɪɡˈzækt/', 'adj', 'chính xác', 'chính xác', 'Use the exact error text in the bug report.', 'Hãy dùng đúng nguyên văn thông báo lỗi trong báo cáo.', 'Chép đúng nội dung lỗi.'),
        W('exactly', '/ɪɡˈzæktli/', 'adv', 'đúng như vậy', 'chính xác là', 'The total must match exactly.', 'Tổng phải khớp chính xác.', 'So sánh số tiền không được lệch.'),
        W('actual', '/ˈæktʃuəl/', 'adj', 'thực tế', 'thực tế', 'Compare the actual result with the expected one.', 'So sánh kết quả thực tế với kết quả mong đợi.', 'Hai trường quan trọng trong bug report.'),
        W('actually', '/ˈæktʃuəli/', 'adv', 'thực ra', 'thực ra', 'The bug is actually in the backend.', 'Lỗi thực ra nằm ở phía backend.', 'Xác định đúng nơi gây lỗi.')] }
    ] },
  { id: 'u47', no: 47, kind: 'Gốc từ', affix: 'dic/dict', meaning: 'nói', origin: 'gốc Latinh dicere, dictum',
    tip: 'dic/dict = nói: pre- (trước) + dict = nói trước, tức dự đoán; con- (cùng) + tra + dict = nói ngược lại; in- + dicate = chỉ ra.',
    branches: [
      { id: 'say', name: 'Dự đoán & chỉ báo', color: 'a', words: [
        W('predict', '/prɪˈdɪkt/', 'v', 'dự đoán', 'dự đoán', 'Predict where the users are likely to fail.', 'Hãy dự đoán chỗ người dùng dễ gặp lỗi.', 'Phân tích rủi ro khi lập kế hoạch test.'),
        W('prediction', '/prɪˈdɪkʃən/', 'n', 'sự dự đoán', 'dự đoán', 'The prediction model needs fresh data.', 'Mô hình dự đoán cần dữ liệu mới.', 'Test hệ thống có AI.'),
        W('indicate', '/ˈɪndɪkeɪt/', 'v', 'chỉ ra', 'chỉ ra', 'A red dot indicates an unread message.', 'Chấm đỏ chỉ ra tin nhắn chưa đọc.', 'Test huy hiệu thông báo.'),
        W('indicator', '/ˈɪndɪkeɪtər/', 'n', 'chỉ báo', 'chỉ báo', 'The loading indicator never disappears.', 'Biểu tượng đang tải không bao giờ biến mất.', 'Lỗi giao diện hay gặp.')] },
      { id: 'against', name: 'Mâu thuẫn & kết luận', color: 'b', words: [
        W('contradict', '/ˌkɑːntrəˈdɪkt/', 'v', 'mâu thuẫn', 'mâu thuẫn', 'The two requirements contradict each other.', 'Hai yêu cầu mâu thuẫn với nhau.', 'Báo lại cho BA khi yêu cầu mâu thuẫn.'),
        W('contradiction', '/ˌkɑːntrəˈdɪkʃən/', 'n', 'sự mâu thuẫn', 'mâu thuẫn', 'There is a contradiction in the spec.', 'Có một chỗ mâu thuẫn trong tài liệu yêu cầu.', 'Review tài liệu.'),
        W('verdict', '/ˈvɜːrdɪkt/', 'n', 'kết luận', 'kết luận', 'The final verdict is pass with one note.', 'Kết luận cuối cùng là đạt kèm một ghi chú.', 'Kết luận khi nghiệm thu.'),
        W('jurisdiction', '/ˌdʒʊrɪsˈdɪkʃən/', 'n', 'thẩm quyền pháp lý', 'thẩm quyền', 'Data rules depend on the jurisdiction.', 'Quy định dữ liệu phụ thuộc thẩm quyền pháp lý.', 'Test tuân thủ pháp luật theo quốc gia.')] },
      { id: 'word', name: 'Lời nói & từ điển', color: 'c', words: [
        W('dictionary', '/ˈdɪkʃəneri/', 'n', 'từ điển, ánh xạ khoá giá trị', 'từ điển', 'A dictionary maps each key to a value.', 'Một từ điển ánh xạ mỗi khoá tới một giá trị.', 'Cấu trúc dữ liệu trong Python.'),
        W('dictate', '/ˈdɪkteɪt/', 'v', 'đọc cho ghi, ra lệnh', 'đọc cho ghi', 'Users dictate messages by voice.', 'Người dùng đọc nội dung tin nhắn bằng giọng nói.', 'Test nhận dạng giọng nói.'),
        W('diction', '/ˈdɪkʃən/', 'n', 'cách phát âm', 'cách phát âm', 'Clear diction improves the voice test.', 'Phát âm rõ làm kết quả test giọng nói tốt hơn.', 'Test nhận dạng với nhiều giọng.'),
        W('edict', '/ˈiːdɪkt/', 'n', 'sắc lệnh', 'sắc lệnh', 'A new edict changed the tax rule.', 'Một sắc lệnh mới đã đổi quy tắc thuế.', 'Test thay đổi quy định.')] }
    ] },
  { id: 'u48', no: 48, kind: 'Gốc từ', affix: 'duc/duct', meaning: 'dẫn, dắt', origin: 'gốc Latinh ducere, ductum',
    tip: 'duc/duct = dẫn, dắt: pro- (về phía trước) + duct = thứ được dẫn ra, tức sản phẩm; con- (cùng) + duct = dẫn dắt hành vi; in- + troduce = dẫn vào.',
    branches: [
      { id: 'make', name: 'Sản phẩm & tạo ra', color: 'a', words: [
        W('product', '/ˈprɑːdʌkt/', 'n', 'sản phẩm', 'sản phẩm', 'The product page loads in two seconds.', 'Trang sản phẩm tải trong hai giây.', 'Thứ bạn đang test.'),
        W('production', '/prəˈdʌkʃən/', 'n', 'môi trường thật', 'môi trường thật', 'Never test destructive cases in production.', 'Đừng test các trường hợp phá huỷ trên môi trường thật.', 'Phân biệt production và staging.'),
        W('produce', '/prəˈduːs/', 'v', 'tạo ra', 'tạo ra', 'The script produces a report in HTML.', 'Script tạo ra một báo cáo dạng HTML.', 'Báo cáo kết quả test.'),
        W('productivity', '/ˌproʊdʌkˈtɪvəti/', 'n', 'năng suất', 'năng suất', 'Automation raises team productivity.', 'Automation làm tăng năng suất của nhóm.', 'Lý do để đầu tư automation.')] },
      { id: 'lead', name: 'Dẫn dắt & thực hiện', color: 'b', words: [
        W('conduct', '/kənˈdʌkt/', 'v', 'tiến hành', 'tiến hành', 'Conduct a usability test with five users.', 'Tiến hành một bài test khả dụng với năm người dùng.', 'Kiểm thử khả dụng.'),
        W('introduce', '/ˌɪntrəˈduːs/', 'v', 'đưa vào, giới thiệu', 'đưa vào', 'The patch introduced a new bug.', 'Bản vá đã đưa vào một lỗi mới.', 'Mẫu câu hay dùng trong bug report.'),
        W('reduce', '/rɪˈduːs/', 'v', 'giảm bớt', 'giảm bớt', 'Reduce the steps to reproduce the bug.', 'Hãy rút gọn các bước để tái hiện lỗi.', 'Báo cáo lỗi ngắn gọn.'),
        W('deduce', '/dɪˈduːs/', 'v', 'suy ra', 'suy ra', 'We deduced the cause from the logs.', 'Chúng tôi suy ra nguyên nhân từ log.', 'Phân tích log.')] },
      { id: 'pipe', name: 'Dẫn truyền & giáo dục', color: 'c', words: [
        W('conductor', '/kənˈdʌktər/', 'n', 'chất dẫn, nhạc trưởng', 'chất dẫn', 'Copper is a good conductor of electricity.', 'Đồng là chất dẫn điện tốt.', 'Từ gặp khi test thiết bị điện tử.'),
        W('induce', '/ɪnˈduːs/', 'v', 'gây ra', 'gây ra', 'The test induces a timeout on purpose.', 'Bài test cố tình gây ra hết thời gian chờ.', 'Test phục hồi lỗi.'),
        W('educate', '/ˈedʒukeɪt/', 'v', 'giáo dục', 'giáo dục', 'Educate users about phishing emails.', 'Hãy giáo dục người dùng về email lừa đảo.', 'Nội dung trong ứng dụng bảo mật.'),
        W('aqueduct', '/ˈækwɪdʌkt/', 'n', 'cầu dẫn nước', 'cầu dẫn nước', 'An aqueduct carries water across the valley.', 'Cầu dẫn nước đưa nước qua thung lũng.', 'Từ ghép với aqua, vui để nhớ.')] }
    ] },
  { id: 'u55', no: 55, kind: 'Gốc từ', affix: 'graph', meaning: 'viết, vẽ, ghi', origin: 'gốc Hy Lạp graphein',
    tip: 'graph = viết, vẽ, ghi: photo (ánh sáng) + graph = ảnh; tele (xa) + graph = điện báo; para + graph = đoạn văn.',
    branches: [
      { id: 'draw', name: 'Biểu đồ & hình ảnh', color: 'a', words: [
        W('graph', '/ɡræf/', 'n', 'đồ thị', 'đồ thị', 'The graph shows response time per release.', 'Đồ thị cho thấy thời gian phản hồi theo mỗi bản phát hành.', 'Đọc kết quả load test.'),
        W('graphic', '/ˈɡræfɪk/', 'adj, n', 'đồ hoạ', 'đồ hoạ', 'The graphic loads slowly on mobile data.', 'Hình đồ hoạ tải chậm khi dùng dữ liệu di động.', 'Test ảnh trên mạng yếu.'),
        W('photograph', '/ˈfoʊtəɡræf/', 'n', 'bức ảnh', 'bức ảnh', 'Upload a photograph larger than 5 MB.', 'Tải lên một bức ảnh lớn hơn 5 MB.', 'Test giới hạn dung lượng tệp.'),
        W('infographic', '/ˌɪnfoʊˈɡræfɪk/', 'n', 'đồ hoạ thông tin', 'đồ hoạ thông tin', 'The infographic explains the test process.', 'Đồ hoạ thông tin giải thích quy trình test.', 'Dùng để trình bày với nhóm.')] },
      { id: 'write', name: 'Viết & ghi chép', color: 'b', words: [
        W('paragraph', '/ˈpærəɡræf/', 'n', 'đoạn văn', 'đoạn văn', 'Add a blank line between each paragraph.', 'Thêm một dòng trống giữa các đoạn văn.', 'Test trình soạn thảo văn bản.'),
        W('autograph', '/ˈɔːtəɡræf/', 'n', 'chữ ký', 'chữ ký', 'The app keeps the autograph as an image.', 'Ứng dụng lưu chữ ký dưới dạng ảnh.', 'Test chữ ký điện tử.'),
        W('biography', '/baɪˈɑːɡrəfi/', 'n', 'tiểu sử', 'tiểu sử', 'The biography field accepts 500 characters.', 'Trường tiểu sử nhận tối đa 500 ký tự.', 'Test giới hạn độ dài.'),
        W('calligraphy', '/kəˈlɪɡrəfi/', 'n', 'thư pháp', 'thư pháp', 'The calligraphy font looks blurred at small sizes.', 'Phông thư pháp bị mờ ở cỡ nhỏ.', 'Test hiển thị phông chữ.')] },
      { id: 'data', name: 'Dữ liệu & địa lý', color: 'c', words: [
        W('telegraph', '/ˈteləɡræf/', 'n, v', 'điện báo', 'điện báo', 'The telegraph sent text over wires.', 'Điện báo gửi chữ qua dây.', 'Ví dụ lịch sử về truyền tin.'),
        W('geography', '/dʒiˈɑːɡrəfi/', 'n', 'địa lý', 'địa lý', 'Prices differ by geography.', 'Giá khác nhau theo vùng địa lý.', 'Test theo quốc gia.'),
        W('demographic', '/ˌdeməˈɡræfɪk/', 'adj, n', 'thuộc nhân khẩu học', 'nhân khẩu học', 'Choose test users from different demographic groups.', 'Chọn người dùng test từ nhiều nhóm nhân khẩu học.', 'Chọn người dùng đại diện.'),
        W('stenography', '/stəˈnɑːɡrəfi/', 'n', 'tốc ký', 'tốc ký', 'Stenography is a fast way to record speech.', 'Tốc ký là cách ghi nhanh lời nói.', 'Từ hiếm, nhưng giúp nhớ gốc graph.')] }
    ] },
  { id: 'u73', no: 73, kind: 'Hậu tố', affix: '-age', meaning: 'trạng thái, tập hợp, kết quả', origin: 'gốc Latinh -aticum qua tiếng Pháp',
    tip: '-age tạo danh từ chỉ trạng thái, tập hợp hoặc hành động: pack → package (gói), store → storage (kho lưu trữ), use → usage (cách dùng).',
    branches: [
      { id: 'stuff', name: 'Gói & lưu trữ', color: 'a', words: [
        W('package', '/ˈpækɪdʒ/', 'n', 'gói phần mềm', 'gói phần mềm', 'Install the package with npm.', 'Cài gói này bằng npm.', 'Quản lý thư viện cho automation.'),
        W('storage', '/ˈstɔːrɪdʒ/', 'n', 'bộ nhớ lưu trữ', 'lưu trữ', 'The app crashes when storage is full.', 'Ứng dụng sập khi bộ nhớ lưu trữ đầy.', 'Test thiết bị đầy bộ nhớ.'),
        W('baggage', '/ˈbæɡɪdʒ/', 'n', 'hành lý', 'hành lý', 'The airline app shows baggage allowance.', 'Ứng dụng hãng bay hiện định mức hành lý.', 'Test ứng dụng đặt vé.'),
        W('shortage', '/ˈʃɔːrtɪdʒ/', 'n', 'sự thiếu hụt', 'thiếu hụt', 'A device shortage delayed the test run.', 'Thiếu thiết bị làm chậm đợt test.', 'Lập kế hoạch thiết bị test.')] },
      { id: 'use', name: 'Sử dụng & mức độ', color: 'b', words: [
        W('usage', '/ˈjuːsɪdʒ/', 'n', 'cách sử dụng', 'cách dùng', 'Check memory usage during a long session.', 'Hãy kiểm tra mức dùng bộ nhớ trong phiên dài.', 'Test rò rỉ bộ nhớ.'),
        W('coverage', '/ˈkʌvərɪdʒ/', 'n', 'độ bao phủ', 'độ bao phủ', 'Test coverage reached eighty percent.', 'Độ bao phủ test đạt tám mươi phần trăm.', 'Chỉ số quen thuộc của QA.'),
        W('percentage', '/pərˈsentɪdʒ/', 'n', 'tỉ lệ phần trăm', 'phần trăm', 'The pass percentage dropped to ninety.', 'Tỉ lệ đạt giảm xuống chín mươi phần trăm.', 'Báo cáo kết quả test.'),
        W('average', '/ˈævərɪdʒ/', 'n, adj', 'trung bình', 'trung bình', 'The average load time is under two seconds.', 'Thời gian tải trung bình dưới hai giây.', 'Số liệu hiệu năng.')] },
      { id: 'info', name: 'Truyền đạt & rò rỉ', color: 'c', words: [
        W('message', '/ˈmesɪdʒ/', 'n', 'thông báo', 'thông báo', 'The error message is cut off on small screens.', 'Thông báo lỗi bị cắt trên màn hình nhỏ.', 'Test chữ dài trên màn hình nhỏ.'),
        W('leakage', '/ˈliːkɪdʒ/', 'n', 'sự rò rỉ', 'rò rỉ', 'Memory leakage slows the app down over time.', 'Rò rỉ bộ nhớ làm ứng dụng chậm dần theo thời gian.', 'Test chạy lâu để phát hiện rò rỉ bộ nhớ.'),
        W('voltage', '/ˈvoʊltɪdʒ/', 'n', 'điện áp', 'điện áp', 'Low voltage resets the device.', 'Điện áp thấp làm thiết bị khởi động lại.', 'Test thiết bị nhúng.'),
        W('damage', '/ˈdæmɪdʒ/', 'n, v', 'thiệt hại', 'thiệt hại', 'A corrupt file can damage user data.', 'Một tệp hỏng có thể làm hư dữ liệu người dùng.', 'Đánh giá mức độ nghiêm trọng của lỗi.')] }
    ] }
];
UNITS.push(...MORE4);
/* ===================== Đợt 5 ===================== */
const MORE5 = [
  { id: 'u5', no: 5, kind: 'Tiền tố', affix: 'bi-', meaning: 'hai, đôi', origin: 'gốc Latinh bis',
    tip: 'bi- = hai: cycle → bicycle (xe hai bánh), lingual → bilingual (hai ngôn ngữ), weekly → biweekly (hai tuần một lần).',
    branches: [
      { id: 'two', name: 'Hai chiều & hai bên', color: 'a', words: [
        W('bidirectional', '/ˌbaɪdəˈrekʃənl/', 'adj', 'hai chiều', 'hai chiều', 'The sync is bidirectional between phone and web.', 'Việc đồng bộ là hai chiều giữa điện thoại và web.', 'Test đồng bộ dữ liệu cả hai phía.'),
        W('binary', '/ˈbaɪnəri/', 'adj, n', 'nhị phân', 'nhị phân', 'The installer is a binary file.', 'Bộ cài là một tệp nhị phân.', 'Phân biệt tệp văn bản và tệp nhị phân.'),
        W('bilateral', '/baɪˈlætərəl/', 'adj', 'song phương', 'song phương', 'A bilateral agreement covers both companies.', 'Một thoả thuận song phương áp dụng cho cả hai công ty.', 'Tài liệu hợp đồng, SLA.'),
        W('bimodal', '/baɪˈmoʊdl/', 'adj', 'hai chế độ', 'hai chế độ', 'The device is bimodal: Wi-Fi or cellular.', 'Thiết bị có hai chế độ: Wi-Fi hoặc mạng di động.', 'Test chuyển đổi giữa hai kiểu mạng.')] },
      { id: 'lang', name: 'Ngôn ngữ & thời gian', color: 'b', words: [
        W('bilingual', '/baɪˈlɪŋɡwəl/', 'adj', 'song ngữ', 'song ngữ', 'The app has a bilingual interface.', 'Ứng dụng có giao diện song ngữ.', 'Test chuyển ngôn ngữ.'),
        W('biweekly', '/baɪˈwiːkli/', 'adj', 'hai tuần một lần', 'hai tuần một lần', 'We ship a biweekly release.', 'Chúng tôi phát hành hai tuần một lần.', 'Nhịp phát hành của nhóm Agile.'),
        W('biannual', '/baɪˈænjuəl/', 'adj', 'hai lần một năm', 'hai lần/năm', 'The biannual audit checks security.', 'Đợt kiểm toán hai lần một năm xem xét bảo mật.', 'Không nhầm với biennial (hai năm một lần).'),
        W('bimonthly', '/baɪˈmʌnθli/', 'adj', 'hai tháng một lần', 'hai tháng/lần', 'The report goes out bimonthly.', 'Báo cáo được gửi hai tháng một lần.', 'Lịch báo cáo định kỳ.')] },
      { id: 'pair', name: 'Cặp & đôi', color: 'c', words: [
        W('bicycle', '/ˈbaɪsɪkl/', 'n', 'xe đạp', 'xe đạp', 'The fitness app tracks bicycle rides.', 'Ứng dụng thể dục theo dõi các chuyến đi xe đạp.', 'Test GPS khi di chuyển.'),
        W('binoculars', '/bɪˈnɑːkjələrz/', 'n', 'ống nhòm', 'ống nhòm', 'Binoculars have two lenses.', 'Ống nhòm có hai thấu kính.', 'Bi gắn với hai.'),
        W('bipolar', '/baɪˈpoʊlər/', 'adj', 'lưỡng cực', 'lưỡng cực', 'A bipolar chart shows positive and negative values.', 'Biểu đồ lưỡng cực hiện cả giá trị dương và âm.', 'Test biểu đồ có số âm.'),
        W('bisect', '/baɪˈsekt/', 'v', 'chia đôi', 'chia đôi', 'Use git bisect to find the bad commit.', 'Dùng git bisect để tìm commit gây lỗi.', 'Kỹ thuật tìm commit sinh lỗi.')] }
    ] },
  { id: 'u32', no: 32, kind: 'Tiền tố', affix: 'pro-', meaning: 'phía trước, ủng hộ', origin: 'gốc Latinh pro',
    tip: 'pro- = về phía trước hoặc ủng hộ: gram → program (viết trước), active → proactive (chủ động đi trước), tect → protect (che chắn trước).',
    branches: [
      { id: 'fwd', name: 'Tiến lên & chủ động', color: 'a', words: [
        W('progress', '/ˈprɑːɡres/', 'n', 'tiến độ', 'tiến độ', 'The progress bar stops at ninety percent.', 'Thanh tiến độ dừng ở chín mươi phần trăm.', 'Test thanh tiến trình và tải lên.'),
        W('proactive', '/ˌproʊˈæktɪv/', 'adj', 'chủ động', 'chủ động', 'A proactive tester finds risks early.', 'Tester chủ động tìm ra rủi ro sớm.', 'Phẩm chất được đánh giá cao.'),
        W('promote', '/prəˈmoʊt/', 'v', 'thăng cấp, quảng bá', 'thăng cấp', 'Promote the build from staging to production.', 'Đưa bản build từ staging lên production.', 'Quy trình phát hành.'),
        W('proceed', '/prəˈsiːd/', 'v', 'tiếp tục', 'tiếp tục', 'Do not proceed until the test passes.', 'Đừng tiếp tục cho đến khi test đạt.', 'Cổng chất lượng trước khi phát hành.')] },
      { id: 'guard', name: 'Bảo vệ & nghề nghiệp', color: 'b', words: [
        W('protect', '/prəˈtekt/', 'v', 'bảo vệ', 'bảo vệ', 'Protect the admin page with a login.', 'Hãy bảo vệ trang quản trị bằng đăng nhập.', 'Test truy cập trái phép.'),
        W('provide', '/prəˈvaɪd/', 'v', 'cung cấp', 'cung cấp', 'The API provides a list of orders.', 'API cung cấp danh sách đơn hàng.', 'Test dữ liệu API trả về.'),
        W('professional', '/prəˈfeʃənl/', 'adj, n', 'chuyên nghiệp', 'chuyên nghiệp', 'Keep the bug report professional and clear.', 'Giữ báo cáo lỗi chuyên nghiệp và rõ ràng.', 'Cách viết báo cáo lỗi.'),
        W('profile', '/ˈproʊfaɪl/', 'n', 'hồ sơ cá nhân', 'hồ sơ', 'Test the profile photo upload.', 'Hãy test việc tải ảnh hồ sơ lên.', 'Test trang hồ sơ người dùng.')] },
      { id: 'make', name: 'Tạo & trình bày', color: 'c', words: [
        W('program', '/ˈproʊɡræm/', 'n', 'chương trình', 'chương trình', 'The program exits without an error message.', 'Chương trình thoát mà không có thông báo lỗi.', 'Lỗi thoát âm thầm.'),
        W('process', '/ˈprɑːses/', 'n, v', 'quy trình, xử lý', 'quy trình', 'Describe the test process in your report.', 'Hãy mô tả quy trình test trong báo cáo.', 'Làm rõ cách bạn test.'),
        W('project', '/ˈprɑːdʒekt/', 'n', 'dự án', 'dự án', 'Each project has its own test plan.', 'Mỗi dự án có kế hoạch test riêng.', 'Tên của công việc bạn đang làm.'),
        W('produce', '/prəˈduːs/', 'v', 'sản xuất, tạo ra', 'tạo ra', 'The test produces a log file.', 'Bài test tạo ra một tệp nhật ký.', 'Kiểm tra tệp đầu ra.')] }
    ] },
  { id: 'u46', no: 46, kind: 'Gốc từ', affix: 'cred', meaning: 'tin', origin: 'gốc Latinh credere',
    tip: 'cred = tin: in- + cred + ible = không thể tin nổi; credit = niềm tin cho vay; credentials = thứ để người khác tin bạn là ai.',
    branches: [
      { id: 'trust', name: 'Niềm tin & uy tín', color: 'a', words: [
        W('credible', '/ˈkredəbl/', 'adj', 'đáng tin', 'đáng tin', 'Use a credible source for test data.', 'Hãy dùng nguồn đáng tin cho dữ liệu test.', 'Dữ liệu test phải sát thực tế.'),
        W('credibility', '/ˌkredəˈbɪləti/', 'n', 'độ tin cậy', 'độ tin cậy', 'Repeated bugs hurt the credibility of the product.', 'Lỗi lặp đi lặp lại làm giảm độ tin cậy của sản phẩm.', 'Uy tín của sản phẩm.'),
        W('incredible', '/ɪnˈkredəbl/', 'adj', 'khó tin, tuyệt vời', 'khó tin', 'The new build is incredibly fast.', 'Bản build mới nhanh một cách khó tin.', 'Nhận xét về hiệu năng.'),
        W('discredit', '/dɪsˈkredɪt/', 'v', 'làm mất uy tín', 'mất uy tín', 'A false alarm can discredit the test report.', 'Một báo động giả có thể làm mất uy tín của báo cáo test.', 'Tránh báo lỗi sai.')] },
      { id: 'id', name: 'Danh tính & thanh toán', color: 'b', words: [
        W('credential', '/krɪˈdenʃl/', 'n', 'thông tin đăng nhập', 'thông tin đăng nhập', 'Never store credentials in plain text.', 'Đừng lưu thông tin đăng nhập dưới dạng văn bản thô.', 'Kiểm tra bảo mật lưu trữ.'),
        W('credit', '/ˈkredɪt/', 'n', 'tín dụng', 'tín dụng', 'Test the credit card form with test numbers.', 'Hãy test biểu mẫu thẻ tín dụng với số thẻ test.', 'Dùng số thẻ thử nghiệm.'),
        W('creditor', '/ˈkredɪtər/', 'n', 'chủ nợ', 'chủ nợ', 'The creditor receives the payment on the due date.', 'Chủ nợ nhận được khoản thanh toán vào ngày đến hạn.', 'Test nghiệp vụ tài chính.'),
        W('accredit', '/əˈkredɪt/', 'v', 'công nhận', 'công nhận', 'The lab is accredited for security testing.', 'Phòng thí nghiệm được công nhận để kiểm thử bảo mật.', 'Chứng chỉ, tiêu chuẩn.')] },
      { id: 'belief', name: 'Tin & hoài nghi', color: 'c', words: [
        W('credence', '/ˈkriːdns/', 'n', 'sự tin tưởng', 'sự tin tưởng', 'Give no credence to unverified reports.', 'Đừng tin các báo cáo chưa được xác minh.', 'Kiểm chứng trước khi kết luận.'),
        W('credulous', '/ˈkredʒələs/', 'adj', 'cả tin', 'cả tin', 'Phishing targets credulous users.', 'Lừa đảo nhắm vào những người dùng cả tin.', 'Test các cảnh báo lừa đảo.'),
        W('creed', '/kriːd/', 'n', 'tín điều', 'tín điều', 'Our creed is to test early and often.', 'Tín điều của chúng tôi là test sớm và test thường xuyên.', 'Shift-left testing.'),
        W('creditworthy', '/ˈkredɪtwɜːrði/', 'adj', 'đủ tín nhiệm', 'đủ tín nhiệm', 'Only creditworthy users can pay later.', 'Chỉ người dùng đủ tín nhiệm mới được trả sau.', 'Test điều kiện cho vay.')] }
    ] },
  { id: 'u52', no: 52, kind: 'Gốc từ', affix: 'gen', meaning: 'sinh ra, loại', origin: 'gốc Hy Lạp, Latinh genus',
    tip: 'gen = sinh ra: generate (tạo ra), generation (thế hệ), general (chung cho cả loại), genuine (thật, đúng nòi).',
    branches: [
      { id: 'make', name: 'Tạo ra', color: 'a', words: [
        W('generate', '/ˈdʒenəreɪt/', 'v', 'tạo ra', 'tạo ra', 'Generate a random password for each test.', 'Hãy tạo mật khẩu ngẫu nhiên cho mỗi lần test.', 'Tạo dữ liệu test tự động.'),
        W('generator', '/ˈdʒenəreɪtər/', 'n', 'công cụ sinh', 'công cụ sinh', 'The data generator creates users in bulk.', 'Công cụ sinh dữ liệu tạo hàng loạt người dùng.', 'Test với dữ liệu lớn.'),
        W('generation', '/ˌdʒenəˈreɪʃn/', 'n', 'sự sinh, thế hệ', 'thế hệ', 'Report generation takes too long.', 'Việc tạo báo cáo mất quá nhiều thời gian.', 'Test xuất báo cáo.'),
        W('regenerate', '/ˌriːˈdʒenəreɪt/', 'v', 'tạo lại', 'tạo lại', 'Regenerate the token after the password change.', 'Hãy tạo lại token sau khi đổi mật khẩu.', 'Test token cũ phải mất hiệu lực.')] },
      { id: 'kind', name: 'Loại & chung', color: 'b', words: [
        W('general', '/ˈdʒenrəl/', 'adj', 'chung, tổng quát', 'chung', 'A general error does not help the user.', 'Một thông báo lỗi chung chung không giúp ích gì cho người dùng.', 'Thông báo lỗi nên cụ thể.'),
        W('generic', '/dʒəˈnerɪk/', 'adj', 'chung, không nhãn hiệu', 'dùng chung', 'Replace the generic message with a clear one.', 'Hãy thay thông báo chung chung bằng một câu rõ ràng.', 'Trải nghiệm người dùng.'),
        W('genre', '/ˈʒɑːnrə/', 'n', 'thể loại', 'thể loại', 'Users can filter music by genre.', 'Người dùng có thể lọc nhạc theo thể loại.', 'Test bộ lọc và tìm kiếm.'),
        W('gender', '/ˈdʒendər/', 'n', 'giới tính', 'giới tính', 'Add an option for users who skip gender.', 'Thêm lựa chọn cho người dùng không muốn nêu giới tính.', 'Test biểu mẫu đăng ký.')] },
      { id: 'born', name: 'Gốc & thật', color: 'c', words: [
        W('genuine', '/ˈdʒenjuɪn/', 'adj', 'thật, chính hãng', 'thật', 'Is this a genuine bug or a test setup issue?', 'Đây là lỗi thật hay là vấn đề do cấu hình test?', 'Phân biệt lỗi thật và lỗi môi trường.'),
        W('genetic', '/dʒəˈnetɪk/', 'adj', 'thuộc di truyền', 'di truyền', 'The health app stores genetic data securely.', 'Ứng dụng sức khoẻ lưu dữ liệu di truyền an toàn.', 'Dữ liệu nhạy cảm.'),
        W('genesis', '/ˈdʒenəsɪs/', 'n', 'nguồn gốc', 'nguồn gốc', 'Find the genesis of the bug in the commit history.', 'Hãy tìm nguồn gốc của lỗi trong lịch sử commit.', 'Truy tìm nguyên nhân gốc.'),
        W('generous', '/ˈdʒenərəs/', 'adj', 'hào phóng', 'hào phóng', 'A generous timeout avoids false failures.', 'Thời gian chờ dư dả giúp tránh các lần fail giả.', 'Cấu hình thời gian chờ.')] }
    ] },
  { id: 'u57', no: 57, kind: 'Gốc từ', affix: 'log', meaning: 'lời nói, lý lẽ, khoa học', origin: 'gốc Hy Lạp logos',
    tip: 'log (gốc Hy Lạp logos) = lời nói, lý lẽ, nên dialog (lời qua lại), logic (lý lẽ), technology (lý lẽ về kỹ thuật). Lưu ý: log (nhật ký) và login không thuộc họ này. Đó là chữ log nghĩa khúc gỗ, vì ngày xưa thuỷ thủ ghi hành trình bằng cách thả một khúc gỗ xuống nước.',
    branches: [
      { id: 'talk', name: 'Hội thoại & lời nói', color: 'a', words: [
        W('dialog', '/ˈdaɪəlɔːɡ/', 'n', 'hộp thoại', 'hộp thoại', 'The dialog covers the Save button.', 'Hộp thoại che mất nút Lưu.', 'Test hộp thoại trên màn hình nhỏ.'),
        W('monologue', '/ˈmɑːnəlɔːɡ/', 'n', 'độc thoại', 'độc thoại', 'The tutorial is a monologue with no way to ask questions.', 'Bài hướng dẫn là một độc thoại, không có chỗ hỏi.', 'Test nội dung hướng dẫn trong app.'),
        W('prologue', '/ˈproʊlɔːɡ/', 'n', 'lời mở đầu', 'mở đầu', 'The prologue explains how to run the tests.', 'Phần mở đầu giải thích cách chạy các bài test.', 'Đọc phần mở đầu của tài liệu hướng dẫn.'),
        W('catalog', '/ˈkætəlɔːɡ/', 'n', 'danh mục', 'danh mục', 'The catalog shows ten items per page.', 'Danh mục hiện mười mục trên mỗi trang.', 'Test phân trang.')] },
      { id: 'logic', name: 'Lý lẽ & logic', color: 'b', words: [
        W('logic', '/ˈlɑːdʒɪk/', 'n', 'logic', 'logic', 'The discount logic has a hidden bug.', 'Logic tính giảm giá có một lỗi ngầm.', 'Test các nhánh điều kiện.'),
        W('logical', '/ˈlɑːdʒɪkl/', 'adj', 'hợp lý', 'hợp lý', 'Follow a logical order when you write steps.', 'Hãy viết các bước theo một thứ tự hợp lý.', 'Bước tái hiện lỗi.'),
        W('illogical', '/ɪˈlɑːdʒɪkl/', 'adj', 'phi logic', 'phi logic', 'An illogical error message confuses users.', 'Thông báo lỗi phi logic làm người dùng rối.', 'Nội dung thông báo cần dễ hiểu.'),
        W('apology', '/əˈpɑːlədʒi/', 'n', 'lời xin lỗi', 'lời xin lỗi', 'Show an apology when the service is down.', 'Hãy hiện lời xin lỗi khi dịch vụ ngừng hoạt động.', 'Trang bảo trì.')] },
      { id: 'logy', name: 'Ngành & khoa học', color: 'c', words: [
        W('technology', '/tekˈnɑːlədʒi/', 'n', 'công nghệ', 'công nghệ', 'Pick the right technology for automation.', 'Hãy chọn đúng công nghệ cho automation.', 'Chọn công cụ test.'),
        W('methodology', '/ˌmeθəˈdɑːlədʒi/', 'n', 'phương pháp luận', 'phương pháp', 'Our methodology is Agile with two-week sprints.', 'Phương pháp của chúng tôi là Agile với sprint hai tuần.', 'Mô tả quy trình làm việc.'),
        W('terminology', '/ˌtɜːrmɪˈnɑːlədʒi/', 'n', 'thuật ngữ', 'thuật ngữ', 'Use the same terminology as the developers.', 'Hãy dùng cùng thuật ngữ với lập trình viên.', 'Giao tiếp rõ ràng trong nhóm.'),
        W('ideology', '/ˌaɪdiˈɑːlədʒi/', 'n', 'hệ tư tưởng', 'hệ tư tưởng', 'Do not let ideology decide the test scope.', 'Đừng để quan điểm cá nhân quyết định phạm vi test.', 'Chọn phạm vi dựa trên rủi ro.')] }
    ] },
  { id: 'u65', no: 65, kind: 'Gốc từ', affix: 'press', meaning: 'ép, nén, ấn', origin: 'gốc Latinh premere, pressum',
    tip: 'press = ép, ấn: com- + press = nén lại, ex- + press = ép ra thành lời, im- + press = ấn dấu lên tâm trí.',
    branches: [
      { id: 'squeeze', name: 'Nén & ấn', color: 'a', words: [
        W('press', '/pres/', 'v, n', 'nhấn, ấn', 'nhấn', 'Press Enter to submit the form.', 'Nhấn Enter để gửi biểu mẫu.', 'Test thao tác bàn phím.'),
        W('compress', '/kəmˈpres/', 'v', 'nén', 'nén', 'Compress the image before the upload.', 'Hãy nén ảnh trước khi tải lên.', 'Test dung lượng tệp tải lên.'),
        W('decompress', '/ˌdiːkəmˈpres/', 'v', 'giải nén', 'giải nén', 'The app fails to decompress large archives.', 'Ứng dụng không giải nén được các tệp nén lớn.', 'Test tệp lớn.'),
        W('pressure', '/ˈpreʃər/', 'n', 'áp lực, áp suất', 'áp lực', 'Test the app under network pressure.', 'Hãy test ứng dụng khi mạng chịu áp lực lớn.', 'Test tải và độ ổn định.')] },
      { id: 'say', name: 'Diễn đạt & ấn tượng', color: 'b', words: [
        W('express', '/ɪkˈspres/', 'v, adj', 'diễn đạt; nhanh', 'diễn đạt', 'Express the expected result in one sentence.', 'Hãy diễn đạt kết quả mong đợi trong một câu.', 'Viết test case rõ ràng.'),
        W('expression', '/ɪkˈspreʃn/', 'n', 'biểu thức', 'biểu thức', 'The regular expression rejects valid emails.', 'Biểu thức chính quy từ chối email hợp lệ.', 'Test kiểm tra định dạng email.'),
        W('impress', '/ɪmˈpres/', 'v', 'gây ấn tượng', 'gây ấn tượng', 'A fast start can impress new users.', 'Khởi động nhanh có thể gây ấn tượng với người dùng mới.', 'Hiệu năng khi mở ứng dụng.'),
        W('impression', '/ɪmˈpreʃn/', 'n', 'ấn tượng', 'ấn tượng', 'The first impression depends on load time.', 'Ấn tượng đầu tiên phụ thuộc vào thời gian tải.', 'Trải nghiệm lần đầu.')] },
      { id: 'down', name: 'Kìm hãm & ép buộc', color: 'c', words: [
        W('suppress', '/səˈpres/', 'v', 'ngăn chặn', 'ngăn chặn', 'Suppress duplicate alerts after the first one.', 'Hãy ngăn các cảnh báo trùng sau cảnh báo đầu tiên.', 'Test chống thông báo lặp.'),
        W('depress', '/dɪˈpres/', 'v', 'ấn xuống', 'ấn xuống', 'The button stays depressed after the click.', 'Nút vẫn bị ấn xuống sau khi bấm.', 'Test trạng thái nút.'),
        W('oppress', '/əˈpres/', 'v', 'áp bức', 'áp bức', 'The app must not oppress users with forced ads.', 'Ứng dụng không được ép người dùng xem quảng cáo.', 'Trải nghiệm người dùng.'),
        W('repress', '/rɪˈpres/', 'v', 'kìm nén', 'kìm nén', 'Do not repress errors; show them to the user.', 'Đừng nuốt lỗi; hãy hiện lỗi cho người dùng.', 'Xử lý lỗi minh bạch.')] }
    ] },
  { id: 'u68', no: 68, kind: 'Gốc từ', affix: 'tele', meaning: 'xa', origin: 'gốc Hy Lạp tele',
    tip: 'tele = xa: phone (âm thanh) → telephone (tiếng nói từ xa), vision (nhìn) → television, port (mang) → teleport (mang đi xa).',
    branches: [
      { id: 'talk', name: 'Liên lạc từ xa', color: 'a', words: [
        W('telephone', '/ˈtelɪfoʊn/', 'n', 'điện thoại', 'điện thoại', 'Test the app on a telephone with a small screen.', 'Hãy test ứng dụng trên một điện thoại màn hình nhỏ.', 'Thiết bị test.'),
        W('telecom', '/ˈtelikɑːm/', 'n', 'viễn thông', 'viễn thông', 'Telecom apps need strict testing.', 'Ứng dụng viễn thông cần được test kỹ.', 'Ngành có yêu cầu cao về độ ổn định.'),
        W('teleconference', '/ˈtelikɑːnfərəns/', 'n', 'họp từ xa', 'họp từ xa', 'The teleconference drops when the host leaves.', 'Cuộc họp từ xa bị ngắt khi chủ phòng thoát.', 'Test ứng dụng họp trực tuyến.'),
        W('telegram', '/ˈteliɡræm/', 'n', 'điện tín', 'điện tín', 'Telegram is a popular messaging app.', 'Telegram là một ứng dụng nhắn tin phổ biến.', 'Test ứng dụng nhắn tin.')] },
      { id: 'see', name: 'Nhìn & đo từ xa', color: 'b', words: [
        W('television', '/ˈtelɪvɪʒn/', 'n', 'truyền hình', 'truyền hình', 'Test the app on a smart television.', 'Hãy test ứng dụng trên một TV thông minh.', 'Test điều khiển từ xa.'),
        W('telescope', '/ˈtelɪskoʊp/', 'n', 'kính viễn vọng', 'kính viễn vọng', 'A telescope brings distant things closer.', 'Kính viễn vọng đưa vật ở xa lại gần.', 'Tele nghĩa là xa.'),
        W('telemetry', '/təˈlemətri/', 'n', 'đo từ xa', 'đo từ xa', 'Telemetry shows where users abandon the app.', 'Dữ liệu đo từ xa cho thấy chỗ người dùng bỏ ứng dụng.', 'Phân tích hành vi người dùng.'),
        W('telepathy', '/təˈlepəθi/', 'n', 'thần giao cách cảm', 'thần giao', 'Do not rely on telepathy; write the requirement.', 'Đừng dựa vào thần giao cách cảm; hãy viết yêu cầu ra.', 'Yêu cầu phải rõ ràng.')] },
      { id: 'work', name: 'Làm việc từ xa', color: 'c', words: [
        W('telework', '/ˈteliwɜːrk/', 'n, v', 'làm việc từ xa', 'làm từ xa', 'Telework needs a stable VPN.', 'Làm việc từ xa cần một VPN ổn định.', 'Test VPN và truy cập từ xa.'),
        W('telehealth', '/ˈtelihelθ/', 'n', 'y tế từ xa', 'y tế từ xa', 'Telehealth apps handle private data.', 'Ứng dụng y tế từ xa xử lý dữ liệu riêng tư.', 'Test bảo mật dữ liệu sức khoẻ.'),
        W('teleport', '/ˈtelipɔːrt/', 'v', 'dịch chuyển tức thời', 'dịch chuyển', 'The character teleports through the wall.', 'Nhân vật dịch chuyển xuyên qua bức tường.', 'Lỗi va chạm trong game.'),
        W('telecommute', '/ˌtelikəˈmjuːt/', 'v', 'đi làm từ xa', 'làm từ xa', 'Many testers telecommute twice a week.', 'Nhiều tester làm việc từ xa hai ngày mỗi tuần.', 'Môi trường làm việc hiện đại.')] }
    ] },
  { id: 'u95', no: 95, kind: 'Hậu tố', affix: '-y', meaning: 'có tính chất, đầy', origin: 'gốc tiếng Anh cổ -ig',
    tip: '-y biến danh từ thành tính từ có tính chất đó: bug → buggy (nhiều lỗi), risk → risky (rủi ro), noise → noisy (ồn).',
    branches: [
      { id: 'bad', name: 'Tính chất xấu', color: 'a', words: [
        W('buggy', '/ˈbʌɡi/', 'adj', 'nhiều lỗi', 'nhiều lỗi', 'The buggy build was rejected.', 'Bản build nhiều lỗi đã bị từ chối.', 'Từ rất hay dùng trong nhóm QA.'),
        W('risky', '/ˈrɪski/', 'adj', 'rủi ro', 'rủi ro', 'A risky change needs extra regression tests.', 'Thay đổi rủi ro cần thêm test hồi quy.', 'Ưu tiên test theo rủi ro.'),
        W('flaky', '/ˈfleɪki/', 'adj', 'chập chờn, không ổn định', 'chập chờn', 'The flaky test fails once in ten runs.', 'Test chập chờn này fail một lần trong mười lần chạy.', 'Vấn đề lớn của automation.'),
        W('glitchy', '/ˈɡlɪtʃi/', 'adj', 'giật lỗi', 'giật lỗi', 'The glitchy animation flickers on tablets.', 'Hiệu ứng giật lỗi nhấp nháy trên máy tính bảng.', 'Test đồ hoạ.')] },
      { id: 'state', name: 'Trạng thái & cảm giác', color: 'b', words: [
        W('noisy', '/ˈnɔɪzi/', 'adj', 'ồn, nhiễu', 'ồn, nhiễu', 'Noisy logs hide the real error.', 'Log nhiễu che mất lỗi thật.', 'Giữ log gọn và có ý nghĩa.'),
        W('messy', '/ˈmesi/', 'adj', 'lộn xộn', 'lộn xộn', 'The test data is messy and inconsistent.', 'Dữ liệu test lộn xộn và thiếu nhất quán.', 'Dọn dữ liệu trước khi test.'),
        W('slippery', '/ˈslɪpəri/', 'adj', 'trơn, dễ trượt', 'dễ trượt', 'The slider is slippery on a touchscreen.', 'Thanh trượt rất nhạy trên màn hình cảm ứng.', 'Test cử chỉ vuốt.'),
        W('healthy', '/ˈhelθi/', 'adj', 'khoẻ mạnh', 'khoẻ mạnh', 'A healthy server returns status 200.', 'Máy chủ khoẻ mạnh trả về mã trạng thái 200.', 'Test kiểm tra sức khoẻ hệ thống.')] },
      { id: 'good', name: 'Tính chất tốt', color: 'c', words: [
        W('easy', '/ˈiːzi/', 'adj', 'dễ', 'dễ', 'The setup should be easy for new users.', 'Việc cài đặt phải dễ với người dùng mới.', 'Test khả năng sử dụng.'),
        W('speedy', '/ˈspiːdi/', 'adj', 'nhanh', 'nhanh', 'A speedy search keeps users happy.', 'Tìm kiếm nhanh làm người dùng hài lòng.', 'Test thời gian phản hồi.'),
        W('handy', '/ˈhændi/', 'adj', 'tiện lợi', 'tiện lợi', 'A shortcut key is handy for power users.', 'Phím tắt rất tiện cho người dùng thành thạo.', 'Test phím tắt.'),
        W('tidy', '/ˈtaɪdi/', 'adj', 'gọn gàng', 'gọn gàng', 'Keep the test code tidy and readable.', 'Hãy giữ code test gọn gàng và dễ đọc.', 'Bảo trì script automation.')] }
    ] }
];
UNITS.push(...MORE5);
/* ===================== Đợt 6 ===================== */
const MORE6 = [
  { id: 'u7', no: 7, kind: 'Tiền tố', affix: 'co-', meaning: 'cùng, cùng nhau', origin: 'gốc Latinh com-, con-',
    tip: 'co- = cùng nhau: operate → cooperate (cùng làm việc), exist → coexist (cùng tồn tại), author → coauthor (đồng tác giả).',
    branches: [
      { id: 'team', name: 'Làm việc nhóm', color: 'a', words: [
        W('cooperate', '/koʊˈɑːpəreɪt/', 'v', 'hợp tác', 'hợp tác', 'Testers and developers cooperate on every bug.', 'Tester và lập trình viên hợp tác trên mọi lỗi.', 'Tinh thần của một nhóm Agile.'),
        W('collaborate', '/kəˈlæbəreɪt/', 'v', 'cộng tác', 'cộng tác', 'We collaborate with design in the same tool.', 'Chúng tôi cộng tác với bên thiết kế trong cùng một công cụ.', 'Làm việc với design và product.'),
        W('coordinate', '/koʊˈɔːrdɪneɪt/', 'v', 'phối hợp', 'phối hợp', 'Coordinate the release with the support team.', 'Hãy phối hợp việc phát hành với đội hỗ trợ.', 'Lên lịch phát hành.'),
        W('coworker', '/ˈkoʊwɜːrkər/', 'n', 'đồng nghiệp', 'đồng nghiệp', 'Ask a coworker to review your test cases.', 'Nhờ một đồng nghiệp xem lại các test case của bạn.', 'Peer review test case.')] },
      { id: 'same', name: 'Cùng tồn tại', color: 'b', words: [
        W('coexist', '/ˌkoʊɪɡˈzɪst/', 'v', 'cùng tồn tại', 'cùng tồn tại', 'Two versions of the API coexist for a month.', 'Hai phiên bản API cùng tồn tại trong một tháng.', 'Test tương thích ngược.'),
        W('coincide', '/ˌkoʊɪnˈsaɪd/', 'v', 'trùng khớp', 'trùng khớp', 'The release coincides with the holiday sale.', 'Đợt phát hành trùng với đợt giảm giá lễ.', 'Test tải cao cùng lúc.'),
        W('concurrent', '/kənˈkɜːrənt/', 'adj', 'đồng thời', 'đồng thời', 'Test concurrent logins from two devices.', 'Hãy test đăng nhập đồng thời từ hai thiết bị.', 'Test đồng thời và xung đột dữ liệu.'),
        W('compatible', '/kəmˈpætəbl/', 'adj', 'tương thích', 'tương thích', 'The plugin is not compatible with the new browser.', 'Tiện ích này không tương thích với trình duyệt mới.', 'Test tương thích trình duyệt.')] },
      { id: 'joint', name: 'Chung & đồng', color: 'c', words: [
        W('coauthor', '/ˌkoʊˈɔːθər/', 'n', 'đồng tác giả', 'đồng tác giả', 'Add a coauthor to the shared document.', 'Hãy thêm một đồng tác giả vào tài liệu chung.', 'Test chia sẻ tài liệu.'),
        W('cofounder', '/ˌkoʊˈfaʊndər/', 'n', 'đồng sáng lập', 'đồng sáng lập', 'The cofounder joined the demo.', 'Người đồng sáng lập đã tham gia buổi demo.', 'Buổi demo với ban lãnh đạo.'),
        W('copilot', '/ˈkoʊpaɪlət/', 'n', 'phi công phụ, trợ lý', 'trợ lý', 'An AI copilot suggests test ideas.', 'Một trợ lý AI gợi ý các ý tưởng test.', 'Dùng AI hỗ trợ viết test.'),
        W('cohesion', '/koʊˈhiːʒn/', 'n', 'sự gắn kết', 'sự gắn kết', 'High cohesion makes a module easier to test.', 'Độ gắn kết cao giúp mô-đun dễ test hơn.', 'Thiết kế dễ kiểm thử.')] }
    ] },
  { id: 'u21', no: 21, kind: 'Tiền tố', affix: 'micro-', meaning: 'rất nhỏ', origin: 'gốc Hy Lạp mikros',
    tip: 'micro- = rất nhỏ: service → microservice (dịch vụ nhỏ), phone → microphone (thu tiếng nhỏ), chip → microchip.',
    branches: [
      { id: 'soft', name: 'Kiến trúc nhỏ', color: 'a', words: [
        W('microservice', '/ˈmaɪkroʊsɜːrvɪs/', 'n', 'dịch vụ nhỏ', 'dịch vụ nhỏ', 'Each microservice has its own API tests.', 'Mỗi dịch vụ nhỏ có bộ test API riêng.', 'Test API trong kiến trúc microservice.'),
        W('microsecond', '/ˈmaɪkroʊsekənd/', 'n', 'một phần triệu giây', 'micro giây', 'The query takes a few microseconds.', 'Truy vấn mất vài micro giây.', 'Đơn vị trong test hiệu năng.'),
        W('micromanage', '/ˌmaɪkroʊˈmænɪdʒ/', 'v', 'quản lý quá chi tiết', 'quản lý vụn', 'Do not micromanage the test steps.', 'Đừng quản lý từng bước test quá chi tiết.', 'Giao tiếp trong nhóm.'),
        W('microdata', '/ˈmaɪkroʊdeɪtə/', 'n', 'dữ liệu vi mô', 'dữ liệu vi mô', 'Microdata helps search engines read the page.', 'Dữ liệu vi mô giúp công cụ tìm kiếm đọc trang.', 'Test SEO cơ bản.')] },
      { id: 'hw', name: 'Phần cứng & thiết bị', color: 'b', words: [
        W('microphone', '/ˈmaɪkrəfoʊn/', 'n', 'micro', 'micro', 'Ask permission before using the microphone.', 'Hãy xin quyền trước khi dùng micro.', 'Test quyền truy cập micro.'),
        W('microchip', '/ˈmaɪkroʊtʃɪp/', 'n', 'vi mạch', 'vi mạch', 'The microchip stores the device ID.', 'Vi mạch lưu mã định danh của thiết bị.', 'Test thiết bị nhúng.'),
        W('micropayment', '/ˈmaɪkroʊpeɪmənt/', 'n', 'khoản thanh toán rất nhỏ', 'thanh toán nhỏ', 'A micropayment can be as low as one cent.', 'Một khoản thanh toán nhỏ có thể chỉ một xu.', 'Test làm tròn số tiền rất nhỏ.'),
        W('microwave', '/ˈmaɪkrəweɪv/', 'n', 'lò vi sóng', 'lò vi sóng', 'The smart microwave app has a timer bug.', 'Ứng dụng lò vi sóng thông minh có lỗi hẹn giờ.', 'Test thiết bị IoT.')] },
      { id: 'tiny', name: 'Nhỏ & chi tiết', color: 'c', words: [
        W('microscope', '/ˈmaɪkrəskoʊp/', 'n', 'kính hiển vi', 'kính hiển vi', 'Look at the log with a microscope, not a telescope.', 'Hãy soi log kỹ như dùng kính hiển vi.', 'Phân tích log chi tiết.'),
        W('microblog', '/ˈmaɪkroʊblɔːɡ/', 'n', 'blog ngắn', 'blog ngắn', 'A microblog post has a short character limit.', 'Một bài blog ngắn có giới hạn ký tự thấp.', 'Test giới hạn độ dài.'),
        W('microbe', '/ˈmaɪkroʊb/', 'n', 'vi sinh vật', 'vi sinh vật', 'A microbe is too small to see.', 'Vi sinh vật quá nhỏ để nhìn thấy.', 'Micro là rất nhỏ.'),
        W('microcopy', '/ˈmaɪkroʊkɑːpi/', 'n', 'chữ nhỏ trong giao diện', 'chữ nhỏ UI', 'Check the microcopy on every button.', 'Hãy kiểm tra các dòng chữ nhỏ trên mỗi nút.', 'Test nội dung chữ trên giao diện.')] }
    ] },
  { id: 'u25', no: 25, kind: 'Tiền tố', affix: 'non-', meaning: 'không, phi', origin: 'gốc Latinh non',
    tip: 'non- = không: functional → nonfunctional (phi chức năng), standard → nonstandard (không chuẩn), empty → nonempty (không rỗng).',
    branches: [
      { id: 'tech', name: 'Kỹ thuật & chuẩn', color: 'a', words: [
        W('nonexistent', '/ˌnɑːnɪɡˈzɪstənt/', 'adj', 'không tồn tại', 'không tồn tại', 'Open a nonexistent page to test the 404.', 'Mở một trang không tồn tại để test trang 404.', 'Test trang báo lỗi.'),
        W('nonstandard', '/ˌnɑːnˈstændərd/', 'adj', 'không chuẩn', 'không chuẩn', 'Nonstandard characters break the parser.', 'Các ký tự không chuẩn làm hỏng bộ phân tích.', 'Test ký tự lạ.'),
        W('nonblocking', '/ˌnɑːnˈblɑːkɪŋ/', 'adj', 'không chặn', 'không chặn', 'A nonblocking call lets the page stay responsive.', 'Lời gọi không chặn giúp trang vẫn phản hồi.', 'Test chức năng bất đồng bộ.'),
        W('nonnull', '/ˌnɑːnˈnʌl/', 'adj', 'khác null', 'khác null', 'This field must be nonnull.', 'Trường này phải khác null.', 'Test giá trị rỗng.')] },
      { id: 'user', name: 'Người dùng & quy tắc', color: 'b', words: [
        W('nonprofit', '/ˌnɑːnˈprɑːfɪt/', 'adj, n', 'phi lợi nhuận', 'phi lợi nhuận', 'A nonprofit user gets a free plan.', 'Người dùng phi lợi nhuận được gói miễn phí.', 'Test các gói giá khác nhau.'),
        W('nonrefundable', '/ˌnɑːnrɪˈfʌndəbl/', 'adj', 'không hoàn tiền', 'không hoàn tiền', 'The deposit is nonrefundable.', 'Khoản đặt cọc không được hoàn lại.', 'Test chính sách hoàn tiền.'),
        W('nonmember', '/ˌnɑːnˈmembər/', 'n', 'người không phải thành viên', 'không thành viên', 'A nonmember cannot see the premium page.', 'Người không phải thành viên không xem được trang cao cấp.', 'Test phân quyền thành viên.'),
        W('nonessential', '/ˌnɑːnɪˈsenʃl/', 'adj', 'không thiết yếu', 'không thiết yếu', 'Decline nonessential cookies by default.', 'Mặc định hãy từ chối cookie không thiết yếu.', 'Test banner cookie.')] },
      { id: 'sense', name: 'Phi & vô', color: 'c', words: [
        W('nonsense', '/ˈnɑːnsens/', 'n', 'vô nghĩa', 'vô nghĩa', 'Test the field with nonsense input.', 'Hãy test trường nhập với dữ liệu vô nghĩa.', 'Test dữ liệu ngẫu nhiên.'),
        W('nonverbal', '/ˌnɑːnˈvɜːrbl/', 'adj', 'không dùng lời', 'không lời', 'Icons are a nonverbal way to guide users.', 'Biểu tượng là cách hướng dẫn người dùng không cần lời.', 'Test biểu tượng và tính dễ hiểu.'),
        W('nonlinear', '/ˌnɑːnˈlɪniər/', 'adj', 'phi tuyến', 'phi tuyến', 'The load grows in a nonlinear way.', 'Tải tăng lên theo cách phi tuyến.', 'Đọc đồ thị load test.'),
        W('nonviolent', '/ˌnɑːnˈvaɪələnt/', 'adj', 'phi bạo lực', 'phi bạo lực', 'Rate the game as nonviolent for kids.', 'Xếp trò chơi này vào loại phi bạo lực cho trẻ em.', 'Test phân loại nội dung.')] }
    ] },
  { id: 'u30', no: 30, kind: 'Tiền tố', affix: 'post-', meaning: 'sau', origin: 'gốc Latinh post',
    tip: 'post- = sau: release → postrelease (sau phát hành), mortem (cái chết) → postmortem (phân tích sau sự cố), script → postscript.',
    branches: [
      { id: 'after', name: 'Sau khi làm', color: 'a', words: [
        W('postpone', '/poʊstˈpoʊn/', 'v', 'hoãn lại', 'hoãn lại', 'We postponed the release by one day.', 'Chúng tôi hoãn việc phát hành một ngày.', 'Báo cáo trễ lịch.'),
        W('postmortem', '/poʊstˈmɔːrtəm/', 'n', 'phân tích sau sự cố', 'phân tích sự cố', 'Write a postmortem after every outage.', 'Hãy viết bản phân tích sau mỗi sự cố ngừng dịch vụ.', 'Học từ sự cố.'),
        W('postcondition', '/ˌpoʊstkənˈdɪʃn/', 'n', 'điều kiện sau', 'điều kiện sau', 'State the postcondition after each test step.', 'Hãy nêu điều kiện sau mỗi bước test.', 'Phần trong test case.'),
        W('postrelease', '/ˌpoʊstrɪˈliːs/', 'adj', 'sau phát hành', 'sau phát hành', 'Postrelease monitoring catches crashes in production.', 'Giám sát sau phát hành bắt được các lỗi crash trên môi trường thật.', 'Theo dõi lỗi sau khi phát hành.')] },
      { id: 'dev', name: 'Giai đoạn sau', color: 'b', words: [
        W('postproduction', '/ˌpoʊstprəˈdʌkʃn/', 'n', 'hậu kỳ', 'hậu kỳ', 'Video postproduction adds subtitles.', 'Hậu kỳ video thêm phụ đề.', 'Test ứng dụng chỉnh sửa video.'),
        W('postgraduate', '/ˌpoʊstˈɡrædʒuət/', 'adj, n', 'sau đại học', 'sau đại học', 'The course is for postgraduate students.', 'Khoá học dành cho sinh viên sau đại học.', 'Test bộ lọc đối tượng.'),
        W('postwar', '/ˌpoʊstˈwɔːr/', 'adj', 'sau chiến tranh', 'sau chiến tranh', 'The game is set in a postwar city.', 'Trò chơi lấy bối cảnh một thành phố sau chiến tranh.', 'Test game.'),
        W('postdate', '/ˌpoʊstˈdeɪt/', 'v', 'đề ngày sau', 'đề ngày sau', 'Do not allow a postdated invoice.', 'Không cho phép hoá đơn đề ngày về sau.', 'Test kiểm tra ngày.')] },
      { id: 'send', name: 'Sau, đứng sau', color: 'c', words: [
        W('postfix', '/ˈpoʊstfɪks/', 'n', 'hậu tố; ký hiệu đặt sau', 'đặt sau', 'Add a postfix such as _v2 to the file name.', 'Hãy thêm hậu tố như _v2 vào tên tệp.', 'Quy ước đặt tên.'),
        W('postscript', '/ˈpoʊstskrɪpt/', 'n', 'tái bút', 'tái bút', 'The email has a postscript at the end.', 'Email có một dòng tái bút ở cuối.', 'Test nội dung email.'),
        W('postpaid', '/ˌpoʊstˈpeɪd/', 'adj', 'trả sau', 'trả sau', 'A postpaid plan bills you after the month ends.', 'Gói trả sau tính tiền sau khi hết tháng.', 'Test thanh toán trả trước và trả sau.'),
        W('postsecondary', '/ˌpoʊstˈsekənderi/', 'adj', 'sau trung học', 'sau trung học', 'Postsecondary programs include colleges.', 'Các chương trình sau trung học gồm cả cao đẳng.', 'Từ trong tài liệu giáo dục.')] }
    ] },
  { id: 'u54', no: 54, kind: 'Gốc từ', affix: 'grad/gress', meaning: 'bước, đi', origin: 'gốc Latinh gradi, gressus',
    tip: 'grad/gress = bước, đi: pro- + gress = bước về phía trước (tiến bộ), re- + gress = bước lùi (hồi quy), up + grade = nâng một bậc.',
    branches: [
      { id: 'step', name: 'Tiến & lùi', color: 'a', words: [
        W('progress', '/ˈprɑːɡres/', 'n, v', 'tiến độ', 'tiến độ', 'The progress bar does not move.', 'Thanh tiến độ không nhúc nhích.', 'Test thanh tiến trình.'),
        W('regress', '/rɪˈɡres/', 'v', 'thụt lùi', 'thụt lùi', 'Quality can regress after a refactor.', 'Chất lượng có thể thụt lùi sau khi tái cấu trúc.', 'Cơ sở của test hồi quy.'),
        W('aggressive', '/əˈɡresɪv/', 'adj', 'dồn dập, hung hăng', 'dồn dập', 'Aggressive retries overload the server.', 'Việc thử lại dồn dập làm quá tải máy chủ.', 'Test cơ chế thử lại.'),
        W('digress', '/daɪˈɡres/', 'v', 'lạc đề', 'lạc đề', 'Do not digress in a bug report.', 'Đừng lạc đề trong báo cáo lỗi.', 'Viết báo cáo ngắn gọn.')] },
      { id: 'level', name: 'Cấp bậc & nâng', color: 'b', words: [
        W('upgrade', '/ˈʌpɡreɪd/', 'n, v', 'nâng cấp', 'nâng cấp', 'Test the upgrade from version one to two.', 'Hãy test việc nâng cấp từ phiên bản một lên hai.', 'Test nâng cấp giữ dữ liệu.'),
        W('downgrade', '/ˈdaʊnɡreɪd/', 'n, v', 'hạ cấp', 'hạ cấp', 'A downgrade must not delete user data.', 'Hạ cấp không được xoá dữ liệu người dùng.', 'Test hạ phiên bản.'),
        W('grade', '/ɡreɪd/', 'n', 'cấp độ, điểm', 'cấp độ', 'Assign a severity grade to each bug.', 'Gán một cấp độ nghiêm trọng cho mỗi lỗi.', 'Severity của lỗi.'),
        W('gradual', '/ˈɡrædʒuəl/', 'adj', 'từng bước', 'từng bước', 'A gradual rollout reduces risk.', 'Triển khai từng bước giúp giảm rủi ro.', 'Test phát hành theo đợt.')] },
      { id: 'move', name: 'Tiến lên & lối đi', color: 'c', words: [
        W('gradually', '/ˈɡrædʒuəli/', 'adv', 'dần dần', 'dần dần', 'The memory usage rises gradually.', 'Mức dùng bộ nhớ tăng dần dần.', 'Dấu hiệu rò rỉ bộ nhớ.'),
        W('graduate', '/ˈɡrædʒuət/', 'n, v', 'tốt nghiệp', 'tốt nghiệp', 'The app tracks which students graduate.', 'Ứng dụng theo dõi những học viên đã tốt nghiệp.', 'Test ứng dụng giáo dục.'),
        W('ingredient', '/ɪnˈɡriːdiənt/', 'n', 'thành phần', 'thành phần', 'Each ingredient is stored in its own field.', 'Mỗi thành phần được lưu trong một trường riêng.', 'Test ứng dụng công thức.'),
        W('congress', '/ˈkɑːŋɡrəs/', 'n', 'đại hội', 'đại hội', 'The congress app lists every session.', 'Ứng dụng đại hội liệt kê mọi phiên họp.', 'Test ứng dụng sự kiện.')] }
    ] },
  { id: 'u63', no: 63, kind: 'Gốc từ', affix: 'photo', meaning: 'ánh sáng', origin: 'gốc Hy Lạp phos, photos',
    tip: 'photo = ánh sáng: photograph = vẽ bằng ánh sáng (ảnh), photosynthesis = tổng hợp nhờ ánh sáng, photon = hạt ánh sáng.',
    branches: [
      { id: 'pic', name: 'Ảnh & hình', color: 'a', words: [
        W('photo', '/ˈfoʊtoʊ/', 'n', 'bức ảnh', 'bức ảnh', 'Upload a photo from the gallery.', 'Hãy tải một bức ảnh lên từ thư viện.', 'Test tải ảnh lên.'),
        W('photographer', '/fəˈtɑːɡrəfər/', 'n', 'nhiếp ảnh gia', 'nhiếp ảnh gia', 'The photographer shares work in a private album.', 'Nhiếp ảnh gia chia sẻ ảnh trong album riêng tư.', 'Test chia sẻ và quyền riêng tư.'),
        W('photocopy', '/ˈfoʊtoʊkɑːpi/', 'n, v', 'bản sao chụp', 'bản sao', 'Scan a photocopy of the ID card.', 'Hãy quét bản sao của thẻ căn cước.', 'Test tải tài liệu.'),
        W('photogenic', '/ˌfoʊtoʊˈdʒenɪk/', 'adj', 'ăn ảnh', 'ăn ảnh', 'A photogenic product page sells better.', 'Trang sản phẩm ăn ảnh bán chạy hơn.', 'Test hiển thị ảnh sản phẩm.')] },
      { id: 'light', name: 'Ánh sáng & sinh học', color: 'b', words: [
        W('photon', '/ˈfoʊtɑːn/', 'n', 'hạt ánh sáng', 'hạt ánh sáng', 'A camera sensor counts photons.', 'Cảm biến máy ảnh đếm các hạt ánh sáng.', 'Test camera trong thiếu sáng.'),
        W('photosynthesis', '/ˌfoʊtoʊˈsɪnθəsɪs/', 'n', 'quang hợp', 'quang hợp', 'Plants use photosynthesis to make food.', 'Cây dùng quang hợp để tạo ra thức ăn.', 'Từ dài để ôn gốc photo.'),
        W('photoelectric', '/ˌfoʊtoʊɪˈlektrɪk/', 'adj', 'quang điện', 'quang điện', 'A photoelectric sensor turns the screen light on.', 'Cảm biến quang điện làm màn hình sáng lên.', 'Test cảm biến ánh sáng.'),
        W('phototherapy', '/ˌfoʊtoʊˈθerəpi/', 'n', 'quang trị liệu', 'quang trị liệu', 'The health app reminds users about phototherapy.', 'Ứng dụng sức khoẻ nhắc người dùng về quang trị liệu.', 'Test lời nhắc theo giờ.')] },
      { id: 'dev', name: 'Thiết bị & hình ảnh số', color: 'c', words: [
        W('photoshop', '/ˈfoʊtoʊʃɑːp/', 'v', 'chỉnh ảnh', 'chỉnh ảnh', 'The picture looks photoshopped in the screenshot.', 'Hình trông như bị chỉnh sửa trong ảnh chụp màn hình.', 'Kiểm tra ảnh chụp bằng chứng.'),
        W('photobook', '/ˈfoʊtoʊbʊk/', 'n', 'sách ảnh', 'sách ảnh', 'The photobook app prints in four sizes.', 'Ứng dụng sách ảnh in được bốn cỡ.', 'Test chọn kích thước in.'),
        W('photodiode', '/ˈfoʊtoʊdaɪoʊd/', 'n', 'điốt quang', 'điốt quang', 'A photodiode detects the light level.', 'Điốt quang phát hiện mức ánh sáng.', 'Phần cứng đo sáng.'),
        W('photocell', '/ˈfoʊtoʊsel/', 'n', 'tế bào quang điện', 'tế bào quang', 'The streetlight uses a photocell.', 'Đèn đường dùng một tế bào quang điện.', 'Test thiết bị IoT.')] }
    ] },
  { id: 'u69', no: 69, kind: 'Gốc từ', affix: 'tract', meaning: 'kéo, lôi', origin: 'gốc Latinh trahere, tractum',
    tip: 'tract = kéo: at- + tract = kéo về phía mình (thu hút), ex- + tract = kéo ra, sub- + tract = kéo bớt đi (trừ).',
    branches: [
      { id: 'pull', name: 'Kéo ra & vào', color: 'a', words: [
        W('extract', '/ɪkˈstrækt/', 'v', 'trích xuất', 'trích xuất', 'Extract the email from the text.', 'Hãy trích địa chỉ email ra khỏi đoạn văn bản.', 'Xử lý dữ liệu test.'),
        W('attract', '/əˈtrækt/', 'v', 'thu hút', 'thu hút', 'A clear design attracts more users.', 'Thiết kế rõ ràng thu hút nhiều người dùng hơn.', 'Trải nghiệm người dùng.'),
        W('attractive', '/əˈtræktɪv/', 'adj', 'hấp dẫn', 'hấp dẫn', 'The offer looks attractive on mobile.', 'Ưu đãi nhìn hấp dẫn trên di động.', 'Test hiển thị banner ưu đãi.'),
        W('retract', '/rɪˈtrækt/', 'v', 'rút lại', 'rút lại', 'Users can retract a message within a minute.', 'Người dùng có thể thu hồi tin nhắn trong một phút.', 'Test thu hồi tin nhắn.')] },
      { id: 'sub', name: 'Trừ & trừu tượng', color: 'b', words: [
        W('subtract', '/səbˈtrækt/', 'v', 'trừ đi', 'trừ đi', 'Subtract the discount from the total.', 'Hãy trừ khoản giảm giá khỏi tổng.', 'Test tính tiền.'),
        W('abstract', '/ˈæbstrækt/', 'adj, n', 'trừu tượng', 'trừu tượng', 'An abstract class cannot be instantiated.', 'Một lớp trừu tượng không thể tạo đối tượng.', 'Khái niệm trong lập trình hướng đối tượng.'),
        W('distract', '/dɪˈstrækt/', 'v', 'làm xao nhãng', 'xao nhãng', 'A pop-up can distract users from the form.', 'Hộp bật lên có thể làm người dùng xao nhãng khỏi biểu mẫu.', 'Test cửa sổ bật lên.'),
        W('distraction', '/dɪˈstrækʃn/', 'n', 'sự xao nhãng', 'xao nhãng', 'Remove any distraction from the checkout.', 'Hãy bỏ mọi thứ gây xao nhãng khỏi trang thanh toán.', 'Test luồng thanh toán.')] },
      { id: 'deal', name: 'Hợp đồng & lực kéo', color: 'c', words: [
        W('contract', '/ˈkɑːntrækt/', 'n', 'hợp đồng', 'hợp đồng', 'Contract testing checks the API agreement.', 'Contract testing kiểm tra thoả thuận giữa các API.', 'Một kiểu test API hiện đại.'),
        W('contractor', '/ˈkɑːntræktər/', 'n', 'nhà thầu', 'nhà thầu', 'A contractor wrote the payment module.', 'Một nhà thầu đã viết mô-đun thanh toán.', 'Làm việc với đội bên ngoài.'),
        W('tractor', '/ˈtræktər/', 'n', 'máy kéo', 'máy kéo', 'A tractor pulls heavy equipment.', 'Máy kéo kéo các thiết bị nặng.', 'Nhớ gốc tract bằng hình ảnh.'),
        W('traction', '/ˈtrækʃn/', 'n', 'sức kéo, đà phát triển', 'đà phát triển', 'The new feature is gaining traction.', 'Tính năng mới đang có đà phát triển.', 'Số liệu sử dụng sản phẩm.')] }
    ] },
  { id: 'u71', no: 71, kind: 'Gốc từ', affix: 'vid/vis', meaning: 'nhìn, thấy', origin: 'gốc Latinh videre, visum',
    tip: 'vid/vis = nhìn: video (tôi nhìn), vision (thị giác), visible (có thể thấy), revise (nhìn lại, sửa lại).',
    branches: [
      { id: 'see', name: 'Nhìn thấy', color: 'a', words: [
        W('visible', '/ˈvɪzəbl/', 'adj', 'nhìn thấy được', 'nhìn thấy được', 'The button is not visible on small screens.', 'Nút không hiển thị được trên màn hình nhỏ.', 'Test responsive.'),
        W('invisible', '/ɪnˈvɪzəbl/', 'adj', 'vô hình', 'vô hình', 'An invisible element can still be clicked.', 'Một phần tử vô hình vẫn có thể bị bấm trúng.', 'Lỗi giao diện hay gặp.'),
        W('visual', '/ˈvɪʒuəl/', 'adj', 'thuộc thị giác', 'thị giác', 'Visual testing compares screenshots.', 'Test thị giác so sánh các ảnh chụp màn hình.', 'Kiểm thử giao diện bằng ảnh.'),
        W('vision', '/ˈvɪʒn/', 'n', 'thị lực; tầm nhìn', 'tầm nhìn', 'Test the layout for users with low vision.', 'Hãy test bố cục cho người thị lực kém.', 'Test khả năng tiếp cận.')] },
      { id: 'review', name: 'Xem lại & cung cấp', color: 'b', words: [
        W('review', '/rɪˈvjuː/', 'v, n', 'xem xét lại', 'xem xét lại', 'Review the test cases before the sprint.', 'Hãy xem lại các test case trước khi sprint bắt đầu.', 'Review tài liệu và code.'),
        W('revise', '/rɪˈvaɪz/', 'v', 'sửa đổi', 'sửa đổi', 'Revise the plan after the scope changes.', 'Hãy sửa kế hoạch sau khi phạm vi thay đổi.', 'Cập nhật test plan.'),
        W('revision', '/rɪˈvɪʒn/', 'n', 'bản sửa đổi', 'bản sửa đổi', 'Check the revision number in the footer.', 'Hãy kiểm tra số bản sửa đổi ở chân trang.', 'Ghi đúng phiên bản khi báo lỗi.'),
        W('preview', '/ˈpriːvjuː/', 'n, v', 'xem trước', 'xem trước', 'The preview does not match the final page.', 'Bản xem trước không khớp với trang cuối cùng.', 'Test tính năng xem trước.')] },
      { id: 'give', name: 'Cung cấp & dự phòng', color: 'c', words: [
        W('provide', '/prəˈvaɪd/', 'v', 'cung cấp', 'cung cấp', 'Provide the exact steps to reproduce.', 'Hãy cung cấp các bước chính xác để tái hiện lỗi.', 'Báo cáo lỗi đủ thông tin.'),
        W('provision', '/prəˈvɪʒn/', 'n', 'sự cung cấp, điều khoản', 'điều khoản', 'The provision of test accounts is automatic.', 'Việc cấp tài khoản test là tự động.', 'Thiết lập môi trường test.'),
        W('evident', '/ˈevɪdənt/', 'adj', 'rõ ràng', 'rõ ràng', 'The cause is evident in the log.', 'Nguyên nhân đã rõ ràng trong log.', 'Đọc log để kết luận.'),
        W('evidence', '/ˈevɪdəns/', 'n', 'bằng chứng', 'bằng chứng', 'Attach screenshots as evidence.', 'Hãy đính kèm ảnh chụp màn hình làm bằng chứng.', 'Bằng chứng trong báo cáo lỗi.')] }
    ] }
];
UNITS.push(...MORE6);
/* ===================== Đợt 7 ===================== */
const MORE7 = [
  { id: 'u2', no: 2, kind: 'Tiền tố', affix: 'ad-', forms: ['ad','ac','af','ag','al','an','ap','ar','as','at'], meaning: 'hướng tới, thêm vào', origin: 'gốc Latinh ad',
    tip: 'ad- = hướng tới, thêm vào (đổi thành ac-, ap-, at- tuỳ chữ sau): add (thêm), adapt (thích nghi), access (đường tới).',
    branches: [
      { id: 'add', name: 'Thêm & gắn vào', color: 'a', words: [
        W('add', '/æd/', 'v', 'thêm vào', 'thêm vào', 'Add the item to the cart twice.', 'Hãy thêm món hàng vào giỏ hai lần.', 'Test thêm trùng sản phẩm.'),
        W('addition', '/əˈdɪʃn/', 'n', 'sự thêm vào', 'sự thêm', 'The addition of a new field broke the form.', 'Việc thêm một trường mới đã làm hỏng biểu mẫu.', 'Lỗi do thay đổi nhỏ.'),
        W('attach', '/əˈtætʃ/', 'v', 'đính kèm', 'đính kèm', 'Attach a screenshot to the bug.', 'Hãy đính kèm ảnh chụp màn hình vào lỗi.', 'Bằng chứng khi báo lỗi.'),
        W('append', '/əˈpend/', 'v', 'nối thêm vào cuối', 'nối vào cuối', 'The script appends each result to the log.', 'Script nối từng kết quả vào cuối tệp log.', 'Ghi log trong automation.')] },
      { id: 'to', name: 'Truy cập & phù hợp', color: 'b', words: [
        W('access', '/ˈækses/', 'n, v', 'truy cập', 'truy cập', 'A guest cannot access the admin page.', 'Khách không thể truy cập trang quản trị.', 'Test phân quyền.'),
        W('accessible', '/əkˈsesəbl/', 'adj', 'dễ truy cập', 'dễ truy cập', 'The form must be accessible by keyboard.', 'Biểu mẫu phải dùng được bằng bàn phím.', 'Test khả năng tiếp cận.'),
        W('adapt', '/əˈdæpt/', 'v', 'thích nghi', 'thích nghi', 'The layout adapts to the screen size.', 'Bố cục thích nghi theo kích thước màn hình.', 'Test responsive.'),
        W('adjust', '/əˈdʒʌst/', 'v', 'điều chỉnh', 'điều chỉnh', 'Adjust the timeout for the slow network.', 'Hãy điều chỉnh thời gian chờ cho mạng chậm.', 'Cấu hình thời gian chờ.')] },
      { id: 'for', name: 'Nhắm tới & chấp nhận', color: 'c', words: [
        W('approve', '/əˈpruːv/', 'v', 'phê duyệt', 'phê duyệt', 'The manager approves the refund.', 'Quản lý phê duyệt việc hoàn tiền.', 'Test luồng duyệt.'),
        W('apply', '/əˈplaɪ/', 'v', 'áp dụng', 'áp dụng', 'Apply the filter and check the count.', 'Hãy áp dụng bộ lọc rồi kiểm tra số lượng.', 'Test bộ lọc.'),
        W('assign', '/əˈsaɪn/', 'v', 'giao việc', 'giao việc', 'Assign the bug to the right developer.', 'Hãy giao lỗi cho đúng lập trình viên.', 'Quy trình xử lý lỗi.'),
        W('accept', '/əkˈsept/', 'v', 'chấp nhận', 'chấp nhận', 'The field does not accept emojis.', 'Trường này không chấp nhận emoji.', 'Test ký tự đặc biệt.')] }
    ] },
  { id: 'u27', no: 27, kind: 'Tiền tố', affix: 'out-', meaning: 'ra ngoài, vượt quá', origin: 'tiếng Anh cổ ut',
    tip: 'out- = ra ngoài hoặc vượt quá: put → output (đưa ra), come → outcome (kết quả), perform → outperform (làm tốt hơn).',
    branches: [
      { id: 'result', name: 'Kết quả đầu ra', color: 'a', words: [
        W('output', '/ˈaʊtpʊt/', 'n', 'đầu ra', 'đầu ra', 'Compare the output with the expected one.', 'Hãy so sánh đầu ra với kết quả mong đợi.', 'Kiểm tra kết quả thực tế.'),
        W('outcome', '/ˈaʊtkʌm/', 'n', 'kết quả', 'kết quả', 'The outcome of the test is pass.', 'Kết quả của bài test là đạt.', 'Trạng thái test.'),
        W('outline', '/ˈaʊtlaɪn/', 'n', 'bản phác thảo', 'phác thảo', 'Write an outline before the test plan.', 'Hãy viết bản phác thảo trước khi viết test plan.', 'Lập kế hoạch test.'),
        W('outlook', '/ˈaʊtlʊk/', 'n', 'triển vọng', 'triển vọng', 'The outlook for the release is good.', 'Triển vọng của đợt phát hành là tốt.', 'Đánh giá rủi ro phát hành.')] },
      { id: 'beyond', name: 'Vượt quá & hơn', color: 'b', words: [
        W('outperform', '/ˌaʊtpərˈfɔːrm/', 'v', 'làm tốt hơn', 'làm tốt hơn', 'The new build outperforms the old one.', 'Bản build mới chạy tốt hơn bản cũ.', 'So sánh hiệu năng hai bản.'),
        W('outnumber', '/ˌaʊtˈnʌmbər/', 'v', 'đông hơn', 'đông hơn', 'Passed tests outnumber failed ones.', 'Số test đạt nhiều hơn số test hỏng.', 'Đọc báo cáo kết quả.'),
        W('outgrow', '/ˌaʊtˈɡroʊ/', 'v', 'lớn vượt', 'lớn vượt', 'The database outgrew the server.', 'Cơ sở dữ liệu lớn vượt cả máy chủ.', 'Test dữ liệu lớn.'),
        W('outweigh', '/ˌaʊtˈweɪ/', 'v', 'nặng hơn', 'nặng hơn', 'The benefits outweigh the risks.', 'Lợi ích nặng hơn rủi ro.', 'Cân nhắc quyết định phát hành.')] },
      { id: 'away', name: 'Ra ngoài & gián đoạn', color: 'c', words: [
        W('outage', '/ˈaʊtɪdʒ/', 'n', 'sự cố ngừng', 'sự cố ngừng', 'The outage lasted two hours.', 'Sự cố ngừng dịch vụ kéo dài hai giờ.', 'Báo cáo sự cố.'),
        W('outsource', '/ˈaʊtsɔːrs/', 'v', 'thuê ngoài', 'thuê ngoài', 'We outsource the load testing.', 'Chúng tôi thuê ngoài việc test tải.', 'Làm việc với đội bên ngoài.'),
        W('outdated', '/ˌaʊtˈdeɪtɪd/', 'adj', 'lỗi thời', 'lỗi thời', 'An outdated browser shows a warning.', 'Trình duyệt lỗi thời hiện một cảnh báo.', 'Test trình duyệt cũ.'),
        W('outbound', '/ˈaʊtbaʊnd/', 'adj', 'hướng ra ngoài', 'hướng ra ngoài', 'Block outbound traffic on the test server.', 'Hãy chặn lưu lượng đi ra trên máy chủ test.', 'Test cấu hình mạng.')] }
    ] },
  { id: 'u34', no: 34, kind: 'Tiền tố', affix: 'semi-', meaning: 'một nửa, phần nào', origin: 'gốc Latinh semi',
    tip: 'semi- = một nửa: colon → semicolon (dấu chấm phẩy), final → semifinal (bán kết), automatic → semiautomatic (bán tự động).',
    branches: [
      { id: 'half', name: 'Một nửa', color: 'a', words: [
        W('semicolon', '/ˈsemikoʊlən/', 'n', 'dấu chấm phẩy', 'dấu chấm phẩy', 'A missing semicolon breaks the script.', 'Thiếu dấu chấm phẩy làm hỏng đoạn script.', 'Lỗi cú pháp quen thuộc.'),
        W('semicircle', '/ˈsemisɜːrkl/', 'n', 'hình bán nguyệt', 'bán nguyệt', 'The gauge is drawn as a semicircle.', 'Đồng hồ đo được vẽ hình bán nguyệt.', 'Test biểu đồ.'),
        W('semifinal', '/ˌsemiˈfaɪnl/', 'n', 'bán kết', 'bán kết', 'The semifinal score does not update live.', 'Điểm bán kết không cập nhật trực tiếp.', 'Test ứng dụng thể thao.'),
        W('semitransparent', '/ˌsemitrænsˈperənt/', 'adj', 'nửa trong suốt', 'nửa trong suốt', 'The semitransparent overlay hides the buttons.', 'Lớp phủ nửa trong suốt che mất các nút.', 'Test lớp phủ và độ mờ.')] },
      { id: 'part', name: 'Phần nào & bán', color: 'b', words: [
        W('semiautomatic', '/ˌsemiɔːtəˈmætɪk/', 'adj', 'bán tự động', 'bán tự động', 'A semiautomatic test needs a manual step.', 'Một bài test bán tự động cần một bước thủ công.', 'Kết hợp test tay và máy.'),
        W('semistructured', '/ˌsemiˈstrʌktʃərd/', 'adj', 'bán cấu trúc', 'bán cấu trúc', 'JSON is a semistructured format.', 'JSON là một định dạng bán cấu trúc.', 'Kiến thức dữ liệu.'),
        W('semiformal', '/ˌsemiˈfɔːrml/', 'adj', 'bán trang trọng', 'bán trang trọng', 'Use a semiformal tone in the app text.', 'Dùng giọng bán trang trọng trong văn bản ứng dụng.', 'Test nội dung chữ.'),
        W('semiannual', '/ˌsemiˈænjuəl/', 'adj', 'sáu tháng một lần', 'nửa năm một lần', 'The semiannual audit starts in June.', 'Đợt kiểm toán nửa năm bắt đầu vào tháng Sáu.', 'Lịch kiểm tra định kỳ.')] },
      { id: 'tech', name: 'Kỹ thuật', color: 'c', words: [
        W('semiconductor', '/ˌsemikənˈdʌktər/', 'n', 'chất bán dẫn', 'bán dẫn', 'A semiconductor chip runs the device.', 'Một chip bán dẫn điều khiển thiết bị.', 'Test thiết bị nhúng.'),
        W('semibold', '/ˈsemiboʊld/', 'adj', 'chữ nửa đậm', 'chữ nửa đậm', 'The title uses a semibold font.', 'Tiêu đề dùng phông chữ nửa đậm.', 'Test hiển thị phông chữ.'),
        W('semitrailer', '/ˈsemitreɪlər/', 'n', 'xe đầu kéo', 'xe đầu kéo', 'The fleet app tracks each semitrailer.', 'Ứng dụng đội xe theo dõi từng xe đầu kéo.', 'Test ứng dụng GPS.'),
        W('semisweet', '/ˌsemiˈswiːt/', 'adj', 'ngọt vừa', 'ngọt vừa', 'Semisweet chocolate is only half as sweet.', 'Socola ngọt vừa chỉ ngọt ở mức nửa chừng.', 'Nhớ bằng ví dụ vui.')] }
    ] },
  { id: 'u40', no: 40, kind: 'Tiền tố', affix: 'under-', meaning: 'dưới, thiếu', origin: 'tiếng Anh cổ under',
    tip: 'under- = dưới hoặc thiếu: stand → understand (đứng bên dưới để hiểu), estimate → underestimate (đánh giá thấp), line → underline (gạch chân).',
    branches: [
      { id: 'below', name: 'Bên dưới', color: 'a', words: [
        W('underline', '/ˌʌndərˈlaɪn/', 'v, n', 'gạch chân', 'gạch chân', 'Links are underlined by default.', 'Liên kết mặc định được gạch chân.', 'Test kiểu chữ.'),
        W('underground', '/ˈʌndərɡraʊnd/', 'adj', 'dưới lòng đất', 'dưới đất', 'Signal is lost in underground stations.', 'Mất sóng trong các ga ngầm.', 'Test mất mạng.'),
        W('underlying', '/ˌʌndərˈlaɪɪŋ/', 'adj', 'nằm bên dưới', 'nằm bên dưới', 'Find the underlying cause of the crash.', 'Hãy tìm nguyên nhân gốc của sự cố.', 'Phân tích nguyên nhân gốc.'),
        W('undergo', '/ˌʌndərˈɡoʊ/', 'v', 'trải qua', 'trải qua', 'Each build undergoes a smoke test.', 'Mỗi bản build đều trải qua một smoke test.', 'Quy trình kiểm thử.')] },
      { id: 'less', name: 'Thiếu & chưa đủ', color: 'b', words: [
        W('underestimate', '/ˌʌndərˈestɪmeɪt/', 'v', 'đánh giá thấp', 'đánh giá thấp', 'Do not underestimate the testing time.', 'Đừng đánh giá thấp thời gian test.', 'Ước lượng công sức.'),
        W('underperform', '/ˌʌndərpərˈfɔːrm/', 'v', 'làm kém hơn', 'làm kém', 'The page underperforms on mobile.', 'Trang hoạt động kém trên di động.', 'Test hiệu năng di động.'),
        W('underfunded', '/ˌʌndərˈfʌndɪd/', 'adj', 'thiếu kinh phí', 'thiếu kinh phí', 'An underfunded project cuts testing first.', 'Dự án thiếu kinh phí thường cắt test trước.', 'Rủi ro dự án.'),
        W('undercover', '/ˌʌndərˈkʌvər/', 'adj', 'bí mật', 'bí mật', 'Undercover users test the real service.', 'Người dùng bí mật dùng thử dịch vụ thật.', 'Mystery shopper trong QA.')] },
      { id: 'know', name: 'Hiểu & dưới quyền', color: 'c', words: [
        W('understand', '/ˌʌndərˈstænd/', 'v', 'hiểu', 'hiểu', 'Understand the requirement before testing.', 'Hãy hiểu yêu cầu trước khi test.', 'Hỏi lại BA khi chưa rõ.'),
        W('understanding', '/ˌʌndərˈstændɪŋ/', 'n', 'sự hiểu biết', 'sự hiểu biết', 'We share a common understanding of done.', 'Chúng tôi chung cách hiểu về việc hoàn thành.', 'Definition of Done.'),
        W('undertake', '/ˌʌndərˈteɪk/', 'v', 'đảm nhận', 'đảm nhận', 'Undertake a full regression before release.', 'Hãy đảm nhận một đợt hồi quy đầy đủ trước khi phát hành.', 'Kế hoạch trước phát hành.'),
        W('undertaking', '/ˌʌndərˈteɪkɪŋ/', 'n', 'công việc lớn', 'việc lớn', 'The migration is a major undertaking.', 'Việc di chuyển hệ thống là một công việc lớn.', 'Test di chuyển dữ liệu.')] }
    ] },
  { id: 'u42', no: 42, kind: 'Tiền tố', affix: 'up-', meaning: 'lên, cập nhật', origin: 'tiếng Anh cổ up',
    tip: 'up- = lên: load → upload (đẩy lên), date → update (cập nhật), grade → upgrade (nâng cấp), side → upside (mặt tốt).',
    branches: [
      { id: 'send', name: 'Đưa lên & cập nhật', color: 'a', words: [
        W('upload', '/ˈʌploʊd/', 'v, n', 'tải lên', 'tải lên', 'Upload a file larger than the limit.', 'Hãy tải lên một tệp lớn hơn giới hạn.', 'Test giới hạn dung lượng.'),
        W('update', '/ʌpˈdeɪt/', 'v, n', 'cập nhật', 'cập nhật', 'The profile does not update after saving.', 'Hồ sơ không được cập nhật sau khi lưu.', 'Test lưu và đọc lại dữ liệu.'),
        W('upgrade', '/ˈʌpɡreɪd/', 'v, n', 'nâng cấp', 'nâng cấp', 'Test the upgrade from the old version.', 'Hãy test việc nâng cấp từ phiên bản cũ.', 'Test nâng cấp.'),
        W('upstream', '/ˌʌpˈstriːm/', 'adj', 'phía thượng nguồn', 'thượng nguồn', 'The bug comes from an upstream service.', 'Lỗi đến từ một dịch vụ thượng nguồn.', 'Xác định nơi gây lỗi.')] },
      { id: 'top', name: 'Phía trên & tăng', color: 'b', words: [
        W('uptime', '/ˈʌptaɪm/', 'n', 'thời gian hoạt động', 'thời gian chạy', 'The target uptime is 99.9 percent.', 'Mục tiêu thời gian hoạt động là 99,9 phần trăm.', 'Chỉ số độ tin cậy.'),
        W('upside', '/ˈʌpsaɪd/', 'n', 'mặt tích cực', 'mặt tích cực', 'The upside is a faster checkout.', 'Mặt tích cực là thanh toán nhanh hơn.', 'Phân tích lợi ích.'),
        W('uphold', '/ʌpˈhoʊld/', 'v', 'giữ vững', 'giữ vững', 'Uphold the quality standard under pressure.', 'Hãy giữ vững tiêu chuẩn chất lượng dưới áp lực.', 'Thái độ nghề nghiệp.'),
        W('upcoming', '/ˈʌpkʌmɪŋ/', 'adj', 'sắp tới', 'sắp tới', 'List the upcoming releases in the plan.', 'Liệt kê các đợt phát hành sắp tới trong kế hoạch.', 'Lập lịch test.')] },
      { id: 'turn', name: 'Đảo & dậy lên', color: 'c', words: [
        W('upset', '/ʌpˈset/', 'adj', 'khó chịu', 'khó chịu', 'An upset user wrote a long review.', 'Một người dùng khó chịu đã viết đánh giá dài.', 'Đọc phản hồi người dùng.'),
        W('upright', '/ˈʌpraɪt/', 'adj', 'thẳng đứng', 'thẳng đứng', 'Hold the phone upright to test portrait mode.', 'Cầm điện thoại thẳng đứng để test chế độ dọc.', 'Test xoay màn hình.'),
        W('uptake', '/ˈʌpteɪk/', 'n', 'mức chấp nhận', 'mức chấp nhận', 'User uptake of the new feature is low.', 'Mức người dùng chấp nhận tính năng mới còn thấp.', 'Số liệu sử dụng.'),
        W('upbeat', '/ˈʌpbiːt/', 'adj', 'lạc quan', 'lạc quan', 'The release note should have an upbeat tone.', 'Ghi chú phát hành nên có giọng lạc quan.', 'Viết nội dung cập nhật.')] }
    ] },
  { id: 'u45', no: 45, kind: 'Gốc từ', affix: 'aud', meaning: 'nghe', origin: 'gốc Latinh audire',
    tip: 'aud = nghe: audio (âm thanh), audience (người nghe), audit (nghe và kiểm tra sổ sách), auditorium (hội trường).',
    branches: [
      { id: 'sound', name: 'Âm thanh & nghe', color: 'a', words: [
        W('audio', '/ˈɔːdioʊ/', 'n', 'âm thanh', 'âm thanh', 'The audio stops when the screen locks.', 'Âm thanh dừng khi màn hình khoá.', 'Test chạy nền và khoá màn hình.'),
        W('audible', '/ˈɔːdəbl/', 'adj', 'nghe thấy được', 'nghe được', 'The alert must be audible in noise.', 'Cảnh báo phải nghe được cả khi ồn.', 'Test âm báo.'),
        W('audition', '/ɔːˈdɪʃn/', 'n', 'buổi thử giọng', 'thử giọng', 'The audition app records voice samples.', 'Ứng dụng thử giọng ghi lại mẫu giọng nói.', 'Test micro và ghi âm.'),
        W('audiobook', '/ˈɔːdioʊbʊk/', 'n', 'sách nói', 'sách nói', 'The audiobook resumes at the last position.', 'Sách nói tiếp tục từ vị trí cuối cùng.', 'Test lưu tiến độ nghe.')] },
      { id: 'people', name: 'Khán giả & kiểm tra', color: 'b', words: [
        W('audience', '/ˈɔːdiəns/', 'n', 'khán giả', 'khán giả', 'Know your audience before writing the report.', 'Hãy biết người đọc là ai trước khi viết báo cáo.', 'Viết báo cáo cho đúng người.'),
        W('audit', '/ˈɔːdɪt/', 'n, v', 'kiểm toán', 'kiểm toán', 'The security audit found two issues.', 'Đợt kiểm toán bảo mật tìm ra hai vấn đề.', 'Test nhật ký kiểm toán.'),
        W('auditor', '/ˈɔːdɪtər/', 'n', 'kiểm toán viên', 'kiểm toán viên', 'The auditor reads the access log.', 'Kiểm toán viên đọc nhật ký truy cập.', 'Dữ liệu log cần đúng và đủ.'),
        W('auditory', '/ˈɔːdətɔːri/', 'adj', 'thuộc thính giác', 'thính giác', 'Provide an auditory cue for the blind user.', 'Hãy cung cấp tín hiệu thính giác cho người khiếm thị.', 'Test khả năng tiếp cận.')] },
      { id: 'room', name: 'Nơi nghe & vâng lời', color: 'c', words: [
        W('auditorium', '/ˌɔːdɪˈtɔːriəm/', 'n', 'hội trường', 'hội trường', 'The demo takes place in the auditorium.', 'Buổi demo diễn ra trong hội trường.', 'Trình bày kết quả test.'),
        W('obey', '/oʊˈbeɪ/', 'v', 'tuân theo', 'tuân theo', 'The app must obey the system language.', 'Ứng dụng phải tuân theo ngôn ngữ hệ thống.', 'Test cài đặt ngôn ngữ.'),
        W('obedient', '/oʊˈbiːdiənt/', 'adj', 'biết nghe lời', 'nghe lời', 'The voice assistant is obedient to commands.', 'Trợ lý giọng nói nghe theo các lệnh.', 'Test lệnh bằng giọng nói.'),
        W('disobey', '/ˌdɪsəˈbeɪ/', 'v', 'không tuân theo', 'không tuân theo', 'The script disobeys the retry limit.', 'Script không tuân theo giới hạn số lần thử lại.', 'Test giới hạn thử lại.')] }
    ] },
  { id: 'u49', no: 49, kind: 'Gốc từ', affix: 'flect', meaning: 'uốn cong, phản chiếu', origin: 'gốc Latinh flectere',
    tip: 'flect/flex = uốn cong: re- + flect = bẻ ngược lại (phản chiếu, suy ngẫm), flexible = dễ uốn (linh hoạt), in- + flect = uốn vào.',
    branches: [
      { id: 'bend', name: 'Uốn cong & linh hoạt', color: 'a', words: [
        W('flexible', '/ˈfleksəbl/', 'adj', 'linh hoạt', 'linh hoạt', 'A flexible layout fits every screen.', 'Bố cục linh hoạt vừa với mọi màn hình.', 'Test responsive.'),
        W('flexibility', '/ˌfleksəˈbɪləti/', 'n', 'tính linh hoạt', 'tính linh hoạt', 'Flexibility matters in a changing sprint.', 'Tính linh hoạt rất quan trọng trong một sprint hay đổi.', 'Làm việc Agile.'),
        W('flex', '/fleks/', 'v, n', 'uốn, co giãn', 'co giãn', 'Use a flex container for the layout.', 'Dùng một flex container cho bố cục.', 'Gặp trong CSS.'),
        W('inflexible', '/ɪnˈfleksəbl/', 'adj', 'cứng nhắc', 'cứng nhắc', 'An inflexible form rejects valid input.', 'Biểu mẫu cứng nhắc từ chối dữ liệu hợp lệ.', 'Test quy tắc kiểm tra dữ liệu.')] },
      { id: 'mirror', name: 'Phản chiếu & suy ngẫm', color: 'b', words: [
        W('reflect', '/rɪˈflekt/', 'v', 'phản ánh, suy ngẫm', 'phản ánh', 'The report must reflect the real status.', 'Báo cáo phải phản ánh đúng tình trạng thật.', 'Trung thực khi báo cáo.'),
        W('reflection', '/rɪˈflekʃn/', 'n', 'sự phản chiếu', 'phản chiếu', 'The retrospective is a team reflection.', 'Buổi retrospective là một lần cả nhóm nhìn lại.', 'Họp cải tiến cuối sprint.'),
        W('reflective', '/rɪˈflektɪv/', 'adj', 'có tính phản chiếu', 'phản chiếu', 'A reflective screen is hard to read outdoors.', 'Màn hình phản chiếu khó đọc ngoài trời.', 'Test độ tương phản.'),
        W('reflex', '/ˈriːfleks/', 'n', 'phản xạ', 'phản xạ', 'A fast reflex helps in game testing.', 'Phản xạ nhanh giúp ích khi test game.', 'Test game hành động.')] },
      { id: 'turn', name: 'Biến đổi & ảnh hưởng', color: 'c', words: [
        W('inflection', '/ɪnˈflekʃn/', 'n', 'sự biến âm', 'biến âm', 'Voice assistants read the inflection of speech.', 'Trợ lý giọng nói đọc ngữ điệu của lời nói.', 'Test nhận dạng giọng nói.'),
        W('deflect', '/dɪˈflekt/', 'v', 'làm chệch hướng', 'làm chệch', 'Do not deflect blame; fix the bug.', 'Đừng đẩy trách nhiệm; hãy sửa lỗi.', 'Văn hoá không đổ lỗi.'),
        W('genuflect', '/ˈdʒenjuflekt/', 'v', 'quỳ gối', 'quỳ gối', 'The word genuflect has the flect root.', 'Từ genuflect có gốc flect.', 'Từ hiếm, giúp nhớ gốc.'),
        W('flexion', '/ˈflekʃn/', 'n', 'sự gập lại', 'sự gập', 'Flexion means bending a joint.', 'Gập là việc uốn cong một khớp.', 'Test ứng dụng tập luyện.')] }
    ] },
  { id: 'u53', no: 53, kind: 'Gốc từ', affix: 'geo', meaning: 'đất, trái đất', origin: 'gốc Hy Lạp ge, geo',
    tip: 'geo = đất: geography (mô tả đất), geology (khoa học về đất), geometry (đo đất), geolocation (vị trí trên đất).',
    branches: [
      { id: 'place', name: 'Vị trí & bản đồ', color: 'a', words: [
        W('geolocation', '/ˌdʒioʊloʊˈkeɪʃn/', 'n', 'định vị địa lý', 'định vị', 'Geolocation fails inside tall buildings.', 'Định vị thất bại bên trong các toà nhà cao.', 'Test GPS trong nhà.'),
        W('geography', '/dʒiˈɑːɡrəfi/', 'n', 'địa lý', 'địa lý', 'Prices change by geography.', 'Giá thay đổi theo vùng địa lý.', 'Test theo quốc gia.'),
        W('geographic', '/ˌdʒiəˈɡræfɪk/', 'adj', 'thuộc địa lý', 'thuộc địa lý', 'Restrict access by geographic region.', 'Hạn chế truy cập theo vùng địa lý.', 'Test chặn theo quốc gia.'),
        W('geotag', '/ˈdʒioʊtæɡ/', 'n, v', 'gắn thẻ vị trí', 'gắn vị trí', 'Photos are geotagged by default.', 'Ảnh mặc định được gắn thẻ vị trí.', 'Test quyền riêng tư của ảnh.')] },
      { id: 'science', name: 'Khoa học về đất', color: 'b', words: [
        W('geology', '/dʒiˈɑːlədʒi/', 'n', 'địa chất học', 'địa chất', 'Geology apps show rock layers.', 'Ứng dụng địa chất hiện các lớp đá.', 'Test ứng dụng khoa học.'),
        W('geologist', '/dʒiˈɑːlədʒɪst/', 'n', 'nhà địa chất', 'nhà địa chất', 'A geologist uses the app in the field.', 'Nhà địa chất dùng ứng dụng ngoài thực địa.', 'Test ngoại tuyến.'),
        W('geothermal', '/ˌdʒioʊˈθɜːrml/', 'adj', 'địa nhiệt', 'địa nhiệt', 'Geothermal energy comes from the earth.', 'Năng lượng địa nhiệt đến từ lòng đất.', 'Ôn gốc geo.'),
        W('geopolitical', '/ˌdʒioʊpəˈlɪtɪkl/', 'adj', 'địa chính trị', 'địa chính trị', 'Geopolitical limits can block a service.', 'Các giới hạn địa chính trị có thể chặn một dịch vụ.', 'Test hạn chế theo khu vực.')] },
      { id: 'shape', name: 'Hình học & đo đạc', color: 'c', words: [
        W('geometry', '/dʒiˈɑːmətri/', 'n', 'hình học', 'hình học', 'Basic geometry helps with layout testing.', 'Hình học cơ bản giúp test bố cục.', 'Test kích thước phần tử.'),
        W('geometric', '/ˌdʒiəˈmetrɪk/', 'adj', 'thuộc hình học', 'thuộc hình học', 'The logo uses a geometric pattern.', 'Logo dùng một hoạ tiết hình học.', 'Test hiển thị logo.'),
        W('geodata', '/ˈdʒioʊdeɪtə/', 'n', 'dữ liệu địa lý', 'dữ liệu địa lý', 'Geodata loads slowly on mobile.', 'Dữ liệu địa lý tải chậm trên di động.', 'Test bản đồ.'),
        W('geocode', '/ˈdʒioʊkoʊd/', 'v', 'mã hoá địa chỉ', 'mã hoá địa chỉ', 'The service geocodes each typed address.', 'Dịch vụ mã hoá từng địa chỉ được nhập.', 'Test nhập địa chỉ.')] }
    ] }
];
UNITS.push(...MORE7);
/* ===================== Đợt 8 ===================== */
const MORE8 = [
  { id: 'u15', no: 15, kind: 'Tiền tố', affix: 'e-/ex-', meaning: 'ra ngoài, trước đây', origin: 'gốc Latinh e-, ex-',
    tip: 'e-/ex- = ra ngoài: port → export (đưa ra ngoài), tract → extract (kéo ra), ex- cũng chỉ người trước đây: ex-employee.',
    branches: [
      { id: 'out', name: 'Đưa ra ngoài', color: 'a', words: [
        W('export', '/ɪkˈspɔːrt/', 'v, n', 'xuất ra', 'xuất ra', 'Export the report as a CSV file.', 'Hãy xuất báo cáo ra tệp CSV.', 'Test xuất dữ liệu: tiếng Việt, số lớn.'),
        W('exit', '/ˈeɡzɪt/', 'v, n', 'thoát', 'thoát', 'The app should exit cleanly on logout.', 'Ứng dụng phải thoát gọn gàng khi đăng xuất.', 'Test thoát và dọn phiên.'),
        W('exclude', '/ɪkˈskluːd/', 'v', 'loại trừ', 'loại trừ', 'Exclude deleted users from the search.', 'Hãy loại người dùng đã xoá khỏi kết quả tìm kiếm.', 'Test tìm kiếm và bộ lọc.'),
        W('expand', '/ɪkˈspænd/', 'v', 'mở rộng', 'mở rộng', 'Expand the menu to see more options.', 'Hãy mở rộng menu để xem thêm lựa chọn.', 'Test thu gọn và mở rộng.')] },
      { id: 'up', name: 'Nổi lên & vượt', color: 'b', words: [
        W('emerge', '/ɪˈmɜːrdʒ/', 'v', 'nổi lên', 'nổi lên', 'A pattern emerged from the crash logs.', 'Một quy luật nổi lên từ các log sự cố.', 'Tìm quy luật lỗi.'),
        W('evaluate', '/ɪˈvæljueɪt/', 'v', 'đánh giá', 'đánh giá', 'Evaluate the risk before the release.', 'Hãy đánh giá rủi ro trước khi phát hành.', 'Quyết định phát hành.'),
        W('exceed', '/ɪkˈsiːd/', 'v', 'vượt quá', 'vượt quá', 'Do not exceed the daily upload limit.', 'Đừng vượt quá giới hạn tải lên mỗi ngày.', 'Test giá trị biên.'),
        W('extend', '/ɪkˈstend/', 'v', 'kéo dài', 'kéo dài', 'Extend the session when the user is active.', 'Hãy kéo dài phiên khi người dùng còn hoạt động.', 'Test gia hạn phiên.')] },
      { id: 'former', name: 'Cũ & tới hạn', color: 'c', words: [
        W('expire', '/ɪkˈspaɪr/', 'v', 'hết hạn', 'hết hạn', 'The token expires after one hour.', 'Token hết hạn sau một giờ.', 'Test token và link hết hạn.'),
        W('expired', '/ɪkˈspaɪərd/', 'adj', 'đã hết hạn', 'đã hết hạn', 'An expired card must be rejected.', 'Thẻ đã hết hạn phải bị từ chối.', 'Test thẻ thanh toán.'),
        W('ex-employee', '/ˌeks ɪmˈplɔɪiː/', 'n', 'nhân viên cũ', 'nhân viên cũ', 'An ex-employee must lose all access.', 'Nhân viên cũ phải mất mọi quyền truy cập.', 'Test thu hồi quyền.'),
        W('exact', '/ɪɡˈzækt/', 'adj', 'chính xác', 'chính xác', 'Match the exact text in the report.', 'Hãy ghi đúng nguyên văn trong báo cáo.', 'Chép đúng nội dung lỗi.')] }
    ] },
  { id: 'u23', no: 23, kind: 'Tiền tố', affix: 'mis-', meaning: 'sai, nhầm, xấu', origin: 'tiếng Anh cổ mis-',
    tip: 'mis- = sai, nhầm: understand → misunderstand (hiểu sai), match → mismatch (không khớp), spell → misspell (viết sai chính tả).',
    branches: [
      { id: 'wrong', name: 'Sai & không khớp', color: 'a', words: [
        W('mismatch', '/ˈmɪsmætʃ/', 'n, v', 'sự không khớp', 'không khớp', 'A version mismatch caused the failure.', 'Sự không khớp phiên bản gây ra lỗi.', 'Test tương thích phiên bản.'),
        W('misspell', '/ˌmɪsˈspel/', 'v', 'viết sai chính tả', 'sai chính tả', 'Search should handle a misspelled name.', 'Tìm kiếm cần xử lý được tên viết sai chính tả.', 'Test tìm kiếm gần đúng.'),
        W('mistake', '/mɪˈsteɪk/', 'n', 'lỗi nhầm', 'lỗi nhầm', 'A typing mistake should show a hint.', 'Gõ nhầm nên hiện một gợi ý.', 'Test thông báo lỗi nhập liệu.'),
        W('misplace', '/ˌmɪsˈpleɪs/', 'v', 'để nhầm chỗ', 'để nhầm chỗ', 'The button is misplaced on small screens.', 'Nút bị đặt sai chỗ trên màn hình nhỏ.', 'Test bố cục.')] },
      { id: 'think', name: 'Hiểu nhầm & thông tin', color: 'b', words: [
        W('misunderstand', '/ˌmɪsʌndərˈstænd/', 'v', 'hiểu sai', 'hiểu sai', 'Users misunderstand the icon.', 'Người dùng hiểu sai biểu tượng này.', 'Test tính dễ hiểu.'),
        W('misinterpret', '/ˌmɪsɪnˈtɜːrprɪt/', 'v', 'diễn giải sai', 'diễn giải sai', 'Do not misinterpret the requirement.', 'Đừng diễn giải sai yêu cầu.', 'Hỏi lại BA khi chưa rõ.'),
        W('misleading', '/ˌmɪsˈliːdɪŋ/', 'adj', 'gây hiểu lầm', 'gây hiểu lầm', 'The error message is misleading.', 'Thông báo lỗi gây hiểu lầm.', 'Báo lỗi về nội dung chữ.'),
        W('misinform', '/ˌmɪsɪnˈfɔːrm/', 'v', 'cung cấp sai', 'cung cấp sai', 'A wrong label can misinform users.', 'Nhãn sai có thể cung cấp thông tin sai cho người dùng.', 'Test nội dung nhãn.')] },
      { id: 'bad', name: 'Dùng sai & hỏng', color: 'c', words: [
        W('misuse', '/ˌmɪsˈjuːs/', 'n, v', 'dùng sai', 'dùng sai', 'Test misuse cases, not only normal ones.', 'Hãy test cả các trường hợp dùng sai, không chỉ trường hợp bình thường.', 'Test âm (negative test).'),
        W('misbehave', '/ˌmɪsbɪˈheɪv/', 'v', 'hoạt động bất thường', 'bất thường', 'The widget misbehaves after a rotate.', 'Thành phần này hoạt động bất thường sau khi xoay.', 'Test xoay màn hình.'),
        W('misconfigure', '/ˌmɪskənˈfɪɡjər/', 'v', 'cấu hình sai', 'cấu hình sai', 'A misconfigured server returns error 500.', 'Máy chủ cấu hình sai trả về lỗi 500.', 'Kiểm tra cấu hình môi trường.'),
        W('misfire', '/ˌmɪsˈfaɪər/', 'v', 'kích hoạt sai', 'kích hoạt sai', 'The trigger misfires on double click.', 'Bộ kích hoạt chạy sai khi bấm đúp.', 'Test bấm đúp, bấm nhanh.')] }
    ] },
  { id: 'u60', no: 60, kind: 'Gốc từ', affix: 'part', meaning: 'phần, chia ra', origin: 'gốc Latinh pars, partis',
    tip: 'part = phần: depart (rời, tách phần), partner (người cùng chia phần), particle (hạt nhỏ), apart (tách riêng ra).',
    branches: [
      { id: 'piece', name: 'Phần & tách', color: 'a', words: [
        W('part', '/pɑːrt/', 'n', 'phần', 'phần', 'Test each part of the form separately.', 'Hãy test riêng từng phần của biểu mẫu.', 'Chia nhỏ khi test.'),
        W('partial', '/ˈpɑːrʃl/', 'adj', 'một phần', 'một phần', 'A partial refund returns half of the price.', 'Hoàn tiền một phần trả lại nửa giá.', 'Test hoàn tiền một phần.'),
        W('apart', '/əˈpɑːrt/', 'adv', 'tách ra', 'tách ra', 'The page falls apart on small screens.', 'Trang bị vỡ trên màn hình nhỏ.', 'Test giao diện.'),
        W('depart', '/dɪˈpɑːrt/', 'v', 'khởi hành', 'khởi hành', 'The flight app shows when trains depart.', 'Ứng dụng chuyến đi hiện giờ tàu khởi hành.', 'Test giờ theo múi giờ.')] },
      { id: 'share', name: 'Chia sẻ & cùng', color: 'b', words: [
        W('partner', '/ˈpɑːrtnər/', 'n', 'đối tác', 'đối tác', 'A partner API sends the order data.', 'Một API của đối tác gửi dữ liệu đơn hàng.', 'Test tích hợp bên thứ ba.'),
        W('partnership', '/ˈpɑːrtnərʃɪp/', 'n', 'sự hợp tác', 'sự hợp tác', 'The partnership needs a shared test plan.', 'Sự hợp tác cần một kế hoạch test chung.', 'Phối hợp với đối tác.'),
        W('participate', '/pɑːrˈtɪsɪpeɪt/', 'v', 'tham gia', 'tham gia', 'Participate in the daily stand-up.', 'Hãy tham gia buổi họp đứng hằng ngày.', 'Họp Agile.'),
        W('participant', '/pɑːrˈtɪsɪpənt/', 'n', 'người tham gia', 'người tham gia', 'Each participant sees the same chat.', 'Mỗi người tham gia thấy cùng đoạn trò chuyện.', 'Test phòng chat nhóm.')] },
      { id: 'small', name: 'Mảnh & cá nhân', color: 'c', words: [
        W('particle', '/ˈpɑːrtɪkl/', 'n', 'hạt nhỏ', 'hạt nhỏ', 'A particle effect slows the game.', 'Hiệu ứng hạt làm game chậm.', 'Test hiệu năng đồ hoạ.'),
        W('particular', '/pərˈtɪkjələr/', 'adj', 'cụ thể', 'cụ thể', 'The bug appears with one particular device.', 'Lỗi chỉ xuất hiện trên một thiết bị cụ thể.', 'Ghi rõ thiết bị khi báo lỗi.'),
        W('partition', '/pɑːrˈtɪʃn/', 'n, v', 'phân vùng', 'phân vùng', 'Use partition testing to group the inputs.', 'Dùng kỹ thuật phân vùng tương đương để nhóm dữ liệu vào.', 'Kỹ thuật thiết kế test.'),
        W('counterpart', '/ˈkaʊntərpɑːrt/', 'n', 'bản đối ứng', 'bản đối ứng', 'The iOS app has an Android counterpart.', 'Ứng dụng iOS có bản đối ứng trên Android.', 'So sánh hai nền tảng.')] }
    ] },
  { id: 'u61', no: 61, kind: 'Gốc từ', affix: 'ped', meaning: 'chân', origin: 'gốc Latinh pes, pedis',
    tip: 'ped = chân: pedal (bàn đạp chân), pedestrian (người đi bộ), centipede (con rết trăm chân), expedite (gỡ chân ra, đẩy nhanh).',
    branches: [
      { id: 'foot', name: 'Chân & đi bộ', color: 'a', words: [
        W('pedal', '/ˈpedl/', 'n', 'bàn đạp', 'bàn đạp', 'The game maps the pedal to the right trigger.', 'Game gán bàn đạp vào nút kích phải.', 'Test tay cầm và thiết bị lái.'),
        W('pedestrian', '/pəˈdestriən/', 'n', 'người đi bộ', 'người đi bộ', 'The navigation app has a pedestrian mode.', 'Ứng dụng dẫn đường có chế độ đi bộ.', 'Test chế độ định tuyến.'),
        W('pedometer', '/pɪˈdɑːmɪtər/', 'n', 'máy đếm bước', 'đếm bước chân', 'The pedometer counts steps in the background.', 'Máy đếm bước chân đếm cả khi chạy nền.', 'Test chạy nền.'),
        W('pedicure', '/ˈpedɪkjʊr/', 'n', 'chăm sóc chân', 'chăm sóc chân', 'The salon app books a pedicure online.', 'Ứng dụng tiệm làm đẹp đặt lịch chăm sóc chân.', 'Test đặt lịch.')] },
      { id: 'speed', name: 'Đẩy nhanh & cản', color: 'b', words: [
        W('expedite', '/ˈekspədaɪt/', 'v', 'đẩy nhanh', 'đẩy nhanh', 'Expedite the fix for the critical bug.', 'Hãy đẩy nhanh việc sửa lỗi nghiêm trọng.', 'Ưu tiên lỗi nghiêm trọng.'),
        W('impede', '/ɪmˈpiːd/', 'v', 'cản trở', 'cản trở', 'A slow server impedes the login.', 'Máy chủ chậm cản trở việc đăng nhập.', 'Tìm điểm nghẽn.'),
        W('impediment', '/ɪmˈpedɪmənt/', 'n', 'trở ngại', 'trở ngại', 'Report any impediment in the daily meeting.', 'Hãy báo mọi trở ngại trong buổi họp hằng ngày.', 'Nói blocker trong Scrum.'),
        W('expedition', '/ˌekspəˈdɪʃn/', 'n', 'chuyến thám hiểm', 'thám hiểm', 'Exploratory testing is an expedition.', 'Test thăm dò giống một chuyến thám hiểm.', 'Exploratory testing.')] },
      { id: 'many', name: 'Nhiều chân & dụng cụ', color: 'c', words: [
        W('centipede', '/ˈsentɪpiːd/', 'n', 'con rết', 'con rết', 'A centipede has many legs.', 'Con rết có rất nhiều chân.', 'Nhớ gốc ped bằng hình ảnh.'),
        W('millipede', '/ˈmɪlɪpiːd/', 'n', 'con cuốn chiếu', 'cuốn chiếu', 'A millipede is not an insect.', 'Con cuốn chiếu không phải là côn trùng.', 'Từ vui để nhớ.'),
        W('biped', '/ˈbaɪped/', 'n', 'động vật hai chân', 'hai chân', 'A biped walks on two legs.', 'Động vật hai chân đi bằng hai chân.', 'Bi là hai, ped là chân.'),
        W('quadruped', '/ˈkwɑːdrəped/', 'n', 'động vật bốn chân', 'bốn chân', 'A quadruped moves on four legs.', 'Động vật bốn chân di chuyển bằng bốn chân.', 'Từ hiếm, giúp nhớ gốc.')] }
    ] },
  { id: 'u77', no: 77, kind: 'Hậu tố', affix: '-ate', meaning: 'làm cho, trở nên', origin: 'gốc Latinh -atus',
    tip: '-ate tạo động từ làm cho, hoặc tính từ có tính chất: valid → validate (làm cho hợp lệ), activate, accurate.',
    branches: [
      { id: 'verb', name: 'Động từ làm cho', color: 'a', words: [
        W('validate', '/ˈvælɪdeɪt/', 'v', 'xác nhận hợp lệ', 'xác nhận hợp lệ', 'Validate the email before saving.', 'Hãy xác nhận email hợp lệ trước khi lưu.', 'Test kiểm tra dữ liệu nhập.'),
        W('activate', '/ˈæktɪveɪt/', 'v', 'kích hoạt', 'kích hoạt', 'Activate the license with the key.', 'Hãy kích hoạt giấy phép bằng mã khoá.', 'Test mã kích hoạt.'),
        W('automate', '/ˈɔːtəmeɪt/', 'v', 'tự động hoá', 'tự động hoá', 'Automate the repeated steps.', 'Hãy tự động hoá các bước lặp lại.', 'Lợi ích của automation.'),
        W('integrate', '/ˈɪntɪɡreɪt/', 'v', 'tích hợp', 'tích hợp', 'Integrate the payment gateway.', 'Hãy tích hợp cổng thanh toán.', 'Test tích hợp.')] },
      { id: 'adj', name: 'Tính chất', color: 'b', words: [
        W('accurate', '/ˈækjərət/', 'adj', 'chính xác', 'chính xác', 'The report must be accurate.', 'Báo cáo phải chính xác.', 'Test độ chính xác số liệu.'),
        W('separate', '/ˈseprət/', 'adj', 'riêng biệt', 'riêng biệt', 'Use a separate account for testing.', 'Hãy dùng một tài khoản riêng để test.', 'Không test trên tài khoản thật.'),
        W('immediate', '/ɪˈmiːdiət/', 'adj', 'ngay lập tức', 'ngay lập tức', 'The change should be immediate.', 'Thay đổi phải có hiệu lực ngay lập tức.', 'Test phản hồi tức thì.'),
        W('moderate', '/ˈmɑːdərət/', 'adj', 'vừa phải', 'vừa phải', 'A moderate load is enough for the smoke test.', 'Một tải vừa phải đủ cho smoke test.', 'Chọn mức tải.')] },
      { id: 'proc', name: 'Hành động & kết quả', color: 'c', words: [
        W('generate', '/ˈdʒenəreɪt/', 'v', 'tạo ra', 'tạo ra', 'Generate fifty test users.', 'Hãy tạo năm mươi người dùng test.', 'Tạo dữ liệu test.'),
        W('migrate', '/ˈmaɪɡreɪt/', 'v', 'di chuyển dữ liệu', 'di chuyển', 'Migrate the data to the new database.', 'Hãy di chuyển dữ liệu sang cơ sở dữ liệu mới.', 'Test migrate dữ liệu.'),
        W('terminate', '/ˈtɜːrmɪneɪt/', 'v', 'chấm dứt', 'chấm dứt', 'The system terminates idle sessions.', 'Hệ thống chấm dứt các phiên không hoạt động.', 'Test phiên nhàn rỗi.'),
        W('duplicate', '/ˈduːplɪkeɪt/', 'v, adj', 'nhân đôi, trùng', 'trùng lặp', 'Reject a duplicate order.', 'Hãy từ chối đơn hàng trùng.', 'Test gửi đơn hai lần.')] }
    ] },
  { id: 'u82', no: 82, kind: 'Hậu tố', affix: '-ify', meaning: 'làm cho, biến thành', origin: 'gốc Latinh -ificare',
    tip: '-ify tạo động từ biến thành, làm cho: simple → simplify (làm đơn giản), verify (làm cho đúng), identify (nhận ra).',
    branches: [
      { id: 'make', name: 'Làm cho', color: 'a', words: [
        W('simplify', '/ˈsɪmplɪfaɪ/', 'v', 'đơn giản hoá', 'đơn giản hoá', 'Simplify the steps to reproduce.', 'Hãy đơn giản hoá các bước tái hiện lỗi.', 'Báo cáo lỗi ngắn gọn.'),
        W('clarify', '/ˈklærɪfaɪ/', 'v', 'làm rõ', 'làm rõ', 'Clarify the requirement with the BA.', 'Hãy làm rõ yêu cầu với BA.', 'Hỏi lại khi chưa rõ.'),
        W('modify', '/ˈmɑːdɪfaɪ/', 'v', 'sửa đổi', 'sửa đổi', 'Modify the test data and rerun.', 'Hãy sửa dữ liệu test rồi chạy lại.', 'Thay đổi dữ liệu để thử các trường hợp.'),
        W('justify', '/ˈdʒʌstɪfaɪ/', 'v', 'biện minh', 'biện minh', 'Justify the severity with evidence.', 'Hãy biện minh mức nghiêm trọng bằng bằng chứng.', 'Giải thích mức độ lỗi.')] },
      { id: 'check', name: 'Xác nhận & nhận diện', color: 'b', words: [
        W('verify', '/ˈverɪfaɪ/', 'v', 'xác minh', 'xác minh', 'Verify the fix in the staging build.', 'Hãy xác minh bản sửa trên bản build staging.', 'Test lại sau khi sửa.'),
        W('identify', '/aɪˈdentɪfaɪ/', 'v', 'nhận diện', 'nhận diện', 'Identify the failing step.', 'Hãy xác định bước bị lỗi.', 'Khoanh vùng lỗi.'),
        W('notify', '/ˈnoʊtɪfaɪ/', 'v', 'thông báo', 'thông báo', 'Notify the team when the build fails.', 'Hãy thông báo cho nhóm khi bản build hỏng.', 'Test cảnh báo CI.'),
        W('certify', '/ˈsɜːrtɪfaɪ/', 'v', 'chứng nhận', 'chứng nhận', 'The tester is certified in ISTQB.', 'Tester đã được chứng nhận ISTQB.', 'Chứng chỉ nghề.')] },
      { id: 'change', name: 'Biến đổi & phân loại', color: 'c', words: [
        W('classify', '/ˈklæsɪfaɪ/', 'v', 'phân loại', 'phân loại', 'Classify each bug by severity.', 'Hãy phân loại mỗi lỗi theo mức nghiêm trọng.', 'Phân loại lỗi.'),
        W('amplify', '/ˈæmplɪfaɪ/', 'v', 'khuếch đại', 'khuếch đại', 'A small bug can amplify under load.', 'Một lỗi nhỏ có thể bị khuếch đại khi tải cao.', 'Test tải.'),
        W('specify', '/ˈspesɪfaɪ/', 'v', 'nêu rõ', 'nêu rõ', 'Specify the browser version in the report.', 'Hãy nêu rõ phiên bản trình duyệt trong báo cáo.', 'Môi trường test.'),
        W('quantify', '/ˈkwɑːntɪfaɪ/', 'v', 'định lượng', 'định lượng', 'Quantify the risk with numbers.', 'Hãy định lượng rủi ro bằng con số.', 'Báo cáo bằng số liệu.')] }
    ] },
  { id: 'u88', no: 88, kind: 'Hậu tố', affix: '-ive/-itive', meaning: 'có tính chất', origin: 'gốc Latinh -ivus',
    tip: '-ive/-itive tạo tính từ chỉ tính chất hay xu hướng: act → active, create → creative, respond → responsive (phản hồi nhanh).',
    branches: [
      { id: 'ui', name: 'Giao diện & tương tác', color: 'a', words: [
        W('responsive', '/rɪˈspɑːnsɪv/', 'adj', 'phản hồi tốt', 'phản hồi tốt', 'A responsive layout fits any screen.', 'Bố cục responsive vừa với mọi màn hình.', 'Test responsive.'),
        W('interactive', '/ˌɪntərˈæktɪv/', 'adj', 'có tương tác', 'có tương tác', 'The interactive chart reacts to hover.', 'Biểu đồ tương tác phản ứng khi rê chuột.', 'Test hover.'),
        W('intuitive', '/ɪnˈtuːɪtɪv/', 'adj', 'trực quan', 'trực quan', 'The new menu is not intuitive.', 'Menu mới không trực quan.', 'Test khả năng sử dụng.'),
        W('attractive', '/əˈtræktɪv/', 'adj', 'hấp dẫn', 'hấp dẫn', 'An attractive offer needs a clear button.', 'Ưu đãi hấp dẫn cần một nút rõ ràng.', 'Test nút kêu gọi hành động.')] },
      { id: 'test', name: 'Đánh giá & kiểm thử', color: 'b', words: [
        W('effective', '/ɪˈfektɪv/', 'adj', 'hiệu quả', 'hiệu quả', 'An effective test finds real bugs.', 'Bài test hiệu quả tìm ra lỗi thật.', 'Đánh giá chất lượng test.'),
        W('objective', '/əbˈdʒektɪv/', 'adj, n', 'khách quan; mục tiêu', 'khách quan', 'Stay objective when you report a bug.', 'Hãy giữ sự khách quan khi báo lỗi.', 'Báo lỗi bằng dữ kiện.'),
        W('selective', '/sɪˈlektɪv/', 'adj', 'có chọn lọc', 'chọn lọc', 'Run a selective regression on the changes.', 'Chạy hồi quy chọn lọc trên phần thay đổi.', 'Chọn test theo rủi ro.'),
        W('subjective', '/səbˈdʒektɪv/', 'adj', 'chủ quan', 'chủ quan', 'Avoid subjective words like nice in a bug.', 'Tránh các từ chủ quan như đẹp trong báo cáo lỗi.', 'Viết báo cáo lỗi.')] },
      { id: 'quality', name: 'Tính chất & xu hướng', color: 'c', words: [
        W('active', '/ˈæktɪv/', 'adj', 'đang hoạt động', 'đang hoạt động', 'Only active users get the email.', 'Chỉ người dùng đang hoạt động nhận email.', 'Test lọc trạng thái.'),
        W('creative', '/kriˈeɪtɪv/', 'adj', 'sáng tạo', 'sáng tạo', 'Be creative when you find edge cases.', 'Hãy sáng tạo khi tìm các trường hợp biên.', 'Tư duy tìm lỗi.'),
        W('sensitive', '/ˈsensətɪv/', 'adj', 'nhạy cảm', 'nhạy cảm', 'Mask sensitive data in the logs.', 'Hãy che dữ liệu nhạy cảm trong log.', 'Test bảo mật log.'),
        W('positive', '/ˈpɑːzətɪv/', 'adj', 'tích cực, dương', 'tích cực', 'A positive test checks the happy path.', 'Test dương kiểm tra luồng bình thường.', 'Phân biệt test dương và test âm.')] }
    ] },
  { id: 'u94', no: 94, kind: 'Hậu tố', affix: '-ure', meaning: 'hành động, kết quả', origin: 'gốc Latinh -ura',
    tip: '-ure tạo danh từ chỉ hành động hay kết quả: fail → failure (sự thất bại), close → closure, depart → departure.',
    branches: [
      { id: 'bad', name: 'Hỏng & hoãn', color: 'a', words: [
        W('failure', '/ˈfeɪljər/', 'n', 'sự thất bại, lỗi', 'thất bại', 'A failure of the server needs a retry.', 'Máy chủ gặp sự cố cần thử lại.', 'Phân biệt failure, error, bug.'),
        W('closure', '/ˈkloʊʒər/', 'n', 'sự đóng lại', 'sự đóng', 'The closure of the ticket needs evidence.', 'Việc đóng ticket cần có bằng chứng.', 'Quy trình đóng lỗi.'),
        W('exposure', '/ɪkˈspoʊʒər/', 'n', 'sự phơi bày', 'sự phơi bày', 'Data exposure is a serious risk.', 'Việc lộ dữ liệu là một rủi ro nghiêm trọng.', 'Test bảo mật.'),
        W('pressure', '/ˈpreʃər/', 'n', 'áp lực', 'áp lực', 'The test runs under heavy pressure.', 'Bài test chạy dưới áp lực lớn.', 'Test tải.')] },
      { id: 'form', name: 'Cấu trúc & hình thức', color: 'b', words: [
        W('structure', '/ˈstrʌktʃər/', 'n', 'cấu trúc', 'cấu trúc', 'Check the structure of the JSON.', 'Hãy kiểm tra cấu trúc của JSON.', 'Test API.'),
        W('feature', '/ˈfiːtʃər/', 'n', 'tính năng', 'tính năng', 'Each feature has its own test plan.', 'Mỗi tính năng có kế hoạch test riêng.', 'Phạm vi test.'),
        W('procedure', '/prəˈsiːdʒər/', 'n', 'quy trình', 'quy trình', 'Follow the release procedure.', 'Hãy tuân theo quy trình phát hành.', 'Quy trình làm việc.'),
        W('measure', '/ˈmeʒər/', 'v, n', 'đo lường', 'đo lường', 'Measure the page load time.', 'Hãy đo thời gian tải trang.', 'Test hiệu năng.')] },
      { id: 'time', name: 'Thời gian & môi trường', color: 'c', words: [
        W('departure', '/dɪˈpɑːrtʃər/', 'n', 'sự khởi hành', 'khởi hành', 'The departure time depends on the time zone.', 'Giờ khởi hành phụ thuộc vào múi giờ.', 'Test múi giờ.'),
        W('temperature', '/ˈtemprətʃər/', 'n', 'nhiệt độ', 'nhiệt độ', 'The weather app shows the temperature.', 'Ứng dụng thời tiết hiện nhiệt độ.', 'Test đơn vị đo.'),
        W('signature', '/ˈsɪɡnətʃər/', 'n', 'chữ ký', 'chữ ký', 'Check the digital signature of the file.', 'Hãy kiểm tra chữ ký số của tệp.', 'Test bảo mật tệp.'),
        W('mixture', '/ˈmɪkstʃər/', 'n', 'hỗn hợp', 'hỗn hợp', 'The data is a mixture of old and new.', 'Dữ liệu là hỗn hợp của cũ và mới.', 'Test dữ liệu di chuyển.')] }
    ] }
];
UNITS.push(...MORE8);
/* ===================== Đợt 9 ===================== */
const MORE9 = [
  { id: 'u9', no: 9, kind: 'Tiền tố', affix: 'com-', meaning: 'cùng nhau, hoàn toàn', origin: 'gốc Latinh com-',
    tip: 'com- = cùng nhau (đứng trước b, m, p): compare (đặt cạnh nhau), combine (gộp lại), compress (ép lại), complete (làm cho đầy đủ).',
    branches: [
      { id: 'join', name: 'Gộp & so sánh', color: 'a', words: [
        W('combine', '/kəmˈbaɪn/', 'v', 'kết hợp', 'kết hợp', 'Combine two filters in one search.', 'Hãy kết hợp hai bộ lọc trong một lần tìm kiếm.', 'Test kết hợp nhiều điều kiện.'),
        W('compare', '/kəmˈper/', 'v', 'so sánh', 'so sánh', 'Compare the actual and expected result.', 'Hãy so sánh kết quả thực tế với kết quả mong đợi.', 'Bước cốt lõi khi test.'),
        W('comparison', '/kəmˈpærɪsn/', 'n', 'sự so sánh', 'sự so sánh', 'A screenshot comparison finds visual bugs.', 'So sánh ảnh chụp màn hình tìm ra lỗi giao diện.', 'Visual testing.'),
        W('compile', '/kəmˈpaɪl/', 'v', 'biên dịch, tổng hợp', 'biên dịch', 'Compile the list of failed tests.', 'Hãy tổng hợp danh sách các test hỏng.', 'Tổng hợp báo cáo.')] },
      { id: 'full', name: 'Đầy đủ & tương thích', color: 'b', words: [
        W('complete', '/kəmˈpliːt/', 'v, adj', 'hoàn thành, đầy đủ', 'hoàn thành', 'The test run is complete.', 'Lượt chạy test đã hoàn thành.', 'Trạng thái test.'),
        W('compatible', '/kəmˈpætəbl/', 'adj', 'tương thích', 'tương thích', 'The app is not compatible with old phones.', 'Ứng dụng không tương thích với điện thoại cũ.', 'Test tương thích thiết bị.'),
        W('compliant', '/kəmˈplaɪənt/', 'adj', 'tuân thủ', 'tuân thủ', 'The form must be compliant with privacy law.', 'Biểu mẫu phải tuân thủ luật bảo mật.', 'Test tuân thủ quy định.'),
        W('comprehensive', '/ˌkɑːmprɪˈhensɪv/', 'adj', 'toàn diện', 'toàn diện', 'A comprehensive test plan covers all risks.', 'Một kế hoạch test toàn diện bao phủ mọi rủi ro.', 'Mô tả test plan.')] },
      { id: 'thing', name: 'Thành phần & máy tính', color: 'c', words: [
        W('component', '/kəmˈpoʊnənt/', 'n', 'thành phần', 'thành phần', 'Test each component separately.', 'Hãy test riêng từng thành phần.', 'Component testing.'),
        W('computer', '/kəmˈpjuːtər/', 'n', 'máy tính', 'máy tính', 'Test on both a computer and a phone.', 'Hãy test trên cả máy tính và điện thoại.', 'Thiết bị test.'),
        W('complex', '/ˈkɑːmpleks/', 'adj', 'phức tạp', 'phức tạp', 'A complex form needs many test cases.', 'Biểu mẫu phức tạp cần nhiều test case.', 'Đánh giá độ phức tạp.'),
        W('commit', '/kəˈmɪt/', 'v', 'lưu thay đổi, cam kết', 'cam kết', 'Commit the script after review.', 'Hãy commit script sau khi review.', 'Lệnh git commit.')] }
    ] },
  { id: 'u10', no: 10, kind: 'Tiền tố', affix: 'con-', meaning: 'cùng với, hoàn toàn', origin: 'gốc Latinh con-',
    tip: 'con- = cùng với: connect (nối với nhau), contain (giữ cùng bên trong), confirm (làm cho vững chắc), control (kiểm soát).',
    branches: [
      { id: 'link', name: 'Kết nối & gộp', color: 'a', words: [
        W('connect', '/kəˈnekt/', 'v', 'kết nối', 'kết nối', 'Connect the phone to the test Wi-Fi.', 'Hãy kết nối điện thoại với Wi-Fi test.', 'Test mạng.'),
        W('connection', '/kəˈnekʃn/', 'n', 'sự kết nối', 'kết nối', 'The connection drops during the upload.', 'Kết nối bị ngắt giữa lúc tải lên.', 'Test mất mạng giữa chừng.'),
        W('contain', '/kənˈteɪn/', 'v', 'chứa', 'chứa', 'The message must contain the order number.', 'Thông báo phải chứa số đơn hàng.', 'Test nội dung email.'),
        W('content', '/ˈkɑːntent/', 'n', 'nội dung', 'nội dung', 'Check the content for spelling errors.', 'Hãy kiểm tra lỗi chính tả trong nội dung.', 'Test nội dung chữ.')] },
      { id: 'sure', name: 'Xác nhận & điều kiện', color: 'b', words: [
        W('confirm', '/kənˈfɜːrm/', 'v', 'xác nhận', 'xác nhận', 'Confirm the bug on a second device.', 'Hãy xác nhận lỗi trên một thiết bị thứ hai.', 'Tái hiện lỗi.'),
        W('confidence', '/ˈkɑːnfɪdəns/', 'n', 'sự tự tin', 'sự tự tin', 'More coverage gives more confidence.', 'Độ bao phủ cao hơn mang lại nhiều tự tin hơn.', 'Mục tiêu của kiểm thử.'),
        W('condition', '/kənˈdɪʃn/', 'n', 'điều kiện', 'điều kiện', 'State the condition in each test case.', 'Hãy nêu điều kiện trong mỗi test case.', 'Phần của test case.'),
        W('consistent', '/kənˈsɪstənt/', 'adj', 'nhất quán', 'nhất quán', 'Button labels must be consistent.', 'Nhãn nút phải nhất quán.', 'Test tính nhất quán giao diện.')] },
      { id: 'ctrl', name: 'Tiếp diễn & ràng buộc', color: 'c', words: [
        W('continue', '/kənˈtɪnjuː/', 'v', 'tiếp tục', 'tiếp tục', 'Press Continue to go to the next step.', 'Bấm Tiếp tục để sang bước kế.', 'Test nút Continue và quay lại.'),
        W('convention', '/kənˈvenʃn/', 'n', 'quy ước', 'quy ước', 'Follow the naming convention.', 'Hãy theo quy ước đặt tên.', 'Đặt tên test case.'),
        W('constraint', '/kənˈstreɪnt/', 'n', 'ràng buộc', 'ràng buộc', 'A database constraint blocks duplicates.', 'Một ràng buộc trong cơ sở dữ liệu chặn dữ liệu trùng.', 'Test dữ liệu trùng.'),
        W('consequence', '/ˈkɑːnsɪkwens/', 'n', 'hậu quả', 'hậu quả', 'Describe the consequence of the bug.', 'Hãy mô tả hậu quả của lỗi.', 'Đánh giá mức độ ảnh hưởng.')] }
    ] },
  { id: 'u17', no: 17, kind: 'Tiền tố', affix: 'im-/in- (1)', meaning: 'trong, vào (1)', origin: 'gốc Latinh in-',
    tip: 'im-/in- (nghĩa vào, trong): import (đưa vào), input (dữ liệu vào), install (đặt vào), include (gồm cả bên trong). Nghĩa phủ định ở unit 18.',
    branches: [
      { id: 'into', name: 'Đưa vào', color: 'a', words: [
        W('import', '/ɪmˈpɔːrt/', 'v', 'nhập vào', 'nhập vào', 'Import a CSV file with 1,000 rows.', 'Hãy nhập một tệp CSV có 1.000 dòng.', 'Test nhập dữ liệu lớn.'),
        W('input', '/ˈɪnpʊt/', 'n, v', 'dữ liệu vào', 'dữ liệu vào', 'Test the input with a very long text.', 'Hãy test dữ liệu vào với một đoạn chữ rất dài.', 'Test giá trị biên.'),
        W('install', '/ɪnˈstɔːl/', 'v', 'cài đặt', 'cài đặt', 'Install the app on a clean device.', 'Hãy cài ứng dụng trên một thiết bị sạch.', 'Test cài đặt mới.'),
        W('inject', '/ɪnˈdʒekt/', 'v', 'tiêm vào', 'tiêm vào', 'Try to inject SQL into the search box.', 'Hãy thử tiêm SQL vào ô tìm kiếm.', 'Test bảo mật SQL injection.')] },
      { id: 'inside', name: 'Bên trong & bao gồm', color: 'b', words: [
        W('include', '/ɪnˈkluːd/', 'v', 'bao gồm', 'bao gồm', 'Include the logs in the report.', 'Hãy đưa log vào trong báo cáo.', 'Báo cáo lỗi đủ thông tin.'),
        W('inside', '/ˌɪnˈsaɪd/', 'prep', 'bên trong', 'bên trong', 'The error is hidden inside the log.', 'Lỗi nằm ẩn bên trong log.', 'Đọc log.'),
        W('internal', '/ɪnˈtɜːrnl/', 'adj', 'nội bộ', 'nội bộ', 'The internal tool is only for staff.', 'Công cụ nội bộ chỉ dành cho nhân viên.', 'Test phân quyền.'),
        W('income', '/ˈɪnkʌm/', 'n', 'thu nhập', 'thu nhập', 'The finance app shows monthly income.', 'Ứng dụng tài chính hiện thu nhập hằng tháng.', 'Test tính toán tiền.')] },
      { id: 'start', name: 'Bắt đầu & ảnh hưởng', color: 'c', words: [
        W('initial', '/ɪˈnɪʃl/', 'adj', 'ban đầu', 'ban đầu', 'Check the initial state of the form.', 'Hãy kiểm tra trạng thái ban đầu của biểu mẫu.', 'Test giá trị mặc định.'),
        W('initiate', '/ɪˈnɪʃieɪt/', 'v', 'khởi động', 'khởi động', 'Initiate the payment from the cart.', 'Hãy khởi tạo thanh toán từ giỏ hàng.', 'Test bắt đầu giao dịch.'),
        W('influence', '/ˈɪnfluəns/', 'n, v', 'ảnh hưởng', 'ảnh hưởng', 'Slow networks influence the user rating.', 'Mạng chậm ảnh hưởng đến điểm đánh giá của người dùng.', 'Phân tích tác động.'),
        W('inform', '/ɪnˈfɔːrm/', 'v', 'thông báo cho', 'thông báo cho', 'Inform the user when the save fails.', 'Hãy cho người dùng biết khi lưu thất bại.', 'Test thông báo lỗi.')] }
    ] },
  { id: 'u41', no: 41, kind: 'Tiền tố', affix: 'uni-', meaning: 'một, đơn nhất', origin: 'gốc Latinh unus',
    tip: 'uni- = một: form → uniform (cùng một dạng), unique (chỉ có một), unit (một đơn vị), universal (thuộc về cả vũ trụ).',
    branches: [
      { id: 'one', name: 'Một & duy nhất', color: 'a', words: [
        W('unique', '/juˈniːk/', 'adj', 'duy nhất', 'duy nhất', 'Each user needs a unique email.', 'Mỗi người dùng cần một email duy nhất.', 'Test email trùng.'),
        W('unit', '/ˈjuːnɪt/', 'n', 'đơn vị', 'đơn vị', 'A unit test checks one small function.', 'Unit test kiểm tra một hàm nhỏ.', 'Mức test nhỏ nhất.'),
        W('unify', '/ˈjuːnɪfaɪ/', 'v', 'thống nhất', 'thống nhất', 'Unify the error messages across the app.', 'Hãy thống nhất các thông báo lỗi trong toàn ứng dụng.', 'Test tính nhất quán.'),
        W('union', '/ˈjuːnjən/', 'n', 'sự hợp nhất', 'sự hợp nhất', 'The union of two filters shows more rows.', 'Hợp của hai bộ lọc hiện nhiều dòng hơn.', 'Test kết hợp điều kiện.')] },
      { id: 'same', name: 'Đồng nhất & phổ quát', color: 'b', words: [
        W('uniform', '/ˈjuːnɪfɔːrm/', 'adj', 'đồng nhất', 'đồng nhất', 'Use a uniform font across pages.', 'Hãy dùng phông chữ đồng nhất trên các trang.', 'Test giao diện.'),
        W('universal', '/ˌjuːnɪˈvɜːrsl/', 'adj', 'phổ quát', 'phổ quát', 'The universal link opens the app.', 'Liên kết phổ quát mở được ứng dụng.', 'Test deep link.'),
        W('universe', '/ˈjuːnɪvɜːrs/', 'n', 'vũ trụ', 'vũ trụ', 'The game is set in a vast universe.', 'Trò chơi lấy bối cảnh một vũ trụ rộng lớn.', 'Test game.'),
        W('university', '/ˌjuːnɪˈvɜːrsəti/', 'n', 'đại học', 'đại học', 'The university portal handles many users.', 'Cổng đại học phục vụ nhiều người dùng.', 'Test tải cao theo đợt.')] },
      { id: 'single', name: 'Đơn & một chiều', color: 'c', words: [
        W('unicode', '/ˈjuːnɪkoʊd/', 'n', 'bảng mã Unicode', 'Unicode', 'Test names with Unicode characters.', 'Hãy test tên có ký tự Unicode.', 'Test chữ có dấu, emoji.'),
        W('unilateral', '/ˌjuːnɪˈlætərəl/', 'adj', 'đơn phương', 'đơn phương', 'A unilateral change surprised the team.', 'Một thay đổi đơn phương làm cả nhóm bất ngờ.', 'Trao đổi trước khi đổi.'),
        W('unity', '/ˈjuːnəti/', 'n', 'sự thống nhất', 'sự thống nhất', 'Unity in the team improves quality.', 'Sự thống nhất trong nhóm nâng cao chất lượng.', 'Làm việc nhóm.'),
        W('unison', '/ˈjuːnɪsn/', 'n', 'sự đồng thanh', 'đồng thanh', 'The servers update in unison.', 'Các máy chủ cập nhật đồng loạt.', 'Test đồng bộ.')] }
    ] },
  { id: 'u44', no: 44, kind: 'Gốc từ', affix: 'aqua', meaning: 'nước', origin: 'gốc Latinh aqua',
    tip: 'aqua = nước: aquarium (bể nước), aquatic (thuộc về nước), aqueduct (dẫn nước), aquamarine (xanh màu nước biển).',
    branches: [
      { id: 'water', name: 'Nước & sinh vật', color: 'a', words: [
        W('aquarium', '/əˈkwerɪəm/', 'n', 'bể cá', 'bể cá', 'The aquarium app reminds you to feed the fish.', 'Ứng dụng bể cá nhắc bạn cho cá ăn.', 'Test lời nhắc.'),
        W('aquatic', '/əˈkwætɪk/', 'adj', 'thuộc về nước', 'dưới nước', 'Aquatic plants live in water.', 'Thực vật thuỷ sinh sống trong nước.', 'Nhớ gốc aqua.'),
        W('aqua', '/ˈækwə/', 'n', 'màu xanh nước', 'xanh nước', 'Check the aqua color on the dark theme.', 'Hãy kiểm tra màu xanh nước trên giao diện tối.', 'Test màu sắc.'),
        W('aquaculture', '/ˈækwəkʌltʃər/', 'n', 'nuôi trồng thuỷ sản', 'nuôi thuỷ sản', 'An aquaculture app tracks pond sensors.', 'Ứng dụng nuôi thuỷ sản theo dõi cảm biến ao.', 'Test thiết bị IoT.')] },
      { id: 'flow', name: 'Dẫn nước & dung dịch', color: 'b', words: [
        W('aqueduct', '/ˈækwɪdʌkt/', 'n', 'cầu dẫn nước', 'cầu dẫn nước', 'The aqueduct carries water to the city.', 'Cầu dẫn nước đưa nước vào thành phố.', 'Gốc duct là dẫn.'),
        W('aqueous', '/ˈeɪkwiəs/', 'adj', 'thuộc nước, dạng nước', 'dạng nước', 'Clean the screen with an aqueous solution.', 'Hãy lau màn hình bằng dung dịch nước.', 'Test độ bền phần cứng.'),
        W('aquifer', '/ˈækwɪfər/', 'n', 'tầng ngậm nước', 'tầng ngậm nước', 'An aquifer stores water underground.', 'Tầng ngậm nước chứa nước dưới lòng đất.', 'Từ khoa học, nhớ gốc.'),
        W('aquanaut', '/ˈækwənɔːt/', 'n', 'nhà thám hiểm dưới nước', 'dưới nước', 'An aquanaut lives underwater for weeks.', 'Một aquanaut sống dưới nước nhiều tuần.', 'Ít gặp trong công việc QA.')] },
      { id: 'drink', name: 'Nước uống & dịch vụ', color: 'c', words: [
        W('aquarius', '/əˈkweriəs/', 'n', 'cung Bảo Bình', 'Bảo Bình', 'The horoscope app shows Aquarius first.', 'Ứng dụng tử vi hiện cung Bảo Bình trước.', 'Test sắp xếp danh sách.'),
        W('aquamarine', '/ˌækwəməˈriːn/', 'n', 'màu xanh biển', 'xanh biển', 'Aquamarine is a blue green shade.', 'Aquamarine là một sắc xanh lam pha lục.', 'Test hiển thị màu.'),
        W('aquaplane', '/ˈækwəpleɪn/', 'v', 'trượt nước', 'trượt nước', 'A car can aquaplane on wet roads.', 'Xe có thể trượt nước trên đường ướt.', 'Test ứng dụng xe.'),
        W('aquatics', '/əˈkwætɪks/', 'n', 'các môn dưới nước', 'môn dưới nước', 'The sports app lists aquatics events.', 'Ứng dụng thể thao liệt kê các môn dưới nước.', 'Test lọc theo môn.')] }
    ] },
  { id: 'u58', no: 58, kind: 'Gốc từ', affix: 'manu/man', meaning: 'tay', origin: 'gốc Latinh manus',
    tip: 'manu/man = tay: manual (làm bằng tay), manufacture (làm bằng tay, nay là sản xuất), manage (điều khiển bằng tay), command (giao việc cho tay).',
    branches: [
      { id: 'hand', name: 'Làm bằng tay', color: 'a', words: [
        W('manual', '/ˈmænjuəl/', 'adj, n', 'thủ công; sách hướng dẫn', 'thủ công', 'Manual testing needs careful notes.', 'Test thủ công cần ghi chú cẩn thận.', 'Manual testing, công việc của bạn.'),
        W('manually', '/ˈmænjuəli/', 'adv', 'bằng tay', 'bằng tay', 'Run the check manually before release.', 'Hãy chạy kiểm tra bằng tay trước khi phát hành.', 'Bước kiểm tra cuối.'),
        W('manuscript', '/ˈmænjuskrɪpt/', 'n', 'bản thảo viết tay', 'bản thảo', 'Upload the manuscript as a PDF.', 'Hãy tải bản thảo lên dưới dạng PDF.', 'Test tải tệp PDF.'),
        W('manipulate', '/məˈnɪpjuleɪt/', 'v', 'thao túng, điều chỉnh', 'thao túng', 'A user may manipulate the URL.', 'Người dùng có thể sửa đường dẫn URL.', 'Test bảo mật tham số URL.')] },
      { id: 'make', name: 'Sản xuất & điều khiển', color: 'b', words: [
        W('manufacture', '/ˌmænjuˈfæktʃər/', 'v', 'sản xuất', 'sản xuất', 'The factory app tracks each manufacture batch.', 'Ứng dụng nhà máy theo dõi từng lô sản xuất.', 'Test ứng dụng công nghiệp.'),
        W('manage', '/ˈmænɪdʒ/', 'v', 'quản lý', 'quản lý', 'Manage the test data in one sheet.', 'Hãy quản lý dữ liệu test trong một bảng.', 'Tổ chức dữ liệu test.'),
        W('management', '/ˈmænɪdʒmənt/', 'n', 'sự quản lý', 'sự quản lý', 'Defect management follows a clear workflow.', 'Quản lý lỗi theo một quy trình rõ ràng.', 'Quy trình xử lý lỗi.'),
        W('manager', '/ˈmænɪdʒər/', 'n', 'người quản lý', 'quản lý', 'Ask the manager to approve the plan.', 'Hãy nhờ quản lý duyệt kế hoạch.', 'Làm việc với quản lý.')] },
      { id: 'order', name: 'Ra lệnh & giữ gìn', color: 'c', words: [
        W('command', '/kəˈmænd/', 'n, v', 'lệnh', 'lệnh', 'Run the command in the terminal.', 'Hãy chạy lệnh trong cửa sổ dòng lệnh.', 'Dùng terminal trong automation.'),
        W('demand', '/dɪˈmænd/', 'n, v', 'yêu cầu mạnh, nhu cầu', 'nhu cầu', 'High demand can crash the server.', 'Nhu cầu cao có thể làm sập máy chủ.', 'Test tải cao.'),
        W('maintain', '/meɪnˈteɪn/', 'v', 'duy trì, bảo trì', 'bảo trì', 'Maintain the test scripts every sprint.', 'Hãy bảo trì các script test mỗi sprint.', 'Bảo trì automation.'),
        W('maneuver', '/məˈnuːvər/', 'n, v', 'thao tác khéo', 'thao tác khéo', 'The game tests a tricky maneuver.', 'Trò chơi kiểm tra một thao tác khéo khó.', 'Test điều khiển game.')] }
    ] },
  { id: 'u83', no: 83, kind: 'Hậu tố', affix: '-ic/-tic', meaning: 'thuộc về, có tính chất', origin: 'gốc Hy Lạp -ikos',
    tip: '-ic/-tic tạo tính từ: logic → logical, automatic (tự động), dynamic (có động lực), basic (thuộc nền tảng).',
    branches: [
      { id: 'tech', name: 'Kỹ thuật', color: 'a', words: [
        W('automatic', '/ˌɔːtəˈmætɪk/', 'adj', 'tự động', 'tự động', 'Automatic updates install overnight.', 'Cập nhật tự động được cài vào ban đêm.', 'Test cập nhật.'),
        W('dynamic', '/daɪˈnæmɪk/', 'adj', 'động', 'động', 'A dynamic page loads data after the click.', 'Trang động tải dữ liệu sau khi bấm.', 'Test tải dữ liệu động.'),
        W('static', '/ˈstætɪk/', 'adj', 'tĩnh', 'tĩnh', 'A static page does not change.', 'Trang tĩnh không thay đổi.', 'Phân biệt tĩnh và động.'),
        W('electronic', '/ɪˌlekˈtrɑːnɪk/', 'adj', 'điện tử', 'điện tử', 'Electronic signatures need validation.', 'Chữ ký điện tử cần được xác thực.', 'Test chữ ký số.')] },
      { id: 'quality', name: 'Đánh giá & tính chất', color: 'b', words: [
        W('basic', '/ˈbeɪsɪk/', 'adj', 'cơ bản', 'cơ bản', 'Start with a basic smoke test.', 'Hãy bắt đầu với một smoke test cơ bản.', 'Test cơ bản trước.'),
        W('specific', '/spəˈsɪfɪk/', 'adj', 'cụ thể', 'cụ thể', 'Give a specific step for each bug.', 'Hãy đưa ra bước cụ thể cho mỗi lỗi.', 'Báo lỗi rõ ràng.'),
        W('realistic', '/ˌriːəˈlɪstɪk/', 'adj', 'thực tế', 'thực tế', 'Use realistic data in the test.', 'Hãy dùng dữ liệu thực tế trong bài test.', 'Dữ liệu test sát thực.'),
        W('systematic', '/ˌsɪstəˈmætɪk/', 'adj', 'có hệ thống', 'có hệ thống', 'A systematic test finds more bugs.', 'Một bài test có hệ thống tìm ra nhiều lỗi hơn.', 'Phương pháp test.')] },
      { id: 'field', name: 'Lĩnh vực & mô tả', color: 'c', words: [
        W('graphic', '/ˈɡræfɪk/', 'adj', 'thuộc đồ hoạ', 'đồ hoạ', 'The graphic card affects game speed.', 'Card đồ hoạ ảnh hưởng đến tốc độ game.', 'Test cấu hình phần cứng.'),
        W('analytic', '/ˌænəˈlɪtɪk/', 'adj', 'thuộc phân tích', 'phân tích', 'Analytic tools track user clicks.', 'Công cụ phân tích theo dõi lượt bấm của người dùng.', 'Test gửi sự kiện phân tích.'),
        W('strategic', '/strəˈtiːdʒɪk/', 'adj', 'có tính chiến lược', 'chiến lược', 'A strategic plan sets the test priority.', 'Một kế hoạch chiến lược đặt ra thứ tự ưu tiên test.', 'Chiến lược test.'),
        W('periodic', '/ˌpɪriˈɑːdɪk/', 'adj', 'định kỳ', 'định kỳ', 'Run a periodic backup every night.', 'Chạy sao lưu định kỳ mỗi đêm.', 'Test sao lưu.')] }
    ] },
  { id: 'u93', no: 93, kind: 'Hậu tố', affix: '-ous/-ious', meaning: 'đầy, có tính chất', origin: 'gốc Latinh -osus',
    tip: '-ous/-ious tạo tính từ chỉ đầy, nhiều tính chất đó: danger → dangerous (nguy hiểm), serious (nghiêm trọng), various (nhiều loại).',
    branches: [
      { id: 'risk', name: 'Rủi ro & mức độ', color: 'a', words: [
        W('dangerous', '/ˈdeɪndʒərəs/', 'adj', 'nguy hiểm', 'nguy hiểm', 'A dangerous action needs confirmation.', 'Hành động nguy hiểm cần có bước xác nhận.', 'Test xác nhận trước khi xoá.'),
        W('serious', '/ˈsɪriəs/', 'adj', 'nghiêm trọng', 'nghiêm trọng', 'Mark the crash as a serious bug.', 'Hãy đánh dấu sự cố sập là lỗi nghiêm trọng.', 'Chọn mức độ nghiêm trọng.'),
        W('obvious', '/ˈɑːbviəs/', 'adj', 'hiển nhiên', 'hiển nhiên', 'The typo is obvious on the home page.', 'Lỗi chính tả hiển nhiên ở trang chủ.', 'Soát nội dung chữ.'),
        W('suspicious', '/səˈspɪʃəs/', 'adj', 'đáng ngờ', 'đáng ngờ', 'Block suspicious login attempts.', 'Hãy chặn các lần đăng nhập đáng ngờ.', 'Test bảo mật đăng nhập.')] },
      { id: 'amount', name: 'Số lượng & đa dạng', color: 'b', words: [
        W('various', '/ˈveriəs/', 'adj', 'nhiều loại', 'nhiều loại', 'Test various screen sizes.', 'Hãy test nhiều cỡ màn hình khác nhau.', 'Test thiết bị đa dạng.'),
        W('numerous', '/ˈnuːmərəs/', 'adj', 'rất nhiều', 'rất nhiều', 'Numerous users reported the same bug.', 'Rất nhiều người dùng báo cùng một lỗi.', 'Dấu hiệu lỗi lớn.'),
        W('continuous', '/kənˈtɪnjuəs/', 'adj', 'liên tục', 'liên tục', 'Continuous testing runs on every commit.', 'Kiểm thử liên tục chạy trên mỗi lần commit.', 'CI/CD.'),
        W('enormous', '/ɪˈnɔːrməs/', 'adj', 'khổng lồ', 'khổng lồ', 'An enormous file can time out the upload.', 'Tệp khổng lồ có thể làm quá giờ khi tải lên.', 'Test tệp lớn.')] },
      { id: 'trait', name: 'Tính chất & thái độ', color: 'c', words: [
        W('anonymous', '/əˈnɑːnɪməs/', 'adj', 'ẩn danh', 'ẩn danh', 'An anonymous user cannot comment.', 'Người dùng ẩn danh không thể bình luận.', 'Test quyền khách.'),
        W('previous', '/ˈpriːviəs/', 'adj', 'trước đó', 'trước đó', 'The previous version worked fine.', 'Phiên bản trước đó chạy ổn.', 'Phát hiện hồi quy.'),
        W('curious', '/ˈkjʊriəs/', 'adj', 'tò mò', 'tò mò', 'A curious tester finds odd bugs.', 'Một tester tò mò tìm ra những lỗi lạ.', 'Tinh thần của exploratory testing.'),
        W('ambiguous', '/æmˈbɪɡjuəs/', 'adj', 'mơ hồ', 'mơ hồ', 'Ask when the requirement is ambiguous.', 'Hãy hỏi lại khi yêu cầu còn mơ hồ.', 'Làm rõ yêu cầu.')] }
    ] }
];
UNITS.push(...MORE9);
/* ===================== Đợt 10 ===================== */
const MORE10 = [
  { id: 'u1', no: 1, kind: 'Tiền tố', affix: 'a-', meaning: 'không (Hy Lạp) · đang ở (Anh cổ)', core: 'không / đang ở', origin: 'hai nguồn khác nhau: Hy Lạp a-/an- và Anh cổ a- (= on)',
    tip: 'Chữ a- giống nhau nhưng có hai nguồn gốc khác nhau. (1) Hy Lạp a-/an- = không: asymmetric là không đối xứng. (2) Anh cổ a- = on, in, tức là đang ở: asleep = on sleep (đang ngủ), alive = on life (đang sống), ahead = on head (ở phía đầu, phía trước). Trong nhóm (2), a- cộng với một danh từ hay động từ chỉ trạng thái thì thành "đang ở trạng thái đó", cộng với danh từ chỉ hình dạng hay chỗ thì thành "ở vị trí, hướng đó".',
    branches: [
      { id: 'not', name: 'a- Hy Lạp: không', color: 'a', m: 'không (Hy Lạp)', words: [
        W('asynchronous', '/eɪˈsɪŋkrənəs/', 'adj', 'không đồng bộ', 'bất đồng bộ', 'An asynchronous call does not block the page.', 'Một lời gọi bất đồng bộ không chặn trang.', 'Test chức năng tải dữ liệu nền.'),
        W('anonymous', '/əˈnɑːnɪməs/', 'adj', 'ẩn danh', 'ẩn danh', 'An anonymous user cannot post.', 'Người dùng ẩn danh không thể đăng bài.', 'Test quyền khách.'),
        W('atypical', '/eɪˈtɪpɪkl/', 'adj', 'không điển hình', 'không điển hình', 'An atypical input can expose a bug.', 'Dữ liệu vào không điển hình có thể phơi bày một lỗi.', 'Test dữ liệu bất thường.'),
        W('asymmetric', '/ˌeɪsɪˈmetrɪk/', 'adj', 'không đối xứng', 'không đối xứng', 'Asymmetric encryption uses two keys.', 'Mã hoá bất đối xứng dùng hai khoá.', 'Kiến thức bảo mật.')] },
      { id: 'state', name: 'a- Anh cổ: trạng thái', color: 'b', m: 'đang ở (Anh cổ on)', words: [
        W('alive', '/əˈlaɪv/', 'adj', 'còn sống, còn chạy', 'còn chạy', 'The server is still alive after the restart.', 'Máy chủ vẫn còn chạy sau khi khởi động lại.', 'Test heartbeat của dịch vụ.'),
        W('asleep', '/əˈsliːp/', 'adj', 'đang ngủ', 'đang ngủ', 'The app was asleep in the background.', 'Ứng dụng đã ngủ ở chế độ nền.', 'Test chế độ chạy nền.'),
        W('afloat', '/əˈfloʊt/', 'adj', 'nổi, đứng vững', 'nổi, đứng vững', 'A fallback keeps the service afloat.', 'Một phương án dự phòng giúp dịch vụ đứng vững.', 'Test dự phòng.'),
        W('ablaze', '/əˈbleɪz/', 'adj', 'bừng cháy, rực sáng', 'rực sáng', 'The screen is ablaze with red error banners.', 'Màn hình rực lên với các biểu ngữ lỗi màu đỏ.', 'Màn hình tràn lỗi: chụp ảnh lại trước khi đóng.')] },
      { id: 'dir', name: 'a- Anh cổ: vị trí', color: 'c', m: 'ở, trên (Anh cổ on)', words: [
        W('ahead', '/əˈhed/', 'adv', 'phía trước', 'phía trước', 'Plan the test ahead of the release.', 'Hãy lên kế hoạch test trước đợt phát hành.', 'Lập kế hoạch sớm.'),
        W('abroad', '/əˈbrɔːd/', 'adv', 'ở nước ngoài', 'nước ngoài', 'Test the app from abroad with a VPN.', 'Hãy test ứng dụng từ nước ngoài bằng VPN.', 'Test theo vùng.'),
        W('across', '/əˈkrɔːs/', 'prep', 'xuyên qua', 'xuyên qua', 'Test across browsers and devices.', 'Hãy test trên nhiều trình duyệt và thiết bị.', 'Cross-browser testing.'),
        W('around', '/əˈraʊnd/', 'prep', 'xung quanh', 'xung quanh', 'The text should wrap around the image.', 'Văn bản phải bao quanh hình ảnh.', 'Test bố cục khi chữ bao quanh ảnh.')] }
    ] },
  { id: 'u16', no: 16, kind: 'Tiền tố', affix: 'fore-', meaning: 'trước, phía trước', origin: 'tiếng Anh cổ fore',
    tip: 'fore- = trước: cast → forecast (dự báo), see → foresee (thấy trước), ground → foreground (tiền cảnh), word → foreword (lời nói đầu).',
    branches: [
      { id: 'plan', name: 'Dự báo & dự kiến', color: 'a', words: [
        W('forecast', '/ˈfɔːrkæst/', 'n, v', 'dự báo', 'dự báo', 'The traffic forecast guides the load test.', 'Dự báo lưu lượng định hướng cho bài test tải.', 'Lập kịch bản load test.'),
        W('foresee', '/fɔːrˈsiː/', 'v', 'thấy trước', 'thấy trước', 'We cannot foresee every user action.', 'Chúng ta không thể thấy trước mọi hành động của người dùng.', 'Giới hạn của test.'),
        W('foretell', '/fɔːrˈtel/', 'v', 'tiên đoán', 'tiên đoán', 'No tool can foretell every bug.', 'Không công cụ nào tiên đoán được mọi lỗi.', 'Không có test hoàn hảo.'),
        W('forewarn', '/fɔːrˈwɔːrn/', 'v', 'cảnh báo trước', 'cảnh báo trước', 'Forewarn users about the maintenance.', 'Hãy cảnh báo trước cho người dùng về việc bảo trì.', 'Test thông báo bảo trì.')] },
      { id: 'front', name: 'Phía trước', color: 'b', words: [
        W('foreground', '/ˈfɔːrɡraʊnd/', 'n', 'tiền cảnh', 'tiền cảnh', 'The app runs in the foreground.', 'Ứng dụng đang chạy ở tiền cảnh.', 'Test chuyển nền và tiền cảnh.'),
        W('forefront', '/ˈfɔːrfrʌnt/', 'n', 'hàng đầu', 'hàng đầu', 'Security is at the forefront of this release.', 'Bảo mật là ưu tiên hàng đầu của đợt phát hành này.', 'Ưu tiên test.'),
        W('forehead', '/ˈfɔːrhed/', 'n', 'trán', 'trán', 'Face unlock needs the forehead in view.', 'Mở khoá khuôn mặt cần thấy cả trán.', 'Test nhận diện khuôn mặt.'),
        W('forearm', '/ˈfɔːrɑːrm/', 'n', 'cẳng tay', 'cẳng tay', 'The watch sits on the forearm.', 'Đồng hồ nằm trên cẳng tay.', 'Test thiết bị đeo.')] },
      { id: 'before', name: 'Trước & mở đầu', color: 'c', words: [
        W('foreword', '/ˈfɔːrwɜːrd/', 'n', 'lời nói đầu', 'lời nói đầu', 'The foreword explains how to use the guide.', 'Lời nói đầu giải thích cách dùng cuốn hướng dẫn.', 'Đọc tài liệu.'),
        W('forefather', '/ˈfɔːrfɑːðər/', 'n', 'tổ tiên', 'tổ tiên', 'He studies the forefathers of testing.', 'Anh ấy tìm hiểu những người đặt nền móng cho kiểm thử.', 'Lịch sử ngành.'),
        W('foresight', '/ˈfɔːrsaɪt/', 'n', 'sự nhìn xa', 'nhìn xa', 'Good foresight prevents late bugs.', 'Biết nhìn xa giúp tránh lỗi muộn.', 'Shift-left testing.'),
        W('forerunner', '/ˈfɔːrrʌnər/', 'n', 'tiền thân', 'tiền thân', 'This tool was the forerunner of Selenium.', 'Công cụ này là tiền thân của Selenium.', 'Lịch sử công cụ.')] }
    ] },
  { id: 'u18', no: 18, kind: 'Tiền tố', affix: 'im-/in- (2)', meaning: 'không, phủ định', origin: 'gốc Latinh in-',
    tip: 'im-/in- (nghĩa không): possible → impossible, correct → incorrect, valid → invalid, active → inactive. Nghĩa vào trong ở unit 17.',
    branches: [
      { id: 'invalid', name: 'Không hợp lệ', color: 'a', words: [
        W('invalid', '/ɪnˈvælɪd/', 'adj', 'không hợp lệ', 'không hợp lệ', 'The form shows invalid email format.', 'Biểu mẫu báo định dạng email không hợp lệ.', 'Test dữ liệu không hợp lệ.'),
        W('incorrect', '/ˌɪnkəˈrekt/', 'adj', 'không đúng', 'không đúng', 'The total is incorrect after the discount.', 'Tổng tiền không đúng sau khi giảm giá.', 'Lỗi tính toán.'),
        W('incomplete', '/ˌɪnkəmˈpliːt/', 'adj', 'chưa hoàn chỉnh', 'chưa hoàn chỉnh', 'An incomplete form cannot be saved.', 'Biểu mẫu chưa hoàn chỉnh không lưu được.', 'Test các trường bắt buộc.'),
        W('inconsistent', '/ˌɪnkənˈsɪstənt/', 'adj', 'không nhất quán', 'không nhất quán', 'Inconsistent labels confuse users.', 'Nhãn không nhất quán làm người dùng rối.', 'Test tính nhất quán.')] },
      { id: 'cant', name: 'Không thể & ngừng', color: 'b', words: [
        W('impossible', '/ɪmˈpɑːsəbl/', 'adj', 'không thể', 'không thể', 'It is impossible to log in with a blank password.', 'Không thể đăng nhập với mật khẩu để trống.', 'Test giá trị rỗng.'),
        W('inactive', '/ɪnˈæktɪv/', 'adj', 'không hoạt động', 'không hoạt động', 'An inactive account must be locked.', 'Tài khoản không hoạt động phải bị khoá.', 'Test trạng thái tài khoản.'),
        W('inaccessible', '/ˌɪnækˈsesəbl/', 'adj', 'không thể truy cập', 'không truy cập được', 'The page is inaccessible without a login.', 'Trang không truy cập được nếu chưa đăng nhập.', 'Test chuyển hướng đăng nhập.'),
        W('incompatible', '/ˌɪnkəmˈpætəbl/', 'adj', 'không tương thích', 'xung đột', 'The plugin is incompatible with this version.', 'Tiện ích không tương thích với phiên bản này.', 'Test tương thích.')] },
      { id: 'weak', name: 'Thiếu & chưa đủ', color: 'c', words: [
        W('imperfect', '/ɪmˈpɜːrfɪkt/', 'adj', 'chưa hoàn hảo', 'chưa hoàn hảo', 'No software is perfect, only imperfect.', 'Không phần mềm nào hoàn hảo, chỉ có chưa hoàn hảo.', 'Chấp nhận rủi ro còn lại.'),
        W('impatient', '/ɪmˈpeɪʃnt/', 'adj', 'thiếu kiên nhẫn', 'thiếu kiên nhẫn', 'Impatient users tap the button twice.', 'Người dùng thiếu kiên nhẫn bấm nút hai lần.', 'Test bấm nhanh liên tiếp.'),
        W('insecure', '/ˌɪnsɪˈkjʊr/', 'adj', 'không an toàn', 'không an toàn', 'An insecure connection shows a warning.', 'Kết nối không an toàn hiện một cảnh báo.', 'Test HTTP và HTTPS.'),
        W('independent', '/ˌɪndɪˈpendənt/', 'adj', 'độc lập', 'độc lập', 'Each test must be independent.', 'Mỗi bài test phải độc lập.', 'Nguyên tắc viết test tốt.')] }
    ] },
  { id: 'u26', no: 26, kind: 'Tiền tố', affix: 'ob-', forms: ['ob','oc','of','op'], meaning: 'chống lại, hướng tới', origin: 'gốc Latinh ob',
    tip: 'ob- = hướng tới hoặc chống lại: object (vật bị nhắm tới, hoặc phản đối), observe (nhìn tới), obstacle (đứng chắn trước).',
    branches: [
      { id: 'look', name: 'Quan sát & thu nhận', color: 'a', words: [
        W('observe', '/əbˈzɜːrv/', 'v', 'quan sát', 'quan sát', 'Observe the behavior under a slow network.', 'Hãy quan sát hành vi khi mạng chậm.', 'Quan sát kỹ khi test.'),
        W('observation', '/ˌɑːbzərˈveɪʃn/', 'n', 'sự quan sát', 'sự quan sát', 'Write each observation in the test log.', 'Hãy ghi từng quan sát vào nhật ký test.', 'Ghi chú test thăm dò.'),
        W('obtain', '/əbˈteɪn/', 'v', 'đạt được', 'đạt được', 'Obtain approval before the release.', 'Hãy xin được phê duyệt trước khi phát hành.', 'Quy trình phát hành.'),
        W('obvious', '/ˈɑːbviəs/', 'adj', 'hiển nhiên', 'hiển nhiên', 'The bug is obvious on mobile.', 'Lỗi hiển nhiên trên di động.', 'Lỗi dễ thấy.')] },
      { id: 'block', name: 'Cản trở & phản đối', color: 'b', words: [
        W('obstacle', '/ˈɑːbstəkl/', 'n', 'chướng ngại', 'chướng ngại', 'Missing test data is an obstacle.', 'Thiếu dữ liệu test là một chướng ngại.', 'Báo blocker trong Scrum.'),
        W('obstruct', '/əbˈstrʌkt/', 'v', 'cản trở', 'cản trở', 'A banner can obstruct the Save button.', 'Một biểu ngữ có thể che mất nút Lưu.', 'Lỗi giao diện che nút.'),
        W('object', '/əbˈdʒekt/', 'v', 'phản đối', 'phản đối', 'Developers may object to a bug report.', 'Lập trình viên có thể phản đối một báo cáo lỗi.', 'Giao tiếp thuyết phục.'),
        W('objection', '/əbˈdʒekʃn/', 'n', 'sự phản đối', 'sự phản đối', 'Raise any objection before the release.', 'Hãy nêu mọi ý kiến phản đối trước khi phát hành.', 'Họp quyết định phát hành.')] },
      { id: 'thing', name: 'Mục tiêu & dịp', color: 'c', words: [
        W('obsolete', '/ˌɑːbsəˈliːt/', 'adj', 'lỗi thời', 'lỗi thời', 'Remove obsolete test cases from the suite.', 'Hãy gỡ các test case lỗi thời khỏi bộ test.', 'Dọn dẹp bộ test.'),
        W('objective', '/əbˈdʒektɪv/', 'n', 'mục tiêu', 'mục tiêu', 'State the objective of the test.', 'Hãy nêu mục tiêu của bài test.', 'Mục tiêu test.'),
        W('obligation', '/ˌɑːblɪˈɡeɪʃn/', 'n', 'nghĩa vụ', 'nghĩa vụ', 'There is a legal obligation to protect data.', 'Có nghĩa vụ pháp lý phải bảo vệ dữ liệu.', 'Test tuân thủ pháp luật.'),
        W('occasion', '/əˈkeɪʒn/', 'n', 'dịp', 'dịp', 'The bug appears only on rare occasions.', 'Lỗi chỉ xuất hiện trong những dịp hiếm.', 'Lỗi xảy ra ngẫu nhiên.')] }
    ] },
  { id: 'u29', no: 29, kind: 'Tiền tố', affix: 'per-', meaning: 'xuyên qua, hoàn toàn', origin: 'gốc Latinh per',
    tip: 'per- = xuyên qua hoặc hoàn toàn: form → perform (làm cho trọn), manent → permanent (ở lại suốt), mit → permit (cho đi qua).',
    branches: [
      { id: 'do', name: 'Thực hiện & hiệu năng', color: 'a', words: [
        W('perform', '/pərˈfɔːrm/', 'v', 'thực hiện', 'thực hiện', 'Perform the same steps on both devices.', 'Hãy thực hiện các bước giống nhau trên cả hai thiết bị.', 'Test lặp lại.'),
        W('performance', '/pərˈfɔːrməns/', 'n', 'hiệu năng', 'hiệu năng', 'Performance drops with many users.', 'Hiệu năng giảm khi có nhiều người dùng.', 'Performance testing.'),
        W('persist', '/pərˈsɪst/', 'v', 'tồn tại lâu', 'lưu bền', 'The setting should persist after a restart.', 'Cài đặt phải được giữ lại sau khi khởi động lại.', 'Test lưu cài đặt.'),
        W('persistent', '/pərˈsɪstənt/', 'adj', 'dai dẳng', 'dai dẳng', 'A persistent error keeps coming back.', 'Một lỗi dai dẳng cứ quay lại.', 'Lỗi lặp lại nhiều lần.')] },
      { id: 'through', name: 'Xuyên suốt & lâu dài', color: 'b', words: [
        W('permanent', '/ˈpɜːrmənənt/', 'adj', 'vĩnh viễn', 'vĩnh viễn', 'A permanent delete cannot be undone.', 'Xoá vĩnh viễn không thể hoàn tác.', 'Test cảnh báo trước khi xoá.'),
        W('permit', '/pərˈmɪt/', 'v', 'cho phép', 'cho phép', 'Permit the app to use the camera.', 'Hãy cho phép ứng dụng dùng camera.', 'Test quyền truy cập.'),
        W('permission', '/pərˈmɪʃn/', 'n', 'quyền', 'quyền', 'The permission prompt appears twice.', 'Hộp xin quyền xuất hiện hai lần.', 'Test hộp xin quyền.'),
        W('persuade', '/pərˈsweɪd/', 'v', 'thuyết phục', 'thuyết phục', 'Persuade the team with data, not opinions.', 'Hãy thuyết phục nhóm bằng số liệu, không phải ý kiến.', 'Giao tiếp khi báo lỗi.')] },
      { id: 'sense', name: 'Nhận thức & thông qua', color: 'c', words: [
        W('perceive', '/pərˈsiːv/', 'v', 'nhận thấy', 'nhận thấy', 'Users perceive a delay of one second.', 'Người dùng nhận thấy độ trễ một giây.', 'Hiệu năng cảm nhận.'),
        W('perception', '/pərˈsepʃn/', 'n', 'nhận thức', 'nhận thức', 'Speed perception matters as much as speed.', 'Cảm nhận về tốc độ quan trọng không kém tốc độ thật.', 'Trải nghiệm người dùng.'),
        W('percent', '/pərˈsent/', 'n', 'phần trăm', 'phần trăm', 'Ninety percent of tests passed.', 'Chín mươi phần trăm số test đạt.', 'Báo cáo kết quả.'),
        W('perhaps', '/pərˈhæps/', 'adv', 'có lẽ', 'có lẽ', 'Perhaps the cache causes the bug.', 'Có lẽ bộ nhớ đệm gây ra lỗi.', 'Nêu giả thuyết.')] }
    ] },
  { id: 'u75', no: 75, kind: 'Hậu tố', affix: '-ance/-ence', meaning: 'trạng thái, hành động', origin: 'gốc Latinh -antia, -entia',
    tip: '-ance/-ence tạo danh từ chỉ trạng thái hay hành động: perform → performance, differ → difference, depend → dependence.',
    branches: [
      { id: 'run', name: 'Hoạt động & hiệu quả', color: 'a', words: [
        W('performance', '/pərˈfɔːrməns/', 'n', 'hiệu năng', 'hiệu năng', 'Test the performance with 500 users.', 'Hãy test hiệu năng với 500 người dùng.', 'Test tải.'),
        W('maintenance', '/ˈmeɪntənəns/', 'n', 'bảo trì', 'bảo trì', 'The maintenance page shows a clear message.', 'Trang bảo trì hiện thông báo rõ ràng.', 'Test trang bảo trì.'),
        W('importance', '/ɪmˈpɔːrtns/', 'n', 'tầm quan trọng', 'tầm quan trọng', 'Rank bugs by importance.', 'Hãy xếp hạng lỗi theo tầm quan trọng.', 'Ưu tiên lỗi.'),
        W('assurance', '/əˈʃʊrəns/', 'n', 'sự bảo đảm', 'sự bảo đảm', 'Quality assurance covers the whole process.', 'Đảm bảo chất lượng bao quát toàn bộ quy trình.', 'Ý nghĩa của QA.')] },
      { id: 'rel', name: 'Quan hệ & phụ thuộc', color: 'b', words: [
        W('dependence', '/dɪˈpendəns/', 'n', 'sự phụ thuộc', 'sự phụ thuộc', 'Reduce dependence on external services.', 'Hãy giảm sự phụ thuộc vào dịch vụ bên ngoài.', 'Test khi dịch vụ ngoài sập.'),
        W('difference', '/ˈdɪfrəns/', 'n', 'sự khác biệt', 'sự khác biệt', 'Note the difference between the two builds.', 'Hãy ghi lại sự khác biệt giữa hai bản build.', 'So sánh bản build.'),
        W('presence', '/ˈprezns/', 'n', 'sự có mặt', 'sự có mặt', 'Show the presence status of each user.', 'Hãy hiện trạng thái có mặt của từng người dùng.', 'Test trạng thái trực tuyến.'),
        W('absence', '/ˈæbsəns/', 'n', 'sự vắng mặt', 'sự vắng mặt', 'The absence of a label confuses users.', 'Thiếu nhãn làm người dùng rối.', 'Test nhãn trường nhập.')] },
      { id: 'abstract', name: 'Sự việc & nhận thức', color: 'c', words: [
        W('evidence', '/ˈevɪdəns/', 'n', 'bằng chứng', 'bằng chứng', 'Add evidence to the bug report.', 'Hãy thêm bằng chứng vào báo cáo lỗi.', 'Ảnh chụp, log, video.'),
        W('experience', '/ɪkˈspɪriəns/', 'n', 'trải nghiệm, kinh nghiệm', 'trải nghiệm', 'A good user experience needs fast pages.', 'Trải nghiệm người dùng tốt cần trang nhanh.', 'UX testing.'),
        W('confidence', '/ˈkɑːnfɪdəns/', 'n', 'sự tự tin', 'sự tự tin', 'Regression tests give the team confidence.', 'Test hồi quy mang lại sự tự tin cho nhóm.', 'Giá trị của test.'),
        W('violence', '/ˈvaɪələns/', 'n', 'bạo lực', 'bạo lực', 'Filter violence in the kids mode.', 'Hãy lọc nội dung bạo lực ở chế độ trẻ em.', 'Test kiểm duyệt nội dung.')] }
    ] },
  { id: 'u85', no: 85, kind: 'Hậu tố', affix: '-ise/-ize', meaning: 'làm cho, biến thành', origin: 'gốc Hy Lạp -izein',
    tip: '-ise/-ize tạo động từ làm cho, biến thành: optimize (tối ưu), customize (tuỳ chỉnh), standardize (chuẩn hoá), organize (sắp xếp).',
    branches: [
      { id: 'improve', name: 'Cải thiện', color: 'a', words: [
        W('optimize', '/ˈɑːptɪmaɪz/', 'v', 'tối ưu hoá', 'tối ưu hoá', 'Optimize the images to load faster.', 'Hãy tối ưu hoá ảnh để tải nhanh hơn.', 'Test hiệu năng.'),
        W('prioritize', '/praɪˈɔːrətaɪz/', 'v', 'ưu tiên', 'ưu tiên', 'Prioritize the critical bugs first.', 'Hãy ưu tiên các lỗi nghiêm trọng trước.', 'Xếp thứ tự xử lý lỗi.'),
        W('maximize', '/ˈmæksɪmaɪz/', 'v', 'tối đa hoá', 'tối đa hoá', 'Maximize the window and check the layout.', 'Hãy phóng to cửa sổ rồi kiểm tra bố cục.', 'Test thay đổi kích thước.'),
        W('minimize', '/ˈmɪnɪmaɪz/', 'v', 'thu nhỏ, giảm tối thiểu', 'thu nhỏ', 'Minimize the app and return later.', 'Hãy thu nhỏ ứng dụng rồi quay lại sau.', 'Test chạy nền.')] },
      { id: 'setup', name: 'Chuẩn hoá & tổ chức', color: 'b', words: [
        W('standardize', '/ˈstændərdaɪz/', 'v', 'chuẩn hoá', 'chuẩn hoá', 'Standardize the bug report template.', 'Hãy chuẩn hoá mẫu báo cáo lỗi.', 'Mẫu báo cáo.'),
        W('organize', '/ˈɔːrɡənaɪz/', 'v', 'sắp xếp', 'sắp xếp', 'Organize the test cases by feature.', 'Hãy sắp xếp các test case theo tính năng.', 'Tổ chức test case.'),
        W('synchronize', '/ˈsɪŋkrənaɪz/', 'v', 'đồng bộ hoá', 'đồng bộ hoá', 'Synchronize the data between devices.', 'Hãy đồng bộ dữ liệu giữa các thiết bị.', 'Test đồng bộ.'),
        W('normalize', '/ˈnɔːrməlaɪz/', 'v', 'chuẩn hoá về bình thường', 'chuẩn hoá', 'Normalize the text before comparing.', 'Hãy chuẩn hoá văn bản trước khi so sánh.', 'Test so khớp chữ.')] },
      { id: 'change', name: 'Biến đổi & nhận ra', color: 'c', words: [
        W('customize', '/ˈkʌstəmaɪz/', 'v', 'tuỳ chỉnh', 'tuỳ chỉnh', 'Users customize the dashboard.', 'Người dùng tuỳ chỉnh bảng điều khiển.', 'Test lưu tuỳ chỉnh.'),
        W('visualize', '/ˈvɪʒuəlaɪz/', 'v', 'trực quan hoá', 'trực quan hoá', 'Visualize the results in a chart.', 'Hãy trực quan hoá kết quả bằng biểu đồ.', 'Báo cáo bằng biểu đồ.'),
        W('realize', '/ˈriːəlaɪz/', 'v', 'nhận ra', 'nhận ra', 'We realized the bug was in the cache.', 'Chúng tôi nhận ra lỗi nằm ở bộ nhớ đệm.', 'Báo cáo nguyên nhân.'),
        W('utilize', '/ˈjuːtəlaɪz/', 'v', 'tận dụng', 'tận dụng', 'Utilize the existing test data.', 'Hãy tận dụng dữ liệu test sẵn có.', 'Tái sử dụng dữ liệu.')] }
    ] },
  { id: 'u86', no: 86, kind: 'Hậu tố', affix: '-ism', meaning: 'hệ thống, quan điểm', origin: 'gốc Hy Lạp -ismos',
    tip: '-ism tạo danh từ chỉ hệ thống, quan điểm hoặc hiện tượng: professional → professionalism, mechanism (cơ chế), criticism (sự phê bình).',
    branches: [
      { id: 'sys', name: 'Hệ thống & hành vi', color: 'a', words: [
        W('mechanism', '/ˈmekənɪzəm/', 'n', 'cơ chế', 'cơ chế', 'The retry mechanism has a bug.', 'Cơ chế thử lại có một lỗi.', 'Test thử lại.'),
        W('organism', '/ˈɔːrɡənɪzəm/', 'n', 'sinh vật', 'sinh vật', 'A living organism needs water.', 'Một sinh vật sống cần có nước.', 'Từ khoa học.'),
        W('minimalism', '/ˈmɪnɪməlɪzəm/', 'n', 'chủ nghĩa tối giản', 'tối giản', 'Minimalism in design puts less on the screen.', 'Thiết kế tối giản đặt ít thứ hơn trên màn hình.', 'Test giao diện tối giản có đủ dấu hiệu dẫn đường không.'),
        W('vandalism', '/ˈvændəlɪzəm/', 'n', 'hành vi phá hoại', 'phá hoại', 'Vandalism on a wiki page needs a quick rollback.', 'Việc phá hoại trang wiki cần khôi phục nhanh.', 'Test khôi phục phiên bản cũ.')] },
      { id: 'view', name: 'Quan điểm & thái độ', color: 'b', words: [
        W('pragmatism', '/ˈpræɡmətɪzəm/', 'n', 'tính thực dụng', 'thực dụng', 'Pragmatism helps you pick which bugs to fix first.', 'Tính thực dụng giúp bạn chọn lỗi nào cần sửa trước.', 'Ưu tiên lỗi theo giá trị.'),
        W('criticism', '/ˈkrɪtɪsɪzəm/', 'n', 'sự phê bình', 'sự phê bình', 'Take criticism of your test cases calmly.', 'Hãy đón nhận phê bình về test case một cách bình tĩnh.', 'Peer review.'),
        W('optimism', '/ˈɑːptɪmɪzəm/', 'n', 'sự lạc quan', 'lạc quan', 'Optimism is good, but run the test anyway.', 'Lạc quan là tốt, nhưng vẫn phải chạy test.', 'Không được chủ quan.'),
        W('skepticism', '/ˈskeptɪsɪzəm/', 'n', 'sự hoài nghi', 'hoài nghi', 'Healthy skepticism helps a tester.', 'Sự hoài nghi lành mạnh giúp ích cho tester.', 'Tư duy của người test.')] },
      { id: 'field', name: 'Lĩnh vực & phong trào', color: 'c', words: [
        W('tourism', '/ˈtʊrɪzəm/', 'n', 'ngành du lịch', 'du lịch', 'The tourism app shows prices by season.', 'Ứng dụng du lịch hiện giá theo mùa.', 'Test ứng dụng đặt tour.'),
        W('journalism', '/ˈdʒɜːrnəlɪzəm/', 'n', 'nghề báo', 'nghề báo', 'The news app serves journalism content.', 'Ứng dụng tin tức phục vụ nội dung báo chí.', 'Test ứng dụng tin tức.'),
        W('capitalism', '/ˈkæpɪtəlɪzəm/', 'n', 'chủ nghĩa tư bản', 'chủ nghĩa tư bản', 'The history app explains capitalism.', 'Ứng dụng lịch sử giải thích chủ nghĩa tư bản.', 'Từ trong tài liệu học.'),
        W('realism', '/ˈriːəlɪzəm/', 'n', 'chủ nghĩa hiện thực', 'hiện thực', 'Realism in test data finds more bugs.', 'Dữ liệu test sát thực tế tìm ra nhiều lỗi hơn.', 'Dữ liệu sát thực.')] }
    ] }
];
UNITS.push(...MORE10);
/* ===================== Đợt 11 ===================== */
const MORE11 = [
  { id: 'u6', no: 6, kind: 'Tiền tố', affix: 'bio-', meaning: 'sự sống', origin: 'gốc Hy Lạp bios',
    tip: 'bio- = sự sống: biography (ghi lại cuộc đời), biology (khoa học về sự sống), biometric (đo đặc điểm cơ thể sống).',
    branches: [
      { id: 'body', name: 'Cơ thể & nhận diện', color: 'a', words: [
        W('biometric', '/ˌbaɪoʊˈmetrɪk/', 'adj', 'sinh trắc học', 'sinh trắc học', 'Biometric login uses a fingerprint.', 'Đăng nhập sinh trắc học dùng vân tay.', 'Test vân tay và khuôn mặt.'),
        W('biology', '/baɪˈɑːlədʒi/', 'n', 'sinh học', 'sinh học', 'The biology app shows the cell structure.', 'Ứng dụng sinh học hiện cấu trúc tế bào.', 'Test ứng dụng giáo dục.'),
        W('biodata', '/ˈbaɪoʊdeɪtə/', 'n', 'lý lịch cá nhân', 'lý lịch', 'The biodata form asks for age and address.', 'Biểu mẫu lý lịch hỏi tuổi và địa chỉ.', 'Test biểu mẫu cá nhân.'),
        W('biorhythm', '/ˈbaɪoʊrɪðəm/', 'n', 'nhịp sinh học', 'nhịp sinh học', 'The sleep app tracks your biorhythm.', 'Ứng dụng giấc ngủ theo dõi nhịp sinh học của bạn.', 'Test ứng dụng sức khoẻ.')] },
      { id: 'life', name: 'Đời sống & sự sống', color: 'b', words: [
        W('biography', '/baɪˈɑːɡrəfi/', 'n', 'tiểu sử', 'tiểu sử', 'The biography field accepts 500 characters.', 'Trường tiểu sử nhận tối đa 500 ký tự.', 'Test giới hạn độ dài.'),
        W('biosphere', '/ˈbaɪoʊsfɪr/', 'n', 'sinh quyển', 'sinh quyển', 'The biosphere holds all living things.', 'Sinh quyển chứa mọi sinh vật sống.', 'Gốc bio là sự sống.'),
        W('biodiversity', '/ˌbaɪoʊdaɪˈvɜːrsəti/', 'n', 'đa dạng sinh học', 'đa dạng sinh học', 'The app maps local biodiversity.', 'Ứng dụng lập bản đồ đa dạng sinh học địa phương.', 'Test ứng dụng bản đồ.'),
        W('biochemistry', '/ˌbaɪoʊˈkemɪstri/', 'n', 'hoá sinh', 'hoá sinh', 'The lab app stores biochemistry results.', 'Ứng dụng phòng thí nghiệm lưu kết quả hoá sinh.', 'Test lưu kết quả xét nghiệm.')] },
      { id: 'tech', name: 'Công nghệ sinh học', color: 'c', words: [
        W('biotech', '/ˈbaɪoʊtek/', 'n', 'công nghệ sinh học', 'công nghệ sinh', 'A biotech lab uses strict data rules.', 'Phòng thí nghiệm công nghệ sinh học có quy tắc dữ liệu nghiêm ngặt.', 'Test hệ thống phòng thí nghiệm.'),
        W('biodegradable', '/ˌbaɪoʊdɪˈɡreɪdəbl/', 'adj', 'phân huỷ sinh học', 'phân huỷ được', 'Choose a biodegradable package.', 'Hãy chọn bao bì phân huỷ sinh học.', 'Test ứng dụng giao hàng xanh.'),
        W('biofuel', '/ˈbaɪoʊfjuːəl/', 'n', 'nhiên liệu sinh học', 'nhiên liệu sinh', 'The vehicle app supports biofuel prices.', 'Ứng dụng xe hỗ trợ giá nhiên liệu sinh học.', 'Test loại nhiên liệu.'),
        W('antibiotic', '/ˌæntibaɪˈɑːtɪk/', 'n', 'thuốc kháng sinh', 'kháng sinh', 'The reminder app tracks antibiotic doses.', 'Ứng dụng nhắc theo dõi liều kháng sinh.', 'Test nhắc theo giờ.')] }
    ] },
  { id: 'u14', no: 14, kind: 'Tiền tố', affix: 'em-/en-', meaning: 'làm cho, đặt vào', origin: 'gốc Latinh in-, en-',
    tip: 'em-/en- = làm cho, đặt vào: able → enable (làm cho có thể), code → encode (đặt vào mã), power → empower (trao quyền).',
    branches: [
      { id: 'make', name: 'Bật & làm cho', color: 'a', words: [
        W('enable', '/ɪˈneɪbl/', 'v', 'bật, cho phép', 'bật', 'Enable the setting and restart the app.', 'Hãy bật cài đặt rồi khởi động lại ứng dụng.', 'Test bật tắt tính năng.'),
        W('enhance', '/ɪnˈhæns/', 'v', 'nâng cao', 'nâng cao', 'Enhance the search with filters.', 'Hãy nâng cao tìm kiếm bằng bộ lọc.', 'Test tính năng mới.'),
        W('ensure', '/ɪnˈʃʊr/', 'v', 'bảo đảm', 'bảo đảm', 'Ensure the data is saved before exit.', 'Hãy bảo đảm dữ liệu được lưu trước khi thoát.', 'Mục tiêu khi test.'),
        W('enlarge', '/ɪnˈlɑːrdʒ/', 'v', 'phóng to', 'phóng to', 'Enlarge the picture with two fingers.', 'Hãy phóng to ảnh bằng hai ngón tay.', 'Test cử chỉ phóng to.')] },
      { id: 'in', name: 'Đặt vào & bọc lại', color: 'b', words: [
        W('encode', '/ɪnˈkoʊd/', 'v', 'mã hoá', 'mã hoá', 'Encode the URL before sending it.', 'Hãy mã hoá URL trước khi gửi.', 'Test ký tự đặc biệt trên URL.'),
        W('encrypt', '/ɪnˈkrɪpt/', 'v', 'mã hoá bảo mật', 'mã hoá bảo mật', 'Encrypt the password in the database.', 'Hãy mã hoá mật khẩu trong cơ sở dữ liệu.', 'Test bảo mật.'),
        W('enclose', '/ɪnˈkloʊz/', 'v', 'bao quanh', 'bao quanh', 'Enclose the text in quotes.', 'Hãy đặt văn bản trong dấu ngoặc kép.', 'Test ký tự đặc biệt.'),
        W('embed', '/ɪmˈbed/', 'v', 'nhúng vào', 'nhúng vào', 'Embed the video in the page.', 'Hãy nhúng video vào trang.', 'Test video nhúng.')] },
      { id: 'power', name: 'Trao quyền & tham gia', color: 'c', words: [
        W('empower', '/ɪmˈpaʊər/', 'v', 'trao quyền', 'trao quyền', 'Empower users to reset their own password.', 'Hãy cho người dùng tự đặt lại mật khẩu.', 'Test luồng quên mật khẩu.'),
        W('encourage', '/ɪnˈkɜːrɪdʒ/', 'v', 'khuyến khích', 'khuyến khích', 'Encourage users to turn on two-step login.', 'Hãy khuyến khích người dùng bật đăng nhập hai bước.', 'Test lời nhắc bảo mật.'),
        W('engage', '/ɪnˈɡeɪdʒ/', 'v', 'thu hút', 'thu hút', 'A clear design engages users.', 'Thiết kế rõ ràng thu hút người dùng.', 'Trải nghiệm người dùng.'),
        W('enroll', '/ɪnˈroʊl/', 'v', 'ghi danh', 'ghi danh', 'Test enroll with a full class.', 'Hãy test ghi danh khi lớp đã đầy.', 'Test điều kiện biên.')] }
    ] },
  { id: 'u22', no: 22, kind: 'Tiền tố', affix: 'mid-', meaning: 'giữa', origin: 'tiếng Anh cổ mid',
    tip: 'mid- = giữa: night → midnight (nửa đêm), way → midway (giữa đường), point → midpoint (điểm giữa).',
    branches: [
      { id: 'time', name: 'Giữa thời gian', color: 'a', words: [
        W('midnight', '/ˈmɪdnaɪt/', 'n', 'nửa đêm', 'nửa đêm', 'The report runs at midnight.', 'Báo cáo chạy vào nửa đêm.', 'Test tác vụ định kỳ qua đêm.'),
        W('midday', '/ˌmɪdˈdeɪ/', 'n', 'giữa trưa', 'giữa trưa', 'Traffic peaks at midday.', 'Lưu lượng đạt đỉnh vào giữa trưa.', 'Test tải theo giờ.'),
        W('midterm', '/ˈmɪdtɜːrm/', 'adj, n', 'giữa kỳ', 'giữa kỳ', 'The midterm exam opens on Monday.', 'Kỳ thi giữa kỳ mở vào thứ Hai.', 'Test hẹn giờ mở bài thi.'),
        W('midsummer', '/ˌmɪdˈsʌmər/', 'n', 'giữa mùa hè', 'giữa mùa hè', 'The midsummer sale breaks the cart.', 'Đợt giảm giá giữa hè làm giỏ hàng bị lỗi.', 'Test tải cao khi khuyến mãi.')] },
      { id: 'place', name: 'Giữa vị trí', color: 'b', words: [
        W('midpoint', '/ˈmɪdpɔɪnt/', 'n', 'điểm giữa', 'điểm giữa', 'Check the midpoint of the slider.', 'Hãy kiểm tra điểm giữa của thanh trượt.', 'Test giá trị giữa.'),
        W('midway', '/ˌmɪdˈweɪ/', 'adv', 'ở giữa đường', 'giữa chừng', 'The upload stops midway.', 'Việc tải lên dừng giữa chừng.', 'Test ngắt kết nối giữa chừng.'),
        W('midfield', '/ˈmɪdfiːld/', 'n', 'khu vực giữa sân', 'giữa sân', 'The sports app tracks midfield players.', 'Ứng dụng thể thao theo dõi các cầu thủ giữa sân.', 'Test ứng dụng thể thao.'),
        W('midrange', '/ˈmɪdreɪndʒ/', 'adj', 'tầm trung', 'tầm trung', 'Test on a midrange phone, not only a flagship.', 'Hãy test trên điện thoại tầm trung, không chỉ máy cao cấp.', 'Chọn thiết bị đại diện.')] },
      { id: 'mid', name: 'Trung gian & chia đôi', color: 'c', words: [
        W('middle', '/ˈmɪdl/', 'n, adj', 'ở giữa', 'ở giữa', 'Click the middle button of the mouse.', 'Hãy bấm nút giữa của chuột.', 'Test thao tác chuột.'),
        W('middleware', '/ˈmɪdlwer/', 'n', 'phần mềm trung gian', 'phần mềm giữa', 'Middleware connects the app and the database.', 'Phần mềm trung gian nối ứng dụng với cơ sở dữ liệu.', 'Kiến trúc hệ thống.'),
        W('midlife', '/ˈmɪdlaɪf/', 'n', 'tuổi trung niên', 'trung niên', 'The health app has a midlife plan.', 'Ứng dụng sức khoẻ có kế hoạch cho tuổi trung niên.', 'Test nhóm tuổi.'),
        W('midair', '/ˌmɪdˈer/', 'n', 'giữa không trung', 'giữa không trung', 'The drone stops in midair.', 'Máy bay không người lái dừng giữa không trung.', 'Test thiết bị điều khiển.')] }
    ] },
  { id: 'u37', no: 37, kind: 'Tiền tố', affix: 'syn-', forms: ['syn','sym','syl'], meaning: 'cùng nhau, cùng lúc', origin: 'gốc Hy Lạp syn',
    tip: 'syn- = cùng nhau: sync/synchronize (làm cùng nhịp), synonym (từ cùng nghĩa), synthesis (đặt lại với nhau).',
    branches: [
      { id: 'together', name: 'Đồng bộ & cùng lúc', color: 'a', words: [
        W('sync', '/sɪŋk/', 'v, n', 'đồng bộ', 'đồng bộ', 'Sync the notes between phone and web.', 'Hãy đồng bộ ghi chú giữa điện thoại và web.', 'Test đồng bộ.'),
        W('synchronize', '/ˈsɪŋkrənaɪz/', 'v', 'làm đồng bộ', 'làm đồng bộ', 'Synchronize the clocks on both servers.', 'Hãy đồng bộ đồng hồ của cả hai máy chủ.', 'Test lệch giờ máy chủ.'),
        W('synchronous', '/ˈsɪŋkrənəs/', 'adj', 'đồng bộ', 'đồng bộ', 'A synchronous call waits for the reply.', 'Lời gọi đồng bộ chờ phản hồi.', 'Phân biệt với bất đồng bộ.'),
        W('synergy', '/ˈsɪnərdʒi/', 'n', 'sức mạnh cộng hưởng', 'cộng hưởng', 'Dev and QA create synergy.', 'Dev và QA tạo ra sức mạnh cộng hưởng.', 'Làm việc nhóm.')] },
      { id: 'word', name: 'Từ & ý tưởng', color: 'b', words: [
        W('synonym', '/ˈsɪnənɪm/', 'n', 'từ đồng nghĩa', 'từ đồng nghĩa', 'Search should match a synonym.', 'Tìm kiếm nên khớp cả từ đồng nghĩa.', 'Test tìm kiếm thông minh.'),
        W('syntax', '/ˈsɪntæks/', 'n', 'cú pháp', 'cú pháp', 'A syntax error stops the script.', 'Lỗi cú pháp làm script dừng lại.', 'Lỗi hay gặp khi viết script.'),
        W('synopsis', '/sɪˈnɑːpsɪs/', 'n', 'bản tóm tắt', 'bản tóm tắt', 'Write a synopsis for each test suite.', 'Hãy viết bản tóm tắt cho mỗi bộ test.', 'Mô tả bộ test.'),
        W('synthesis', '/ˈsɪnθəsɪs/', 'n', 'sự tổng hợp', 'sự tổng hợp', 'The report is a synthesis of all findings.', 'Báo cáo là bản tổng hợp mọi phát hiện.', 'Báo cáo tổng kết.')] },
      { id: 'make', name: 'Tổng hợp & nhạc', color: 'c', words: [
        W('synthetic', '/sɪnˈθetɪk/', 'adj', 'tổng hợp, nhân tạo', 'nhân tạo', 'Use synthetic data to protect privacy.', 'Hãy dùng dữ liệu nhân tạo để bảo vệ quyền riêng tư.', 'Dữ liệu test tổng hợp.'),
        W('synthesizer', '/ˈsɪnθəsaɪzər/', 'n', 'máy tổng hợp âm', 'tổng hợp âm', 'The music app has a synthesizer.', 'Ứng dụng âm nhạc có một máy tổng hợp âm.', 'Test ứng dụng nhạc.'),
        W('symphony', '/ˈsɪmfəni/', 'n', 'bản giao hưởng', 'giao hưởng', 'The player lists every symphony.', 'Trình phát liệt kê mọi bản giao hưởng.', 'Test danh sách nhạc.'),
        W('syndicate', '/ˈsɪndɪkət/', 'n', 'tập đoàn, liên minh', 'liên minh', 'A news syndicate shares one feed.', 'Liên minh tin tức chia sẻ chung một nguồn tin.', 'Test nguồn tin RSS.')] }
    ] },
  { id: 'u56', no: 56, kind: 'Gốc từ', affix: 'hydro', meaning: 'nước', origin: 'gốc Hy Lạp hydor',
    tip: 'hydro/hydr = nước: hydrogen (sinh ra nước), hydrate (cấp nước), dehydrate (mất nước), hydrant (vòi nước chữa cháy).',
    branches: [
      { id: 'water', name: 'Nước & hydro', color: 'a', words: [
        W('hydrogen', '/ˈhaɪdrədʒən/', 'n', 'hydro', 'hydro', 'Hydrogen is the lightest element.', 'Hydro là nguyên tố nhẹ nhất.', 'Từ khoa học.'),
        W('hydrate', '/ˈhaɪdreɪt/', 'v', 'cấp nước', 'cấp nước', 'The health app reminds you to hydrate.', 'Ứng dụng sức khoẻ nhắc bạn uống đủ nước.', 'Test lời nhắc.'),
        W('dehydrate', '/diːˈhaɪdreɪt/', 'v', 'làm mất nước', 'mất nước', 'Hot weather can dehydrate people.', 'Thời tiết nóng có thể làm mất nước.', 'Test ứng dụng thời tiết.'),
        W('hydration', '/haɪˈdreɪʃn/', 'n', 'sự cấp nước', 'cấp nước', 'Track your daily hydration.', 'Hãy theo dõi lượng nước uống hằng ngày.', 'Test thống kê hằng ngày.')] },
      { id: 'power', name: 'Năng lượng & thiết bị', color: 'b', words: [
        W('hydropower', '/ˈhaɪdroʊpaʊər/', 'n', 'thuỷ điện', 'thuỷ điện', 'Hydropower gives clean energy.', 'Thuỷ điện cho năng lượng sạch.', 'Test ứng dụng năng lượng.'),
        W('hydraulic', '/haɪˈdrɔːlɪk/', 'adj', 'thuộc thuỷ lực', 'thuỷ lực', 'A hydraulic lift raises the platform.', 'Thang nâng thuỷ lực nâng bệ lên.', 'Test thiết bị công nghiệp.'),
        W('hydrant', '/ˈhaɪdrənt/', 'n', 'vòi cứu hoả', 'vòi cứu hoả', 'The map app shows each hydrant.', 'Ứng dụng bản đồ hiện từng vòi cứu hoả.', 'Test hiển thị điểm trên bản đồ.'),
        W('hydroplane', '/ˈhaɪdroʊpleɪn/', 'v', 'trượt nước', 'trượt nước', 'A fast car can hydroplane on wet roads.', 'Xe chạy nhanh có thể trượt nước trên đường ướt.', 'Test ứng dụng xe.')] },
      { id: 'sci', name: 'Khoa học nước', color: 'c', words: [
        W('hydrology', '/haɪˈdrɑːlədʒi/', 'n', 'thuỷ văn học', 'thuỷ văn', 'Hydrology data updates every hour.', 'Dữ liệu thuỷ văn cập nhật mỗi giờ.', 'Test cập nhật dữ liệu định kỳ.'),
        W('hydroponic', '/ˌhaɪdrəˈpɑːnɪk/', 'adj', 'trồng cây thuỷ canh', 'thuỷ canh', 'The hydroponic farm app reads sensors.', 'Ứng dụng trang trại thuỷ canh đọc cảm biến.', 'Test thiết bị IoT.'),
        W('hydrofoil', '/ˈhaɪdrəfɔɪl/', 'n', 'tàu cánh ngầm', 'tàu cánh ngầm', 'A hydrofoil boat rides above the water.', 'Tàu cánh ngầm chạy nâng trên mặt nước.', 'Từ ghép với foil.'),
        W('hydrophobic', '/ˌhaɪdrəˈfoʊbɪk/', 'adj', 'kỵ nước', 'kỵ nước', 'A hydrophobic coat repels water.', 'Lớp phủ kỵ nước đẩy nước đi.', 'Test thiết bị chống nước.')] }
    ] },
  { id: 'u79', no: 79, kind: 'Hậu tố', affix: '-ee/-ian/-ist', meaning: 'người', origin: 'gốc Latinh, Hy Lạp',
    tip: '-ee là người nhận (employee), -ian và -ist là người làm nghề hay theo một lĩnh vực (musician, specialist, tourist).',
    branches: [
      { id: 'ee', name: 'Người nhận (-ee)', color: 'a', words: [
        W('employee', '/ɪmˈplɔɪiː/', 'n', 'nhân viên', 'nhân viên', 'Only an employee can see this page.', 'Chỉ nhân viên mới xem được trang này.', 'Test phân quyền nhân viên.'),
        W('trainee', '/treɪˈniː/', 'n', 'người đang được đào tạo', 'thực tập sinh', 'A trainee follows the test script.', 'Thực tập sinh làm theo kịch bản test.', 'Hướng dẫn người mới.'),
        W('interviewee', '/ˌɪntərvjuˈiː/', 'n', 'người được phỏng vấn', 'ứng viên', 'The interviewee describes a bug found.', 'Ứng viên mô tả một lỗi đã tìm ra.', 'Chuẩn bị phỏng vấn QA.'),
        W('payee', '/peɪˈiː/', 'n', 'người nhận tiền', 'người nhận tiền', 'Enter the payee name for the transfer.', 'Hãy nhập tên người nhận tiền cho lần chuyển.', 'Test chuyển khoản.')] },
      { id: 'ian', name: 'Người làm nghề (-ian)', color: 'b', words: [
        W('musician', '/mjuˈzɪʃn/', 'n', 'nhạc sĩ', 'nhạc sĩ', 'A musician uploads tracks to the app.', 'Một nhạc sĩ tải bài hát lên ứng dụng.', 'Test tải tệp âm thanh.'),
        W('electrician', '/ɪˌlekˈtrɪʃn/', 'n', 'thợ điện', 'thợ điện', 'The booking app finds an electrician nearby.', 'Ứng dụng đặt lịch tìm thợ điện gần đây.', 'Test tìm theo vị trí.'),
        W('technician', '/tekˈnɪʃn/', 'n', 'kỹ thuật viên', 'kỹ thuật viên', 'A technician installs the device.', 'Kỹ thuật viên lắp đặt thiết bị.', 'Test quy trình lắp đặt.'),
        W('magician', '/məˈdʒɪʃn/', 'n', 'ảo thuật gia', 'ảo thuật gia', 'No magician can find every bug.', 'Không ảo thuật gia nào tìm ra mọi lỗi.', 'Test không bao giờ trọn vẹn.')] },
      { id: 'ist', name: 'Người theo nghề (-ist)', color: 'c', words: [
        W('specialist', '/ˈspeʃəlɪst/', 'n', 'chuyên gia', 'chuyên gia', 'Ask a security specialist for advice.', 'Hãy hỏi một chuyên gia bảo mật.', 'Phối hợp với chuyên gia.'),
        W('scientist', '/ˈsaɪəntɪst/', 'n', 'nhà khoa học', 'nhà khoa học', 'A data scientist reads the metrics.', 'Một nhà khoa học dữ liệu đọc các chỉ số.', 'Làm việc với đội dữ liệu.'),
        W('tourist', '/ˈtʊrɪst/', 'n', 'khách du lịch', 'khách du lịch', 'A tourist uses the app abroad.', 'Khách du lịch dùng ứng dụng ở nước ngoài.', 'Test dùng ở nước ngoài.'),
        W('journalist', '/ˈdʒɜːrnəlɪst/', 'n', 'nhà báo', 'nhà báo', 'A journalist saves drafts in the cloud.', 'Một nhà báo lưu bản nháp trên đám mây.', 'Test lưu bản nháp.')] }
    ] },
  { id: 'u90', no: 90, kind: 'Hậu tố', affix: '-logy', meaning: 'ngành học, khoa học', origin: 'gốc Hy Lạp -logia',
    tip: '-logy = ngành học: techno + logy (khoa học kỹ thuật), bio + logy (sự sống), psycho + logy (tâm trí), ecology (nhà).',
    branches: [
      { id: 'tech', name: 'Kỹ thuật & máy tính', color: 'a', words: [
        W('technology', '/tekˈnɑːlədʒi/', 'n', 'công nghệ', 'công nghệ', 'Pick technology that fits the team.', 'Hãy chọn công nghệ phù hợp với nhóm.', 'Chọn công cụ test.'),
        W('methodology', '/ˌmeθəˈdɑːlədʒi/', 'n', 'phương pháp luận', 'phương pháp', 'The methodology is Agile.', 'Phương pháp làm việc là Agile.', 'Mô tả quy trình.'),
        W('terminology', '/ˌtɜːrmɪˈnɑːlədʒi/', 'n', 'thuật ngữ', 'thuật ngữ', 'Use the same terminology as the team.', 'Hãy dùng cùng thuật ngữ với nhóm.', 'Giao tiếp rõ ràng.'),
        W('ontology', '/ɑːnˈtɑːlədʒi/', 'n', 'bản thể luận', 'bản thể luận', 'An ontology links concepts in the data.', 'Bản thể luận nối các khái niệm trong dữ liệu.', 'Thuật ngữ dữ liệu.')] },
      { id: 'nature', name: 'Tự nhiên & cơ thể', color: 'b', words: [
        W('biology', '/baɪˈɑːlədʒi/', 'n', 'sinh học', 'sinh học', 'Biology is the study of life.', 'Sinh học là ngành nghiên cứu sự sống.', 'Gốc bio là sự sống.'),
        W('geology', '/dʒiˈɑːlədʒi/', 'n', 'địa chất học', 'địa chất', 'Geology studies rocks and soil.', 'Địa chất học nghiên cứu đá và đất.', 'Gốc geo là đất.'),
        W('ecology', '/ɪˈkɑːlədʒi/', 'n', 'sinh thái học', 'sinh thái', 'Ecology looks at living things and place.', 'Sinh thái học nghiên cứu sinh vật và môi trường sống.', 'Test ứng dụng môi trường.'),
        W('zoology', '/zuˈɑːlədʒi/', 'n', 'động vật học', 'động vật học', 'The zoology app lists animal habitats.', 'Ứng dụng động vật học liệt kê môi trường sống của thú.', 'Test danh sách.')] },
      { id: 'mind', name: 'Con người & xã hội', color: 'c', words: [
        W('psychology', '/saɪˈkɑːlədʒi/', 'n', 'tâm lý học', 'tâm lý học', 'User psychology shapes the checkout.', 'Tâm lý người dùng định hình trang thanh toán.', 'Hiểu hành vi người dùng.'),
        W('sociology', '/ˌsoʊsiˈɑːlədʒi/', 'n', 'xã hội học', 'xã hội học', 'Sociology studies how groups behave.', 'Xã hội học nghiên cứu cách các nhóm hành xử.', 'Hiểu người dùng theo nhóm.'),
        W('anthropology', '/ˌænθrəˈpɑːlədʒi/', 'n', 'nhân loại học', 'nhân loại học', 'Anthropology studies human cultures.', 'Nhân loại học nghiên cứu các nền văn hoá.', 'Test đa văn hoá.'),
        W('archaeology', '/ˌɑːrkiˈɑːlədʒi/', 'n', 'khảo cổ học', 'khảo cổ học', 'The museum app shows archaeology finds.', 'Ứng dụng bảo tàng hiện các phát hiện khảo cổ.', 'Test ứng dụng bảo tàng.')] }
    ] },
  { id: 'u92', no: 92, kind: 'Hậu tố', affix: '-ness', meaning: 'trạng thái, tính chất', origin: 'tiếng Anh cổ -nes',
    tip: '-ness biến tính từ thành danh từ chỉ trạng thái: kind → kindness, ready → readiness, slow → slowness (độ chậm).',
    branches: [
      { id: 'perf', name: 'Tốc độ & độ ổn định', color: 'a', words: [
        W('slowness', '/ˈsloʊnəs/', 'n', 'sự chậm', 'sự chậm', 'Report the slowness with a timing.', 'Hãy báo sự chậm kèm thời gian đo được.', 'Báo lỗi hiệu năng.'),
        W('weakness', '/ˈwiːknəs/', 'n', 'điểm yếu', 'điểm yếu', 'A weakness in the login lets users in.', 'Điểm yếu ở đăng nhập cho phép người lạ vào.', 'Test bảo mật.'),
        W('robustness', '/roʊˈbʌstnəs/', 'n', 'độ vững chắc', 'độ vững chắc', 'Test the robustness with bad input.', 'Hãy test độ vững chắc với dữ liệu xấu.', 'Robustness testing.'),
        W('stillness', '/ˈstɪlnəs/', 'n', 'sự im lặng, đứng yên', 'đứng yên', 'The stillness of the page means it froze.', 'Trang đứng yên nghĩa là nó đã bị treo.', 'Phát hiện ứng dụng treo.')] },
      { id: 'user', name: 'Trải nghiệm người dùng', color: 'b', words: [
        W('usefulness', '/ˈjuːsfəlnəs/', 'n', 'tính hữu ích', 'tính hữu ích', 'Rate the usefulness of each help article.', 'Hãy đánh giá tính hữu ích của từng bài hướng dẫn.', 'Test khảo sát hữu ích.'),
        W('happiness', '/ˈhæpinəs/', 'n', 'niềm vui', 'niềm vui', 'Happiness drops when the app crashes.', 'Niềm vui giảm khi ứng dụng sập.', 'Mục tiêu của QA.'),
        W('awareness', '/əˈwernəs/', 'n', 'sự nhận biết', 'sự nhận biết', 'Raise security awareness in the team.', 'Hãy nâng cao nhận thức bảo mật trong nhóm.', 'Văn hoá an toàn.'),
        W('forgiveness', '/fərˈɡɪvnəs/', 'n', 'sự dễ tha thứ', 'dễ tha thứ', 'Forgiveness in a form lets users fix typos.', 'Biểu mẫu dễ tha thứ cho phép người dùng sửa lỗi gõ.', 'Thiết kế thân thiện.')] },
      { id: 'state', name: 'Trạng thái & sẵn sàng', color: 'c', words: [
        W('readiness', '/ˈredinəs/', 'n', 'sự sẵn sàng', 'sẵn sàng', 'Check the release readiness list.', 'Hãy kiểm tra danh sách sẵn sàng phát hành.', 'Checklist phát hành.'),
        W('correctness', '/kəˈrektnəs/', 'n', 'tính đúng đắn', 'tính đúng', 'Correctness matters more than speed.', 'Tính đúng đắn quan trọng hơn tốc độ.', 'Mục tiêu khi test.'),
        W('fairness', '/ˈfernəs/', 'n', 'sự công bằng', 'sự công bằng', 'Test the fairness of the ranking.', 'Hãy test sự công bằng của việc xếp hạng.', 'Test thuật toán xếp hạng.'),
        W('business', '/ˈbɪznəs/', 'n', 'công việc kinh doanh', 'kinh doanh', 'Learn the business rules first.', 'Hãy học các quy tắc nghiệp vụ trước.', 'Hiểu nghiệp vụ.')] }
    ] }
];
UNITS.push(...MORE11);
/* ===================== Đợt cuối ===================== */
const MORE12 = [
  { id: 'u8', no: 8, kind: 'Tiền tố', affix: 'col-', meaning: 'cùng nhau', origin: 'gốc Latinh com- (đứng trước l)',
    tip: 'col- là dạng của com-/con- đứng trước chữ l, nghĩa cùng nhau: collect (gom lại), collaborate (cùng làm), collision (va vào nhau).',
    branches: [
      { id: 'gather', name: 'Gom & tập hợp', color: 'a', words: [
        W('collect', '/kəˈlekt/', 'v', 'thu thập', 'thu thập', 'Collect the logs from all devices.', 'Hãy thu thập log từ mọi thiết bị.', 'Chuẩn bị bằng chứng khi báo lỗi.'),
        W('collection', '/kəˈlekʃn/', 'n', 'bộ sưu tập', 'bộ sưu tập', 'A Postman collection stores all API calls.', 'Một collection trong Postman lưu mọi lời gọi API.', 'Tổ chức test API.'),
        W('collective', '/kəˈlektɪv/', 'adj', 'mang tính tập thể', 'tập thể', 'Quality is a collective responsibility.', 'Chất lượng là trách nhiệm chung của tập thể.', 'Whole-team approach.'),
        W('colleague', '/ˈkɑːliːɡ/', 'n', 'đồng nghiệp', 'đồng nghiệp', 'Ask a colleague to review the test case.', 'Hãy nhờ một đồng nghiệp xem lại test case.', 'Peer review.')] },
      { id: 'meet', name: 'Gặp nhau & cộng tác', color: 'b', words: [
        W('collaborate', '/kəˈlæbəreɪt/', 'v', 'cộng tác', 'cộng tác', 'Testers collaborate with designers.', 'Tester cộng tác với bên thiết kế.', 'Làm việc với design.'),
        W('collaboration', '/kəˌlæbəˈreɪʃn/', 'n', 'sự cộng tác', 'sự cộng tác', 'Tool collaboration needs live updates.', 'Công cụ cộng tác cần cập nhật trực tiếp.', 'Test đồng thời nhiều người.'),
        W('collide', '/kəˈlaɪd/', 'v', 'va chạm', 'va chạm', 'Two characters collide in the game.', 'Hai nhân vật va chạm nhau trong game.', 'Test va chạm.'),
        W('collision', '/kəˈlɪʒn/', 'n', 'sự va chạm, xung đột', 'xung đột', 'A hash collision can overwrite data.', 'Xung đột băm có thể ghi đè dữ liệu.', 'Test trùng khoá.')] },
      { id: 'group', name: 'Nhóm & tập thể', color: 'c', words: [
        W('college', '/ˈkɑːlɪdʒ/', 'n', 'trường cao đẳng', 'cao đẳng', 'The college portal has a student login.', 'Cổng cao đẳng có đăng nhập cho sinh viên.', 'Test cổng sinh viên.'),
        W('colloquial', '/kəˈloʊkwiəl/', 'adj', 'thuộc khẩu ngữ', 'khẩu ngữ', 'Avoid colloquial words in the app text.', 'Tránh từ khẩu ngữ trong chữ của ứng dụng.', 'Test nội dung chữ.'),
        W('collate', '/kəˈleɪt/', 'v', 'đối chiếu, sắp xếp', 'đối chiếu', 'Collate the results from three runs.', 'Hãy đối chiếu kết quả từ ba lượt chạy.', 'So sánh nhiều lần chạy.'),
        W('collocation', '/ˌkɑːləˈkeɪʃn/', 'n', 'cụm từ đi cùng nhau', 'cụm từ đi cùng', 'Learn the collocation file a bug report.', 'Hãy học cụm từ file a bug report.', 'Học từ vựng theo cụm.')] }
    ] },
  { id: 'u11', no: 11, kind: 'Tiền tố', affix: 'cor-', meaning: 'cùng nhau, hoàn toàn', origin: 'gốc Latinh com- (đứng trước r)',
    tip: 'cor- là dạng của com-/con- đứng trước chữ r: correct (làm cho đúng hẳn), correspond (đáp lại nhau), corrupt (làm hỏng hoàn toàn).',
    branches: [
      { id: 'right', name: 'Đúng & sửa', color: 'a', words: [
        W('correct', '/kəˈrekt/', 'adj, v', 'đúng; sửa cho đúng', 'đúng, sửa', 'Check that the total is correct.', 'Hãy kiểm tra tổng tiền có đúng không.', 'Kiểm tra kết quả.'),
        W('correction', '/kəˈrekʃn/', 'n', 'sự sửa chữa', 'sự sửa', 'A small correction fixed the typo.', 'Một chỉnh sửa nhỏ đã sửa lỗi chính tả.', 'Chỉnh sửa nội dung.'),
        W('corrective', '/kəˈrektɪv/', 'adj', 'mang tính sửa chữa', 'sửa chữa', 'Plan a corrective action after the bug.', 'Hãy lên kế hoạch hành động khắc phục sau lỗi.', 'Corrective action trong QA.'),
        W('correctness', '/kəˈrektnəs/', 'n', 'tính đúng đắn', 'tính đúng', 'Correctness is the first goal of testing.', 'Tính đúng đắn là mục tiêu đầu tiên của test.', 'Mục tiêu test.')] },
      { id: 'match', name: 'Tương ứng & liên hệ', color: 'b', words: [
        W('correspond', '/ˌkɔːrəˈspɑːnd/', 'v', 'tương ứng', 'tương ứng', 'Each row must correspond to one order.', 'Mỗi dòng phải tương ứng với một đơn hàng.', 'Test dữ liệu khớp nhau.'),
        W('correlate', '/ˈkɔːrəleɪt/', 'v', 'có tương quan', 'tương quan', 'Crashes correlate with low memory.', 'Sự cố sập có tương quan với bộ nhớ thấp.', 'Phân tích nguyên nhân.'),
        W('correlation', '/ˌkɔːrəˈleɪʃn/', 'n', 'sự tương quan', 'sự tương quan', 'Find the correlation between bugs and releases.', 'Hãy tìm mối tương quan giữa lỗi và các lần phát hành.', 'Phân tích chỉ số.'),
        W('correspondence', '/ˌkɔːrəˈspɑːndəns/', 'n', 'sự tương ứng; thư từ', 'tương ứng', 'Check the correspondence between the ID and the record.', 'Hãy kiểm tra sự tương ứng giữa mã và bản ghi.', 'Test khớp dữ liệu giữa hai hệ thống.')] },
      { id: 'bad', name: 'Hỏng & ăn mòn', color: 'c', words: [
        W('corrupt', '/kəˈrʌpt/', 'adj, v', 'bị hỏng', 'bị hỏng', 'A corrupt file cannot be opened.', 'Một tệp bị hỏng không mở được.', 'Test tệp hỏng.'),
        W('corruption', '/kəˈrʌpʃn/', 'n', 'sự hỏng dữ liệu', 'hỏng dữ liệu', 'Data corruption can follow a power loss.', 'Dữ liệu có thể bị hỏng sau khi mất điện.', 'Test mất điện giữa lúc ghi.'),
        W('corrode', '/kəˈroʊd/', 'v', 'ăn mòn', 'ăn mòn', 'Salt water can corrode the device.', 'Nước mặn có thể ăn mòn thiết bị.', 'Test độ bền phần cứng.'),
        W('corrosion', '/kəˈroʊʒn/', 'n', 'sự ăn mòn', 'sự ăn mòn', 'Corrosion on the charging port stops the battery from charging.', 'Sự ăn mòn ở cổng sạc làm pin không sạc được.', 'Test phần cứng cũ.')] }
    ] },
  { id: 'u19', no: 19, kind: 'Tiền tố', affix: 'il-/ir-', meaning: 'không, phủ định', origin: 'gốc Latinh in- (đứng trước l, r)',
    tip: 'il-/ir- là dạng phủ định của in- trước chữ l và r: legal → illegal (bất hợp pháp), regular → irregular (không đều), relevant → irrelevant (không liên quan).',
    branches: [
      { id: 'il', name: 'Phủ định với il-', color: 'a', words: [
        W('illegal', '/ɪˈliːɡl/', 'adj', 'bất hợp pháp', 'bất hợp pháp', 'Block illegal content on upload.', 'Hãy chặn nội dung bất hợp pháp khi tải lên.', 'Test kiểm duyệt nội dung.'),
        W('illogical', '/ɪˈlɑːdʒɪkl/', 'adj', 'phi logic', 'phi logic', 'An illogical error message confuses users.', 'Thông báo lỗi phi logic làm người dùng rối.', 'Test nội dung thông báo.'),
        W('illegible', '/ɪˈledʒəbl/', 'adj', 'khó đọc', 'khó đọc', 'The text is illegible on the dark theme.', 'Chữ khó đọc trên giao diện tối.', 'Test độ tương phản.'),
        W('illiterate', '/ɪˈlɪtərət/', 'adj', 'không biết chữ', 'mù chữ', 'Voice help serves illiterate users.', 'Hướng dẫn bằng giọng nói phục vụ người không biết chữ.', 'Test khả năng tiếp cận.')] },
      { id: 'ir', name: 'Phủ định với ir-', color: 'b', words: [
        W('irregular', '/ɪˈreɡjələr/', 'adj', 'không đều', 'không đều', 'Irregular spaces break the layout.', 'Khoảng cách không đều làm vỡ bố cục.', 'Test giao diện.'),
        W('irrelevant', '/ɪˈreləvənt/', 'adj', 'không liên quan', 'không liên quan', 'Remove irrelevant search results.', 'Hãy bỏ các kết quả tìm kiếm không liên quan.', 'Test độ chính xác tìm kiếm.'),
        W('irreversible', '/ˌɪrɪˈvɜːrsəbl/', 'adj', 'không thể đảo ngược', 'không đảo ngược', 'Warn users before an irreversible action.', 'Hãy cảnh báo người dùng trước một hành động không thể đảo ngược.', 'Test xác nhận trước khi xoá.'),
        W('irresponsible', '/ˌɪrɪˈspɑːnsəbl/', 'adj', 'thiếu trách nhiệm', 'thiếu trách nhiệm', 'Releasing without tests is irresponsible.', 'Phát hành mà không test là thiếu trách nhiệm.', 'Thái độ nghề nghiệp.')] },
      { id: 'imm', name: 'Không thể & không đủ', color: 'c', words: [
        W('irreplaceable', '/ˌɪrɪˈpleɪsəbl/', 'adj', 'không thể thay thế', 'không thay thế', 'User data is irreplaceable.', 'Dữ liệu người dùng không thể thay thế.', 'Test sao lưu và khôi phục.'),
        W('irrational', '/ɪˈræʃənl/', 'adj', 'phi lý', 'phi lý', 'An irrational limit annoys users.', 'Một giới hạn phi lý làm người dùng khó chịu.', 'Test quy tắc kiểm tra.'),
        W('irrecoverable', '/ˌɪrɪˈkʌvərəbl/', 'adj', 'không thể khôi phục', 'không khôi phục được', 'Deleted data is irrecoverable after thirty days.', 'Dữ liệu đã xoá không thể khôi phục sau ba mươi ngày.', 'Test chính sách xoá và khôi phục.'),
        W('irresistible', '/ˌɪrɪˈzɪstəbl/', 'adj', 'không cưỡng nổi', 'khó cưỡng lại', 'An irresistible offer needs a clear button.', 'Ưu đãi khó cưỡng lại cần một nút rõ ràng.', 'Test nút kêu gọi hành động.')] }
    ] },
  { id: 'u74', no: 74, kind: 'Hậu tố', affix: '-al/-ial/-ual', meaning: 'thuộc về, liên quan đến', origin: 'gốc Latinh -alis',
    tip: '-al/-ial/-ual tạo tính từ (đôi khi danh từ): function → functional, manual (làm bằng tay), additional (thêm vào), approval (sự chấp thuận).',
    branches: [
      { id: 'adj', name: 'Tính từ nghề test', color: 'a', words: [
        W('functional', '/ˈfʌŋkʃənl/', 'adj', 'thuộc chức năng', 'thuộc chức năng', 'Functional tests check what the system does.', 'Test chức năng kiểm tra hệ thống làm được gì.', 'Phân loại test.'),
        W('manual', '/ˈmænjuəl/', 'adj', 'thủ công', 'thủ công', 'Manual testing needs careful notes.', 'Test thủ công cần ghi chú cẩn thận.', 'Công việc của bạn.'),
        W('critical', '/ˈkrɪtɪkl/', 'adj', 'then chốt, nghiêm trọng', 'nghiêm trọng', 'A critical bug blocks the release.', 'Một lỗi nghiêm trọng chặn việc phát hành.', 'Mức độ nghiêm trọng.'),
        W('visual', '/ˈvɪʒuəl/', 'adj', 'thuộc thị giác', 'thị giác', 'Visual tests compare screenshots.', 'Test thị giác so sánh ảnh chụp màn hình.', 'Test giao diện.')] },
      { id: 'more', name: 'Thêm & thông thường', color: 'b', words: [
        W('additional', '/əˈdɪʃənl/', 'adj', 'bổ sung', 'bổ sung', 'Add an additional step for the edge case.', 'Hãy thêm một bước bổ sung cho trường hợp biên.', 'Bổ sung test case.'),
        W('essential', '/ɪˈsenʃl/', 'adj', 'thiết yếu', 'thiết yếu', 'Login is an essential feature.', 'Đăng nhập là một tính năng thiết yếu.', 'Ưu tiên test.'),
        W('potential', '/pəˈtenʃl/', 'adj', 'tiềm năng', 'tiềm năng', 'List the potential risks of the release.', 'Hãy liệt kê các rủi ro tiềm năng của đợt phát hành.', 'Phân tích rủi ro.'),
        W('typical', '/ˈtɪpɪkl/', 'adj', 'điển hình', 'điển hình', 'A typical user has three devices.', 'Một người dùng điển hình có ba thiết bị.', 'Chọn người dùng đại diện.')] },
      { id: 'noun', name: 'Danh từ -al', color: 'c', words: [
        W('approval', '/əˈpruːvl/', 'n', 'sự chấp thuận', 'chấp thuận', 'The release needs manager approval.', 'Bản phát hành cần quản lý chấp thuận.', 'Quy trình phát hành.'),
        W('proposal', '/prəˈpoʊzl/', 'n', 'đề xuất', 'đề xuất', 'Send a proposal for the test tool.', 'Hãy gửi một đề xuất cho công cụ test.', 'Đề xuất cải tiến.'),
        W('arrival', '/əˈraɪvl/', 'n', 'sự đến nơi', 'sự đến nơi', 'The app shows the arrival time.', 'Ứng dụng hiện giờ đến nơi.', 'Test múi giờ.'),
        W('survival', '/sərˈvaɪvl/', 'n', 'sự sống sót', 'sống sót', 'Check the survival of data after a crash.', 'Hãy kiểm tra dữ liệu còn sống sót sau sự cố sập.', 'Test khôi phục dữ liệu.')] }
    ] },
  { id: 'u76', no: 76, kind: 'Hậu tố', affix: '-ant', meaning: 'người hoặc vật làm; có tính chất', origin: 'gốc Latinh -antem',
    tip: '-ant tạo danh từ chỉ người hay vật thực hiện hành động, hoặc tính từ: assist → assistant (người giúp), consult → consultant, important (quan trọng).',
    branches: [
      { id: 'who', name: 'Người làm', color: 'a', words: [
        W('assistant', '/əˈsɪstənt/', 'n', 'trợ lý', 'trợ lý', 'The voice assistant fails on noisy audio.', 'Trợ lý giọng nói lỗi khi âm thanh ồn.', 'Test nhận dạng giọng nói.'),
        W('consultant', '/kənˈsʌltənt/', 'n', 'chuyên gia tư vấn', 'tư vấn', 'A security consultant audits the app.', 'Một chuyên gia tư vấn bảo mật kiểm tra ứng dụng.', 'Làm việc với tư vấn bên ngoài.'),
        W('participant', '/pɑːrˈtɪsɪpənt/', 'n', 'người tham gia', 'người tham gia', 'Each participant sees the same board.', 'Mỗi người tham gia thấy cùng một bảng.', 'Test cộng tác thời gian thực.'),
        W('applicant', '/ˈæplɪkənt/', 'n', 'người nộp đơn', 'người nộp đơn', 'The applicant uploads a resume.', 'Người nộp đơn tải lên một bản lý lịch.', 'Test tải tệp.')] },
      { id: 'thing', name: 'Vật & chất', color: 'b', words: [
        W('instant', '/ˈɪnstənt/', 'adj', 'tức thì', 'tức thì', 'Instant messages should arrive in order.', 'Tin nhắn tức thì phải đến theo đúng thứ tự.', 'Test thứ tự tin nhắn.'),
        W('constant', '/ˈkɑːnstənt/', 'adj, n', 'không đổi; hằng số', 'không đổi', 'Use a constant for the timeout value.', 'Hãy dùng một hằng số cho giá trị hết thời gian chờ.', 'Viết script dễ bảo trì.'),
        W('variant', '/ˈveriənt/', 'n', 'biến thể', 'biến thể', 'Test each variant of the product.', 'Hãy test từng biến thể của sản phẩm.', 'Test các biến thể sản phẩm.'),
        W('pollutant', '/pəˈluːtənt/', 'n', 'chất gây ô nhiễm', 'chất ô nhiễm', 'The air app lists each pollutant.', 'Ứng dụng không khí liệt kê từng chất ô nhiễm.', 'Test ứng dụng môi trường.')] },
      { id: 'adj', name: 'Tính chất', color: 'c', words: [
        W('important', '/ɪmˈpɔːrtnt/', 'adj', 'quan trọng', 'quan trọng', 'Test the important flows first.', 'Hãy test các luồng quan trọng trước.', 'Ưu tiên test.'),
        W('relevant', '/ˈreləvənt/', 'adj', 'liên quan', 'liên quan', 'Show only relevant results.', 'Chỉ hiện các kết quả liên quan.', 'Test độ chính xác tìm kiếm.'),
        W('significant', '/sɪɡˈnɪfɪkənt/', 'adj', 'đáng kể', 'đáng kể', 'A significant slowdown appeared in this build.', 'Một sự chậm đi đáng kể xuất hiện ở bản build này.', 'Báo cáo hiệu năng.'),
        W('resistant', '/rɪˈzɪstənt/', 'adj', 'có sức chống chịu', 'chống chịu', 'The app should be resistant to bad input.', 'Ứng dụng phải chống chịu tốt với dữ liệu xấu.', 'Test dữ liệu xấu.')] }
    ] },
  { id: 'u80', no: 80, kind: 'Hậu tố', affix: '-ary/-ery/-ory', meaning: 'thuộc về; nơi chốn', origin: 'gốc Latinh -arius, -orium',
    tip: '-ary/-ery/-ory tạo tính từ (primary, mandatory) hoặc danh từ chỉ nơi chốn, tập hợp (library, factory, directory).',
    branches: [
      { id: 'adj', name: 'Tính chất', color: 'a', words: [
        W('mandatory', '/ˈmændətɔːri/', 'adj', 'bắt buộc', 'bắt buộc', 'The email field is mandatory.', 'Trường email là bắt buộc.', 'Test trường bắt buộc.'),
        W('temporary', '/ˈtempəreri/', 'adj', 'tạm thời', 'tạm thời', 'A temporary file is deleted after use.', 'Tệp tạm được xoá sau khi dùng.', 'Test dọn tệp tạm.'),
        W('primary', '/ˈpraɪmeri/', 'adj', 'chính', 'chính', 'The primary button must stand out.', 'Nút chính phải nổi bật.', 'Test giao diện.'),
        W('necessary', '/ˈnesəseri/', 'adj', 'cần thiết', 'cần thiết', 'Is this permission really necessary?', 'Quyền này có thật sự cần thiết không?', 'Test quyền truy cập.')] },
      { id: 'place', name: 'Nơi chốn & kho', color: 'b', words: [
        W('directory', '/dəˈrektəri/', 'n', 'thư mục', 'thư mục', 'Save the report in the output directory.', 'Hãy lưu báo cáo trong thư mục đầu ra.', 'Cấu hình đường dẫn.'),
        W('library', '/ˈlaɪbreri/', 'n', 'thư viện', 'thư viện', 'Install the test library with pip.', 'Hãy cài thư viện test bằng pip.', 'Quản lý thư viện.'),
        W('inventory', '/ˈɪnvəntɔːri/', 'n', 'hàng tồn kho', 'tồn kho', 'The inventory count must stay positive.', 'Số hàng tồn kho phải luôn dương.', 'Test hàng hết.'),
        W('laboratory', '/ˈlæbrətɔːri/', 'n', 'phòng thí nghiệm', 'phòng thí nghiệm', 'The device laboratory has fifty phones.', 'Phòng thí nghiệm thiết bị có năm mươi điện thoại.', 'Phòng test thiết bị.')] },
      { id: 'thing', name: 'Việc & kết quả', color: 'c', words: [
        W('summary', '/ˈsʌməri/', 'n', 'bản tóm tắt', 'bản tóm tắt', 'Write a summary at the top of the bug.', 'Hãy viết một dòng tóm tắt ở đầu báo cáo lỗi.', 'Tiêu đề báo lỗi.'),
        W('category', '/ˈkætəɡɔːri/', 'n', 'danh mục', 'danh mục', 'Choose the right category for the bug.', 'Hãy chọn đúng danh mục cho lỗi.', 'Phân loại lỗi.'),
        W('history', '/ˈhɪstri/', 'n', 'lịch sử', 'lịch sử', 'Check the change history of the file.', 'Hãy kiểm tra lịch sử thay đổi của tệp.', 'Dùng Git để tìm lỗi.'),
        W('delivery', '/dɪˈlɪvəri/', 'n', 'sự giao hàng', 'giao hàng', 'The delivery status updates in real time.', 'Trạng thái giao hàng cập nhật theo thời gian thực.', 'Test theo dõi đơn hàng.')] }
    ] }
];
UNITS.push(...MORE12);
UNITS.sort((a, b) => a.no - b.no);
// Từ trùng với bảng từ flashcard của sách (chỉ ghi tiêu đề từ, không chép nội dung sách)
const BOOK = {
  1: ['alive', 'asleep', 'ahead', 'around'],
  2: ['adapt', 'adjust']
};
UNITS.forEach(u => (BOOK[u.no] || []).forEach(x => u.branches.forEach(b => b.words.forEach(w => { if (w.w === x) w.book = true; }))));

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
