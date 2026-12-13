/* 11 buổi Hangul, soạn theo phần "Tiếng Hàn và chữ Hangeul" (trang 19–30) của giáo trình, buổi 10–11 là biến âm */
const L=(t,r)=>({t,r});
const SESS=[
 {
  "n": 1,
  "title": "Hangul ra đời thế nào và vận hành ra sao",
  "goal": "Hiểu nguyên lý của chữ Hàn trước khi học từng chữ cái: bao nhiêu ký tự, viết theo thứ tự nào, ghép khối ra sao.",
  "intro": [
   "Hangul (한글) do vua Sejong cùng các học giả triều Joseon sáng tạo, công bố năm 1443. Trước đó người Hàn dùng chữ Hán, vừa nhiều vừa phức tạp nên dân thường rất khó học. Vì vậy chữ mới được làm ra để dễ học và khớp với âm tiếng Hàn. Tên ban đầu là 훈민정음 (Huấn dân chính âm), nghĩa là \"những âm đúng để dạy cho dân\".",
   "Đây là chữ ghi âm, giống chữ quốc ngữ: mỗi ký tự là một âm. Hiện có 40 ký tự: 19 phụ âm và 21 nguyên âm. Lúc mới tạo có 17 phụ âm và 17 nguyên âm. Các chữ ㆁ, ㆆ, △ và nguyên âm ・ nay không còn dùng.",
   "Phụ âm tạo theo hình cơ quan phát âm. Chỉ có 5 phụ âm cơ bản được vẽ từ hình dáng bộ phận phát âm: ㄱ (gốc lưỡi chạm ngạc mềm), ㄴ (đầu lưỡi chạm lợi trên), ㅁ (hình miệng), ㅅ (hình răng), ㅇ (hình cổ họng). 12 phụ âm còn lại được tạo bằng cách thêm nét vào các chữ cơ bản theo độ mạnh của âm. Ví dụ ㄱ → ㅋ, ㄴ → ㄷ → ㅌ, ㅁ → ㅂ → ㅍ, ㅅ → ㅈ → ㅊ, ㅇ → ㅎ.",
   "Nguyên âm tạo theo tam tài (trời, đất, người). Ba nguyên âm gốc là ・ (hình tròn của trời, nay không dùng), ㅡ (mặt đất bằng phẳng), ㅣ (dáng người đứng). Mọi nguyên âm khác ghép từ ba nét đó. Mẹo nhớ: nét ngắn nằm bên phải là ㅏ, bên trái là ㅓ, phía trên là ㅗ, phía dưới là ㅜ.",
   "Thứ tự viết: viết từ trên xuống dưới và từ trái sang phải. Nguyên âm có 10 nguyên âm cơ bản và 11 nguyên âm mở rộng (ghép từ các nguyên âm cơ bản). Phụ âm có 14 phụ âm cơ bản và 5 phụ âm đôi (lặp lại phụ âm cơ bản).",
   "Cách xếp thành chữ: ký tự không viết thành hàng ngang như chữ Việt mà gom thành một khối vuông gọi là âm tiết (음절). Mỗi khối có ít nhất một phụ âm đầu và một nguyên âm. Nguyên âm đứng thẳng (ㅏ ㅑ ㅓ ㅕ ㅣ) thì phụ âm nằm bên trái. Nguyên âm nằm ngang (ㅗ ㅛ ㅜ ㅠ ㅡ) thì phụ âm nằm phía trên. Có thể có thêm phụ âm cuối nằm dưới cùng (patchim)."
  ],
  "tables": [
   {
    "h": "Ba bước ghép khối",
    "head": [
     "Phụ âm",
     "Nguyên âm",
     "Âm tiết"
    ],
    "rows": [
     [
      "ㄱ",
      "ㅏ",
      "가 (ga)"
     ],
     [
      "ㅅ",
      "ㅗ",
      "소 (sô)"
     ],
     [
      "ㅎ",
      "ㅘ",
      "화 (hoa)"
     ]
    ]
   }
  ],
  "ex": [
   "Nguyên âm ㅗ nằm ngang hay đứng? Phụ âm đặt ở đâu so với nó?",
   "Chữ 가 gồm những ký tự nào, phụ âm nằm ở bên nào?",
   "Tiếng Hàn hiện đại có bao nhiêu phụ âm và nguyên âm?",
   "Viết theo thứ tự nào: trên→dưới hay dưới→trên?"
  ],
  "ans": "1) Nằm ngang, phụ âm ở phía trên. 2) ㄱ + ㅏ, phụ âm bên trái. 3) 19 phụ âm và 21 nguyên âm (40 ký tự). 4) Trên xuống dưới, trái sang phải."
 },
 {
  "n": 2,
  "title": "10 nguyên âm cơ bản",
  "goal": "Đọc và viết đúng 10 nguyên âm cơ bản, biết thứ tự nét.",
  "aud": [
   1
  ],
  "intro": [
   "Nguyên âm không đứng một mình trong khối. Khi chưa có phụ âm đầu thì dùng ㅇ giữ chỗ, ㅇ đứng đầu không đọc. Vì vậy 아 đọc là \"a\", 이 đọc là \"i\".",
   "Nghe track 01 trong đĩa CD rồi đọc theo từng chữ. Quy luật: các nguyên âm có \"y\" (ㅑ ㅕ ㅛ ㅠ) chỉ thêm một nét ngắn so với nguyên âm gốc (ㅏ ㅓ ㅗ ㅜ).",
   "Chú ý ba cặp dễ nhầm: ㅓ (ơ, miệng mở) và ㅗ (ô, môi tròn); ㅜ (u, môi tròn) và ㅡ (ư, môi dẹt, khoé môi kéo ngang)."
  ],
  "letters": {
   "h": "10 nguyên âm cơ bản",
   "rows": [
    {
     "c": "ㅏ",
     "name": "아",
     "ipa": "[a]",
     "vn": "a",
     "steps": "① nét sổ thẳng từ trên xuống; ② nét ngang ngắn bên phải, ở giữa nét sổ"
    },
    {
     "c": "ㅑ",
     "name": "야",
     "ipa": "[ja]",
     "vn": "ya",
     "steps": "① nét sổ thẳng; ②, ③ hai nét ngang ngắn bên phải (trên rồi dưới)"
    },
    {
     "c": "ㅓ",
     "name": "어",
     "ipa": "[ə]",
     "vn": "ơ",
     "steps": "① nét ngang ngắn bên trái, ở giữa; ② nét sổ thẳng từ trên xuống"
    },
    {
     "c": "ㅕ",
     "name": "여",
     "ipa": "[jə]",
     "vn": "yơ",
     "steps": "①, ② hai nét ngang ngắn bên trái (trên rồi dưới); ③ nét sổ thẳng"
    },
    {
     "c": "ㅗ",
     "name": "오",
     "ipa": "[o]",
     "vn": "ô",
     "steps": "① nét sổ ngắn chấm lên phía trên; ② nét ngang dài ở dưới"
    },
    {
     "c": "ㅛ",
     "name": "요",
     "ipa": "[jo]",
     "vn": "yô",
     "steps": "①, ② hai nét sổ ngắn (trái rồi phải); ③ nét ngang dài ở dưới"
    },
    {
     "c": "ㅜ",
     "name": "우",
     "ipa": "[u]",
     "vn": "u",
     "steps": "① nét ngang dài ở trên; ② nét sổ ngắn chạy xuống dưới"
    },
    {
     "c": "ㅠ",
     "name": "유",
     "ipa": "[ju]",
     "vn": "yu",
     "steps": "① nét ngang dài ở trên; ②, ③ hai nét sổ ngắn xuống dưới (trái rồi phải)"
    },
    {
     "c": "ㅡ",
     "name": "으",
     "ipa": "[ɨ]",
     "vn": "ư",
     "steps": "① một nét ngang, từ trái sang phải"
    },
    {
     "c": "ㅣ",
     "name": "이",
     "ipa": "[i]",
     "vn": "i",
     "steps": "① một nét sổ thẳng, từ trên xuống"
    }
   ]
  },
  "tables": [
   {
    "h": "Luyện đọc",
    "head": [
     "Từ",
     "Nghĩa",
     "Gần đúng"
    ],
    "rows": [
     [
      "아이",
      "đứa trẻ",
      "a-i"
     ],
     [
      "오이",
      "dưa chuột",
      "ô-i"
     ],
     [
      "우유",
      "sữa",
      "u-yu"
     ],
     [
      "이",
      "răng / số 2 / này",
      "i"
     ],
     [
      "오",
      "số 5",
      "ô"
     ],
     [
      "아야",
      "ái chà (kêu đau)",
      "a-ya"
     ],
     [
      "여우",
      "con cáo",
      "yơ-u"
     ],
     [
      "이유",
      "lý do",
      "i-yu"
     ]
    ]
   }
  ],
  "ex": [
   "Đọc to và viết mỗi chữ 5 lần theo thứ tự nét: 아, 야, 어, 여, 오, 요, 우, 유, 으, 이.",
   "Che cột phiên âm rồi đọc: 이, 우, 으, 어, 오, 아.",
   "Đọc liên tiếp 오 và 어 năm lần, chú ý hình môi.",
   "Cặp nào chỉ khác nhau một nét ngắn? Kể tên 4 cặp."
  ],
  "ans": "Bốn cặp: ㅏ/ㅑ, ㅓ/ㅕ, ㅗ/ㅛ, ㅜ/ㅠ."
 },
 {
  "n": 3,
  "title": "9 phụ âm nhẹ và ghép âm tiết",
  "goal": "Đọc và viết 9 phụ âm đầu tiên, ghép với nguyên âm thành âm tiết.",
  "aud": [
   3
  ],
  "intro": [
   "Phụ âm không đọc được khi đứng một mình. Phải ghép với nguyên âm mới thành tiếng (ví dụ ㄱ + ㅏ = 가).",
   "Bốn phụ âm ㄱ ㄷ ㅂ ㅈ đứng đầu câu/từ đọc nhẹ như c, t, p, ch. Ở giữa hai nguyên âm chúng đọc vang như g, d, b, j. Người Việt thường tự nhiên đọc đúng, không cần cố ý đổi.",
   "ㄹ đứng đầu chỉ hơi chạm lưỡi (giữa r và l). ㅇ đứng đầu không có âm, đứng cuối đọc \"ng\"."
  ],
  "letters": {
   "h": "9 phụ âm nhẹ",
   "rows": [
    {
     "c": "ㄱ",
     "name": "기역",
     "ipa": "[k], [g]",
     "vn": "c, g",
     "steps": "① một nét ngang rồi gập xuống, viết liền"
    },
    {
     "c": "ㄴ",
     "name": "니은",
     "ipa": "[n]",
     "vn": "n",
     "steps": "① nét sổ xuống rồi gập sang phải, viết liền"
    },
    {
     "c": "ㄷ",
     "name": "디귿",
     "ipa": "[t], [d]",
     "vn": "t / đ",
     "steps": "① nét ngang trên; ② nét sổ xuống rồi gập sang phải (như ㄴ)"
    },
    {
     "c": "ㄹ",
     "name": "리을",
     "ipa": "[r], [l]",
     "vn": "r, l",
     "steps": "3 nét: ㄱ nhỏ ở trên, nét giữa chạy sang phải, nét ngang ở dưới cùng"
    },
    {
     "c": "ㅁ",
     "name": "미음",
     "ipa": "[m]",
     "vn": "m",
     "steps": "① sổ trái; ② ngang trên rồi sổ phải; ③ nét ngang đáy, khép kín"
    },
    {
     "c": "ㅂ",
     "name": "비읍",
     "ipa": "[p], [b]",
     "vn": "b (p)",
     "steps": "① sổ trái; ② sổ phải; ③ nét ngang giữa; ④ nét ngang đáy"
    },
    {
     "c": "ㅅ",
     "name": "시옷",
     "ipa": "[s], [ʃ]",
     "vn": "x",
     "steps": "① nét phẩy xuống trái; ② nét mác xuống phải"
    },
    {
     "c": "ㅇ",
     "name": "이응",
     "ipa": "[ŋ]",
     "vn": "ng",
     "steps": "① một vòng tròn. Đứng đầu âm tiết thì không đọc, đứng cuối đọc \"ng\""
    },
    {
     "c": "ㅈ",
     "name": "지읒",
     "ipa": "[c]",
     "vn": "ch",
     "steps": "nét ngang ở trên, rồi viết ㅅ ở dưới nét ngang"
    }
   ]
  },
  "tables": [
   {
    "h": "Luyện đọc",
    "head": [
     "Từ",
     "Nghĩa",
     "Gần đúng"
    ],
    "rows": [
     [
      "나",
      "tôi (thân mật)",
      "na"
     ],
     [
      "나무",
      "cây",
      "na-mu"
     ],
     [
      "가수",
      "ca sĩ",
      "ka-su"
     ],
     [
      "모자",
      "mũ",
      "mô-cha"
     ],
     [
      "구두",
      "giày da",
      "ku-đu"
     ],
     [
      "다리",
      "chân / cầu",
      "ta-ri"
     ],
     [
      "바다",
      "biển",
      "pa-ta"
     ],
     [
      "고기",
      "thịt",
      "kô-gi"
     ],
     [
      "지도",
      "bản đồ",
      "chi-đô"
     ],
     [
      "라디오",
      "radio",
      "ra-đi-ô"
     ],
     [
      "바나나",
      "chuối",
      "pa-na-na"
     ]
    ]
   }
  ],
  "ex": [
   "Đọc 54 âm tiết (9 phụ âm × 6 nguyên âm ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ), mỗi hàng 3 lần. Ví dụ ㄱ: 가 거 고 구 그 기.",
   "Điền chữ còn thiếu: 나__ (cây), 모__ (mũ), 바__ (biển).",
   "Ghép 3 từ mới bằng các âm tiết đã học, đọc to."
  ],
  "ans": "나무, 모자, 바다."
 },
 {
  "n": 4,
  "title": "5 phụ âm bật hơi ㅊ ㅋ ㅌ ㅍ ㅎ",
  "goal": "Phân biệt phụ âm nhẹ và phụ âm bật hơi.",
  "aud": [
   3
  ],
  "intro": [
   "ㅊ ㅋ ㅌ ㅍ là các âm bật hơi: đẩy mạnh luồng không khí ra qua miệng. ㅎ là âm h.",
   "Mẹo kiểm tra: đặt tờ giấy mỏng trước miệng. Đọc 카, 타, 파, 차 thì giấy phải bay. Đọc 가, 다, 바, 자 thì giấy gần như không động."
  ],
  "letters": {
   "h": "5 phụ âm bật hơi",
   "rows": [
    {
     "c": "ㅊ",
     "name": "치읓",
     "ipa": "[tɕʰ]",
     "vn": "ch' (bật hơi)",
     "steps": "① nét chấm ngắn ở trên cùng; rồi viết ㅈ (ngang + ㅅ) bên dưới"
    },
    {
     "c": "ㅋ",
     "name": "키읔",
     "ipa": "[kʰ]",
     "vn": "kh",
     "steps": "viết ㄱ rồi thêm một nét ngang ngắn ở giữa"
    },
    {
     "c": "ㅌ",
     "name": "티읕",
     "ipa": "[tʰ]",
     "vn": "th",
     "steps": "viết ㄷ rồi thêm một nét ngang ngắn ở giữa"
    },
    {
     "c": "ㅍ",
     "name": "피읖",
     "ipa": "[pʰ]",
     "vn": "ph (p')",
     "steps": "① nét ngang trên; ② sổ trái; ③ sổ phải; ④ nét ngang dưới"
    },
    {
     "c": "ㅎ",
     "name": "히읗",
     "ipa": "[h]",
     "vn": "h",
     "steps": "① nét ngang ngắn ở trên; ② nét ngang dài; ③ vòng tròn ㅇ ở dưới"
    }
   ]
  },
  "tables": [
   {
    "h": "Luyện đọc",
    "head": [
     "Từ",
     "Nghĩa",
     "Gần đúng"
    ],
    "rows": [
     [
      "커피",
      "cà phê",
      "khơ-phi"
     ],
     [
      "코",
      "mũi",
      "khô"
     ],
     [
      "토마토",
      "cà chua",
      "thô-ma-thô"
     ],
     [
      "파티",
      "tiệc",
      "pha-thi"
     ],
     [
      "포도",
      "nho",
      "phô-đô"
     ],
     [
      "치마",
      "váy",
      "chi-ma"
     ],
     [
      "치즈",
      "phô mai",
      "chi-chư"
     ],
     [
      "하나",
      "một",
      "ha-na"
     ],
     [
      "호수",
      "hồ",
      "hô-su"
     ],
     [
      "휴지",
      "giấy vệ sinh",
      "hyu-chi"
     ],
     [
      "카메라",
      "máy ảnh",
      "kha-mê-ra"
     ],
     [
      "피아노",
      "đàn piano",
      "phi-a-nô"
     ]
    ]
   },
   {
    "h": "Ba nhóm phụ âm (theo cách phát âm)",
    "head": [
     "Nhóm",
     "Chữ"
    ],
    "rows": [
     [
      "Phụ âm nhẹ",
      "ㄱ ㄷ ㅂ ㅅ ㅈ"
     ],
     [
      "Phụ âm bật hơi",
      "ㅋ ㅌ ㅍ ㅊ"
     ],
     [
      "Phụ âm căng",
      "ㄲ ㄸ ㅃ ㅆ ㅉ"
     ]
    ]
   }
  ],
  "ex": [
   "Đọc theo cặp: 가 / 카, 다 / 타, 바 / 파, 자 / 차. Mỗi cặp 5 lần.",
   "Chọn đúng: ○피 (cà phê) = 커 / 거.",
   "Điền: 토마__ (cà chua)."
  ],
  "ans": "커. 토."
 },
 {
  "n": 5,
  "title": "5 phụ âm căng và ôn tập phụ âm",
  "goal": "Đọc phụ âm căng (không bật hơi, phát âm mạnh dứt khoát), rồi tự kiểm tra toàn bộ phụ âm.",
  "aud": [
   4
  ],
  "intro": [
   "Phụ âm đôi viết bằng cách lặp lại phụ âm cơ bản. Khi đọc, cơ ở cổ họng và lưỡi căng lên, không thở hơi ra. Tờ giấy trước miệng không bay.",
   "Tự kiểm tra sau khi học xong phụ âm (đọc to, không nhìn phiên âm): 아이, 모자, 개, 여자, 커피, 토마토, 포도, 치마, 호수, 시계. Rồi nghe hoặc nhờ người đọc và viết lại: 나무, 바다, 오이, 우유, 하나."
  ],
  "letters": {
   "h": "5 phụ âm đôi (căng)",
   "rows": [
    {
     "c": "ㄲ",
     "name": "쌍기역",
     "ipa": "[kk]",
     "vn": "c căng",
     "steps": "viết ㄱ hai lần cạnh nhau"
    },
    {
     "c": "ㄸ",
     "name": "쌍디귿",
     "ipa": "[tt]",
     "vn": "t căng",
     "steps": "viết ㄷ hai lần cạnh nhau"
    },
    {
     "c": "ㅃ",
     "name": "쌍비읍",
     "ipa": "[pp]",
     "vn": "b căng",
     "steps": "viết ㅂ hai lần cạnh nhau"
    },
    {
     "c": "ㅆ",
     "name": "쌍시옷",
     "ipa": "[ss]",
     "vn": "x căng",
     "steps": "viết ㅅ hai lần cạnh nhau"
    },
    {
     "c": "ㅉ",
     "name": "쌍지읒",
     "ipa": "[jj]",
     "vn": "ch căng",
     "steps": "viết ㅈ hai lần cạnh nhau"
    }
   ]
  },
  "tables": [
   {
    "h": "Luyện đọc",
    "head": [
     "Từ",
     "Nghĩa",
     "Gần đúng"
    ],
    "rows": [
     [
      "아빠",
      "bố",
      "a-ppa"
     ],
     [
      "오빠",
      "anh (em gái gọi)",
      "ô-ppa"
     ],
     [
      "토끼",
      "con thỏ",
      "thô-kki"
     ],
     [
      "아저씨",
      "chú",
      "a-chơ-ssi"
     ],
     [
      "꼬리",
      "đuôi",
      "kkô-ri"
     ],
     [
      "뿌리",
      "rễ",
      "ppu-ri"
     ],
     [
      "어깨",
      "vai",
      "ơ-kke"
     ],
     [
      "짜다",
      "mặn",
      "cha-ta (ch căng)"
     ],
     [
      "쓰다",
      "viết / dùng",
      "ssư-ta"
     ],
     [
      "예쁘다",
      "đẹp",
      "yê-ppư-ta"
     ]
    ]
   }
  ],
  "ex": [
   "Đọc theo từng bộ ba, mỗi bộ 5 lần: 가 / 카 / 까, 다 / 타 / 따, 바 / 파 / 빠, 자 / 차 / 짜, 사 / 싸.",
   "Điền: 바나__ (chuối), 오__ (dưa chuột), 우__ (sữa), 여__ (phụ nữ), 가__ (ca sĩ)."
  ],
  "ans": "나, 이, 유, 자, 수. Đúng 12/15 trở lên là ổn. Dưới đó thì học lại buổi 3 và 4."
 },
 {
  "n": 6,
  "title": "11 nguyên âm mở rộng",
  "goal": "Đọc và viết 11 nguyên âm ghép, hiểu công thức ghép.",
  "aud": [
   2
  ],
  "intro": [
   "Nguyên âm mở rộng được tạo bằng cách ghép các nguyên âm cơ bản: ㅐ = ㅏ + ㅣ, ㅒ = ㅑ + ㅣ, ㅔ = ㅓ + ㅣ. Các chữ còn lại cũng ghép theo công thức ghi ở từng chữ.",
   "Trong tiếng Hàn hiện đại, ㅐ và ㅔ đọc gần như giống nhau, ba chữ ㅙ ㅚ ㅞ cũng gần như không khác. Khi nghe không cần phân biệt, nhưng phải nhớ mặt chữ khi viết.",
   "ㅢ có hai cách đọc: đầu từ đọc \"ưi\", giữa từ có thể đọc \"i\" (의사 đọc \"ưi-sa\")."
  ],
  "letters": {
   "h": "11 nguyên âm mở rộng",
   "rows": [
    {
     "c": "ㅐ",
     "name": "애",
     "ipa": "[ɛ]",
     "vn": "e",
     "steps": "ㅏ + ㅣ: ① sổ trái; ② nét ngang ngắn; ③ sổ phải"
    },
    {
     "c": "ㅒ",
     "name": "얘",
     "ipa": "[jɛ]",
     "vn": "ye",
     "steps": "ㅑ + ㅣ: ① sổ trái; ②, ③ hai nét ngang ngắn; ④ sổ phải"
    },
    {
     "c": "ㅔ",
     "name": "에",
     "ipa": "[e]",
     "vn": "ê",
     "steps": "ㅓ + ㅣ: ① nét ngang ngắn; ② sổ trái; ③ sổ phải"
    },
    {
     "c": "ㅖ",
     "name": "예",
     "ipa": "[je]",
     "vn": "yê",
     "steps": "ㅕ + ㅣ: ①, ② hai nét ngang ngắn; ③ sổ trái; ④ sổ phải"
    },
    {
     "c": "ㅘ",
     "name": "와",
     "ipa": "[wa]",
     "vn": "oa",
     "steps": "ㅗ + ㅏ: viết ㅗ trước (①②), rồi ㅏ (③④)"
    },
    {
     "c": "ㅙ",
     "name": "왜",
     "ipa": "[wɛ]",
     "vn": "ue / oe",
     "steps": "ㅗ + ㅐ: viết ㅗ (①②), rồi ㅐ (③④⑤)"
    },
    {
     "c": "ㅚ",
     "name": "외",
     "ipa": "[we]",
     "vn": "oê",
     "steps": "ㅗ + ㅣ: viết ㅗ (①②), rồi ㅣ (③)"
    },
    {
     "c": "ㅝ",
     "name": "워",
     "ipa": "[wo]",
     "vn": "uơ",
     "steps": "ㅜ + ㅓ: viết ㅜ (①②), rồi ㅓ (③④)"
    },
    {
     "c": "ㅞ",
     "name": "웨",
     "ipa": "[we]",
     "vn": "uê",
     "steps": "ㅜ + ㅔ: viết ㅜ (①②), rồi ㅔ (③④⑤)"
    },
    {
     "c": "ㅟ",
     "name": "위",
     "ipa": "[wi]",
     "vn": "uy",
     "steps": "ㅜ + ㅣ: viết ㅜ (①②), rồi ㅣ (③)"
    },
    {
     "c": "ㅢ",
     "name": "의",
     "ipa": "[ɨi]",
     "vn": "ui",
     "steps": "ㅡ + ㅣ: ① nét ngang; ② nét sổ"
    }
   ]
  },
  "tables": [
   {
    "h": "Luyện đọc",
    "head": [
     "Từ",
     "Nghĩa",
     "Gần đúng"
    ],
    "rows": [
     [
      "야구",
      "bóng chày",
      "ya-gu"
     ],
     [
      "여자",
      "phụ nữ",
      "yơ-cha"
     ],
     [
      "요리",
      "nấu ăn",
      "yô-ri"
     ],
     [
      "유리",
      "kính",
      "yu-ri"
     ],
     [
      "개",
      "con chó",
      "ke"
     ],
     [
      "새",
      "con chim",
      "xe"
     ],
     [
      "네",
      "vâng",
      "nê"
     ],
     [
      "아기",
      "em bé",
      "a-gi"
     ],
     [
      "여기",
      "ở đây",
      "yơ-gi"
     ],
     [
      "거기",
      "ở đó",
      "kơ-gi"
     ],
     [
      "저기",
      "ở kia",
      "chơ-gi"
     ],
     [
      "시계",
      "đồng hồ",
      "xi-ghê"
     ]
    ]
   },
   {
    "h": "Luyện đọc",
    "head": [
     "Từ",
     "Nghĩa"
    ],
    "rows": [
     [
      "과일",
      "trái cây"
     ],
     [
      "사과",
      "táo"
     ],
     [
      "의사",
      "bác sĩ"
     ],
     [
      "의자",
      "ghế"
     ],
     [
      "회사",
      "công ty"
     ],
     [
      "가위",
      "cái kéo"
     ],
     [
      "귀",
      "tai"
     ],
     [
      "쥐",
      "chuột"
     ],
     [
      "왜",
      "tại sao"
     ],
     [
      "돼지",
      "con heo"
     ],
     [
      "뭐",
      "cái gì"
     ],
     [
      "와인",
      "rượu vang"
     ],
     [
      "웨이터",
      "bồi bàn"
     ]
    ]
   }
  ],
  "ex": [
   "Viết lại các từ trong bảng, mỗi từ 3 lần.",
   "Điền: 사__ (táo), 의__ (bác sĩ), 가__ (kéo).",
   "ㅜ + ㅣ = ? Nối: 개, 새, 네 với chó, chim, vâng."
  ],
  "ans": "과, 사, 위. ㅜ + ㅣ = ㅟ. 개 = chó, 새 = chim, 네 = vâng."
 },
 {
  "n": 7,
  "title": "Âm tiết: sáu kiểu ghép khối",
  "goal": "Biết đặt phụ âm, nguyên âm, patchim vào khối vuông, và đọc được 15 từ vựng đầu tiên.",
  "intro": [
   "Mỗi âm tiết có ít nhất một phụ âm và một nguyên âm. Âm đầu và âm cuối là phụ âm, âm giữa là nguyên âm.",
   "Nguyên âm đứng thẳng (ㅏ ㅑ ㅓ ㅕ ㅣ) thì phụ âm đầu ở bên trái. Nguyên âm nằm ngang (ㅗ ㅛ ㅜ ㅠ ㅡ) thì phụ âm đầu ở phía trên. Nguyên âm ghép (ㅟ, ㅘ…) chiếm phần bên phải và phía dưới phụ âm. Phụ âm cuối luôn nằm dưới cùng."
  ],
  "tables": [
   {
    "h": "Sáu kiểu ghép khối",
    "head": [
     "Kiểu",
     "Ví dụ",
     "Cách xếp"
    ],
    "rows": [
     [
      "Phụ âm + nguyên âm đứng",
      "아, 가",
      "phụ âm trái, nguyên âm phải"
     ],
     [
      "Phụ âm + nguyên âm ngang",
      "우, 구",
      "phụ âm trên, nguyên âm dưới"
     ],
     [
      "Ngang + patchim",
      "옥, 국",
      "phụ âm, nguyên âm, rồi phụ âm cuối dưới cùng"
     ],
     [
      "Đứng + patchim",
      "악, 각",
      "phụ âm trái, nguyên âm phải, patchim dưới"
     ],
     [
      "Nguyên âm ghép",
      "위, 귀",
      "phụ âm trên trái, nguyên âm ghép ôm bên phải và dưới"
     ],
     [
      "Ghép + patchim",
      "왁, 곽",
      "như trên, thêm patchim dưới cùng"
     ]
    ]
   },
   {
    "h": "Từ vựng (1)",
    "head": [
     "Từ",
     "Nghĩa"
    ],
    "rows": [
     [
      "오이",
      "dưa chuột"
     ],
     [
      "우유",
      "sữa"
     ],
     [
      "모자",
      "mũ"
     ],
     [
      "바지",
      "quần"
     ],
     [
      "치마",
      "váy"
     ],
     [
      "사과",
      "táo"
     ],
     [
      "고기",
      "thịt"
     ],
     [
      "시계",
      "đồng hồ"
     ],
     [
      "휴지",
      "giấy lau, khăn giấy"
     ],
     [
      "돼지",
      "con lợn"
     ]
    ]
   },
   {
    "h": "Từ vựng (2)",
    "head": [
     "Từ",
     "Nghĩa"
    ],
    "rows": [
     [
      "의자",
      "ghế"
     ],
     [
      "포도",
      "nho"
     ],
     [
      "피자",
      "bánh pizza"
     ],
     [
      "기차",
      "tàu hoả"
     ],
     [
      "토끼",
      "con thỏ"
     ]
    ]
   }
  ],
  "ex": [
   "Mỗi chữ sau thuộc kiểu nào: 가, 구, 국, 각, 귀, 곽?",
   "Đọc to 15 từ vựng, che nghĩa rồi nhớ nghĩa."
  ],
  "ans": "가 (đứng), 구 (ngang), 국 (ngang + patchim), 각 (đứng + patchim), 귀 (ghép), 곽 (ghép + patchim)."
 },
 {
  "n": 8,
  "title": "Patchim (phụ âm cuối)",
  "goal": "Đọc khối âm tiết có phụ âm cuối: 7 âm cuối và patchim đôi.",
  "intro": [
   "Phụ âm đứng cuối âm tiết gọi là patchim (받침). Tiếng Hàn chỉ có 7 âm ở vị trí này, nên các phụ âm khác khi làm patchim đều đổi cách đọc về một trong 7 âm đó.",
   "Mẹo: patchim dừng lại, không bật hơi. Khi đọc 책, miệng khép ở âm \"k\" mà không thở ra."
  ],
  "tables": [
   {
    "h": "Patchim có 7 cách đọc",
    "head": [
     "Patchim",
     "Đọc",
     "Ví dụ"
    ],
    "rows": [
     [
      "ㄱ ㅋ ㄲ",
      "[k]",
      "속, 부엌, 밖"
     ],
     [
      "ㄴ",
      "[n]",
      "문, 손, 편지"
     ],
     [
      "ㄷ ㅅ ㅈ ㅊ ㅌ ㅎ ㅆ",
      "[t]",
      "옷, 꽃, 끝, 듣다, 낮다, 파랗다, 있다"
     ],
     [
      "ㄹ",
      "[l]",
      "말, 술"
     ],
     [
      "ㅁ",
      "[m]",
      "솜, 밤"
     ],
     [
      "ㅂ ㅍ",
      "[p]",
      "밥, 앞"
     ],
     [
      "ㅇ",
      "[ng]",
      "방, 강"
     ]
    ]
   },
   {
    "h": "Patchim đôi (hai phụ âm cuối)",
    "head": [
     "Đọc theo phụ âm trước",
     "Ví dụ"
    ],
    "rows": [
     [
      "ㄵ ㅀ ㄼ ㅄ",
      "앉다 [안따], 많다 [만타], 여덟 [여덜], 값 [갑], 없다 [업따]"
     ],
     [
      "Đọc theo phụ âm sau: ㄺ ㄻ",
      "닭 [닥], 밝다 [박따], 맑다 [막따], 젊다 [점따]"
     ]
    ]
   },
   {
    "h": "Từ vựng",
    "head": [
     "Từ",
     "Nghĩa"
    ],
    "rows": [
     [
      "떡",
      "bánh tteok"
     ],
     [
      "빵",
      "bánh mì"
     ],
     [
      "딸기",
      "dâu tây"
     ],
     [
      "옷",
      "quần áo"
     ],
     [
      "꽃",
      "hoa"
     ],
     [
      "생선",
      "cá"
     ],
     [
      "지갑",
      "ví"
     ],
     [
      "발",
      "bàn chân"
     ],
     [
      "잎",
      "lá"
     ],
     [
      "닭",
      "gà"
     ]
    ]
   },
   {
    "h": "Luyện đọc",
    "head": [
     "Từ",
     "Nghĩa"
    ],
    "rows": [
     [
      "한국",
      "Hàn Quốc"
     ],
     [
      "사람",
      "người"
     ],
     [
      "김치",
      "kim chi"
     ],
     [
      "학교",
      "trường học"
     ],
     [
      "학생",
      "học sinh"
     ],
     [
      "선생님",
      "giáo viên"
     ],
     [
      "집",
      "nhà"
     ],
     [
      "책",
      "sách"
     ],
     [
      "밥",
      "cơm"
     ],
     [
      "물",
      "nước"
     ],
     [
      "옷",
      "áo"
     ],
     [
      "꽃",
      "hoa"
     ]
    ]
   }
  ],
  "ex": [
   "Tìm patchim ở âm tiết cuối: 집, 책, 밥, 물, 옷, 꽃, 사람, 학생, 한국.",
   "Cho biết cách đọc patchim: 꽃, 앞, 부엌, 닭."
  ],
  "ans": "Patchim: ㅂ, ㄱ, ㅂ, ㄹ, ㅅ, ㅊ, ㅁ, ㅇ, ㄱ. Cách đọc: 꽃 [꼳], 앞 [압], 부엌 [부억], 닭 [닥]."
 },
 {
  "n": 9,
  "title": "Cấu trúc câu tiếng Hàn",
  "goal": "Biết thứ tự từ trong câu, trợ từ chủ ngữ, tân ngữ và động từ chia theo nhiều dạng.",
  "intro": [
   "Câu tiếng Hàn xếp theo thứ tự: chủ ngữ + vị ngữ, hoặc chủ ngữ + tân ngữ + vị ngữ. Động từ và tính từ luôn đứng cuối câu.",
   "Chủ ngữ gắn tiểu từ 이 hoặc 가. Tân ngữ gắn 을 hoặc 를. Tiểu từ cho biết vai trò của từ đứng trước nó, nên các thành phần có thể đổi chỗ. Chủ ngữ đã rõ trong ngữ cảnh thì có thể bỏ.",
   "Động từ đổi dạng nhiều theo ý nghĩa: thì, mức kính trọng người nghe, thái độ. Ví dụ với 가다 (đi), 가 là thân từ và ta gắn thêm đuôi khác nhau."
  ],
  "tables": [
   {
    "h": "Các câu mẫu",
    "head": [
     "Câu",
     "Nghĩa",
     "Cấu trúc"
    ],
    "rows": [
     [
      "흐엉 씨가 잡니다.",
      "Hương đang ngủ.",
      "Chủ ngữ + Vị ngữ"
     ],
     [
      "흐엉 씨가 빵을 먹습니다.",
      "Hương ăn bánh mì.",
      "Chủ ngữ + Tân ngữ + Vị ngữ"
     ]
    ]
   },
   {
    "h": "Cùng động từ 가다, nhiều dạng",
    "head": [
     "Câu",
     "Nghĩa"
    ],
    "rows": [
     [
      "흐엉 씨가 갑니다.",
      "Hương đi."
     ],
     [
      "흐엉 씨가 갔습니다.",
      "Hương đã đi rồi."
     ],
     [
      "흐엉 씨, 가세요.",
      "Hương, hãy đi nhé."
     ],
     [
      "가요",
      "đi (thân mật, lịch sự)"
     ],
     [
      "갈 겁니다",
      "sẽ đi"
     ],
     [
      "갑시다",
      "chúng ta đi nhé"
     ]
    ]
   }
  ],
  "ex": [
   "Chỉ ra chủ ngữ, tân ngữ, vị ngữ trong: 흐엉 씨가 빵을 먹습니다.",
   "Câu 흐엉 씨가 잡니다 có tân ngữ không?"
  ],
  "ans": "Chủ ngữ: 흐엉 씨가. Tân ngữ: 빵을. Vị ngữ: 먹습니다. Câu thứ hai không có tân ngữ."
 },
 {
  "n": 10,
  "title": "Biến âm 1: nối âm, trung hòa, ㅎ yếu",
  "goal": "Đọc đúng khi patchim gặp nguyên âm và khi có ㅎ.",
  "tables": [
   {
    "h": "Quy tắc 1. Nối âm (연음)",
    "head": [
     "Viết",
     "Đọc",
     "Nghĩa"
    ],
    "rows": [
     [
      "음악",
      "[으막]",
      "âm nhạc"
     ],
     [
      "한국어",
      "[한구거]",
      "tiếng Hàn"
     ],
     [
      "집이",
      "[지비]",
      "nhà (chủ ngữ)"
     ],
     [
      "밥을",
      "[바블]",
      "cơm (tân ngữ)"
     ],
     [
      "옷이",
      "[오시]",
      "áo (chủ ngữ)"
     ],
     [
      "꽃이",
      "[꼬치]",
      "hoa (chủ ngữ)"
     ]
    ]
   }
  ],
  "intro": [
   "Quy tắc 1. Khi patchim đứng trước nguyên âm bắt đầu bằng ㅇ, patchim \"trôi\" sang âm tiết sau.",
   "Quy tắc 2. Patchim đứng cuối từ hoặc trước phụ âm: đọc theo 7 âm. Ví dụ 옷 → [옫], 꽃 → [꼳], 앞 → [압], 부엌 → [부억].",
   "Quy tắc 3. ㅎ đọc rất yếu. Giữa hai nguyên âm gần như biến mất: 좋아요 → [조아요], 많아요 → [마나요]. ㅎ + ㄱ/ㄷ/ㅈ → ㅋ/ㅌ/ㅊ: 좋다 → [조타], 축하 → [추카], 어떻게 → [어떠케]."
  ],
  "ex": [
   "Đọc đúng: 한국어, 집이, 좋아요, 꽃이, 좋다."
  ],
  "ans": "[한구거], [지비], [조아요], [꼬치], [조타]."
 },
 {
  "n": 11,
  "title": "Biến âm 2 và kiểm tra cuối chặng",
  "goal": "Nắm mũi hóa, căng hóa, ㄹ hóa, vòm hóa và hoàn thành kiểm tra 30 điểm.",
  "tables": [
   {
    "h": "Quy tắc 4. Mũi hóa (비음화)",
    "head": [
     "Viết",
     "Đọc",
     "Nghĩa"
    ],
    "rows": [
     [
      "합니다",
      "[함니다]",
      "(đuôi lịch sự)"
     ],
     [
      "감사합니다",
      "[감사함니다]",
      "cảm ơn"
     ],
     [
      "한국말",
      "[한궁말]",
      "tiếng Hàn"
     ],
     [
      "먹는",
      "[멍는]",
      "đang ăn"
     ],
     [
      "작년",
      "[장년]",
      "năm ngoái"
     ]
    ]
   },
   {
    "h": "Quy tắc 5. Căng hóa (경음화)",
    "head": [
     "Viết",
     "Đọc",
     "Nghĩa"
    ],
    "rows": [
     [
      "학교",
      "[학꾜]",
      "trường học"
     ],
     [
      "약국",
      "[약꾹]",
      "hiệu thuốc"
     ],
     [
      "식당",
      "[식땅]",
      "nhà hàng"
     ],
     [
      "먹다",
      "[먹따]",
      "ăn"
     ]
    ]
   }
  ],
  "intro": [
   "Quy tắc 4. Patchim ㄱ, ㄷ, ㅂ gặp phụ âm mũi (ㄴ, ㅁ) thì đổi thành ㅇ, ㄴ, ㅁ.",
   "Quy tắc 5. Sau patchim [k], [t], [p], phụ âm thường ㄱ, ㄷ, ㅂ, ㅅ, ㅈ đọc thành căng.",
   "Quy tắc 6. ㄹ hóa: ㄴ gặp ㄹ thì đổi thành ㄹ. 신라 → [실라], 설날 → [설랄].",
   "Quy tắc 7. Âm hóa vòm: ㄷ, ㅌ + 이 → ㅈ, ㅊ. 같이 → [가치], 굳이 → [구지].",
   "Ghi nhớ: biến âm không phải học thuộc lòng. Với người mới, quy tắc 1 (nối âm), 4 (mũi hóa) và 5 (căng hóa) là quan trọng nhất."
  ],
  "ex": [
   "Phần A (10 điểm). Đọc to: 아이, 여자, 커피, 아빠, 의사, 학교, 한국어, 감사합니다, 좋아요, 식당.",
   "Phần B (10 điểm). Chọn cách đọc đúng: 1) 학교 [하교]/[학꾜]. 2) 집이 [지비]/[집이]. 3) 감사합니다 [감사합니다]/[감사함니다]. 4) 좋다 [조다]/[조타]. 5) 식당 [식당]/[식땅].",
   "Phần C (10 điểm). Nghe và viết 5 từ: 나무, 바다, 학생, 한국, 커피."
  ],
  "ans": "Phần B: 1b, 2a, 3b, 4b, 5b (mỗi câu 2 điểm).",
  "note": "24/30 trở lên: đạt, sang chặng 2 và 3. Dưới 24: học lại buổi trước–10 thêm một lượt."
 }
];
