---
name: lo-trinh-tieng-han
description: Tạo lộ trình học tiếng Hàn cho một cấp mới (Sơ cấp 2, Trung cấp 1, Trung cấp 2, Cao cấp 1, 2) từ giáo trình PDF "Tiếng Hàn tổng hợp" của Quỹ Giao lưu Quốc tế Hàn Quốc, theo đúng mẫu Sơ cấp 1 trong qa/korean.html. Gồm đọc sách scan, soạn từ mới và ngữ pháp bằng lời riêng, soạn bài nghe tự viết (không dùng CD hay lời thoại của sách), tạo audio giọng máy, kiểm tra và đưa lên trang. Dùng khi người dùng nói "làm lộ trình Sơ cấp 2", "thêm cấp Trung cấp", "tạo korean-lv3", "đóng gói bài tiếng Hàn", hoặc đưa file giáo trình tiếng Hàn (Ebook / Bai Tap / Nghe) để dựng bài học.
---

# Lộ trình tiếng Hàn theo từng cấp

Skill này lặp lại quy trình đã làm cho **Sơ cấp 1** (15 bài, 363 từ, 51 điểm ngữ pháp, 15 bài nghe tự soạn) cho các tập tiếp theo của bộ giáo trình.

## Trang đã có sẵn khung

`qa/korean.html` có thanh tab 6 cấp (xem mảng `LEVELS`): Sơ cấp 1, Sơ cấp 2, Trung cấp 1, Trung cấp 2, Cao cấp 1, Cao cấp 2 (tập 1 đến 6 của giáo trình). Cấp nào chưa có dữ liệu thì hiện "đang được soạn". Thêm một cấp = thêm đúng một file `qa/korean-lv<id>.js`, không sửa HTML. Tiến độ lưu theo khoá `lt-han-book-v1` với khoá `<id>-<số bài>` cho cấp ≥ 2.

Tên tab do người dùng đặt (Sơ cấp 1, 2, Trung cấp 1, 2...). Tập 5 và 6 của sách là "Cao cấp", nên dùng tab Cao cấp 1, 2. Đổi tên trong `LEVELS` nếu người dùng muốn khác.

## Quy tắc không thương lượng

1. **Bản quyền.** Không đưa lên trang hay repo: audio CD của sách, lời thoại, bài đọc, bài tập hay đáp án nguyên văn. Chỉ lấy: mục tiêu bài, bảng từ mới (từ + nghĩa), ngữ pháp **viết lại bằng lời riêng** với ví dụ ngắn. Bài nghe phải **tự soạn**. Người dùng đã nói rõ CD "có vẻ không được phép dùng".
2. **Tài liệu gốc không đưa vào git.** PDF, zip, ảnh trang đều để ngoài repo (thư mục scratchpad hoặc `qa/audio-han/`, đã gitignore). Giải nén vào thư mục mới, chạy Python bằng `python -I`.
3. **Chỉ chép những gì đã đọc.** Không gõ từ vựng hay ngữ pháp từ trí nhớ. Lần đầu làm Sơ cấp 1 đã gõ nhầm bảng phát âm từ trí nhớ và phải làm lại. Mỗi bài phải đọc ảnh trang rồi mới nhập.
4. **Không tự gắn dấu "đã kiểm"** khi chưa đối chiếu thật.
5. Hỏi trước khi làm điều khó hoàn tác hoặc công khai: đẩy audio lên repo công khai `LearnLG_audio`, xoá file, đẩy nhánh, mở PR.
6. Trả lời người dùng bằng tiếng Việt.

## Quy trình

### 0. Chuẩn bị
- Xác định tập: H2 = Sơ cấp 2 (id 2), H3 = Trung cấp 1 (id 3), H4 = Trung cấp 2 (id 4), H5 = Cao cấp 1 (id 5), H6 = Cao cấp 2 (id 6). Mỗi zip có: Ebook PDF, Bài tập PDF, zip Nghe (CD).
- Giải nén PDF vào thư mục riêng ngoài repo. Nếu việc giải nén bị chặn quyền, dừng và nhờ người dùng cho phép, đừng đổi cách làm để lách.
- Các PDF là **ảnh scan, không có text**. Đọc bằng PyMuPDF (`import pymupdf`) render ra PNG rồi dùng công cụ Read xem ảnh. Không cài thêm OCR nếu bị từ chối. Chỉ số trang PDF 0-based khác số trang in; kiểm bằng cách xem vài trang đầu rồi lập công thức (Sơ cấp 1: bài n bắt đầu ở trang in 31+20(n−1), trang phát âm = trang bắt đầu + 17).
- Đếm số bài, tên bài Hàn–Việt, trang bắt đầu từng bài từ **mục lục**. Mục lục mỗi tập khác nhau (Trung cấp có thể không có phần Hangul).

### 1. Dữ liệu bài học: `qa/korean-lv<id>.js`
Đọc `references/data-format.md` để biết cấu trúc đầy đủ. Mỗi bài lấy từ sách:
- `goal` (4 dòng mục tiêu), `vocab` (bảng "새 단어" cuối bài, dạng `từ|nghĩa`), `gram` (mỗi điểm ngữ pháp: tên, nghĩa, giải thích **bằng lời riêng**, 2 đến 4 ví dụ ngắn có nghĩa tiếng Việt), `extra` (bảng từ theo chủ đề nếu bài có).
- Tập Trung cấp trở lên có nhiều ngữ pháp dạng liên kết câu (-는데, -(으)ㄹ 텐데, -게 되다…). Ví dụ phải tự đặt, đừng chép câu của sách.

