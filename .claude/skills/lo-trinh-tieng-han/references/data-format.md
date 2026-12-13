# Cấu trúc `qa/korean-lv<id>.js`

```js
/* Dữ liệu cấp <id>: theo giáo trình "Tiếng Hàn tổng hợp <tên cấp>" (Quỹ Giao lưu Quốc tế Hàn Quốc).
   Chỉ gồm mục tiêu bài, bảng từ mới, ngữ pháp viết lại bằng lời riêng, bài nghe tự soạn. */
(function(){
const V=s=>s.trim().split('\n').map(l=>l.split('|'));
const lessons=[
{n:1,ko:'소개',vi:'Giới thiệu',p:31,           // p = trang in nơi bài bắt đầu
 goal:{skill:'…',vocab:'…',gram:'…',culture:'…'},   // 4 dòng mục tiêu, tiếng Việt
 extra:[                                            // tuỳ chọn: bảng từ theo chủ đề
  {h:'Quốc gia (나라)',head:['Hàn','Việt'],rows:V(`한국|Hàn Quốc
베트남|Việt Nam`)}],
 vocab:V(`국어국문학과|khoa ngữ văn
…`),                                               // bảng "새 단어"
 gram:[
  {t:'입니다',m:'là…',d:'giải thích bằng lời riêng',
   ex:[['화입니다.','Tôi là Hoa.'],['학생입니다.','Tôi là học sinh.']]}]},
// … các bài còn lại
];
const nghe={
 1:{
  a:[['저는 학생입니다.',['🎒 học sinh','👩‍⚕️ bác sĩ','👨‍🍳 đầu bếp'],0], /* ×5: [câu nghe, [3 lựa chọn "emoji nhãn"], chỉ số đúng 0..2] */ ],
  b:{l:['A: …','B: …'],s:[['câu khẳng định tiếng Hàn','nghĩa Việt',true], /* ×4 */]},
  c:{l:['A: …','B: …'],q:[['Câu hỏi tiếng Việt?',['đáp án 1','đáp án 2','đáp án 3'],1], /* ×3 */]},
  d:{r:'Quy tắc phát âm bằng tiếng Việt',w:['từ 1','từ 2'],s:['câu 1','câu 2']}
 }
};
window.KO_LV=window.KO_LV||{};
window.KO_LV[<id>]={lessons,nghe};
})();
```

## Ràng buộc mà trang và script phụ thuộc
- Dòng hội thoại bắt đầu `A: ` hoặc `B: `. Phần sau dấu hai chấm là câu đọc. Gói chuỗi chuẩn hoá giống `say()` trong trang: bỏ phần sau `/` hoặc `(`, cắt khoảng trắng.
- `vocab` mỗi dòng có đúng một dấu `|`, cột trái là tiếng Hàn.
- `a`: 5 mục, mỗi mục có 3 lựa chọn; chỉ số đúng 0, 1 hoặc 2. Emoji ở đầu mỗi lựa chọn, cách nhãn bằng một khoảng trắng.
- `b.s`: 4 câu; `c.q`: 3 câu, mỗi câu 3 đáp án. Trang tự xáo thứ tự đáp án `c`.
- `d`: `w` và `s` là chuỗi tiếng Hàn đọc được (không để ký tự lạ).
- Khoá `n` của bài là 1, 2, 3… trong cấp. Khoá `nghe` trùng `n`.
- Không thêm trường lạ. Trang chỉ đọc các trường ở trên.
