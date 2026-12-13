/* Dữ liệu 15 bài: theo giáo trình "Tiếng Hàn tổng hợp Sơ cấp 1" (Quỹ Giao lưu Quốc tế Hàn Quốc – KB Kookmin Bank).
   Chỉ gồm: mục tiêu bài, bảng từ mới (bảng "새 단어" cuối mỗi bài), điểm ngữ pháp "기본 문법" (tóm tắt lại bằng lời riêng, ví dụ ngắn).
   Chưa gồm: hội thoại, bài đọc, bài tập, audio của sách. */
const V=s=>s.trim().split('\n').map(l=>l.split('|'));
const LESSONS=[
{n:1,ko:'소개',vi:'Giới thiệu',p:31,
 goal:{skill:'Chào hỏi, tự giới thiệu',vocab:'Quốc gia, nghề nghiệp, lời chào',gram:'입니다, 입니까, 은/는',culture:'Cách chào hỏi của người Hàn Quốc'},
 extra:[
  {h:'Quốc gia (나라)',head:['Hàn','Việt'],rows:V(`한국|Hàn Quốc
베트남|Việt Nam
말레이시아|Malaysia
일본|Nhật Bản
미국|Mỹ
중국|Trung Quốc
태국|Thái Lan
호주|Úc
몽골|Mông Cổ
인도네시아|Indonesia
필리핀|Philippines
인도|Ấn Độ
영국|Anh
독일|Đức
프랑스|Pháp
러시아|Nga`)},
  {h:'Nghề nghiệp (직업)',head:['Hàn','Việt'],rows:V(`학생|học sinh
회사원|nhân viên công ty
은행원|nhân viên ngân hàng
선생님|giáo viên
의사|bác sĩ
공무원|công chức
관광 가이드|hướng dẫn viên du lịch
주부|nội trợ
약사|dược sĩ
운전기사|lái xe`)},
  {h:'Lời chào (인사말)',head:['Hàn','Việt'],rows:V(`안녕하세요?|Xin chào?
안녕하십니까?|Xin chào? (trang trọng)
안녕히 가세요.|Tạm biệt (nói với người đi)
안녕히 계세요.|Tạm biệt (nói với người ở lại)
처음 뵙겠습니다.|Rất hân hạnh (lần đầu gặp)
반갑습니다.|Rất vui được gặp`)}],
 vocab:V(`국어국문학과|khoa ngữ văn
국적|quốc tịch
네|vâng
대학교|trường đại học
대학생|sinh viên
보기|mẫu, ví dụ
사람|người
씨|bạn, anh, chị (gắn sau tên)
아니요|không
은행|ngân hàng
이|này
이름|tên
이메일|email, thư điện tử
저|tôi
전화|điện thoại
제|của tôi
주소|địa chỉ
직업|nghề nghiệp
학과|bộ môn
학번|mã số sinh viên
학생증|thẻ sinh viên
한국어|tiếng Hàn
한국어과|khoa Hàn ngữ`),
 gram:[
 {t:'입니다',m:'là…',d:'이다 gắn sau danh từ, nghĩa như "là" trong tiếng Việt. 입니다 là dạng trang trọng, dùng khi trần thuật.',
  ex:[['화입니다.','Tôi là Hoa.'],['학생입니다.','Tôi là học sinh.'],['베트남 사람입니다.','Tôi là người Việt Nam.'],['회사원입니다.','Tôi là nhân viên công ty.']]},
 {t:'입니까',m:'(là)… phải không?',d:'Dạng nghi vấn của 입니다.',
  ex:[['남 씨입니까?','Anh là Nam phải không?'],['학생입니까?','Anh là học sinh phải không?'],['베트남 사람입니까?','Anh là người Việt Nam phải không?']]},
 {t:'은/는',m:'tiểu từ chủ đề',d:'Gắn sau danh từ để chỉ chủ đề của câu. 은 đi sau danh từ có phụ âm cuối, 는 đi sau danh từ kết thúc bằng nguyên âm. Khi chủ đề đã nhắc trước đó thì có thể lược.',
  ex:[['저는 남입니다.','Tôi là Nam.'],['제 이름은 남입니다.','Tên tôi là Nam.'],['남 씨는 학생입니까?','Nam là học sinh phải không?'],['선생님은 한국 사람입니다.','Giáo viên là người Hàn Quốc.']]}]},

{n:2,ko:'학교',vi:'Trường học',p:51,
 goal:{skill:'Nói về tên đồ vật, giới thiệu trường học',vocab:'Nơi chốn (1), trang thiết bị trường học, đồ vật trong phòng học',gram:'여기·거기·저기, 이것·그것·저것, 이/가, 에 있습니다, 이/가 아닙니다',culture:'Chế độ giáo dục của Hàn Quốc'},
 extra:[
  {h:'Nơi chốn (장소)',head:['Hàn','Việt'],rows:V(`학교|trường học
도서관|thư viện
식당|nhà ăn, nhà hàng
호텔|khách sạn
극장|rạp hát
우체국|bưu điện
병원|bệnh viện
은행|ngân hàng
백화점|cửa hàng bách hoá
약국|hiệu thuốc
가게|cửa tiệm
사무실|văn phòng`)},
  {h:'Đồ vật trong lớp học (교실 물건)',head:['Hàn','Việt'],rows:V(`책상|bàn học
의자|ghế
칠판|bảng
문|cửa
창문|cửa sổ
시계|đồng hồ
가방|cặp, túi
컴퓨터|máy vi tính
책|sách
공책|vở
사전|từ điển
지우개|cục tẩy
지도|bản đồ
펜|bút
필통|hộp bút`)}],
 vocab:V(`거기|ở đó
그것|cái đó
라디오|đài, radio
많이|nhiều
명동|khu Myeong-dong
무엇|cái gì
어디|ở đâu
없다|không có
여기|ở đây
이것|cái này
있다|có
저것|cái kia
저기|ở kia
텔레비전|ti vi
화장실|nhà vệ sinh
휴대전화|điện thoại di động`),
 gram:[
 {t:'여기 · 거기 · 저기',m:'đây · đó · kia',d:'여기: gần người nói. 거기: gần người nghe. 저기: xa cả hai người.',
  ex:[['여기는 도서관입니다.','Đây là thư viện.'],['저기는 은행입니다.','Kia là ngân hàng.']]},
 {t:'이것 · 그것 · 저것',m:'cái này · cái đó · cái kia',d:'Đại từ chỉ đồ vật. 이것: gần người nói. 그것: gần người nghe. 저것: xa cả hai.',
  ex:[['이것은 책입니다.','Cái này là quyển sách.'],['저것은 사전입니다.','Cái kia là quyển từ điển.']]},
 {t:'이/가',m:'tiểu từ chủ ngữ',d:'Gắn sau danh từ làm chủ ngữ: 이 sau phụ âm cuối, 가 sau nguyên âm. Hay đi với 있다 (có) và 없다 (không có); dạng trang trọng là 있습니다 / 없습니다.',
  ex:[['책이 있습니다.','Có sách.'],['시계가 있습니다.','Có đồng hồ.']]},
 {t:'에 있습니다',m:'có ở…',d:'에 chỉ vị trí của người hoặc vật, đi với 있습니다 / 없습니다.',
  ex:[['교실에 컴퓨터가 있습니까?','Trong phòng học có máy vi tính không?'],['아니요, 없습니다.','Không, không có.']]},
 {t:'이/가 아닙니다',m:'không phải là…',d:'아니다 nghĩa là "không phải". Trước 아니다 đặt danh từ + 이/가. Dạng trang trọng: 아닙니다.',
  ex:[['이것은 사전입니까?','Cái này là từ điển phải không?'],['아니요, 사전이 아닙니다. 책입니다.','Không, không phải từ điển. Là quyển sách.']]}]},

{n:3,ko:'일상생활',vi:'Sinh hoạt hằng ngày',p:71,
 goal:{skill:'Nói về cuộc sống sinh hoạt hằng ngày, những điều mình thích',vocab:'Động từ (1), tính từ (1), từ vựng liên quan đến sinh hoạt hằng ngày, đại từ nhân xưng để hỏi',gram:'-ㅂ/습니다, -ㅂ/습니까, 을/를, 에서',culture:'Những điều người Hàn Quốc thích'},
 vocab:V(`공원|công viên
노래|bài hát
대한빌딩|tòa nhà Dae Han
방|phòng
사과|táo
산책하다|đi dạo
쇼핑하다|mua sắm
시내|trung tâm thành phố
시장|chợ
식사하다|dùng bữa
신문|báo
아이스크림|kem
아주|rất
여행|du lịch
옷|áo
이메일|thư điện tử, email
위|trên
자주|hay, thường xuyên
전화하다|gọi điện thoại
지금|bây giờ
축구를 하다|đá bóng
카페|quán cà phê
헬스클럽|câu lạc bộ thể dục thể thao`),
 gram:[
 {t:'-ㅂ/습니다',m:'đuôi trần thuật trang trọng',d:'Gắn sau thân động từ hoặc tính từ. Thân từ kết thúc bằng nguyên âm thì dùng -ㅂ니다, kết thúc bằng phụ âm thì dùng -습니다.',
  ex:[['유진 씨가 잡니다.','Cô Yu Jin đang ngủ.'],['학생이 공부합니다.','Học sinh học bài.'],['가방이 작습니다.','Cái túi nhỏ.']]},
 {t:'-ㅂ/습니까?',m:'đuôi nghi vấn trang trọng',d:'Dạng hỏi của -ㅂ/습니다: nguyên âm thì -ㅂ니까, phụ âm thì -습니까.',
  ex:[['지원 씨가 일합니까?','Anh Ji Won đang làm việc à?'],['가방이 큽니까? 아니요, 가방이 작습니다.','Cái túi to không? Không, cái túi nhỏ.']]},
 {t:'을/를',m:'tiểu từ tân ngữ',d:'Gắn sau danh từ làm tân ngữ: 을 sau phụ âm cuối, 를 sau nguyên âm.',
  ex:[['지원 씨가 빵을 먹습니다.','Anh Ji Won ăn bánh mì.'],['학생이 책을 읽습니다.','Học sinh đọc sách.'],['준영 씨가 친구를 만납니다.','Cô Jun Yeong gặp bạn.']]},
 {t:'에서',m:'ở… (nơi diễn ra hành động)',d:'Gắn sau danh từ chỉ địa điểm xảy ra hành động.',
  ex:[['흐엉 씨가 집에서 쉽니다.','Hương nghỉ ở nhà.'],['수빈 씨가 은행에서 일합니다.','Su Bin làm việc ở ngân hàng.']]}]},

{n:4,ko:'날짜와 요일',vi:'Ngày và thứ',p:91,
 goal:{skill:'Hiểu được ngày và thứ, cách tính thời gian',vocab:'Thứ, từ vựng liên quan đến ngày, tháng',gram:'Số từ Hán Hàn, 와/과, 에',culture:'Biểu hiện số trong tiếng Hàn'},
 extra:[
  {h:'Số Hán Hàn (한자어 수사)',head:['Số','Hàn'],rows:V(`1|일
2|이
3|삼
4|사
5|오
6|육
7|칠
8|팔
9|구
10|십
11|십일
12|십이
20|이십
100|백
1.000|천
10.000|만
0|영 / 공`)}],
 vocab:V(`강사|giảng viên
계획표|bảng kế hoạch
구경하다|ngắm, xem
그리고|và
등산|việc leo núi
명절|ngày lễ
방학|kỳ nghỉ (của học sinh)
산|núi
생일 파티|tiệc sinh nhật
설날|ngày Tết
숙제|bài tập
시험|kỳ thi, kỳ kiểm tra
아르바이트|việc làm thêm
아름답다|đẹp
안내|sự hướng dẫn
전화번호|số điện thoại
졸업하다|tốt nghiệp
층|tầng
커피숍|quán cà phê
크리스마스|Giáng sinh
파티를 하다|tổ chức tiệc
한글날|ngày kỷ niệm chữ Hangeul
호|số (phòng)
회의하다|họp, hội nghị
휴가|kỳ nghỉ`),
 gram:[
 {t:'Số từ Hán Hàn',m:'일 이 삼 사 오…',d:'Dùng khi nói năm (년), tháng (월), ngày (일), số điện thoại (전화번호), tầng (층), số phòng (호). Dấu "-" trong số điện thoại đọc là 에.',
  ex:[['오늘은 2월 15일입니다.','Hôm nay là ngày 15 tháng 2.'],['제 전화번호는 139-287-3195입니다.','Số điện thoại của tôi là 139-287-3195.']]},
 {t:'와/과',m:'và',d:'Nối hai danh từ với nhau: 와 sau nguyên âm, 과 sau phụ âm cuối.',
  ex:[['교실에 책상과 의자가 있습니다.','Trong phòng học có bàn và ghế.'],['여기에 시계와 가방이 있습니다.','Ở đây có đồng hồ và cặp sách.']]},
 {t:'에',m:'vào, vào lúc',d:'Đặt sau danh từ chỉ thời gian để nói thời điểm xảy ra hành động. Các từ như 어제 (hôm qua), 오늘 (hôm nay), 내일 (ngày mai), 모레 (ngày kia), 언제 (bao giờ) thì không dùng 에.',
  ex:[['토요일에 영화를 봅니다.','Tôi xem phim vào thứ bảy.'],['12월 10일에 생일 파티를 합니다.','Tôi tổ chức sinh nhật vào ngày 10 tháng 12.']]}]},

{n:5,ko:'하루 일과',vi:'Công việc trong ngày',p:111,
 goal:{skill:'Nói về thời gian, nói về công việc trong ngày',vocab:'Thời gian, động từ chỉ hoạt động hằng ngày',gram:'Số từ thuần Hàn, định từ số (1), -아/어요, 에 가다, 안',culture:'Sinh hoạt ở trường đại học của sinh viên Hàn Quốc và Việt Nam'},
 extra:[
  {h:'Số thuần Hàn (고유어 수사)',head:['Số','Hàn'],rows:V(`1|하나 (한)
2|둘 (두)
3|셋 (세)
4|넷 (네)
5|다섯
6|여섯
7|일곱
8|여덟
9|아홉
10|열
11|열하나
12|열둘
20|스물 (스무)
30|서른
40|마흔
50|쉰
60|예순
70|일흔
80|여든
90|아흔`)}],
 vocab:V(`겨울|mùa đông
고향|quê hương
공항|sân bay
날|ngày
남자|nam giới
노래방|quán karaoke
받다|nhận
밥|cơm
부모님|bố mẹ
수업|giờ học, buổi học
수영|bơi lội
시험을 보다|thi
여자|phụ nữ
영문과|khoa Ngữ văn Anh
영어|tiếng Anh
운전하다|lái xe
인터넷|internet
일기|nhật kí
집|nhà
출근|đi làm
출발하다|xuất phát
후|sau, sau khi
회사|công ty
회의|họp, hội thảo
PC방|dịch vụ vi tính, quán internet`),
 gram:[
 {t:'Số từ thuần Hàn',m:'하나 둘 셋…',d:'Dùng để đếm số lượng và nói giờ. Từ 1 đến 4 và 20, khi đứng trước đơn vị đếm sẽ đổi thành 한, 두, 세, 네, 스무. Từ 100 trở lên dùng số Hán Hàn. 명 (người) là đơn vị đếm người.',
  ex:[['교실에 남자가 한 명 있습니다.','Trong phòng có một nam sinh.']]},
 {t:'Định từ số (1): giờ và phút',m:'시 · 분',d:'Giờ (시) dùng số thuần Hàn, phút (분) dùng số Hán Hàn. 몇 nghĩa là "mấy" đặt trước đơn vị đếm để hỏi số lượng. 30 phút còn có thể nói là 반 (rưỡi).',
  ex:[['지금 몇 시입니까? 열두 시입니다.','Bây giờ là mấy giờ? 12 giờ.'],['오후 세 시 사십오 분입니다.','3 giờ 45 phút chiều.']]},
 {t:'-아/어요',m:'đuôi thân mật lịch sự',d:'Gắn sau thân động từ, tính từ. Thân từ có nguyên âm cuối ㅏ, ㅗ thì dùng -아요, các nguyên âm khác dùng -어요. Với 하다 thì thành 해요. Khi nguyên âm trùng nhau có thể lược, hoặc co lại. Dùng cho câu trần thuật, câu hỏi, đề nghị, mệnh lệnh; câu hỏi lên giọng cuối câu. Với danh từ dùng -이에요/예요 (ví dụ 선생님이에요, 의사예요).',
  ex:[['지금 무엇을 해요? 학교에서 공부해요.','Bây giờ làm gì? Học ở trường.'],['가다 → 가요','đi'],['보다 → 봐요','xem'],['마시다 → 마셔요','uống']]},
 {t:'에 가다',m:'đi đến…',d:'에 chỉ hướng đi, đi với 가다 / 오다 / 다니다.',
  ex:[['지금 학교에 가요.','Bây giờ tôi đi đến trường.'],['저는 한국대학교에 다녀요.','Tôi đang đi học ở trường Đại học Hàn Quốc.']]},
 {t:'안',m:'không (phủ định)',d:'Đặt trước động từ hoặc tính từ để phủ định. Với động từ dạng "danh từ + 하다" thì đặt 안 giữa danh từ và 하다.',
  ex:[['지금 학교에 안 가요.','Bây giờ tôi không đến trường.'],['동생이 사과를 안 먹어요.','Em tôi không ăn táo.']]}]},

{n:6,ko:'주말',vi:'Cuối tuần',p:131,
 goal:{skill:'Diễn đạt quá khứ và hiện tại, đưa ra yêu cầu',vocab:'Từ để hỏi, hoạt động cuối tuần',gram:'-았/었-, 하고, -(으)ㅂ시다',culture:'Hoạt động cuối tuần của người Hàn Quốc'},
 vocab:V(`개|con chó
고양이|con mèo
골프|môn đánh gôn
공포 영화|phim kinh dị
과일|hoa quả
김밥|món Kimbap (cơm cuộn lá kim)
나무|cây
낚시|câu cá
농구|bóng rổ
동물|động vật
드라마|phim truyện, phim truyền hình
모자|mũ, nón
바다|biển
바지|quần
배|quả lê
배구|bóng chuyền
보내다|trải qua
불고기|món Bulgogi
비빔밥|món Bibimbap (cơm trộn)
빨래하다|giặt đồ
새|chim
선물|quà tặng
야구|bóng chày
요리하다|nấu ăn
일찍|sớm
축구|bóng đá
춤을 추다|nhảy múa
치다|đánh, chơi (cầu)
치마|váy
테니스|quần vợt
포도|quả nho
피곤하다|mệt nhọc`),
 gram:[
 {t:'-았/었-',m:'đã (quá khứ)',d:'Gắn vào thân động từ, tính từ. Thân từ kết thúc bằng ㅏ, ㅗ thì dùng -았-; các nguyên âm khác và 이다 / 아니다 dùng -었-; 하다 thành 했-. Sau -았/었- thường thêm -어요. Có thể rút gọn: 가다 → 갔어요, 보다 → 봤어요, 마시다 → 마셨어요.',
  ex:[['저는 아침에 빵을 먹었어요.','Tôi đã ăn bánh mì vào buổi sáng.'],['어제 뭘 했어요? 도서관에서 숙제했어요.','Hôm qua làm gì? Tôi làm bài tập ở thư viện.'],['지난 주말에 여행을 갔어요.','Cuối tuần trước tôi đã đi du lịch.'],['극장에서 영화를 봤어요.','Tôi đã xem phim ở rạp chiếu phim.']]},
 {t:'하고',m:'và, cùng với',d:'Tiểu từ nối hai danh từ chỉ vật, người hoặc đối tượng cùng tham gia một hành vi.',
  ex:[['저는 어제 가게에서 빵하고 우유를 샀습니다.','Hôm qua tôi đã mua bánh mì và sữa ở cửa hàng.'],['어제 친구하고 도서관에서 공부했어요.','Hôm qua tôi học cùng bạn ở thư viện.'],['오늘 책하고 공책을 샀어요.','Hôm nay tôi đã mua quyển sách và quyển vở.']]},
 {t:'-(으)ㅂ시다',m:'chúng ta hãy…',d:'Đuôi câu đề nghị hoặc yêu cầu với người ngang hàng hoặc thấp hơn. Động từ kết thúc bằng nguyên âm thì thêm -ㅂ시다, bằng phụ âm thì thêm -읍시다. Động từ kết thúc bằng ㄹ thì bỏ ㄹ rồi thêm -ㅂ시다.',
  ex:[['우리 같이 영화를 봅시다.','Chúng ta hãy cùng xem phim.'],['오늘은 같이 한국 음식을 먹읍시다.','Hôm nay hãy cùng ăn món Hàn.'],['제주도를 여행합시다.','Chúng ta hãy cùng đi du lịch đảo Jeju.'],['저녁 식사를 같이 만듭시다.','Chúng ta hãy cùng làm bữa tối.']]}]},

{n:7,ko:'물건 사기 (1)',vi:'Mua sắm (1)',p:151,
 goal:{skill:'Mua hàng (hỏi giá), nói điều mình mong muốn',vocab:'Danh từ chỉ đơn vị (1), từ vựng liên quan đến mua sắm, các biểu hiện liên quan đến mua sắm',gram:'Giản lược ㅡ, 은/는, -고 싶다',culture:'Tiền tệ của Hàn Quốc'},
 vocab:V(`과자|bánh quy
귤|quả quýt
디자인|thiết kế
마트|siêu thị nhỏ
망고|xoài
문구점|cửa hàng văn phòng phẩm
생선|cá
서점|hiệu sách
세일|hạ giá
소설책|sách tiểu thuyết
수박|dưa hấu
전자상가|khu bán hàng điện tử
주스|nước hoa quả, sinh tố
카메라|máy ảnh
티셔츠|áo sơ mi
필통|hộp bút`),
 gram:[
 {t:'은/는 (đối chiếu)',m:'tiểu từ đặc biệt',d:'Ngoài vai trò chủ đề, 은/는 còn thể hiện ý đối chiếu giữa hai sự việc. 은 sau phụ âm cuối, 는 sau nguyên âm.',
  ex:[['라면은 쌉니다. 불고기는 비쌉니다.','Mì tôm thì rẻ. Bulgogi thì đắt.'],['수박은 큽니다. 망고는 작습니다.','Dưa hấu thì to. Xoài thì nhỏ.']]},
 {t:'Giản lược ㅡ',m:'bỏ ㅡ ở cuối thân từ',d:'Thân động từ, tính từ kết thúc bằng ㅡ (크다, 바쁘다…) gặp đuôi -아/어요 thì ㅡ bị bỏ. Nếu âm tiết trước ㅡ có nguyên âm ㅏ/ㅗ thì dùng -아요, còn lại dùng -어요.',
  ex:[['아프다 → 아파요','đau'],['예쁘다 → 예뻐요','đẹp'],['배가 너무 고파요.','Tôi rất đói bụng.'],['저는 어제 바빴어요.','Hôm qua tôi bận.']]},
 {t:'-고 싶다',m:'muốn…',d:'Gắn sau động từ để nói nguyện vọng của người nói. Với ngôi thứ ba dùng -고 싶어 하다.',
  ex:[['저는 한국에 가고 싶어요.','Tôi muốn đi Hàn Quốc.'],['저는 컴퓨터를 사고 싶습니다.','Tôi muốn mua máy vi tính.'],['화 씨는 한국어를 배우고 싶어 해요.','Hoa muốn học tiếng Hàn.']]}]},

{n:8,ko:'음식',vi:'Thức ăn',p:171,
 goal:{skill:'Đặt món ăn, yêu cầu, gọi món ăn',vocab:'Thức ăn Hàn Quốc, mùi vị (1), (2), từ có liên quan đến quán ăn',gram:'-겠-, -지 않다, -(으)세요',culture:'Văn hoá ẩm thực Hàn Quốc'},
 vocab:V(`그래서|vì vậy
기다리다|chờ đợi
남편|chồng
녹차|trà xanh
더|thêm, nữa, càng
드시다|dùng bữa (kính ngữ của 먹다)
레몬|chanh
만들다|làm, tạo nên
맛있게|một cách ngon lành
물|nước
반찬|món ăn phụ
빵|bánh mì
소금|muối
아침|buổi sáng
앉다|ngồi
어서|xin mời
여기|ở đây
여러|nhiều, vài
우유|sữa
음식|thức ăn
인삼차|trà sâm
잔|chén, ly
점심|buổi trưa
좀|một chút
주다|cho
주말|cuối tuần
차|trà
채소|rau
커피|cà phê
케이크|bánh kem
콜라|Coca cola
특히|đặc biệt
항상|luôn luôn, thường xuyên`),
 gram:[
 {t:'-겠-',m:'sẽ, định (ý định)',d:'Gắn sau thân động từ để thể hiện ý định của người nói (ngôi thứ nhất). Trong câu hỏi dùng để hỏi ý định của người nghe (ngôi thứ hai).',
  ex:[['저는 콜라를 마시겠어요.','Tôi sẽ uống Coca cola.'],['저는 비빔밥을 먹겠습니다.','Tôi sẽ ăn cơm trộn.'],['안 씨, 무엇을 드시겠어요?','Anh An, anh sẽ dùng món gì ạ?']]},
 {t:'-지 않다',m:'không…',d:'Gắn sau thân động từ hoặc tính từ để phủ định. Tương đương 안 + động từ / tính từ nhưng đặt ở sau.',
  ex:[['주말에는 바쁘지 않아요.','Cuối tuần tôi không bận.'],['이 케이크는 달지 않습니다.','Cái bánh này không ngọt.'],['저는 김치를 먹지 않습니다.','Tôi không ăn kim chi.']]},
 {t:'-(으)세요',m:'hãy…, xin mời',d:'Gắn sau thân động từ để yêu cầu: -세요 nếu thân từ kết thúc bằng nguyên âm, -으세요 nếu kết thúc bằng phụ âm.',
  ex:[['우유를 주세요.','Hãy cho tôi sữa.'],['여기에 앉으세요.','Hãy ngồi vào đây.'],['8시에 학교에 오세요.','Hãy đến trường lúc 8 giờ.']]}]},

{n:9,ko:'집',vi:'Nhà cửa',p:191,
 goal:{skill:'Mời khách và hướng dẫn đường đi',vocab:'Từ chỉ phương hướng, nhà cửa và đồ gia dụng, nơi chốn (2)',gram:'(으)로, -(으)ㄹ래요, 도',culture:'Nhà ở Hàn Quốc'},
 vocab:V(`기숙사|ký túc xá
단독주택|nhà đơn lập
복잡하다|phức tạp
불편하다|bất tiện
사무실|văn phòng
사용하다|sử dụng, dùng
인터넷|internet
자취 집|nhà thuê
정원|vườn
지내다|sống, trải qua
지하|hầm, dưới lòng đất
친절하다|thân thiện, tử tế
편리하다|tiện lợi
편하다|thoải mái
하숙비|tiền thuê nhà trọ
하숙집|nhà trọ
호텔|khách sạn
혼자|một mình`),
 gram:[
 {t:'(으)로',m:'về hướng…',d:'Gắn sau danh từ địa điểm để chỉ phương hướng. 으로 sau danh từ có phụ âm cuối, 로 sau nguyên âm hoặc phụ âm cuối ㄹ.',
  ex:[['위로 올라가세요.','Hãy đi lên trên.'],['왼쪽으로 오세요.','Đi về hướng bên trái.'],['교실로 들어가세요.','Đi vào trong lớp.'],['사무실에 있어요. 1층으로 오세요.','Thầy đang ở văn phòng. Em đi đến tầng 1 nhé.']]},
 {t:'-(으)ㄹ래요',m:'(bạn) có muốn… không?',d:'Dùng giữa những người thân để hỏi ý định hoặc rủ ai làm gì. Thân từ có phụ âm cuối thì -을래요, thân từ không có phụ âm cuối hoặc có ㄹ thì -ㄹ래요.',
  ex:[['남 씨, 비빔밥 먹을래요? 네, 좋아요.','Anh Nam, ăn cơm trộn nhé? Vâng, được đấy.'],['우리 오늘 영화 볼래요?','Hôm nay mình đi xem phim nhé?']]},
 {t:'도',m:'cũng',d:'Gắn sau danh từ, tương đương "cũng" trong tiếng Việt.',
  ex:[['교실에 책상이 있습니다. 의자도 있습니다.','Trong phòng có bàn học. Cũng có ghế nữa.'],['저는 김밥을 좋아해요. 불고기도 좋아해요.','Tôi thích món kimbap. Tôi cũng thích cả bulgogi.']]}]},

{n:10,ko:'가족',vi:'Gia đình',p:211,
 goal:{skill:'Giới thiệu gia đình, cung cấp thông tin, nhận thông tin',vocab:'Gia đình, nghề nghiệp (2), từ vựng liên quan đến nghề nghiệp',gram:'Định từ số (2), 께서, -(으)시-, giản lược ㄹ',culture:'Xưng hô trong gia đình người Hàn Quốc'},
 vocab:V(`계시다|có, ở (kính ngữ)
고모|cô
고모부|dượng (chồng của cô)
고양이|con mèo
공항|sân bay
근무|làm việc
근처|gần
나중에|sau này
대가족|đại gia đình
댁|nhà (kính ngữ)
돌아가시다|quay lại, trở về, qua đời (kính ngữ)
딸|con gái
말씀|lời nói
말씀하시다|nói (kính ngữ)
분|vị, người (kính ngữ)
사촌|anh chị em họ
삼촌|chú, cậu
생신|sinh nhật (kính ngữ)
성함|tên, danh tánh (kính ngữ)
술|rượu
아내|vợ
아들|con trai
올해|năm nay
외동딸|con gái duy nhất
외아들|con trai duy nhất
유치원생|trẻ mẫu giáo
잡수시다|ăn (kính ngữ)
전공하다|học chuyên ngành
주무시다|ngủ (kính ngữ)
진지|cơm (kính ngữ)
초등학생|học sinh tiểu học
큰아버지|bác trai
큰어머니|bác gái`),
 gram:[
 {t:'Định từ số (2): tuổi',m:'스무 살, 서른 살…',d:'Nói tuổi bằng số thuần Hàn, đơn vị 살. Vì 스물 đứng trước đơn vị đếm sẽ đổi thành 스무 (스무 살, 스무 개).',
  ex:[['뜨엉 씨는 올해 스무 살입니다.','Năm nay Đường hai mươi tuổi.'],['저는 스물두 살이에요.','Tôi hai mươi hai tuổi.'],['우리 형은 서른네 살입니다.','Anh trai tôi ba mươi tư tuổi.']]},
 {t:'께서',m:'tiểu từ chủ ngữ kính ngữ',d:'Là dạng trang trọng của 이/가; 께서는 là dạng trang trọng của 은/는. Dùng sau chủ thể là người được tôn kính.',
  ex:[['아버지께서 오십니다.','Bố đến.'],['선생님께서 전화하셨습니다.','Thầy đã gọi điện thoại.'],['할아버지께서는 텔레비전을 보십니다.','Ông nội xem ti vi.']]},
 {t:'-(으)시-',m:'kính ngữ cho chủ ngữ',d:'Khi chủ ngữ là người cần tôn kính thì thêm -(으)시- vào sau thân động từ/tính từ: -시- sau nguyên âm hoặc ㄹ, -으시- sau phụ âm. Khi kết hợp -아/어요 thì thành -(으)세요. Một số động từ có dạng kính ngữ riêng: 있다 → 계시다, 먹다 → 드시다/잡수시다, 자다 → 주무시다, 말하다 → 말씀하시다, 죽다 → 돌아가시다. Một số danh từ cũng đổi: 집 → 댁, 생일 → 생신, 밥 → 진지, 이름 → 성함, 나이 → 연세, 말 → 말씀.',
  ex:[['부모님께서는 하노이에 사십니다.','Bố mẹ tôi sống ở Hà Nội.'],['사장님, 오늘 신문을 읽으셨습니까?','Giám đốc, hôm nay ông đã đọc báo chưa?'],['우리 선생님은 한국분이세요.','Thầy giáo của chúng tôi là người Hàn Quốc.']]},
 {t:'Giản lược ㄹ',m:'bỏ ㄹ trước ㄴ, ㅂ, ㅅ',d:'Thân từ kết thúc bằng ㄹ (살다, 알다, 만들다, 열다) khi gặp đuôi bắt đầu bằng ㄴ, ㅂ, ㅅ thì ㄹ bị bỏ. Ví dụ 살다 → 삽니다, 열다 + -세요 → 여세요.',
  ex:[['언니는 베트남에 삽니다.','Chị tôi sống ở Việt Nam.'],['창문을 여세요.','Vui lòng mở cửa sổ giùm.'],['누가 김밥을 만드세요?','Ai làm món kimbap thế?']]}]},

{n:11,ko:'날씨',vi:'Thời tiết',p:231,
 goal:{skill:'Các biểu hiện thời tiết, nói về kế hoạch của mình',vocab:'Mùa, thời tiết, từ vựng liên quan đến thời tiết, nhiệt độ không khí',gram:'-고, 부터~까지, -(으)ㄹ 거예요, bất quy tắc của ㅂ',culture:'Bốn mùa ở Hàn Quốc'},
 vocab:V(`가장|nhất
곱다|đẹp, xinh xắn
긴팔 옷|áo dài tay
깨끗하다|sạch sẽ
노란색|màu vàng
단풍|lá phong, lá mùa thu
답장|thư hồi âm
도와주다|giúp đỡ cho
돕다|giúp đỡ
목도리|khăn quàng cổ
반바지|quần soóc
반팔 옷|áo cộc tay
부츠|giày bốt, giày ủng
비슷하다|tương tự, giống
스노보드|ván trượt tuyết
스키|trượt tuyết
스키장|sân trượt tuyết, khu trượt tuyết
시끄럽다|ồn ào, âm ĩ
아름답다|đẹp
우산|ô, dù che mưa
입다|mặc
장갑|găng tay, bao tay
좁다|hẹp
추억|kỷ niệm, kỷ ức
필요하다|cần thiết
하늘|trời, bầu trời
하얀 눈|tuyết trắng
호수|hồ`),
 gram:[
 {t:'-고',m:'và, rồi',d:'Nối hai hay nhiều hành động, trạng thái, sự việc. Cũng dùng khi nối các hành động theo trình tự thời gian, nghĩa là "rồi".',
  ex:[['비가 오고 바람이 불어요.','Trời mưa và gió thổi.'],['집이 크고 멋있어요.','Ngôi nhà to và đẹp.'],['내가 손을 씻고 밥을 먹어요.','Tôi rửa tay rồi ăn cơm.'],['수업이 끝나고 도서관에 가요.','Tôi học xong rồi đi thư viện.']]},
 {t:'부터 ~까지',m:'từ… đến…',d:'부터 là "từ" (thời điểm bắt đầu), 까지 là "đến, tới" (thời điểm kết thúc). Có thể dùng riêng hoặc cùng trong một câu.',
  ex:[['세 시부터 다섯 시까지 운동을 합니다.','Tôi tập thể thao từ 3 giờ đến 5 giờ.'],['12월 20일부터 겨울방학입니다.','Từ ngày 20 tháng 12 là kỳ nghỉ đông.'],['한국은 6월부터 8월까지 덥습니다.','Hàn Quốc nóng từ tháng 6 đến tháng 8.']]},
 {t:'-(으)ㄹ 거예요',m:'sẽ…',d:'Diễn đạt ý chí, kế hoạch trong tương lai của chủ thể. Thân từ kết thúc bằng nguyên âm thì -ㄹ 거예요, bằng phụ âm thì -을 거예요. Cũng có thể dùng để phỏng đoán ("có lẽ"). Dạng trang trọng: -(으)ㄹ 겁니다.',
  ex:[['오늘 저녁에는 비빔밥을 먹을 거예요.','Tối nay tôi sẽ ăn cơm trộn.'],['다음 주에 한국에 갈 거예요.','Tuần sau tôi sẽ đi Hàn Quốc.'],['유진 씨는 오늘 아마 안 올 거예요.','Có thể hôm nay Yu Jin sẽ không đến.']]},
 {t:'Bất quy tắc ㅂ',m:'ㅂ → 우',d:'Thân từ kết thúc bằng ㅂ (고맙다, 맵다, 춥다…) khi gặp đuôi bắt đầu bằng nguyên âm thì ㅂ chuyển thành -우-. Ví dụ 고맙다 → 고마워요. Riêng 돕다 gặp đuôi -아/어- thì ㅂ đổi thành -오-: 도와요. 입다 và 좁다 không theo quy tắc này.',
  ex:[['정말 고마워요.','Xin chân thành cảm ơn.'],['김치는 매워요.','Kim chi thì cay.'],['어제는 아주 추웠어요.','Hôm qua trời rất lạnh.'],['도와주세요.','Xin hãy giúp tôi.']]}]},

{n:12,ko:'전화 (1)',vi:'Điện thoại (1)',p:251,
 goal:{skill:'Gọi điện thoại, nói mục đích',vocab:'Từ liên quan đến điện thoại, gọi điện thoại',gram:'에게·한테·께, -지만, -(으)려고 하다',culture:'Số điện thoại thú vị'},
 extra:[
  {h:'Biểu hiện liên quan đến điện thoại',head:['Hàn','Việt'],rows:V(`전화를 걸다 / 하다|gọi điện thoại
전화가 오다|có cuộc gọi đến`)}],
 vocab:V(`그분|vị ấy, ngài ấy
깨우다|đánh thức
남기다|để lại, còn lại
내다|đưa ra
늦게|muộn, trễ
대사관|đại sứ quán
들어오다|đi vào
말씀 드리다|thưa chuyện, nói (kính ngữ)
맞다|đúng
사장님|giám đốc
소리|âm thanh, tiếng
약속|cuộc hẹn
얼마나|bao nhiêu, bao lâu
역사|lịch sử
정하다|quyết định
짐|hành lý
출발하다|xuất phát`),
 gram:[
 {t:'에게 · 한테 · 께',m:'cho, với (đối tượng)',d:'Dùng với động từ như 주다, chỉ đối tượng chịu tác động của hành vi. 한테 chủ yếu dùng khi nói, 에게 dùng cả khi nói và viết, 께 dùng với người bề trên.',
  ex:[['란 씨가 안 씨에게 선물을 주었습니다.','Lan đã tặng quà cho An.'],['제가 안 씨한테 전화했어요.','Tôi đã gọi điện cho An.'],['선생님께 전화를 드리세요.','Hãy gọi điện cho thầy giáo.']]},
 {t:'-지만',m:'nhưng',d:'Vĩ tố liên kết dùng khi nội dung câu sau trái ngược với câu trước.',
  ex:[['한국어는 어렵지만 재미있어요.','Tiếng Hàn khó nhưng thú vị.'],['교실 밖은 춥지만 교실 안은 따뜻합니다.','Bên ngoài lớp học lạnh nhưng bên trong lớp học ấm áp.'],['한국 여행은 힘들었지만 즐거웠어요.','Chuyến du lịch Hàn Quốc mệt nhưng vui.']]},
 {t:'-(으)려고 하다',m:'định…, muốn…',d:'Gắn vào động từ để biểu hiện ý đồ của hành vi. -려고 하다 gắn vào gốc động từ kết thúc bởi nguyên âm hoặc phụ âm ㄹ, -으려고 하다 gắn đuôi kết thúc bởi phụ âm.',
  ex:[['저는 이번 겨울방학에 수영을 배우려고 합니다.','Tôi định học bơi vào kỳ nghỉ đông này.'],['10년 후에 고향에서 살려고 합니다.','Tôi định sau 10 năm nữa sẽ sống ở quê.'],['주말에 가족과 함께 한국 음식을 먹으려고 합니다.','Cuối tuần tôi định ăn món Hàn Quốc cùng gia đình.']]}]},

{n:13,ko:'생일',vi:'Sinh nhật',p:271,
 goal:{skill:'Chúc mừng, giải thích lý do',vocab:'Từ vựng về sinh nhật, từ vựng về quà cáp',gram:'-아/어서, -(으)ㄹ까요, 못',culture:'Tiệc sinh nhật đặc biệt của người Hàn – Thôi nôi (sinh nhật đầy năm)'},
 vocab:V(`가볍다|nhẹ
금반지|nhẫn vàng
길다|dài
꼭|nhất định
끝나다|xong, hoàn tất
되다|trở thành
레스토랑|restaurant, nhà hàng
먼저|trước
무겁다|nặng
번째|lần
부르다|gọi, hát
불편하다|bất tiện
생활|sinh hoạt
스웨터|áo len
스파게티|món mì Ý
시청|tòa thị chính
아빠|ba, bố
엄마|mẹ, má
오래간만|lâu ngày không gặp
웃다|cười
이탈리아|Ý
장미|hoa hồng
짧다|ngắn
참|rất
첫|đầu tiên, thứ nhất
피자|bánh pizza
한식당|nhà hàng Hàn
행복하다|hạnh phúc
향수|nước hoa
화장하다|trang điểm
환갑|tiệc mừng thọ 60 tuổi`),
 gram:[
 {t:'-아/어서',m:'vì…, nên… (nguyên nhân, lý do)',d:'Gắn sau tính từ hoặc động từ để giải thích lý do. Thân từ tận cùng ㅏ, ㅗ thì cộng với -아서, các trường hợp khác -어서, 하다 thành 해서. Lưu ý: trước -아/어서 không dùng quá khứ; câu cuối là mệnh lệnh (-(으)세요) hay đề nghị (-(으)ㅂ시다) thì không dùng -아/어서. Sau danh từ dùng -(이)라서.',
  ex:[['가방이 작아서 불편해요.','Vì túi xách nhỏ quá nên bất tiện.'],['늦어서 죄송합니다.','Xin lỗi vì (tôi) đến trễ.'],['어제 피곤해서 일찍 잤습니다.','Hôm qua vì mệt quá nên ngủ sớm.'],['왜 한국에 가요? 한국 친구를 만나고 싶어서 가요.','Tại sao bạn đến Hàn Quốc? Tôi đến vì muốn gặp bạn bè Hàn Quốc.']]},
 {t:'-(으)ㄹ까요?',m:'… nhé? / … nhỉ?',d:'Gắn sau động từ khi hỏi ý kiến người nghe hoặc đưa ra đề nghị. Thân từ kết thúc là nguyên âm thì thêm -ㄹ까요, phụ âm thì thêm -을까요; kết thúc bằng ㄹ thì thêm -ㄹ까요. Với chủ ngữ ngôi thứ ba, cấu trúc này dùng để đoán một việc không chắc chắn.',
  ex:[['(우리) 주말에 같이 영화를 볼까요? 좋아요. 영화를 봅시다.','Cuối tuần chúng ta đi xem phim với nhau nhé? Hay quá, chúng ta hãy đi xem phim đi.'],['(우리) 점심에 뭘 먹을까요? 불고기를 먹읍시다.','Chúng ta ăn gì vào buổi trưa nhỉ? Chúng ta hãy ăn Bulgogi đi.'],['지금 김 선생님이 학교에 계실까요? 아마 계실 거예요.','Không biết bây giờ thầy Kim có ở trường không nhỉ? Chắc là có.']]},
 {t:'못',m:'không thể',d:'Đứng trước động từ để chỉ chủ thể có ý định nhưng không thể thực hiện vì thiếu năng lực hoặc vì lý do nào đó. Với "danh từ + 하다" thì đặt 못 trước 하다.',
  ex:[['저는 김치를 못 먹어요.','Tôi không thể ăn kim chi.'],['남 씨는 수영을 못 해요.','Anh Nam không thể bơi.'],['어제 시간이 없어서 숙제를 못 했어요.','Vì hôm qua không có thời gian nên không thể làm bài tập.']]}]},

{n:14,ko:'취미',vi:'Sở thích',p:291,
 goal:{skill:'Nói về cái mình có thể làm được, nói về sở thích',vocab:'Môn thể thao, sở thích, tần suất, biểu hiện khả năng',gram:'-(으)ㄹ 수 있다/없다, -기/-는 것, bất quy tắc của ㄷ',culture:'Thú vui của người Hàn Quốc'},
 vocab:V(`건강|sức khoẻ
걷다|đi bộ
경기|trận đấu
경치|cảnh trí, phong cảnh
고등학교|trường trung học phổ thông
기초|cơ sở, cơ bản
도시락|cơm hộp
동아리|câu lạc bộ
디지털카메라|máy ảnh kỹ thuật số
만화책|truyện tranh
묻다|hỏi
아침마다|mỗi sáng
앞으로|sau này, phía trước
어렵다|khó
얼마나|bao nhiêu
오토바이|xe máy
유럽|châu Âu
자막|phụ đề
정도|mức độ, khoảng
주로|chủ yếu
준비물|đồ chuẩn bị
타다|đi (xe), cưỡi (ngựa)
탁구|bóng bàn
통역하다|thông dịch
특기|đặc biệt
피아노|piano, đàn dương cầm
하늘|trời, bầu trời
한글|chữ Hangeul
해외여행|du lịch nước ngoài
혼자|một mình`),
 gram:[
 {t:'-(으)ㄹ 수 있다/없다',m:'có thể / không thể',d:'Gắn sau thân động từ hoặc tính từ để nói khả năng thực hiện việc gì. Thân từ kết thúc bằng nguyên âm hoặc ㄹ thì -ㄹ 수 있다, kết thúc bằng phụ âm thì -을 수 있다. Phủ định: -(으)ㄹ 수 없다.',
  ex:[['토요일에 같이 등산할 수 있어요? 네, 등산할 수 있어요.','Thứ bảy cậu có thể cùng leo núi không? Có, tôi có thể leo núi được.'],['수빈 씨, 오토바이를 탈 수 있어요? 아니요, 저는 오토바이를 탈 수 없어요.','Su Bin, cậu đi được xe máy không? Không, tôi không đi được xe máy.']]},
 {t:'-기 / -는 것',m:'danh từ hoá động từ',d:'Đuôi từ gắn vào động từ hoặc tính từ để biến chúng thành danh từ, có thể làm chủ ngữ hay bổ ngữ trong câu. Có thể gắn thêm các tiểu từ như 이/가, 을/를.',
  ex:[['제 취미는 영화 보기예요.','Sở thích của tôi là xem phim.'],['저는 혼자 걷는 것을 좋아해요.','Tôi thích đi bộ một mình.'],['술을 많이 마시는 것은 건강에 좋지 않아요.','Uống nhiều rượu không tốt cho sức khoẻ.']]},
 {t:'Bất quy tắc ㄷ',m:'ㄷ → ㄹ',d:'Thân từ kết thúc bằng ㄷ (걷다, 듣다, 묻다) khi gặp đuôi bắt đầu bằng nguyên âm thì ㄷ chuyển thành ㄹ. Ví dụ 듣다 + 어요 → 들어요. 닫다, 믿다, 얻다, 받다 không theo quy tắc này.',
  ex:[['무슨 노래를 들었어요?','Cậu đang nghe bài hát gì đấy?'],['선생님께 물어보세요.','Hãy hỏi thầy giáo.'],['누가 창문을 닫았어요?','Ai đã đóng cửa sổ vậy?']]}]},

{n:15,ko:'교통 (1)',vi:'Giao thông (1)',p:311,
 goal:{skill:'Nói về sinh hoạt hằng ngày, sử dụng các phương tiện giao thông công cộng',vocab:'Phương tiện giao thông (1), phó từ nghi vấn, từ vựng liên quan đến giao thông',gram:'에서 ~까지, (으)로, -(으)러 가다',culture:'Phương tiện giao thông công cộng của Hàn Quốc'},
 vocab:V(`간식|bữa phụ, quà vặt
남산|núi Namsan
노랗다|màu vàng
리무진 버스|xe buýt cao cấp (đi sân bay, đưa đón khách sạn)
빨갛다|đỏ
시내|nội thành, trung tâm thành phố
야경|quang cảnh buổi tối
요리 학원|trung tâm dạy nấu ăn
지각하다|muộn, trễ
파랗다|xanh da trời
편의점|cửa hàng tiện lợi
학생회관|hội quán sinh viên
KTX|tàu cao tốc`),
 gram:[
 {t:'에서 ~까지',m:'từ… đến…',d:'Chỉ phạm vi từ điểm xuất phát đến điểm kết thúc của hành động hay trạng thái.',
  ex:[['집에서 학교까지 어떻게 가요?','Đi từ nhà đến trường bằng gì?'],['한국에서 베트남까지 시간이 얼마나 걸려요? 5시간쯤 걸려요.','Từ Hàn Quốc đến Việt Nam mất bao nhiêu thời gian? Mất khoảng 5 tiếng.']]},
 {t:'(으)로',m:'bằng (phương tiện)',d:'Chỉ phương tiện, cách thức. 으로 sau danh từ có phụ âm cuối, 로 sau nguyên âm hoặc phụ âm cuối ㄹ. Sau "danh từ + (으)로" thường là 가다/오다. Với 타다 thì dùng dạng "danh từ + 을/를 타다".',
  ex:[['저는 학교까지 오토바이로 와요.','Tôi đến trường bằng xe máy.'],['한국 사람은 보통 버스와 지하철로 회사에 가요.','Người Hàn Quốc thường đi làm bằng xe buýt và tàu điện ngầm.']]},
 {t:'-(으)러 가다',m:'đi để…',d:'Gắn vào động từ để nói mục đích của hành động chuyển động. Có thể dùng 오다, 나가다, 나오다, 들어가다 thay cho 가다. Động từ kết thúc bằng nguyên âm hoặc ㄹ thì thêm -러, bằng phụ âm thì thêm -으러.',
  ex:[['저는 한국에 한국어 공부하러 왔어요.','Tôi đến Hàn Quốc để học tiếng Hàn.'],['우리는 지금 밥 먹으러 가요.','Bây giờ chúng tôi đi ăn cơm.'],['토요일에 공원에 놀러 갈까요?','Thứ bảy (chúng ta) đi chơi công viên nhé?']]}]}
];