### 2. Bài nghe tự soạn (cùng file)
Mỗi bài có đủ 4 phần `a` (nghe chọn hình emoji), `b` (hội thoại đúng/sai), `c` (hội thoại + 3 câu trắc nghiệm), `d` (phát âm: quy tắc + từ + câu). Soạn theo từ vựng và ngữ pháp **của bài đó**, hội thoại mới hoàn toàn.
- Ở cấp cao, thay vì chọn hình, phần `a` nên là câu có tình huống mà emoji vẫn diễn tả được (thời tiết, hành động, đồ vật, nơi chốn). Giữ đủ 3 lựa chọn có đúng 1 đáp án.
- Phân bố đáp án `a` gần đều 0/1/2. Phần `c` đã được xáo thứ tự khi hiển thị, nhưng vẫn nên rải đều. Phần `b` khoảng nửa đúng nửa sai.
- Trung cấp/Cao cấp: hội thoại dài hơn (6 đến 10 lượt), câu hỏi hiểu ý chứ không chỉ tìm từ.

### 3. Kiểm tra dữ liệu
```
node .claude/skills/lo-trinh-tieng-han/scripts/validate_level.js qa/korean-lv2.js 2
```
Script nạp file, kiểm cấu trúc từng bài, đếm từ/ngữ pháp, báo mảng thiếu, đáp án ngoài khoảng, phân bố đáp án. Exit 0 = đạt, 1 = lỗi. Sửa đến khi đạt.

### 4. Audio giọng máy
```
node .claude/skills/lo-trinh-tieng-han/scripts/collect_audio.js qa/korean-lv2.js 2 <thư mục tạm>
python -I .claude/skills/lo-trinh-tieng-han/scripts/gen_audio.py <thư mục tạm> <thư mục repo LearnLG_audio>
```
- `collect_audio.js` gom mọi chuỗi cần đọc (từ vựng, ví dụ ngữ pháp, câu `a`, từ/câu `d`) thành `tts.json` với tên file `tts/<cyrb53(chuỗi đã chuẩn hoá)>.mp3` giống hệt cách trang tính trong `say()`, và gom hội thoại `b`/`c` thành `dialogs.json`. Tên file hội thoại cấp ≥ 2 là `L<id>-<bài><b|c>.mp3`, không đè file cấp 1 (`L<bài><b|c>.mp3`).
- `gen_audio.py` dùng edge-tts: A = `ko-KR-SunHiNeural` (nữ), B = `ko-KR-InJoonNeural` (nam), nghỉ 0,7 giây giữa các lượt, ghép bằng ffmpeg, mono 48 kbps. Cần `python -I`, đã cài `edge-tts`, và `ffmpeg` trên PATH. Bỏ qua file đã có.
- Trang đã tự chọn tên file theo cấp (`lvPre` trong `korean.html`): cấp 1 là `nghe/L<n>b.mp3`, cấp ≥ 2 là `nghe/L<id>-<n>b.mp3`. Đã thử bằng dữ liệu giả: đúng tên, tiến độ lưu riêng, cấp 1 không bị ảnh hưởng.
- Đẩy `tts/` và `nghe/` lên `ngothiviQC/LearnLG_audio` (nhánh `main`, GitHub Pages) **chỉ sau khi người dùng đồng ý**. Chờ Pages triển khai rồi `curl -r 0-50` kiểm từng URL mẫu trả 206.

### 5. Kiểm trên trang
Chạy `python -m http.server <cổng>` từ `qa/` (chỉ tắt tiến trình mình đã bật), mở `korean.html` trong trình duyệt có sẵn của app và kiểm:
- Bấm tab cấp mới: hiện đúng số bài, tiêu đề, "Đã học x/y".
- Mở vài bài: bảng từ mới có nút loa đứng trước chữ Hàn, ví dụ ngữ pháp, 5 câu chọn hình (chọn đúng thì tô xanh và hiện nhãn), đúng/sai, trắc nghiệm, audio hai file tải được (đo `duration`).
- Nút "Đánh dấu đã học xong" lưu và đổi tiến độ, không ảnh hưởng cấp khác.
- Console không có lỗi mới.
Nghe bằng tai thì không kiểm được, phải nói rõ điều đó.

### 6. Chốt
Commit `korean-lv<id>.js` (và chỉ file đó + `korean.html` nếu có sửa), thêm vào `.gitignore` mọi file chứa nội dung sách nguyên văn. Báo người dùng đã kiểm gì, chưa kiểm gì, rồi hỏi một câu về việc đẩy nhánh/audio.

## Ước lượng công việc
Mỗi tập 12–15 bài. Mỗi bài cần đọc khoảng 8 đến 12 trang scan. Làm từng tập một, xong và kiểm xong tập này mới sang tập sau. Có thể chia theo nhóm 3 đến 5 bài rồi chạy `validate_level.js` sau mỗi nhóm.
