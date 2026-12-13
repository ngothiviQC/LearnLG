/* Ghi chú cách đọc từng câu cho phần Shadowing: window.DICTATION_PRO[idBài][sốCâu(từ 0)] = { m: câu có đánh dấu, n: ghi chú }
   Dấu: *từ* = nhấn mạnh (gạch chân đậm) · {a b} = đọc nối, liền hơi (cung nối bên dưới) · <từ> = đọc nhẹ, lướt (mờ, gạch chấm)
   Chữ trong m, bỏ hết dấu, phải trùng đúng câu gốc (nếu lệch thì trang bỏ qua, hiện câu thường). */
window.DICTATION_PRO = {
  'inter-01': {
    15: { m: 'Well … you {*ought* <to>} {<at> *least*} {have <a>} *physical* {*before* <you>} *begin*.',
          n: 'ought to → “ô-tờ” (to đọc lướt thành /tə/) · at least → “ợt-lít” nối liền · have a → “hávờ” nối · nhấn mạnh ought / least / physical / before / begin, lên giọng ở physical rồi xuống ở begin.' }
  }
};
