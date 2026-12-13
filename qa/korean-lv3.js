(function(){
const V=s=>s.trim().split('\n').map(l=>l.split('|'));
const lessons=[
{n:1,ko:'학교생활',vi:'Sinh hoạt ở trường',p:17,
 goal:{skill:'Nói về các buổi họp mặt trong trường, kế hoạch trong học kỳ',vocab:'Từ liên quan đến lớp học, sinh hoạt ở trường, học và các chương trình hoạt động của trường học',gram:'밖에, (이)라고 하다, -게 되다, -(으)ㄹ 생각이다',culture:'So sánh chế độ đại học Việt Nam và Hàn Quốc'},
 vocab:V(`개교기념일|ngày kỷ niệm thành lập trường
교류|giao lưu
교환학생|sinh viên trao đổi
대기업|doanh nghiệp lớn
모집하다|thu thập, tuyển chọn
문학작품|tác phẩm văn học
반납|trả lại
봉사 활동|hoạt động tình nguyện, hoạt động phục vụ cộng đồng
성적 우수자|học sinh có thành tích ưu tú
시인|nhà thơ
시험 기간|thời gian thi
신청 마감|hết hạn nộp đơn
자료실|phòng tư liệu
자원봉사|phục vụ tình nguyện
제시하다|đưa ra, đề nghị
지급하다|chi cấp
참석|tham dự
초대|mời
최선을 다하다|cố gắng hết sức
토론|thảo luận
통역|thông dịch
특히|đặc biệt
휴관|đóng cửa, nghỉ (hoạt động)`),
 gram:[
 {t:'밖에',m:'chỉ (đi với phủ định)',d:'Đứng sau danh từ hoặc phó từ, nghĩa là "chỉ… còn", luôn đi với vế phủ định. Diễn tả không còn lựa chọn hay khả năng nào khác ngoài điều đó. Khác với 만 (chỉ) ở chỗ 만 dùng được cả câu khẳng định lẫn phủ định.',
  ex:[['시험 시간이 오 분밖에 안 남았어요.','Thời gian thi chỉ còn năm phút.'],['저는 한국 친구가 한 명밖에 없어요.','Tôi chỉ có một người bạn Hàn Quốc.'],['돈이 천 원밖에 없어서 아무것도 못 샀어요.','Tôi chỉ còn một nghìn won nên không mua được gì.']]},
 {t:'(이)라고 하다',m:'được gọi là, tên là',d:'Gắn sau danh từ khi giới thiệu tên mình hoặc người khác, hay nói tên gọi của đồ vật. Danh từ kết thúc bằng nguyên âm dùng 라고 하다, kết thúc bằng phụ âm dùng 이라고 하다.',
  ex:[['저는 민수라고 합니다.','Tôi tên là Minsu.'],['이것을 한국어로 우산이라고 해요.','Cái này tiếng Hàn gọi là "usan" (cái ô).'],['제 동생은 지민이라고 해요.','Em tôi tên là Jimin.']]},
 {t:'-게 되다',m:'trở nên, được, đến mức…',d:'Gắn sau động từ hoặc tính từ để nói sự thay đổi sang trạng thái khác do hoàn cảnh bên ngoài, không hẳn theo ý chí của chủ ngữ. Tương đương "được, bị, trở nên".',
  ex:[['이번 학기에는 장학금을 받게 됐어요.','Học kỳ này tôi được nhận học bổng.'],['건강이 나빠져서 운동을 하게 됐어요.','Sức khỏe xấu đi nên tôi đã bắt đầu tập thể dục.'],['처음에는 김치를 못 먹었는데 이제는 잘 먹게 됐어요.','Lúc đầu tôi không ăn được kim chi nhưng giờ đã ăn tốt.']]},
 {t:'-(으)ㄹ 생각이다',m:'định, có ý định',d:'Gắn sau gốc động từ để nói kế hoạch, ý định hay mục đích. Gốc kết thúc bằng nguyên âm hoặc ㄹ thì dùng -ㄹ 생각이다, gốc có patchim dùng -을 생각이다.',
  ex:[['책을 찾으러 도서관에 갈 생각이에요.','Tôi định đến thư viện để tìm sách.'],['졸업 후에 대학원에 진학할 생각이에요.','Sau khi tốt nghiệp tôi định học lên cao học.'],['주말에는 부모님 일을 도울 생각이에요.','Cuối tuần tôi định giúp việc cho bố mẹ.']]}]},
{n:2,ko:'대인 관계',vi:'Quan hệ giữa người với người',p:35,
 goal:{skill:'Thăm hỏi người lâu ngày gặp lại, nói về thông tin họp mặt',vocab:'Từ vựng về chủ đề thăm hỏi, giúp đỡ, nhờ cậy, quan hệ con người, họp mặt',gram:'-는 길이다, -(으)ㄴ 덕분에, -나요/-(으)ㄴ가요?',culture:'Lễ phép khi nhờ vả và từ chối'},
 vocab:V(`가능하면|nếu có thể
겁이 나다|lo sợ
농담|nói đùa
다가오다|đến gần
때때로|đôi khi, thỉnh thoảng
뒤풀이|ăn mừng hoàn thành công việc, liên hoan tổng kết
들르다|ghé qua
면접시험|thi vấn đáp
무사히|vô sự, an toàn
부드럽다|mềm mại, nhẹ nhàng
사람을 대하다|tiếp xúc với con người, giao tiếp với con người
사정|lý do riêng, việc riêng
상대방|đối phương, người đối diện
솔직하다|thẳng thắn
수첩|sổ tay
스승의 날|ngày nhà giáo
실력|thực lực
어색하다|không tự nhiên, ngượng ngập
염려|lo lắng
요약|tóm lược
원래|nguyên gốc, vốn dĩ
추천|đề cử, tiến cử
충분히|đủ, đầy đủ
취직|đi làm, có việc làm
포기하다|bỏ cuộc
표정을 짓다|biểu hiện bằng nét mặt
현명하다|khôn ngoan sáng suốt, thông minh`),
 gram:[
 {t:'-는 길이다',m:'đang trên đường…',d:'Chủ yếu gắn sau động từ 가다, 오다 và các động từ có gốc 가다, 오다 (나가다, 들어오다, 올라가다, 출근하다, 퇴근하다…) để nói đang trên đường đi hoặc nhân dịp đi đâu đó.',
  ex:[['지금 모임에 가는 길이에요.','Tôi đang trên đường đến buổi họp mặt.'],['집에 돌아오는 길에 서점에 들렀어요.','Trên đường về nhà tôi ghé hiệu sách.'],['퇴근하는 길에 시장에서 과일을 샀어요.','Trên đường tan làm tôi mua trái cây ở chợ.']]},
 {t:'-(으)ㄴ 덕분에',m:'nhờ…',d:'Gắn sau động từ để nói vế trước là nguyên nhân tốt dẫn đến kết quả ở vế sau. Gốc kết thúc bằng nguyên âm hoặc ㄹ dùng -ㄴ 덕분에, gốc có patchim dùng -은 덕분에, danh từ dùng 덕분에. Không dùng khi kết quả xấu (lúc đó dùng 때문에).',
  ex:[['선생님 덕분에 한국어 실력이 좋아졌어요.','Nhờ thầy mà trình độ tiếng Hàn của tôi tốt lên.'],['친구가 도와준 덕분에 일이 잘 끝났어요.','Nhờ bạn giúp mà công việc xong tốt đẹp.'],['부모님 덕분에 무사히 졸업했어요.','Nhờ bố mẹ mà tôi tốt nghiệp suôn sẻ.']]},
 {t:'-나요?/-(으)ㄴ가요?',m:'câu hỏi lịch sự, nhẹ nhàng',d:'Mẫu câu hỏi lịch sự, tôn trọng người nghe. Động từ hiện tại dùng -나요?, tính từ hiện tại dùng -(으)ㄴ가요?, quá khứ dùng -았/었나요?, tương lai dùng -(으)ㄹ 건가요?, danh từ dùng (인)가요?',
  ex:[['이번 모임에 오시나요?','Bạn có đến buổi họp mặt lần này không ạ?'],['요즘도 많이 바쁘신가요?','Dạo này anh vẫn bận lắm ạ?'],['한국에 언제 오셨나요?','Bạn đến Hàn Quốc từ khi nào vậy?']]}]},
{n:3,ko:'건강',vi:'Sức khỏe',p:53,
 goal:{skill:'Giải thích về triệu chứng và phương pháp điều trị',vocab:'Từ liên quan đến sức khỏe, sự mệt mỏi và nghỉ ngơi',gram:'-는 게 좋다, -아/어 보이다, -(으)ㄴ/는 것 같다',culture:'Hoạt động giữ gìn sức khỏe của người Hàn Quốc'},
 vocab:V(`(가슴이) 답답하다|tức ngực, khó chịu
규칙|quy tắc
규칙적|mang tính quy tắc
그리 -지 않다|(bổ trợ nghĩa phủ định)
롤 플레이 (role play)|tập diễn kịch phân theo vai
리터|lít
막다|chặn lại
만족하다|thỏa mãn, hài lòng
무조건|vô điều kiện
볼링|bowling
불규칙적|có tính bất quy tắc
변비|táo bón
사이클링|đi xe đạp
신나다|thích thú, phấn chấn
실천하다|thực hiện, thực hành, đưa vào thực tế
싱겁다|nhạt
암|ung thư
에어로빅|thể dục nhịp điệu
연령대|lứa tuổi
완성하다|hoàn thành
요가|yoga
유지하다|duy trì
전단|nguyên trang, tờ rơi, truyền đơn
젊다|trẻ
증상|triệu chứng, biểu hiện bệnh
체중|thể trọng, cân nặng cơ thể`),
 gram:[
 {t:'-는 게 좋다',m:'nên, … thì tốt',d:'Gắn sau động từ (kể cả 있다, 없다) để khuyên người khác làm điều gì thì tốt, là dạng rút gọn của -는 것이 좋다. -는 게 좋다 nghe hơi dứt khoát, còn -는 게 좋겠다 nghe như lời khuyên thận trọng hơn.',
  ex:[['피곤할 때는 집에서 쉬는 게 좋아요.','Khi mệt thì nên nghỉ ở nhà.'],['열이 나면 병원에 가는 게 좋겠어요.','Nếu bị sốt thì nên đi bệnh viện.'],['밤에는 커피를 마시지 않는 게 좋아요.','Buổi tối không nên uống cà phê.']]},
 {t:'-아/어 보이다',m:'trông có vẻ…',d:'Gắn sau tính từ để nói phán đoán qua vẻ bên ngoài, nghĩa là "trông có vẻ". Gốc có ㅏ, ㅗ dùng -아 보이다, nguyên âm khác dùng -어 보이다, 하다 thành 해 보이다.',
  ex:[['이 책은 아주 어려워 보여요.','Cuốn sách này trông rất khó.'],['오늘 많이 피곤해 보여요.','Hôm nay trông bạn có vẻ rất mệt.'],['그 옷을 입으면 날씬해 보여요.','Mặc bộ đó vào trông thon gọn hơn.']]},
 {t:'-(으)ㄴ/는 것 같다',m:'hình như, có vẻ là',d:'Gắn sau thân từ để phỏng đoán nhẹ nhàng, hoặc nói ý kiến một cách khiêm tốn. Động từ và 있다, 없다 dùng -는 것 같다; tính từ gốc có patchim dùng -은 것 같다, không patchim dùng -ㄴ 것 같다; danh từ dùng -인 것 같다.',
  ex:[['유진 씨가 감기에 걸려서 집에서 쉬는 것 같아요.','Hình như Yujin bị cảm nên đang nghỉ ở nhà.'],['저 사람은 학생인 것 같아요.','Hình như người kia là sinh viên.'],['어제 잠을 못 자서 피곤한 것 같아요.','Có lẽ vì hôm qua không ngủ được nên tôi mệt.']]}]},
{n:4,ko:'쇼핑',vi:'Mua sắm',p:71,
 goal:{skill:'Phản ánh ý kiến của bản thân về hàng hóa và đổi hàng',vocab:'Từ vựng liên quan đến trang phục, kích cỡ, đổi hàng/trả lại hàng, các loại hình mua sắm',gram:'대신(에), -(으)ㄴ/는 대신(에), -기는 하다',culture:'Thay đổi về phương pháp mua sắm của người Hàn Quốc'},
 vocab:V(`교환권|chứng từ đổi hàng
구멍|cái lỗ
구입하다|mua sắm
매장|nơi bán hàng, nơi chôn cất
보장하다|bảo đảm
불만|bất mãn
사이즈|kích thước
소비자|người tiêu dùng
수선비|tiền sửa chữa
수선하다|sửa chữa
실수|thất thố, sai lầm
얼룩|vết bẩn
여가 시간|thời gian rỗi
유행을 타다|đang lưu hành
이상이 있다|có sự khác thường
일시불|trả một lần
적립하다|tích lũy
주방용품|đồ dùng nhà bếp
주의하다|chú ý
지퍼|khóa kéo, phéc mơ tuya
창립|sáng lập
판매하다|bán
포인트|điểm
할부|trả góp, trả làm nhiều lần`),
 gram:[
 {t:'대신(에)',m:'thay vì, thay cho (danh từ)',d:'Đứng sau danh từ, nghĩa "thay vì, thay cho, thay vào đó". Dùng khi một vật hay công việc được thay bằng cái khác. 에 có thể lược bỏ.',
  ex:[['커피 대신 우유로 주세요.','Cho tôi sữa thay cho cà phê.'],['선물 대신에 용돈을 보냈어요.','Tôi gửi tiền tiêu vặt thay cho quà.'],['치마 대신 바지로 교환해 주세요.','Hãy đổi cho tôi quần thay vì váy.']]},
 {t:'-(으)ㄴ/는 대신(에)',m:'thay vào đó, bù lại',d:'Gắn sau động từ hoặc tính từ để nói việc ở vế trước không làm mà thay bằng việc khác, hoặc nói sự bù đắp (ưu điểm bù khuyết điểm). Động từ dùng -는 대신에; tính từ gốc kết thúc bằng nguyên âm dùng -ㄴ 대신에, có patchim dùng -은 대신에.',
  ex:[['음악회에 가는 대신 영화를 보는 게 좋겠어요.','Thay vì đi hòa nhạc thì xem phim sẽ tốt hơn.'],['그 옷은 싼 대신 품질이 좋지 않아요.','Bộ đồ đó rẻ nhưng bù lại chất lượng không tốt.'],['제가 늦은 대신 맛있는 음식을 사 드릴게요.','Tôi đến muộn nên bù lại sẽ mời bạn món ngon.']]},
 {t:'-기는 하다',m:'… thì có… nhưng',d:'Gắn sau động từ hoặc tính từ để thừa nhận ý kiến của đối phương ở vế trước nhưng vế sau nêu ý phủ định hay điều kiện khác. Tương đương "thì cũng… nhưng…".',
  ex:[['마음에 들기는 하지만 좀 비싸요.','Tôi thích đấy nhưng hơi đắt.'],['식사를 하기는 했는데 또 배고파요.','Tôi có ăn rồi nhưng lại đói nữa.'],['재미있기는 하지만 좀 어려워요.','Thú vị thì có thú vị nhưng hơi khó.']]}]},
{n:5,ko:'요리',vi:'Nấu ăn',p:89,
 goal:{skill:'Nói về cách nấu ăn của Hàn Quốc, giới thiệu món ăn Việt Nam',vocab:'Từ vựng liên quan đến món ăn, nấu ăn',gram:'-고 나서, (으)로, -다가, -게',culture:'Chủng loại thức ăn của người Hàn Quốc theo tên gọi'},
 extra:[{h:'Từ vựng liên quan đến nấu ăn (요리 관련 어휘)',head:['Hàn','Việt'],rows:V(`썰다|thái
다지다|giã
버무리다|trộn
담그다|muối, ướp, ngâm
절이다|ướp muối
굽다|nướng
볶다|rang, xào
찌다|hấp
끓이다|đun
삶다|luộc
조리다|rim
두르다|cuốn
부치다|rán
튀기다|rán (ngập mỡ)
불리다|nhúng, ngâm
맛이 나다|có vị ngon
맛을 보다|nếm thử
입맛에 맞다|hợp khẩu vị
간을 하다|thêm gia vị
간을 보다|nếm độ mặn nhạt
간이 맞다|vừa`)}],
 vocab:V(`껍질|vỏ
꼬치|đuôi
끼우다|bỏ vào, cho vào
나물|rau, rau cỏ
단백질|chất đạm
달구다|làm nóng, nung
달콤하다|ngọt dịu
담백하다|đạm bạc
당근|cà rốt
당면|miến
대파|hành paro
멥쌀|gạo tẻ
무|củ cải
물엿|mạch nha
발효|lên men
배다|ngâm
배즙|nước cốt lê
배추|cải thảo
버섯|nấm
변신|biến tướng, biến đổi
비비다|trộn
빼놓다|bỏ ra, bóc ra
양파|hành tây
어묵|cá khô
어버이날|ngày của bố mẹ
영양|dinh dưỡng
오븐|lò nướng
육수|nước dùng (nước hầm từ thịt)
재다|đo
주무르다|sờ
주재료|nguyên liệu chính
지방|địa phương, chất béo
질기다|dai
파|hành
피망|ớt ngọt
해물|hải sản
향|hương
현대화|hiện đại hóa
호박전|bánh bí nhúng bột rán
효심|lòng hiếu thảo
후춧가루|tiêu bột`),
 gram:[
 {t:'-고 나서',m:'sau khi… xong thì…',d:'Gắn sau gốc động từ để nói việc ở vế sau diễn ra sau khi việc ở vế trước hoàn thành, nhấn mạnh sự hoàn tất hơn -고 đơn thuần.',
  ex:[['고기를 볶고 나서 채소를 넣으세요.','Sau khi xào thịt xong hãy cho rau vào.'],['설명을 다 듣고 나서 질문하세요.','Nghe hết lời giải thích rồi hãy hỏi.'],['숙제를 하고 나서 텔레비전을 봤어요.','Làm bài tập xong tôi mới xem tivi.']]},
 {t:'(으)로',m:'bằng, với (phương tiện, nguyên liệu)',d:'Tiểu từ gắn sau danh từ, nghĩa "bằng…", chỉ phương tiện, dụng cụ, nguyên liệu. Danh từ kết thúc bằng nguyên âm hoặc ㄹ dùng 로, kết thúc bằng phụ âm khác dùng 으로.',
  ex:[['삼계탕은 닭과 인삼으로 만듭니다.','Gà tần sâm được làm từ gà và nhân sâm.'],['숟가락과 젓가락으로 음식을 먹습니다.','Ăn bằng thìa và đũa.'],['이 계산기로 확인해 보세요.','Hãy kiểm tra bằng cái máy tính này.']]},
 {t:'-다가',m:'đang… thì (chuyển sang hành động khác)',d:'Gắn sau gốc động từ để nói một hành động đang diễn ra thì dừng lại và chuyển sang hành động khác. Chủ ngữ hai vế phải giống nhau. Cũng gắn được với tính từ để nói trạng thái đang diễn ra thì đổi sang trạng thái khác.',
  ex:[['쇠고기를 볶다가 야채를 넣으세요.','Đang xào thịt bò thì cho rau vào.'],['학교에 가다가 친구를 만났어요.','Đang đi đến trường thì tôi gặp bạn.'],['날씨가 맑다가 갑자기 흐려졌어요.','Trời đang trong thì đột nhiên âm u.']]},
 {t:'-게',m:'một cách…, để…',d:'Gắn sau tính từ và một số động từ để nói mức độ, cách thức của hành động ở vế sau; tính từ + -게 làm trạng ngữ bổ nghĩa cho động từ.',
  ex:[['맛있게 드세요.','Chúc ngon miệng.'],['한국 사람들은 맵게 먹어요.','Người Hàn Quốc ăn cay.'],['좀 더 쉽게 설명해 주세요.','Xin hãy giải thích dễ hiểu hơn.']]}]},
{n:6,ko:'은행',vi:'Ngân hàng',p:107,
 goal:{skill:'Mở sổ tài khoản ở ngân hàng, so sánh phương pháp sử dụng ngân hàng',vocab:'Từ vựng liên quan đến đồng tiền, ngân hàng, nghiệp vụ ngân hàng',gram:'-기 쉽다, -는 동안, -(으)려면',culture:'Dịch vụ ngân hàng ở Hàn Quốc'},
 vocab:V(`가계부를 쓰다|viết sổ chi tiêu
공과금|tiền công ích (như tiền điện, tiền nước, thuế...)
도둑맞다|bị ăn trộm
분실|mất (đồ đạc)
분실신고|thông báo mất (đồ đạc)
뽑다|nhổ ra, chọn ra
수입|thu nhập
신청서|đơn xin
용돈 기입장|sổ ghi chép tiền tiêu cá nhân
자동 납부|trả, nộp tiền tự động
저금통|thùng bỏ tiền tiết kiệm (tiền xu)
절반|một nửa
지로용지|giấy báo chuyển khoản (giấy báo chuyển khoản tiền điện, nước...)
지출|chi tiêu
함부로|hồ đồ, không suy nghĩ`),
 gram:[
 {t:'-기 쉽다',m:'dễ…',d:'Gắn sau gốc động từ, nghĩa "dễ làm gì" hoặc "dễ xảy ra tình trạng nào đó". Sau -기 dùng trợ từ 가.',
  ex:[['비밀번호는 적어 두지 않으면 잊어버리기 쉬워요.','Mật khẩu nếu không ghi lại thì dễ quên.'],['단 음식을 많이 먹으면 충치가 생기기 쉬워요.','Ăn nhiều đồ ngọt dễ bị sâu răng.'],['옷을 얇게 입고 다니면 감기에 걸리기 쉬워요.','Mặc áo mỏng đi ra ngoài dễ bị cảm.']]},
 {t:'-는 동안',m:'trong lúc, trong khi',d:'Gắn sau động từ hoặc 있다, 없다 để nói khoảng thời gian một hành động hay trạng thái kéo dài. Sau -는 동안 thường dùng tiểu từ 에.',
  ex:[['은행에서 기다리는 동안 커피 한 잔 드세요.','Trong lúc đợi ở ngân hàng hãy uống một tách cà phê.'],['어머니께서 주무시는 동안 제가 설거지를 했어요.','Trong lúc mẹ ngủ tôi đã rửa bát.'],['여기 있는 동안 아주 편하게 생활했습니다.','Trong thời gian ở đây tôi đã sống rất thoải mái.']]},
 {t:'-(으)려면',m:'nếu muốn, nếu định…',d:'Gắn sau gốc động từ, nghĩa "nếu muốn… thì…", giả định có ý định làm việc gì. Gốc kết thúc bằng nguyên âm hoặc ㄹ dùng -려면, có patchim dùng -으려면.',
  ex:[['송금을 하려면 계좌 번호를 알아야 해요.','Muốn chuyển tiền thì phải biết số tài khoản.'],['통장을 만들려면 도장과 신분증이 필요해요.','Muốn mở tài khoản cần con dấu và chứng minh thư.'],['주말에 쉬려면 평일에 부지런히 일하세요.','Muốn nghỉ cuối tuần thì ngày thường hãy làm việc chăm chỉ.']]}]},
{n:7,ko:'성격',vi:'Tính cách',p:125,
 goal:{skill:'Nói về tính cách của bản thân, nói về người mà mình muốn giới thiệu',vocab:'Từ biểu hiện tính cách, đặc tính của con người, từ thường dùng (thành ngữ)',gram:'처럼, -군요, -(으)ㄴ/는 편이다',culture:'Đặc điểm về tính cách của người Hàn Quốc'},
 vocab:V(`격려하다|khích lệ, động viên
(성격이) 시원시원하다|tính tình dễ chịu, tính xởi lởi
참여하다|tham dự
계산적이다|mang tính thống kê
신중하다|thận trọng
추진하다|đẩy tới, thúc đẩy
글씨|chữ viết
아이디어|ý tưởng
(감정이) 풍부하다|(tình cảm) phong phú
긍정적이다|mang tính tích cực
외향적이다|có tính hướng ngoại
학과 대표|đại diện khoa
긴장하다|căng thẳng
유능하다|có khả năng
합리적이다|hợp lý
다양하다|đa dạng, nhiều loại
자기중심적|lấy mình làm trung tâm
혈액형|nhóm máu
다투다|cãi nhau
자유롭다|tự do
호기심|tính tò mò, lòng hiếu kỳ
닮다|giống
주장이 강하다|chủ trương mạnh mẽ, ý kiến mạnh mẽ
바느질|khâu vá
지도자|người lãnh đạo
분석적이다|mang tính phân tích
(일에) 집중하다|tập trung (vào công việc)
소년소녀가장|chủ nhỏ trong gia đình (do cha mẹ mất sớm, ly hôn)
참다|chịu đựng`),
 gram:[
 {t:'처럼',m:'như, giống như',d:'Đứng sau danh từ để so sánh, nghĩa "như, giống như", nói mức độ giống nhau hay đồng nhất với danh từ đứng trước. Có thể thay bằng 같이.',
  ex:[['지훈 씨는 운동선수처럼 운동을 잘해요.','Jihun chơi thể thao giỏi như vận động viên.'],['민준 씨 딸도 아빠처럼 사교적이에요.','Con gái Minjun cũng hòa đồng như bố.'],['한국 사람처럼 말하려면 아직 멀었어요.','Muốn nói như người Hàn thì còn xa lắm.']]},
 {t:'-군요',m:'ra là… nhỉ, thật là…',d:'Gắn sau động từ hoặc tính từ để biểu lộ sự cảm thán khi biết điều mới mẻ hay thấy ngạc nhiên. Tính từ dùng -군요, động từ hiện tại dùng -는군요, quá khứ dùng -았/었군요, phỏng đoán dùng -겠군요. Nói thân mật thì dùng -구나.',
  ex:[['지훈 씨는 정말 잘 먹는군요.','Jihun ăn giỏi thật đấy.'],['서영 씨, 요즘 일이 많아서 피곤하겠군요.','Seoyoung, dạo này nhiều việc chắc mệt lắm nhỉ.'],['루이엔 씨는 한국에서 공부했군요.','Ra là Luyen đã từng học ở Hàn Quốc.']]},
 {t:'-(으)ㄴ/는 편이다',m:'thuộc loại…, khá là…',d:'Gắn sau động từ và tính từ, nghĩa "thuộc loại…", biểu hiện việc chủ thể thuộc vào một nhóm đặc điểm nào đó. Động từ và 있다, 없다 dùng -는 편이다; tính từ gốc có patchim dùng -은 편이다, không có patchim dùng -ㄴ 편이다; danh từ dùng -인 편이다.',
  ex:[['제 동생은 조금 소극적인 편이에요.','Em tôi thuộc kiểu hơi nhút nhát.'],['그 사람은 말이 많은 편이에요.','Người đó thuộc loại nói nhiều.'],['저는 사람을 쉽게 사귀는 편이에요.','Tôi thuộc kiểu dễ kết bạn.']]}]},
{n:8,ko:'실수',vi:'Sai sót',p:143,
 goal:{skill:'Nói lý do muộn giờ hẹn, nhắc nhở người mắc lỗi',vocab:'Từ vựng liên quan đến sai sót, việc xin lỗi, trí nhớ',gram:'-는 바람에, -는 중이다, -도록 하다, -(으)ㄴ/는/(으)ㄹ 줄 알다',culture:'Cách thể hiện khi có lỗi'},
 vocab:V(`강력 접착제|keo tăng lực
경로석|ghế dành cho người già
곰곰이|cẩn thận, kỹ càng (suy nghĩ)
과제|bài tập
글씨|chữ
기억하다|nhớ, ghi nhớ
누구든지|bất cứ ai
데이트 신청을 하다|đặt vấn đề hẹn hò (quan hệ nam nữ)
돌려주다|đưa trả lại
두려워하다|lo ngại, sợ
드라마|phim truyền hình dài tập
떨어지다|rơi, cách xa
명심하다|ghi nhớ, khắc vào tâm khảm
미리|đã
바르다|đúng đắn, phải
반말|lời nói không tôn kính (với người dưới mình)
반복하다|lặp lại
발명품|vật phát minh, đồ sáng chế
벌금을 내다|nộp tiền phạt
보고하다|báo cáo
부끄럽다|xấu hổ, thẹn
살펴보다|xem xét, quan sát
성|giới tính
알람 시계|đồng hồ báo thức
어쩔 수 없다|không thể tránh khỏi, đành phải
위대하다|vĩ đại, to lớn
이상하다|lạ lùng, khác thường
적응하다|thích ứng
젖다|ướt
증명사진|ảnh chứng minh
지름길|đường tắt, đường ngắn nhất
표시하다|biểu thị, thể hiện
품질|chất lượng
화가 풀리다|giải tỏa, làm nguôi cơn giận
확인하다|xác nhận`),
 gram:[
 {t:'-는 바람에',m:'bởi vì, do (kết quả không mong muốn)',d:'Gắn sau động từ để nói nguyên nhân dẫn đến tình huống bất ngờ, thường mang kết quả tiêu cực ở vế sau. Vế sau không dùng câu mệnh lệnh hay rủ rê.',
  ex:[['비가 오는 바람에 옷이 다 젖었어요.','Vì trời mưa nên quần áo ướt hết.'],['갑자기 컴퓨터가 고장 나는 바람에 이메일을 확인하지 못했어요.','Máy tính đột nhiên hỏng nên tôi chưa kiểm tra được e-mail.'],['지하철을 잘못 타는 바람에 늦었어요.','Do đi nhầm tàu điện ngầm nên tôi đến muộn.']]},
 {t:'-는 중이다',m:'đang trong quá trình…',d:'Gắn sau động từ để nói một hành động đang được tiến hành, tương đương "đang…". Động từ có đuôi 하다 có thể rút thành 중이다 (회의 중이다). Vế trước có thể dùng danh từ.',
  ex:[['지금 학교 사무실로 가는 중이에요.','Tôi đang trên đường đến văn phòng trường.'],['시험 보는 중에 전화가 왔어요.','Đang thi thì có điện thoại gọi đến.'],['교수님께서는 지금 회의 중이십니다.','Giáo sư bây giờ đang họp.']]},
 {t:'-도록 하다',m:'bảo/yêu cầu làm, hãy làm cho…',d:'Gắn sau động từ để sai khiến, bảo ai làm gì, hoặc khi nói với người nghe thì là lời đề nghị, nhắc nhở nhẹ. Dạng -도록 하겠다 thể hiện quyết tâm của người nói.',
  ex:[['늦게 온 사람에게 청소를 하도록 했어요.','Tôi bảo người đến muộn đi dọn dẹp.'],['이제는 약속을 꼭 지키도록 하세요.','Từ nay hãy nhớ giữ lời hứa nhé.'],['앞으로는 잃어버리지 않도록 하세요.','Từ giờ xin hãy cố đừng làm mất.']]},
 {t:'-(으)ㄴ/는/(으)ㄹ 줄 알다',m:'tưởng là… (trái với thực tế)',d:'Gắn sau động từ hoặc tính từ để nói điều mình nghĩ mà thực tế lại khác. Quá khứ dùng -(으)ㄴ 줄 알다, hiện tại động từ dùng -는 줄 알다, tính từ dùng -(으)ㄴ 줄 알다, tương lai dùng -(으)ㄹ 줄 알다. Thường dùng ở dạng -줄 알았다 (đã tưởng là).',
  ex:[['루이엔 씨가 호영 씨보다 큰 줄 알았어요.','Tôi cứ tưởng Luyen cao hơn Hoyoung.'],['신입생 환영회가 오늘이었어요? 저는 내일인 줄 알았어요.','Buổi chào đón tân sinh viên là hôm nay à? Tôi tưởng là ngày mai.'],['비싼 것이 좋은 줄 알고 샀는데 품질이 안 좋았어요.','Tôi tưởng đắt là tốt nên mua, nhưng chất lượng lại không tốt.']]}]},
{n:9,ko:'이사',vi:'Chuyển nhà',p:161,
 goal:{skill:'Nói về kinh nghiệm chuyển nhà và ưu, nhược điểm của căn nhà bạn đang sống',vocab:'Từ vựng liên quan đến hình thức, loại hình cư trú, chuyển nhà và đồ dùng gia đình',gram:'-(으)ㄹ 줄 알다/모르다, 에 비해(서), -기 바라다, 아무 (이)나',culture:'Tiệc tân gia ở Hàn Quốc'},
 vocab:V(`가루비누|xà phòng bột
관리비|phí quản lý
관습|thói quen, theo thói quen
난방비|phí sưởi ấm, phí lò sưởi
도보|đi bộ
떡을 돌리다|chia bánh teok cho láng giềng
문의하다|hỏi, thắc mắc
보험 가입|gia nhập bảo hiểm
부담을 줄이다|giảm gánh nặng
분실되다|mất mát
사라지다|biến mất
세제|chất giặt tẩy, xà phòng giặt
신축|co giãn; mới xây dựng
안심하다|an tâm
역세권|địa bàn có số dân sử dụng phương tiện tàu, tàu điện ngầm
요청하다|yêu cầu
이사 비용|chi phí di chuyển
이웃|láng giềng
저렴하다|giá rẻ, giá phải chăng
적응하다|thích ứng
전망|triển vọng
전액 배상|bồi thường toàn bộ
점검하다|kiểm tra
제공하다|cung cấp, tặng
주변 환경|môi trường xung quanh
주택가|khu dân cư, nhà ở
집들이|liên hoan mừng nhà mới, tiệc tân gia
파손되다|hỏng, bị hỏng
편의 시설|thiết bị tiện nghi
해결되다|được giải quyết`),
 gram:[
 {t:'-(으)ㄹ 줄 알다/모르다',m:'biết/không biết cách làm…',d:'Gắn sau động từ để nói năng lực biết hay không biết phương pháp làm việc gì. Gốc kết thúc bằng nguyên âm hoặc ㄹ dùng -ㄹ 줄 알다, có patchim dùng -을 줄 알다. Khác với -(으)ㄹ 수 있다 là khả năng thực hiện được.',
  ex:[['저는 한국어로 계약서를 쓸 줄 몰라요.','Tôi không biết viết hợp đồng bằng tiếng Hàn.'],['화 씨는 피아노를 칠 줄 알아요?','Hoa biết chơi đàn piano không?'],['수영할 줄 알지만 요즘 다리를 다쳐서 할 수 없어요.','Tôi biết bơi nhưng dạo này bị thương chân nên không bơi được.']]},
 {t:'에 비해(서)',m:'so với…',d:'Đứng sau danh từ để so sánh, dùng khi nói kết quả ở vế sau trong tương quan so sánh với đối tượng ở vế trước. 서 có thể lược bỏ.',
  ex:[['요즘은 전세에 비해서 월세가 더 많아요.','Dạo này nhà thuê theo tháng nhiều hơn so với nhà thuê đặt cọc.'],['가격에 비해 품질이 좋은 것 같아요.','So với giá thì chất lượng có vẻ tốt.'],['풍 씨 성격에 비해 호영 씨 성격이 더 밝아요.','So với tính cách của Phong thì Hoyoung vui vẻ hơn.']]},
 {t:'-기 바라다',m:'mong rằng…',d:'Gắn sau động từ và một số tính từ để diễn tả sự mong muốn, kỳ vọng đối với người khác. Thường dùng trong văn nói và hoàn cảnh giao tiếp lịch sự, trang trọng.',
  ex:[['항상 건강하시기를 바랍니다.','Chúc bạn luôn mạnh khỏe.'],['도서관에서는 조용히 해 주시기 바랍니다.','Xin hãy giữ yên lặng trong thư viện.'],['이사 축하드려요. 항상 행복하시기 바랍니다.','Chúc mừng bạn chuyển nhà, mong bạn luôn hạnh phúc.']]},
 {t:'아무 (이)나',m:'bất cứ… nào cũng',d:'Kết hợp danh từ ở phía trước với (이)나, nghĩa "bất cứ… nào cũng được", dù danh từ đó là gì cũng không ảnh hưởng đến kết quả. Với danh từ chỉ người dùng 아무나. Khác với 아무도 chỉ đi với phủ định.',
  ex:[['배고플 때 냉장고에서 아무 음식이나 꺼내서 드세요.','Khi đói hãy lấy bất cứ món nào trong tủ lạnh mà ăn.'],['요즘 좀 한가하니까 아무 때나 오세요.','Dạo này tôi khá rảnh nên bạn cứ đến lúc nào cũng được.'],['학교 근처라면 아무 데나 좋아요.','Miễn là gần trường thì chỗ nào cũng được.']]}]},
{n:10,ko:'여행',vi:'Du lịch',p:179,
 goal:{skill:'Giới thiệu địa điểm du lịch và thông tin du lịch',vocab:'Tua du lịch, địa điểm du lịch, lịch trình du lịch và các từ vựng khác về du lịch',gram:'-다고 하다, -냐고 하다, -(으)ㄹ까 하다',culture:'Du lịch của người Hàn Quốc'},
 vocab:V(`고객|quý khách
곡창지대|kho thóc, vựa lúa
나룻배|thuyền nhỏ, đò chèo
당일|ngày đó (ngày xảy ra sự kiện)
동반|đồng hành
문화유산|di sản văn hóa
봉사 활동|hoạt động từ thiện
뽑히다|được chọn
야외|dã ngoại
운전면허|bằng lái xe
유용하다|hữu ích
이동 수단|phương tiện di chuyển
인기를 끌다|tạo sự nổi tiếng, giành được tiếng tăm
일교차|chênh lệch nhiệt độ trong ngày
입술 보호제|son dưỡng môi
자외선 차단제|kem chống nắng
피로 회복|xua tan mệt mỏi
해수욕|bãi biển`),
 gram:[
 {t:'-다고 하다',m:'nói rằng… (câu trần thuật gián tiếp)',d:'Gắn sau động từ, tính từ để thuật lại lời người khác. Động từ gốc có patchim dùng -는다고 하다, không patchim dùng -ㄴ다고 하다; tính từ, 있다, 없다, quá khứ dùng -다고 하다; danh từ dùng -(이)라고 하다; tương lai dùng -(으)ㄹ 거라고 하다.',
  ex:[['지원 씨가 이번 주에는 시간이 별로 없다고 했어요.','Jiwon nói tuần này không có nhiều thời gian.'],['민준 씨가 제주도가 유명한 관광지라고 했어요.','Minjun nói Jeju là địa điểm du lịch nổi tiếng.'],['선생님께서 다음 주쯤 갈 거라고 하셨어요.','Thầy nói khoảng tuần sau sẽ đi.']]},
 {t:'-냐고 하다',m:'hỏi rằng… (câu hỏi gián tiếp)',d:'Gắn sau động từ, tính từ để thuật lại một câu hỏi của người khác, nghĩa "hỏi là, hỏi rằng". Với 이다 dùng -(이)냐고 하다.',
  ex:[['서영 씨가 저한테 비행기 표를 예약했냐고 해요.','Seoyoung hỏi tôi đã đặt vé máy bay chưa.'],['민정 씨가 요즘 베트남 날씨가 어떠냐고 해요.','Minjeong hỏi dạo này thời tiết Việt Nam thế nào.'],['저한테 직업이 뭐냐고 해서 학생이라고 대답했어요.','Họ hỏi tôi làm nghề gì nên tôi trả lời là sinh viên.']]},
 {t:'-(으)ㄹ까 하다',m:'đang nghĩ là sẽ…, tính là…',d:'Gắn sau gốc động từ để nói ý định chưa chắc chắn, đang suy nghĩ sẽ làm gì. Nghĩa là "có nên… không", "đang tính…". Gốc kết thúc bằng nguyên âm hoặc ㄹ dùng -ㄹ까 하다, có patchim dùng -을까 하다.',
  ex:[['이번 방학에는 한국 여행을 할까 해요.','Kỳ nghỉ này tôi đang tính đi du lịch Hàn Quốc.'],['방학 때 전공책들을 좀 읽을까 해요.','Kỳ nghỉ tôi định đọc vài cuốn sách chuyên ngành.'],['새로 지은 도서관에 가 볼까 해요.','Tôi đang nghĩ sẽ đến thử thư viện mới xây.']]}]},
{n:11,ko:'고민',vi:'Nỗi lo lắng',p:197,
 goal:{skill:'Nghe và khuyên nhủ về những điều lo lắng của bạn bè, cho lời khuyên',vocab:'Từ vựng liên quan đến sự lo lắng, tư vấn, các loại hình tư vấn',gram:'반말, 아/야, -다(가) 보면',culture:'Trung tâm giải quyết khó khăn giúp người nước ngoài ở Hàn Quốc'},
 vocab:V(`개발하다|khai thác, phát triển
경쟁|cạnh tranh
공고|thông báo, chắc chắn, vững chắc
반영하다|phản ánh
반응|phản ứng
발달|phát triển, nở rộ
인턴|khóa huấn luyện nhân viên tập sự, bác sĩ thực tập
자격|tư cách
저절로|tự động, tự nó
전문적|có chuyên môn
관계|quan hệ
부담|gánh nặng
관련되다|có liên quan
부딪치다|đâm vào
관리|quản lý
부적응|không thích ứng
구분되다|bị chia ra, được phân ra
사소하다|không đáng kể, không quan trọng
권하다|yêu cầu
사연|lý do, nguyên nhân, câu chuyện, ý chính
기법|kỹ xảo, phương pháp
사이버|mạng máy tính (cyber)
끌다|kéo, lôi kéo
삶|cuộc sống
눈높이|đòi hỏi tiêu chuẩn cao
심각하다|nghiêm trọng, trầm trọng
늘다|tăng
심리|tâm lý
때로|đôi khi, thỉnh thoảng
역할|vai trò
떠올리다|nhớ lại, hiện ra
오히려|ngược lại
떨치다|rũ bỏ, phủi (tay)
유리하다|có lợi, sinh lợi
리포트|báo cáo
이미지|hình ảnh, ấn tượng
절대|tuyệt đối
제대로|một cách đúng đắn, đúng theo ý mình, còn nguyên vẹn
제도|cơ chế, chế độ
채용|tuyển dụng, bổ nhiệm
코너|góc
털어놓다|tháo ra, mở ra
평범하다|bình thường, không có gì đặc biệt
폭넓다|rộng rãi
표정|biểu cảm, nét mặt
푹|hoàn toàn, sâu
피하다|tránh
훨씬|vượt bậc, hẳn hơn`),
 gram:[
 {t:'반말',m:'lối nói rút ngắn (không kính ngữ)',d:'Là lối nói rút gọn, không tôn kính, dùng với người ít tuổi hơn hoặc bạn bè thân thiết. Cách đơn giản nhất ở lối không trang trọng là bỏ 요 khỏi đuôi -아/어요 (많아요 thành 많아). Với danh từ thì dùng -(이)야. Dạng nghi vấn -니/냐?, rủ rê -자, mệnh lệnh -아/어라, cảm thán -는구나/-구나.',
  ex:[['요즘 고민이 많아서 잠이 안 와.','Dạo này nhiều lo lắng nên tôi không ngủ được.'],['내일 뭐 할 거야?','Ngày mai cậu định làm gì?'],['이건 무슨 음식이야?','Đây là món gì vậy?']]},
 {t:'아/야',m:'tiểu từ gọi tên',d:'Đứng sau danh từ để gọi những người ít tuổi hơn, gọi bạn bè. Tên kết thúc bằng nguyên âm dùng 야, kết thúc bằng phụ âm dùng 아.',
  ex:[['유진아, 무슨 고민 있어?','Yujin, cậu có điều gì lo lắng à?'],['화야, 이따 다섯 시에 영화 보러 가자.','Hoa à, lát nữa năm giờ đi xem phim nhé.'],['민준아, 이리 와.','Minjun à, lại đây.']]},
 {t:'-다(가) 보면',m:'cứ… rồi sẽ…',d:'Gắn sau động từ để nói nếu cứ tiếp tục làm việc gì đó hoặc trong quá trình làm thì sẽ chuyển sang một trạng thái khác. Tương đương "nếu cứ tiếp tục… thì…". Có thể rút ngắn -다가 thành -다.',
  ex:[['열심히 공부하다 보면 한국어 실력이 늘게 될 거예요.','Cứ chăm chỉ học thì trình độ tiếng Hàn sẽ tăng.'],['계속 가다 보면 왼쪽에 서점이 보일 거예요.','Cứ đi mãi sẽ thấy hiệu sách bên trái.'],['계속 쓰다 보면 금방 익숙해질 거예요.','Cứ dùng mãi rồi sẽ nhanh chóng quen thôi.']]}]},
{n:12,ko:'인터넷',vi:'Internet',p:215,
 goal:{skill:'Thực hành nói về nội dung nhờ vả, nhờ cậy và yêu cầu ai cùng làm việc gì đó',vocab:'Từ vựng liên quan đến internet, thư điện tử, các chương trình soạn thảo văn bản',gram:'-(으)ㅁ, -(으)라고 하다, -자고 하다',culture:'Văn hóa internet ở Hàn Quốc'},
 vocab:V(`궁궐|cung vua
대출|cho vay, cho mượn
돌리다|quay lại, quay
마무리하다|kết thúc
민속박물관|bảo tàng dân tộc
빠뜨리다|rơi, đánh rơi
보고서 작성|làm, viết báo cáo
분실물 센터|trung tâm khai báo mất đồ
숙소|chỗ ở, chỗ nghỉ
설문 조사|câu hỏi thăm dò, câu hỏi điều tra
신청서|đơn xin
야경|cảnh đêm
유인물|ấn phẩm
요약|tóm lược
연기되다|bị hoãn lại, được kéo dài
짜다|mặn
적응|sự thích ứng
적응하다|thích ứng
제출하다|đưa ra, nộp
참가비|phí tham gia
참고 자료|tài liệu tham khảo
찻집|quán trà
추천하다|tiến cử
취소되다|bị hủy bỏ
한식당|nhà hàng Hàn Quốc`),
 gram:[
 {t:'-(으)ㅁ',m:'danh từ hóa (dùng trong ghi chú, thông báo)',d:'Gắn sau động từ hoặc tính từ để ghi chú, thông báo ngắn gọn một việc, thường dùng kết thúc câu trong bảng thông báo hoặc ghi chú. Gốc kết thúc bằng nguyên âm hoặc ㄹ thì thêm -ㅁ, gốc có patchim thì thêm -음.',
  ex:[['파일을 이메일로 보냈음.','Đã gửi tệp qua e-mail.'],['월요일까지 출장 중임.','Đang đi công tác đến thứ Hai.'],['오후부터 비가 오겠음.','Từ chiều có thể sẽ mưa.']]},
 {t:'-(으)라고 하다',m:'bảo rằng hãy… (mệnh lệnh gián tiếp)',d:'Gắn sau gốc động từ để thuật lại mệnh lệnh hay yêu cầu của người khác. Gốc kết thúc bằng nguyên âm hoặc ㄹ dùng -라고 하다, gốc có patchim dùng -으라고 하다. Nhờ làm cho mình dùng -달라고 하다, làm cho người khác dùng -주라고 하다, phủ định dùng -지 말라고 하다.',
  ex:[['자료는 인터넷에서 찾으라고 하셨어요.','Thầy bảo hãy tìm tài liệu trên internet.'],['한지원 씨가 도와 달라고 했어요.','Jiwon nhờ tôi giúp.'],['정우 씨에게 모임에 늦지 말라고 전해 주세요.','Hãy nhắn Jeongwoo đừng đến muộn buổi họp.']]},
 {t:'-자고 하다',m:'rủ rằng hãy cùng… (đề nghị gián tiếp)',d:'Gắn sau gốc động từ để thuật lại lời rủ rê, đề nghị cùng làm việc gì của người khác.',
  ex:[['지원 씨가 메신저로 연락하자고 했어요.','Jiwon bảo hãy liên lạc qua tin nhắn.'],['선생님께서 사무실에서 만나자고 하셨어요.','Thầy bảo hãy gặp ở văn phòng.'],['정우 씨가 PPT로 작성하자고 했어요.','Jeongwoo đề nghị làm bằng PowerPoint.']]}]},
{n:13,ko:'희망',vi:'Hy vọng',p:233,
 goal:{skill:'Nói về hy vọng trong tương lai, nói về những người sống không từ bỏ hy vọng của mình',vocab:'Từ vựng liên quan đến ước mơ/hy vọng, hoạt động từ thiện, sự thành công',gram:'-아/어 가다, -아/어 오다, -아/어야겠다, -았/었으면 좋겠다',culture:'Hi vọng tương lai của trẻ em Hàn Quốc'},
 vocab:V(`각종|các loại
개발하다|khai thác, phát triển
교육자|nhà giáo dục
구체적으로|một cách cụ thể
금메달을 따다|đạt huy chương vàng
기도|sự cầu nguyện
당첨되다|trúng, được chọn
동시통역사|người thông dịch đuổi
몸무게|trọng lượng cơ thể
백만장자|đại tỉ phú
백악관|nhà trắng
복권|xổ số
분야|lĩnh vực, ngành
비결|bí quyết
비만 클리닉|nơi khám chữa bệnh béo phì
사업가|người làm kinh doanh
시설|thiết bị
실제 크기|độ lớn thực tế
실제로|trên thực tế
안마|mát xa
암|ung thư
역할 놀이|trò chơi phân vai
연구|nghiên cứu
연예인|văn nghệ sĩ
원서|văn bản gốc
의학계|giới y học
이웃|hàng xóm
인내하다|nhẫn nại
인턴사원|nhân viên nội trú
인형|búp bê
장애인위원회|Hội người tàn tật
적합하다|thích hợp
직장|nơi làm việc
최초|đầu tiên
충격|sốc
취업 준비|chuẩn bị xin việc
치료하다|điều trị
특별보좌관|đặc vụ, cơ quan chuyên trách đặc biệt
평생|cuộc đời, bình sinh
포인트|điểm, thời điểm, chấm
피아니스트|nghệ sĩ đàn piano
현실적이다|có tính hiện thực
협동성|tính hợp tác
회복되다|được hồi phục`),
 gram:[
 {t:'-아/어 가다',m:'dần dần, sắp… (tiến triển)',d:'Gắn sau động từ, tính từ để nói một trạng thái hay hành động đang tiếp tục thay đổi, nghĩa "sắp, dần". Các dạng -아/어 가며, -아/어 가면서 dùng khi làm hai việc song song, nghĩa "vừa… vừa…".',
  ex:[['이제 숙제가 다 끝나 가요.','Bài tập sắp xong hết rồi.'],['몸이 빨리 회복되어 가니 다행이에요.','Cơ thể dần hồi phục nhanh nên thật may.'],['좀 쉬어 가면서 일합시다.','Chúng ta vừa nghỉ một chút vừa làm việc nhé.']]},
 {t:'-아/어 오다',m:'làm đến nay, làm tới',d:'Gắn sau động từ, tính từ, nghĩa "đã làm… đến nay". Dùng khi một hành động hay trạng thái liên tục diễn ra, chuyển biến cho đến lúc nói.',
  ex:[['취업 준비 때문에 외국어를 계속 공부해 왔어요.','Vì chuẩn bị xin việc nên tôi vẫn học ngoại ngữ liên tục đến nay.'],['오랜 시간 고민을 해 왔어요.','Tôi đã trăn trở trong thời gian dài.'],['1년 동안 아르바이트를 계속 해 오고 있어요.','Suốt một năm nay tôi liên tục làm thêm.']]},
 {t:'-아/어야겠다',m:'phải (quyết tâm làm)',d:'Gắn sau động từ hoặc tính từ để nói ý chí chắc chắn sẽ phải làm một việc nào đó, hoặc phải ở trạng thái nào đó. Cũng dùng khi suy đoán.',
  ex:[['이번 도전에서는 꼭 성공해야겠어요.','Lần thử thách này tôi nhất định phải thành công.'],['다음 학기에는 학점을 잘 받아야겠어요.','Học kỳ sau tôi phải lấy điểm tốt.'],['저는 내일 시험이라서 도서관에 가서 공부해야겠어요.','Mai tôi thi nên phải đến thư viện học.']]},
 {t:'-았/었으면 좋겠다',m:'ước gì, giá mà…',d:'Gắn sau động từ hoặc tính từ để diễn tả sự mong đợi một tình huống nào đó, hoặc giả định trái với hiện tại hay quá khứ, nghĩa "nếu được thì tốt". Có thể thay 좋다 bằng 하다 싶다.',
  ex:[['졸업 후에 공무원이 됐으면 좋겠어요.','Sau khi tốt nghiệp tôi mong trở thành công chức.'],['제가 좀 더 머리가 좋았으면 좋겠어요.','Ước gì đầu óc tôi thông minh hơn một chút.'],['가족들과 해외여행을 할 수 있었으면 좋겠어요.','Tôi mong có thể đi du lịch nước ngoài cùng gia đình.']]}]},
{n:14,ko:'영화와 드라마',vi:'Phim điện ảnh và phim truyền hình',p:251,
 goal:{skill:'Kể về diễn viên mà mình yêu thích, giới thiệu một bộ phim hay',vocab:'Từ vựng liên quan đến phim, phim truyền hình, các loại phim, rạp chiếu phim, cảm nhận phim',gram:'(아무리) -아/어도, -거든(요), -던데요',culture:'Phim truyền hình và phim điện ảnh tiêu biểu của Hàn Quốc'},
 vocab:V(`각각|từng cái
감상문|bài cảm nhận
관람평|bình luận sau khi xem
나뉘다|được chia ra
등급|đẳng cấp
무엇이든지|bất kể cái gì
배경|bối cảnh
사투리|tiếng địa phương
실생활|cuộc sống thực tế
유치하다|trẻ con, ấu trĩ
일상생활|cuộc sống thường ngày
자연스럽게|một cách tự nhiên, thoải mái
작품|tác phẩm
제한하다|hạn chế
중심지|vùng trung tâm
즐겨 보다|xem một cách thích thú
차지하다|chiếm
추천하다|giới thiệu
해리포터|Harry Potter
흥행|sự trình diễn, trình chiếu`),
 gram:[
 {t:'(아무리) -아/어도',m:'cho dù… nhưng…',d:'Gắn sau động từ, tính từ, nghĩa "dù… cũng…", nói việc ở vế sau xảy ra bất kể hành vi hay trạng thái ở vế trước. Gốc có ㅏ, ㅗ ở âm cuối dùng -아도, các nguyên âm còn lại dùng -어도. Có thể thêm 아무리 ở đầu để nhấn mạnh.',
  ex:[['저는 아무리 바빠도 일주일에 한 번씩 한국 영화를 봐요.','Dù bận đến mấy tôi cũng xem một bộ phim Hàn mỗi tuần.'],['아무리 힘들어도 포기하지 마세요.','Dù vất vả đến đâu cũng đừng bỏ cuộc.'],['내일 비가 와도 행사를 합니다.','Dù mai trời mưa vẫn tổ chức sự kiện.']]},
 {t:'-거든(요)',m:'vì… (giải thích lý do)',d:'Gắn sau động từ, tính từ khi trả lời câu hỏi hoặc giải thích lý do, sự thật của nội dung ở vế trước. Cũng dùng để nêu một sự thật mới rồi tiếp tục câu chuyện.',
  ex:[['이 드라마 한번 보세요. 남자 주인공이 정말 멋있거든요.','Hãy xem thử bộ phim này đi, vì nam chính thật sự rất đẹp trai.'],['오늘 좀 바쁘거든요.','Hôm nay tôi hơi bận (nên không đi được).'],['유나 씨와 만나기로 했거든요.','Vì tôi đã hẹn gặp Yuna rồi.']]},
 {t:'-던데요',m:'thật là…, rất…(hồi tưởng)',d:'Gắn sau tính từ, động từ khi người nói nhớ lại việc đã trải nghiệm trong quá khứ và cảm thán về sự thật mà bản thân từng cảm nhận. Nghĩa là "thật là, rất".',
  ex:[['지난 주말에 그 영화를 봤는데 정말 재미있던데요.','Cuối tuần trước tôi xem bộ phim đó, thật sự rất hay.'],['방학 때 제주도에 갔어요. 경치가 정말 아름답던데요.','Kỳ nghỉ tôi đến Jeju, phong cảnh thật sự rất đẹp.'],['그 배우는 연기도 정말 잘하던데요.','Diễn viên đó diễn xuất cũng thật sự rất giỏi.']]}]},
{n:15,ko:'예절과 규칙',vi:'Lễ nghi và quy tắc',p:269,
 goal:{skill:'Nói về những quy tắc trong sinh hoạt công cộng',vocab:'Từ vựng về những phép tắc xã hội, lễ nghĩa, quy tắc',gram:'대로, -지 않으면 안 되다, -(으)려던 참이다',culture:'Phép tắc trong cuộc sống Hàn Quốc'},
 vocab:V(`결근|vắng mặt, không đến cơ quan
공경하다|cung kính, kính trọng
공공장소|nơi công cộng
공동생활|sinh hoạt chung
공연장|nơi biểu diễn
관공서|cơ quan nhà nước
낙서|hình vẽ hoặc chữ viết bậy
대중교통|giao thông công cộng
무리하다|vô lý, không hợp lý
번호표|phiếu ghi số (để chờ đến lượt)
불쾌감|cảm giác không thoải mái
비밀|bí mật
뽑다|lấy, rút
상사|cơ quan, người cấp trên
수저|bộ thìa đũa
악수|bắt tay
양보하다|nhượng bộ
외박|ngủ bên ngoài, ngủ lang
이어폰|tai nghe
진동|chấn động
창피하다|xấu hổ
청하다|yêu cầu, xin
흡연실|phòng hút thuốc lá
MP3|mp3`),
 gram:[
 {t:'대로',m:'theo, như',d:'Đứng sau danh từ với nghĩa "theo, như", diễn đạt ý căn cứ theo hoặc không khác gì nội dung của danh từ đứng trước.',
  ex:[['순서대로 해 드리겠습니다.','Tôi sẽ làm cho bạn theo thứ tự.'],['약속대로 영화를 보여 줄게요.','Tôi sẽ cho bạn xem phim theo như đã hứa.'],['친구에게 사실대로 말했습니다.','Tôi đã nói với bạn đúng như sự thật.']]},
 {t:'-지 않으면 안 되다',m:'nếu không… thì không được, phải…',d:'Gắn sau động từ hoặc tính từ, nghĩa "nếu không… thì không được", diễn đạt phải làm một hành động hay phải ở trạng thái nào đó. Là cách phủ định kép để khẳng định, tương tự -아/어야 하다.',
  ex:[['순서 표를 뽑고 기다리지 않으면 안 돼요.','Phải lấy số rồi chờ đến lượt.'],['허락을 받지 않으면 안 됩니다.','Phải được cho phép mới được.'],['공연에 방해가 되니까 휴대전화를 끄지 않으면 안 돼요.','Vì làm phiền buổi diễn nên phải tắt điện thoại.']]},
 {t:'-(으)려던 참이다',m:'đang định…, vừa định…',d:'Gắn sau động từ để nói vừa mới có ý định, đang định bắt đầu một hành động đúng vào lúc nói. Gốc kết thúc bằng nguyên âm hoặc ㄹ dùng -려던 참이다, gốc có patchim dùng -으려던 참이다. Có thể dùng thì hiện tại hay quá khứ, hoặc dạng -(으)려던 참에.',
  ex:[['지금 막 자려던 참이에요.','Tôi đang định đi ngủ.'],['제가 전화하려던 참이었어요.','Tôi vừa định gọi điện đấy.'],['내가 나가려던 참에 친구가 찾아왔어요.','Đúng lúc tôi định ra ngoài thì bạn đến tìm.']]}]}
];
const nghe={
1:{
 a:[['장학금을 받게 됐어요.',['🎓 được nhận học bổng','📖 mượn sách','🚌 đi xe buýt'],0],
    ['도서관이 오늘 휴관이에요.',['📚 thư viện mở cửa','🔒 thư viện nghỉ hôm nay','📝 đang thi'],1],
    ['토론 수업에 참석했어요.',['🎤 hát karaoke','🧑‍🍳 học nấu ăn','🗣️ dự lớp thảo luận'],2],
    ['봉사 활동을 신청했어요.',['🤝 đăng ký hoạt động tình nguyện','🏃 chạy bộ','🏖️ đi biển'],0],
    ['시험 기간이라서 바빠요.',['🎉 đang liên hoan','✈️ đang du lịch','📚 bận vì đang kỳ thi'],2]],
 b:{l:['A: 이번 학기에 교환학생을 신청할 생각이에요?','B: 네, 신청 마감이 이번 금요일이라서 서류를 준비하고 있어요.','A: 성적 우수자는 장학금도 받을 수 있대요.','B: 그래요? 저는 한국어 성적이 좋은 편이니까 최선을 다해 볼게요.','A: 꼭 합격하길 바라요.'],
    s:[['B는 교환학생을 신청하려고 합니다.','B định đăng ký sinh viên trao đổi.',true],['신청 마감은 다음 달입니다.','Hạn nộp đơn là tháng sau.',false],['성적 우수자는 장학금을 받을 수 있습니다.','Người thành tích ưu tú có thể nhận học bổng.',true],['A는 B의 신청을 반대합니다.','A phản đối việc B đăng ký.',false]]},
 c:{l:['A: 다음 주에 개교기념일 행사가 있는데 참석할 거예요?','B: 시험 기간이라서 고민 중이에요. 무슨 행사예요?','A: 시인을 초대해서 문학작품을 읽고 토론하는 시간이래요.','B: 재미있겠네요. 두 시간밖에 안 걸리면 갈게요.','A: 네, 오후 세 시부터 다섯 시까지예요.'],
    q:[['Sự kiện diễn ra vào dịp nào?',['ngày kỷ niệm thành lập trường','lễ tốt nghiệp','ngày khai giảng'],0],['Khách mời của sự kiện là ai?',['ca sĩ','nhà thơ','giáo sư nước ngoài'],1],['Sự kiện kéo dài bao lâu?',['một tiếng','hai tiếng','ba tiếng'],1]]},
 d:{r:'Khi patchim ㄱ, ㄷ, ㅂ đứng trước phụ âm ㄴ, ㅁ thì bị đọc thành âm mũi tương ứng: ㄱ thành [ㅇ], ㄷ thành [ㄴ], ㅂ thành [ㅁ]. Ví dụ 학년 đọc là [항년], 받는 đọc là [반는], 입니다 đọc là [임니다], 밖에 안 đọc là [바께 안].',
    w:['학년','받는','입니다','십만','작년'],s:['학년이 어떻게 돼요?','저는 대학생입니다.']}
},
2:{
 a:[['퇴근하는 길에 시장에 들렀어요.',['🛒 ghé chợ trên đường về','🏫 đến trường','🛌 đi ngủ'],0],
    ['수첩에 일정을 적었어요.',['📱 gọi điện','📒 ghi lịch vào sổ tay','🍽️ ăn tối'],1],
    ['스승의 날에 꽃을 드렸어요.',['🎂 tặng bánh sinh nhật','🚗 tặng xe','💐 tặng hoa thầy cô'],2],
    ['면접시험을 보러 갔어요.',['💼 đi thi vấn đáp xin việc','🏖️ đi biển','🎬 xem phim'],0],
    ['친구가 농담을 해서 웃었어요.',['😢 khóc','😂 bạn nói đùa nên cười','😠 tức giận'],1]],
 b:{l:['A: 오랜만이에요. 그동안 잘 지내셨나요?','B: 네, 선생님 덕분에 취직도 하고 잘 지내고 있어요.','A: 정말 잘됐네요. 어디에서 일하세요?','B: 대기업에 들어갔어요. 오늘은 퇴근하는 길에 들렀어요.','A: 바쁜데 와 줘서 고마워요.'],
    s:[['B는 취직했습니다.','B đã có việc làm.',true],['A와 B는 어제도 만났습니다.','A và B hôm qua cũng gặp nhau.',false],['B는 출근하는 길에 왔습니다.','B đến trên đường đi làm.',false],['A는 와 줘서 고마워합니다.','A cảm ơn vì B đã đến.',true]]},
 c:{l:['A: 이번 동창 모임에 참석하실 수 있나요?','B: 죄송해요. 그날 집안 사정이 있어서 가기 어려울 것 같아요.','A: 아쉽네요. 가능하면 뒤풀이만이라도 오세요.','B: 일이 일찍 끝나면 들를게요. 염려해 주셔서 감사합니다.','A: 네, 시간 되면 연락 주세요.'],
    q:[['B vì sao khó tham dự buổi họp?',['bị ốm','có việc riêng trong gia đình','phải đi công tác'],1],['A đề nghị B làm gì?',['đến tiệc liên hoan sau đó','gửi quà','đổi ngày họp'],0],['B hứa điều gì?',['chắc chắn đến','không đến','ghé qua nếu xong việc sớm'],2]]},
 d:{r:'Khi phụ âm ㄴ đứng cạnh ㄹ thì ㄴ đọc thành [ㄹ] (đồng hóa vần lỏng). Ví dụ 연락 đọc là [열락], 신라 đọc là [실라], 설날 đọc là [설랄], 난로 đọc là [날로].',
    w:['연락','신라','설날','난로','편리'],s:['연락해 주세요.','설날에 만나요.']}
},
3:{
 a:[['요가를 하면 몸이 부드러워져요.',['🧘 tập yoga','🏊 bơi','🎳 chơi bowling'],0],
    ['열이 나서 병원에 갔어요.',['🍰 ăn bánh','🤒 bị sốt đi bệnh viện','🏫 đến trường'],1],
    ['매일 아침 자전거를 타요.',['🚗 lái ô tô','🚶 đi bộ','🚴 đạp xe mỗi sáng'],2],
    ['음식이 싱거워서 소금을 넣었어요.',['🧂 nêm thêm muối cho đỡ nhạt','🍬 thêm đường','🌶️ thêm ớt'],0],
    ['체중이 줄어서 기분이 좋아요.',['🍔 ăn thêm','⚖️ cân nặng giảm nên vui','🛌 ngủ nhiều'],1]],
 b:{l:['A: 요즘 얼굴이 많이 피곤해 보여요.','B: 네, 밤에 잠을 잘 못 자요. 가슴도 좀 답답해요.','A: 운동을 규칙적으로 하는 게 좋을 것 같아요.','B: 그렇지 않아도 요가를 시작해 보려고요.','A: 좋은 생각이에요. 저는 아침마다 걷는데 몸이 가벼워졌어요.'],
    s:[['B는 피곤해 보입니다.','B trông có vẻ mệt.',true],['B는 밤에 잠을 잘 잡니다.','B ngủ ngon vào ban đêm.',false],['A는 규칙적인 운동을 권합니다.','A khuyên tập thể dục đều đặn.',true],['B는 요가를 이미 오래 했습니다.','B đã tập yoga từ lâu.',false]]},
 c:{l:['A: 어디가 불편하세요?','B: 며칠 전부터 변비가 있고 속이 답답해요.','A: 물을 하루에 두 리터쯤 마시는 게 좋겠어요. 식사도 규칙적으로 하세요.','B: 운동도 해야 할까요?','A: 네, 가벼운 걷기부터 시작하세요. 무리하지 않는 게 좋습니다.'],
    q:[['Bệnh nhân gặp triệu chứng gì?',['đau đầu','táo bón và tức bụng','ho nhiều'],1],['Bác sĩ khuyên uống khoảng bao nhiêu nước mỗi ngày?',['hai lít','nửa lít','năm lít'],0],['Bác sĩ khuyên bắt đầu vận động bằng gì?',['chạy marathon','đi bộ nhẹ nhàng','bơi lội'],1]]},
 d:{r:'Khi patchim ㅎ gặp phụ âm ㄱ, ㄷ, ㅈ ở âm tiết sau thì phụ âm đó bị bật hơi thành [ㅋ], [ㅌ], [ㅊ]. Ví dụ 좋다 đọc là [조타], 많지 đọc là [만치], 어떻게 đọc là [어떠케], 입학 đọc là [이팍].',
    w:['좋다','많지','어떻게','입학','놓고'],s:['날씨가 좋다.','어떻게 해요?']}
},
4:{
 a:[['옷에 얼룩이 생겼어요.',['👕 áo có vết bẩn','🧥 áo bị rách','👖 quần ngắn'],0],
    ['일시불로 계산할게요.',['🚌 đi xe buýt','💳 trả một lần','🏦 vay tiền'],1],
    ['지퍼가 고장 나서 수선했어요.',['🧵 đi giặt','🎁 mua mới','🧷 sửa khóa kéo'],2],
    ['포인트를 적립했어요.',['🎯 tích điểm','🛒 đẩy xe hàng','📉 mất điểm'],0],
    ['사이즈가 안 맞아서 교환했어요.',['🍕 gọi pizza','👟 đổi vì không vừa size','🎤 đi hát'],1]],
 b:{l:['A: 손님, 무엇을 도와 드릴까요?','B: 어제 산 바지를 교환하고 싶어요. 사이즈가 좀 커요.','A: 영수증 가지고 오셨어요?','B: 네, 여기 있어요. 한 치수 작은 걸로 바꿔 주세요.','A: 알겠습니다. 잠시만 기다리세요.'],
    s:[['B는 바지를 교환하려고 합니다.','B muốn đổi quần.',true],['바지가 작아서 교환합니다.','Đổi vì quần nhỏ.',false],['B는 영수증을 가져왔습니다.','B có mang hóa đơn.',true],['B는 더 큰 사이즈를 원합니다.','B muốn size lớn hơn.',false]]},
 c:{l:['A: 인터넷으로 산 가방에 구멍이 있어서 환불하고 싶은데요.','B: 죄송합니다. 구입하신 지 며칠 되셨어요?','A: 삼 일 됐어요. 포장도 그대로예요.','B: 그럼 환불해 드리겠습니다. 환불은 카드 결제 취소로 처리됩니다.','A: 이상이 있어서 불만이었는데 빨리 처리해 줘서 고마워요.'],
    q:[['Chiếc túi có vấn đề gì?',['bị bẩn','bị thủng lỗ','sai màu'],1],['Khách mua được bao lâu?',['một ngày','ba ngày','một tuần'],1],['Việc hoàn tiền được xử lý thế nào?',['bằng tiền mặt','tặng điểm','hủy thanh toán thẻ'],2]]},
 d:{r:'Phụ âm ㄱ, ㄷ, ㅂ, ㅈ đứng giữa hai nguyên âm hoặc sau ㄴ, ㄹ, ㅁ, ㅇ được đọc thành âm hữu thanh nhẹ hơn (mềm hơn). Ví dụ 바지 đọc gần là [ba-ji], 공부 đọc là [gong-bu], 고기 đọc là [go-gi], còn 아버지 đọc là [a-beo-ji].',
    w:['바지','공부','고기','아버지','사다리'],s:['바지를 샀어요.','공부를 해요.']}
},
5:{
 a:[['쇠고기를 볶고 있어요.',['🥩 đang xào thịt bò','🍜 đang luộc mì','🥗 đang trộn gỏi'],0],
    ['생선을 오븐에 구웠어요.',['🐟 chiên cá','🍳 rán trứng','🔥 nướng cá bằng lò'],2],
    ['당근을 썰고 있어요.',['🥕 đang thái cà rốt','🥕 đang rửa cà rốt','🍎 đang gọt táo'],0],
    ['국을 끓이고 있어요.',['🍲 đang đun canh','🍚 đang nấu cơm','☕ đang pha cà phê'],0],
    ['김치를 담갔어요.',['🍎 mua táo','🥬 muối kim chi','🍝 làm mì'],1]],
 b:{l:['A: 오늘 저녁에 불고기를 만들 거예요. 어떻게 하면 돼요?','B: 먼저 고기를 양념에 재워 놓으세요.','A: 얼마나 재워야 해요?','B: 삼십 분쯤이면 돼요. 그다음에 파와 양파를 넣고 볶으세요.','A: 알겠어요. 맛있게 만들어 볼게요.'],
    s:[['A는 불고기를 만들려고 합니다.','A định làm bulgogi.',true],['고기는 한 시간 이상 재워야 합니다.','Phải ướp thịt hơn một tiếng.',false],['파와 양파를 넣고 볶습니다.','Cho hành và hành tây vào xào.',true],['B는 요리 방법을 모릅니다.','B không biết cách nấu.',false]]},
 c:{l:['A: 이 음식은 무엇으로 만들었어요?','B: 쌀가루와 호박으로 만든 떡이에요. 어버이날에 부모님께 드리려고 만들었어요.','A: 달콤하고 담백해서 맛있네요.','B: 간을 보기는 했는데 입맛에 맞을지 모르겠어요.','A: 아주 좋아요. 효심이 느껴져요.'],
    q:[['Món ăn được làm từ nguyên liệu nào?',['bột gạo và bí','thịt và rau','cá và trứng'],0],['B làm món này cho dịp nào?',['Tết','ngày của bố mẹ','sinh nhật'],1],['Vị của món ăn thế nào?',['cay nồng','ngọt dịu và đạm bạc','mặn'],1]]},
 d:{r:'Khi patchim ㄱ, ㄷ, ㅂ đứng trước phụ âm ㅅ, ㄱ, ㄷ, ㅂ, ㅈ ở âm tiết sau thì phụ âm sau được đọc căng thành [ㄲ], [ㄸ], [ㅃ], [ㅆ], [ㅉ] (âm căng hóa). Ví dụ 학교 đọc là [학꾜], 맛있다 đọc là [마딛따], 약속 đọc là [약쏙], 입다 đọc là [입따].',
    w:['학교','맛있다','약속','입다','식당'],s:['학교에 갑니다.','식당에서 먹어요.']}
},
6:{
 a:[['저금통에 동전을 모아요.',['🐷 bỏ tiền xu vào ống heo','🏧 rút tiền','💳 quẹt thẻ'],0],
    ['통장을 만들려고 은행에 갔어요.',['🛍️ mua đồ','🏦 đi ngân hàng mở tài khoản','🚌 đi xe buýt'],1],
    ['지갑을 분실해서 신고했어요.',['📦 gửi hàng','🎂 ăn mừng','👛 mất ví nên báo mất'],2],
    ['가계부에 지출을 적어요.',['📒 ghi chi tiêu vào sổ','📺 xem tivi','🍳 nấu ăn'],0],
    ['번호표를 뽑고 기다려요.',['🏃 chạy','🎫 lấy số rồi chờ','🧳 xách hành lý'],1]],
 b:{l:['A: 통장을 만들려고 하는데 뭐가 필요해요?','B: 신분증과 도장이 필요해요. 먼저 번호표를 뽑으세요.','A: 기다리는 동안 신청서를 써도 돼요?','B: 네, 저쪽 책상에서 작성하세요.','A: 감사합니다.'],
    s:[['A는 통장을 만들려고 합니다.','A muốn mở tài khoản.',true],['도장은 필요하지 않습니다.','Không cần con dấu.',false],['기다리는 동안 신청서를 쓸 수 있습니다.','Có thể điền đơn trong lúc đợi.',true],['B는 은행 직원이 아닙니다.','B không phải nhân viên ngân hàng.',false]]},
 c:{l:['A: 월급을 받으면 수입의 절반은 저축하는 게 좋아요.','B: 저는 가계부를 쓰는데도 돈이 모이지 않아요.','A: 지출을 줄이려면 공과금도 자동 납부로 바꾸세요.','B: 그러면 잊어버리기 쉬운 날짜도 걱정 없겠네요.','A: 맞아요. 은행에 가서 신청하세요.'],
    q:[['Nên tiết kiệm bao nhiêu thu nhập?',['một phần ba','một nửa','toàn bộ'],1],['Để giảm chi tiêu nên đổi cách nào cho tiền công ích?',['trả tiền mặt','nộp tự động','bỏ qua'],1],['B lo lắng điều gì?',['mất thẻ','tiền không dành dụm được','bị trộm'],1]]},
 d:{r:'Khi patchim ㅂ, ㅍ gặp ㅅ ở âm tiết sau thì ㅅ được đọc căng thành [ㅆ]; patchim ㄹ gặp ㄷ, ㅅ, ㅈ cũng làm phụ âm đó căng. Ví dụ 입시 đọc là [입씨], 앞서 đọc là [압써], 갈등 đọc là [갈뜽], 발달 đọc là [발딸].',
    w:['입시','앞서','갈등','발달','일시불'],s:['일시불로 해 주세요.','발달이 빨라요.']}
},
7:{
 a:[['그 사람은 사교적인 편이에요.',['🤝 hòa đồng','🙈 nhút nhát','😡 nóng tính'],0],
    ['동생은 호기심이 많아요.',['😴 hay ngủ','🔍 tò mò nhiều thứ','🍜 ham ăn'],1],
    ['저는 조용한 편이에요.',['📢 ồn ào','🏃 hoạt bát','🤫 thuộc loại trầm lặng'],2],
    ['친구와 다퉜어요.',['🥊 cãi nhau với bạn','🎉 liên hoan cùng bạn','📞 gọi điện cho bạn'],0],
    ['긴장해서 손이 떨려요.',['😆 cười lớn','😰 căng thẳng run tay','😴 buồn ngủ'],1]],
 b:{l:['A: 유진 씨는 성격이 어때요?','B: 활발하고 사교적인 편이에요. 처음 만난 사람하고도 금방 친해져요.','A: 저는 반대로 조용한 편이라서 부러워요.','B: 그래도 신중하고 생각이 깊군요.','A: 그렇게 말해 주셔서 고마워요.'],
    s:[['유진 씨는 사교적입니다.','Yujin hòa đồng.',true],['A는 활발한 편입니다.','A thuộc loại hoạt bát.',false],['B는 A가 신중하다고 생각합니다.','B nghĩ A thận trọng.',true],['유진 씨는 낯선 사람을 싫어합니다.','Yujin ghét người lạ.',false]]},
 c:{l:['A: 요즘 혈액형으로 성격을 알아보는 사람이 많은 것 같아요.','B: 맞아요. 저는 O형인데 외향적이고 긍정적인 편이래요.','A: 저는 A형이라서 계산적이고 신중하다고 하더라고요.','B: 정말 그런 것 같아요. 그런데 사람의 성격은 다양해서 꼭 맞지는 않아요.','A: 그건 그렇네요. 재미로 보면 좋겠어요.'],
    q:[['Hai người nói về chủ đề gì?',['sở thích','tính cách theo nhóm máu','công việc'],1],['B thuộc nhóm máu nào?',['nhóm máu A','nhóm máu O','nhóm máu B'],1],['Theo hai người, nên xem điều này thế nào?',['xem như trò vui','tin tuyệt đối','bỏ qua hoàn toàn'],0]]},
 d:{r:'Khi patchim ㄹ gặp ㄴ ở âm tiết sau thì ㄴ đọc thành [ㄹ] (ㄹ + ㄴ thành [ㄹㄹ]). Ví dụ 설날 đọc là [설랄], 칼날 đọc là [칼랄], 물놀이 đọc là [물로리], 줄넘기 đọc là [줄럼끼].',
    w:['설날','칼날','물놀이','줄넘기','달님'],s:['설날에 떡국을 먹어요.','물놀이를 하러 가요.']}
},
8:{
 a:[['알람 시계를 못 들어서 늦었어요.',['⏰ không nghe chuông báo nên muộn','🚌 xe buýt hỏng','🌧️ trời mưa'],0],
    ['지갑을 떨어뜨렸어요.',['🎁 tặng quà','👛 làm rơi ví','🛍️ mua ví'],1],
    ['옷이 비에 젖었어요.',['👚 áo khô','👕 áo bị rách','☔ áo bị ướt mưa'],2],
    ['벌금을 냈어요.',['💸 nộp tiền phạt','🍔 ăn trưa','📖 đọc sách'],0],
    ['회의 중에 전화가 왔어요.',['🛏️ đang ngủ','☎️ đang họp thì có điện thoại','🏃 đang chạy'],1]],
 b:{l:['A: 왜 이렇게 늦었어요?','B: 죄송해요. 지하철을 잘못 타는 바람에 늦었어요.','A: 미리 연락이라도 하지 그랬어요.','B: 휴대전화 배터리가 없어서 못 했어요. 앞으로는 이런 일이 없도록 할게요.','A: 알았어요. 다음부터는 조심하세요.'],
    s:[['B는 지하철을 잘못 타서 늦었습니다.','B đến muộn vì đi nhầm tàu.',true],['B는 미리 연락했습니다.','B đã liên lạc trước.',false],['B는 앞으로 조심하겠다고 말했습니다.','B nói sẽ chú ý từ nay.',true],['A는 매우 화를 냈습니다.','A rất tức giận.',false]]},
 c:{l:['A: 숙제를 내일까지 내야 하는 줄 알았는데 오늘까지였어요.','B: 그래요? 저는 지금 하는 중인데 같이 할래요?','A: 고마워요. 그런데 글씨가 너무 안 예뻐서 부끄러워요.','B: 괜찮아요. 내용이 중요하니까요. 다 하면 교수님께 보고하도록 해요.','A: 네, 같이 끝내요.'],
    q:[['A đã nhầm điều gì?',['thời hạn nộp bài','phòng học','tên giáo sư'],0],['B hiện đang làm gì?',['đang ngủ','đang làm bài tập','đang ăn'],1],['A thấy xấu hổ về điều gì?',['chữ viết xấu','trễ giờ','quên mang sách'],0]]},
 d:{r:'Khi 이 hoặc 히 đứng sau patchim ㄱ, ㄷ, ㅂ, ㅅ thì có thể nối âm. Âm ㅎ đứng giữa hai nguyên âm yếu đi, gần như không đọc: 좋아요 đọc là [조아요], 많이 đọc là [마니], 싫어요 đọc là [시러요], 놓아요 đọc là [노아요].',
    w:['좋아요','많이','싫어요','놓아요','않아요'],s:['많이 드세요.','저는 한국이 좋아요.']}
},
9:{
 a:[['이삿짐을 옮기고 있어요.',['📦 đang chuyển đồ đạc','🛒 đang đi chợ','🍜 đang ăn mì'],0],
    ['이웃에게 떡을 돌렸어요.',['🎁 tặng sách','🍡 chia bánh cho hàng xóm','📮 gửi thư'],1],
    ['집들이에 친구들을 초대했어요.',['🏫 mời đi học','🏖️ mời đi biển','🏠 mời bạn tới tiệc tân gia'],2],
    ['난방비가 많이 나왔어요.',['🔥 tiền sưởi nhiều','💧 tiền nước ít','🚌 tiền xe nhiều'],0],
    ['관리비를 냈어요.',['🍽️ trả tiền cơm','🏢 nộp phí quản lý','🎬 mua vé phim'],1]],
 b:{l:['A: 이사한 집은 어때요?','B: 역세권이라서 교통이 편하고 주변에 편의 시설도 많아요.','A: 그럼 월세가 비싸겠네요.','B: 다른 집에 비해서 저렴한 편이에요. 관리비는 따로 내야 해요.','A: 좋은 집을 구하셨네요. 집들이에 초대해 주세요.'],
    s:[['B의 집은 교통이 편리합니다.','Nhà B giao thông thuận tiện.',true],['B의 집은 월세가 비싼 편입니다.','Nhà B thuộc loại tiền thuê đắt.',false],['관리비는 따로 내야 합니다.','Phí quản lý phải trả riêng.',true],['A는 집들이를 하고 싶어 합니다.','A muốn tổ chức tiệc tân gia.',false]]},
 c:{l:['A: 이사 업체에 전화했는데 비용이 생각보다 많이 나왔어요.','B: 이사 비용을 줄이려면 평일에 이사하는 게 좋아요.','A: 물건이 파손될까 봐 걱정이에요.','B: 보험에 가입하면 전액 배상해 주니까 안심하세요.','A: 알려 줘서 고마워요. 다시 문의해 볼게요.'],
    q:[['A lo lắng điều gì?',['đồ đạc bị hỏng','trễ giờ','mất hợp đồng'],0],['B khuyên cách giảm chi phí chuyển nhà thế nào?',['chuyển vào cuối tuần','chuyển vào ngày thường','tự chuyển'],1],['Nếu tham gia bảo hiểm thì thế nào?',['bồi thường toàn bộ','không bồi thường','bồi thường một nửa'],0]]},
 d:{r:'Trong hai âm tiết, nếu âm tiết đầu có patchim và âm tiết sau bắt đầu bằng nguyên âm thì patchim được nối sang âm tiết sau (nối âm). Ví dụ 집에 đọc là [지베], 이웃이 đọc là [이우시], 월세 không nối, nhưng 음악 đọc là [으막], 전화 vẫn đọc là [저놔].',
    w:['집에','이웃이','음악','한국어','일을'],s:['집에 있어요.','한국어를 공부해요.']}
},
10:{
 a:[['자외선 차단제를 발랐어요.',['☀️ bôi kem chống nắng','🍫 ăn kẹo','🚿 tắm'],0],
    ['운전면허를 땄어요.',['🎂 làm bánh','🚗 lấy được bằng lái xe','🏫 vào đại học'],1],
    ['해수욕장에서 놀았어요.',['⛰️ leo núi','🏙️ đi dạo phố','🏖️ chơi ở bãi biển'],2],
    ['문화유산을 구경했어요.',['🏯 tham quan di sản văn hóa','🍜 ăn phở','🛒 mua sắm'],0],
    ['비행기 표를 예약했어요.',['🚌 đi xe buýt','✈️ đặt vé máy bay','🚆 đi tàu'],1]],
 b:{l:['A: 이번 휴가에 어디에 갈 거예요?','B: 부산에 갈까 해요. 해수욕도 하고 맛있는 것도 먹으려고요.','A: 민수 씨가 부산은 지금 일교차가 크다고 했어요.','B: 그래요? 얇은 겉옷도 챙겨야겠네요.','A: 자외선 차단제도 꼭 가져가세요.'],
    s:[['B는 부산에 갈 생각입니다.','B định đi Busan.',true],['부산은 일교차가 작습니다.','Busan chênh lệch nhiệt độ nhỏ.',false],['A는 자외선 차단제를 가져가라고 합니다.','A bảo mang kem chống nắng.',true],['B는 이미 여행을 다녀왔습니다.','B đã đi du lịch xong.',false]]},
 c:{l:['A: 여행사에 전화했더니 이박 삼 일 일정이 있다고 해요.','B: 이동 수단은 뭐라고 했어요?','A: 버스로 다니고 숙소는 한옥이라고 하더라고요.','B: 한옥에서 자 보고 싶었는데 잘됐네요. 가격은 얼마냐고 물어봤어요?','A: 네, 일인당 이십만 원이라고 했어요.'],
    q:[['Tua du lịch kéo dài bao lâu?',['2 đêm 3 ngày','1 ngày','1 tuần'],0],['Chỗ ở là loại nào?',['khách sạn','nhà hanok','nhà nghỉ'],1],['Giá mỗi người là bao nhiêu?',['10 vạn won','20 vạn won','50 vạn won'],1]]},
 d:{r:'Patchim ㄴ và ㄹ đứng cạnh nhau có thể đọc thành [ㄹㄹ] (đồng hóa). Ngoài ra, 의 ở đầu từ đọc là [의], nhưng khi là trợ từ sở hữu thì thường đọc là [에]. Ví dụ 신라 đọc là [실라], 관리 đọc là [괄리], 한라산 đọc là [할라산], 난로 đọc là [날로].',
    w:['신라','관리','한라산','난로','연락'],s:['한라산에 갔어요.','관리 사무소가 어디예요?']}
},
11:{
 a:[['친구에게 고민을 털어놓았어요.',['🤐 giữ kín mọi chuyện','🗣️ tâm sự nỗi lo với bạn','🎮 chơi game'],1],
    ['상담 센터에 전화했어요.',['📞 gọi trung tâm tư vấn','🍕 gọi pizza','🚖 gọi taxi'],0],
    ['리포트를 쓰다 보면 시간이 금방 가요.',['⏳ thời gian trôi nhanh khi viết báo cáo','📺 xem tivi','🚗 lái xe'],0],
    ['스트레스가 쌓여서 잠이 안 와요.',['😴 ngủ say','🥗 ăn nhiều rau','😣 căng thẳng nên khó ngủ'],2],
    ['이야기를 들어 주는 친구가 있어서 좋아요.',['🧑‍🤝‍🧑 có bạn biết lắng nghe','📚 có nhiều sách','🏠 có nhà đẹp'],0]],
 b:{l:['A: 유진아, 요즘 무슨 걱정 있어? 표정이 안 좋아 보여.','B: 취직 때문에 고민이야. 자격증도 없고 경쟁도 너무 심해.','A: 너무 부담 갖지 마. 열심히 준비하다 보면 좋은 기회가 올 거야.','B: 그렇게 말해 줘서 고마워.','A: 힘들 때는 언제든지 얘기해.'],
    s:[['B는 취직 때문에 고민하고 있습니다.','B đang lo lắng về việc xin việc.',true],['A는 B에게 걱정하지 말라고 합니다.','A bảo B đừng lo.',true],['B는 이미 자격증이 많습니다.','B đã có nhiều chứng chỉ.',false],['A는 B와 이야기하기 싫어합니다.','A không muốn nói chuyện với B.',false]]},
 c:{l:['A: 상담 센터입니다. 무엇을 도와 드릴까요?','B: 한국 생활에 적응하기 어려워서 전화했어요. 친구도 없고 사람들과 이야기하기 힘들어요.','A: 처음에는 누구나 부적응을 겪어요. 이웃과 인사부터 시작하다 보면 조금씩 나아질 거예요.','B: 외국인을 위한 모임도 있나요?','A: 네, 주말마다 열려요. 안내해 드릴게요.'],
    q:[['Người gọi điện gặp khó khăn gì?',['thiếu tiền','khó thích ứng với cuộc sống Hàn Quốc','mất việc'],1],['Nhân viên khuyên bắt đầu từ đâu?',['chào hỏi hàng xóm','đi du lịch','học thêm'],0],['Buổi gặp mặt dành cho người nước ngoài diễn ra khi nào?',['mỗi cuối tuần','mỗi ngày','mỗi năm'],0]]},
 d:{r:'Lối nói thân mật (반말) rút gọn thường nuốt bớt âm: -아/어요 bỏ 요 thành -아/어, câu hỏi lên giọng cuối câu. Ngữ điệu quyết định đó là câu hỏi hay câu kể, ví dụ 밥 먹었어 (lên giọng là hỏi, xuống giọng là kể).',
    w:['먹었어','갔어','잤어','왔어','했어'],s:['밥 먹었어?','응, 먹었어.']}
},
12:{
 a:[['메신저로 연락했어요.',['📨 liên lạc qua tin nhắn','☎️ gọi điện bàn','✉️ gửi thư giấy'],0],
    ['파일을 이메일로 보냈어요.',['📚 mượn sách','📎 gửi tệp qua e-mail','🖨️ in tài liệu'],1],
    ['보고서를 제출했어요.',['🍔 ăn trưa','🚗 lái xe','📑 nộp báo cáo'],2],
    ['인터넷으로 자료를 찾았어요.',['💻 tìm tài liệu trên mạng','🏊 bơi','🎨 vẽ'],0],
    ['신청서를 작성하고 있어요.',['🛒 đang mua sắm','📝 đang điền đơn','🍳 đang nấu ăn'],1]],
 b:{l:['A: 교수님께서 자료는 인터넷에서 찾으라고 하셨어요.','B: 그럼 보고서는 언제까지 내라고 하셨어요?','A: 이번 주 금요일까지 제출하라고 하셨어요.','B: 같이 도서관에서 준비하자고 할까요?','A: 좋아요. 제가 정우 씨에게도 연락해 볼게요.'],
    s:[['교수님은 인터넷에서 자료를 찾으라고 했습니다.','Giáo sư bảo tìm tài liệu trên mạng.',true],['보고서는 다음 주까지 내야 합니다.','Báo cáo phải nộp đến tuần sau.',false],['B는 같이 준비하자고 제안합니다.','B đề nghị cùng chuẩn bị.',true],['A는 혼자 하고 싶어 합니다.','A muốn làm một mình.',false]]},
 c:{l:['A: 한국 문화 체험 행사가 취소되었다고 해요.','B: 왜요? 참가비도 이미 냈는데요.','A: 비가 많이 와서 다음 주로 연기됐대요. 신청서를 다시 내라고 하네요.','B: 알겠어요. 공지를 확인하고 숙소도 예약해야겠어요.','A: 맞아요. 인터넷으로 확인해 보세요.'],
    q:[['Sự kiện văn hóa bị làm sao?',['bị hủy hoặc hoãn','được mở rộng','được tổ chức đúng hạn'],0],['Vì sao bị hoãn?',['mưa nhiều','thiếu người','hỏng thiết bị'],0],['B định làm gì?',['xem lại thông báo và đặt chỗ ở','bỏ tham gia','đòi hoàn phí'],0]]},
 d:{r:'Khi 의 làm trợ từ sở hữu thì thường đọc là [에], còn trong từ thông thường đứng đầu thì đọc [의]; ở giữa hoặc sau phụ âm thường đọc [이]. Ví dụ 나의 đọc là [나에], 의사 đọc là [의사], 회의 đọc là [회의/회이], 희망 đọc là [히망].',
    w:['나의','의사','회의','희망','무늬'],s:['저의 친구입니다.','회의가 있습니다.']}
},
13:{
 a:[['졸업 후에 의사가 됐으면 좋겠어요.',['👩‍⚕️ mong trở thành bác sĩ','🍰 mong có bánh','🌴 mong đi biển'],0],
    ['이제 숙제가 다 끝나 가요.',['🛑 bài tập mới bắt đầu','📖 bài tập sắp xong','🎬 đang xem phim'],1],
    ['금메달을 땄어요.',['🥈 huy chương bạc','🥉 huy chương đồng','🥇 giành huy chương vàng'],2],
    ['복권에 당첨됐어요.',['🎟️ trúng xổ số','🚌 lỡ xe','📚 mất sách'],0],
    ['1년 동안 열심히 준비해 왔어요.',['📆 chuẩn bị chăm chỉ suốt một năm nay','🍜 ăn một tô mì','🛌 ngủ một ngày'],0]],
 b:{l:['A: 10년 후에 어떤 사람이 되고 싶어요?','B: 저는 의사가 됐으면 좋겠어요. 아픈 사람들을 치료하고 싶거든요.','A: 정말 멋진 꿈이네요. 준비는 어떻게 하고 있어요?','B: 고등학교 때부터 꾸준히 공부해 왔어요. 앞으로도 포기하지 않아야겠어요.','A: 꼭 이루길 바랄게요.'],
    s:[['B는 의사가 되고 싶어 합니다.','B muốn trở thành bác sĩ.',true],['B는 올해부터 공부를 시작했습니다.','B bắt đầu học từ năm nay.',false],['B는 포기하지 않겠다고 합니다.','B nói sẽ không bỏ cuộc.',true],['A는 B의 꿈을 반대합니다.','A phản đối ước mơ của B.',false]]},
 c:{l:['A: 오늘은 한국의 한 백만장자 사업가를 소개하겠습니다.','B: 그분은 어떻게 성공했어요?','A: 어려운 환경에서도 희망을 잃지 않고 평생 열심히 일해 왔다고 합니다.','B: 비결이 뭐예요?','A: 포기하지 않는 마음과 이웃을 돕는 마음이라고 말했어요.'],
    q:[['Nhân vật được giới thiệu là ai?',['một đại gia kinh doanh','ca sĩ','vận động viên'],0],['Ông đã làm gì trong suốt cuộc đời?',['làm việc chăm chỉ','đi du lịch','nghỉ ngơi'],0],['Bí quyết thành công của ông là gì?',['trúng xổ số','không bỏ cuộc và giúp đỡ hàng xóm','may mắn'],1]]},
 d:{r:'Hai phụ âm giống nhau liên tiếp qua ranh giới âm tiết đọc kéo dài gấp đôi, nhưng khi patchim ㅎ đứng trước nguyên âm thì ㅎ câm. Ví dụ 좋아 đọc là [조아], 낳은 đọc là [나은], 많아요 đọc là [마나요], 싫어 đọc là [시러].',
    w:['좋아','낳은','많아요','싫어','놓아요'],s:['꿈을 포기하지 않아요.','많이 연습해요.']}
},
14:{
 a:[['영화관에서 영화를 봤어요.',['🎬 xem phim ở rạp','🍽️ ăn tối','🏫 đến lớp'],0],
    ['그 배우는 연기를 잘해요.',['⚽ đá bóng giỏi','🎭 diễn xuất giỏi','🍳 nấu ăn giỏi'],1],
    ['드라마가 인기가 있어요.',['📉 ế khách','🎣 câu cá','📺 phim truyền hình được yêu thích'],2],
    ['관람평을 써서 올렸어요.',['✍️ viết bình luận phim','🏃 chạy bộ','🎤 hát'],0],
    ['영화 표를 두 장 샀어요.',['🧳 mua vali','🎟️ mua hai vé xem phim','🧃 mua nước'],1]],
 b:{l:['A: 어제 그 영화 봤어요?','B: 네, 봤는데 정말 재미있던데요. 남자 주인공이 연기도 잘하고요.','A: 저도 보고 싶은데 오늘은 좀 바쁘거든요.','B: 그럼 주말에 같이 볼까요?','A: 좋아요. 제가 표를 예매할게요.'],
    s:[['B는 영화를 봤습니다.','B đã xem phim.',true],['A는 오늘 시간이 많습니다.','A hôm nay nhiều thời gian.',false],['A가 영화표를 예매할 겁니다.','A sẽ đặt vé.',true],['B는 영화가 재미없었다고 합니다.','B nói phim không hay.',false]]},
 c:{l:['A: 요즘 한국 드라마가 세계적으로 인기를 끌고 있어요.','B: 맞아요. 저도 아무리 바빠도 주말에는 꼭 한 편씩 봐요.','A: 어떤 점이 좋아요?','B: 배경이 아름답고 이야기가 자연스러워서 좋아요. 사투리를 배울 수 있는 것도 장점이에요.','A: 저도 추천해 주세요.'],
    q:[['Phim truyền hình Hàn Quốc đang thế nào?',['nổi tiếng thế giới','ít người xem','bị cấm chiếu'],0],['B xem phim vào lúc nào?',['mỗi cuối tuần','mỗi sáng','mỗi tháng'],0],['Ưu điểm B nói là gì?',['rẻ tiền','bối cảnh đẹp, chuyện tự nhiên, học được tiếng địa phương','ngắn gọn'],1]]},
 d:{r:'Cuối câu hỏi lên giọng, cuối câu kể xuống giọng. Với đuôi -거든요, -던데요, ngữ điệu hơi kéo dài và cuối câu hạ nhẹ, mang sắc thái giải thích hoặc cảm thán. Ví dụ 바쁘거든요 (hạ giọng, giải thích), 재미있던데요 (cảm thán nhẹ).',
    w:['바쁘거든요','재미있던데요','멋있거든요','잘하던데요','예쁘던데요'],s:['오늘 좀 바쁘거든요.','영화가 정말 재미있던데요.']}
},
15:{
 a:[['지하철에서 자리를 양보했어요.',['🪑 nhường ghế trên tàu','🍔 ăn trên tàu','🎧 nghe nhạc'],0],
    ['공연 전에 휴대전화를 껐어요.',['🔋 sạc điện thoại','📵 tắt điện thoại trước buổi diễn','📷 chụp ảnh'],1],
    ['번호표를 뽑고 순서를 기다려요.',['🏃 chạy nhanh','🍽️ gọi món','🎫 lấy số rồi chờ đến lượt'],2],
    ['흡연실에서만 담배를 피워요.',['🚬 chỉ hút thuốc ở phòng hút thuốc','🍽️ ăn ở phòng ăn','🚿 tắm ở phòng tắm'],0],
    ['어른께 두 손으로 물건을 드렸어요.',['🤝 đưa đồ bằng hai tay cho người lớn','📞 gọi điện','🏃 chạy trốn'],0]],
 b:{l:['A: 한국에서는 어른과 식사할 때 어떻게 해야 해요?','B: 어른이 먼저 수저를 들 때까지 기다리지 않으면 안 돼요.','A: 술을 받을 때는요?','B: 두 손으로 받는 게 예의예요. 그리고 어른을 공경하는 마음이 중요해요.','A: 알겠어요. 순서대로 잘 지킬게요.'],
    s:[['어른이 먼저 수저를 들어야 합니다.','Người lớn phải cầm thìa đũa trước.',true],['술은 한 손으로 받아도 됩니다.','Có thể nhận rượu bằng một tay.',false],['B는 어른을 공경하는 마음이 중요하다고 합니다.','B nói lòng kính trọng người lớn là quan trọng.',true],['A는 규칙을 지키지 않겠다고 합니다.','A nói sẽ không giữ quy tắc.',false]]},
 c:{l:['A: 지하철에서 이어폰 없이 영상을 보는 사람이 있어서 불쾌했어요.','B: 맞아요. 공공장소에서는 다른 사람에게 불편을 주지 않도록 해야 해요.','A: 전화도 진동으로 해 놓고 받을 때는 작게 이야기하지 않으면 안 돼요.','B: 저도 방금 친구에게 전화하려던 참이었는데 내려서 해야겠어요.','A: 좋은 생각이에요.'],
    q:[['A cảm thấy thế nào về người xem video trên tàu?',['khó chịu','vui vẻ','bình thường'],0],['Nơi công cộng cần làm gì với điện thoại?',['để chế độ rung và nói nhỏ','hét to','không mang theo'],0],['B định làm gì?',['gọi điện cho bạn sau khi xuống tàu','xem phim','ngủ'],0]]},
 d:{r:'Khi patchim ㅅ, ㅆ, ㅈ, ㅊ, ㅌ, ㅎ đứng cuối từ hoặc trước phụ âm thì đọc là [ㄷ]; nếu sau đó là nguyên âm thì nối âm bình thường. Ví dụ 옷 đọc là [옫], 옷이 đọc là [오시], 꽃도 đọc là [꼳또], 낮에 đọc là [나제].',
    w:['옷','옷이','꽃도','낮에','밭에서'],s:['옷이 예뻐요.','꽃도 사요.']}
}
};
window.KO_LV=window.KO_LV||{};
window.KO_LV[3]={lessons,nghe};
})();
