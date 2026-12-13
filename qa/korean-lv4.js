(function(){
const V=s=>s.trim().split('\n').map(l=>l.split('|'));
const lessons=[
{n:1,ko:'패션',vi:'Thời trang',p:17,
 goal:{skill:'Giới thiệu kiểu/phong cách phù hợp',vocab:'Từ vựng liên quan đến thời trang, cái đẹp, mốt',gram:'-나 보다/-(으)ㄴ가 보다, -다고요?, 에 따라',culture:'Những thay đổi trong suy nghĩ của người Hàn Quốc thông qua việc dùng từ tạo mới'},
 vocab:V(`개성|cá tính
괴이하다|kỳ quặc, lạ lùng, quái dị
깔끔하다|gọn gàng, ngăn nắp
널리|rộng rãi
등장시키다|xuất hiện, lên ngôi
멋지다|sành điệu, hợp thời trang
무조건|vô điều kiện
민소매|áo không có tay, áo sát nách
반영하다|phản ánh, thể hiện
볼거리|cái để nhìn ngắm, cái để xem
블라우스|áo sơ mi nữ, áo kiểu của phụ nữ, áo mặc bên trong áo khoác
비정상적|không bình thường, khác thường
색깔별|phân theo màu sắc
색동 한복|bộ Hanbok có hoa văn sọc ngũ sắc
속도|tốc độ
왕관|vương miện
열풍|gió nóng, gió mạnh, trào lưu
인상적|có ấn tượng
장례식|lễ tang
철저하다|kỹ lưỡng, chu đáo, tỉ mỉ
패션 리더|fashion leader, người đi đầu về thời trang
퍼지다|bùng phát, lan rộng
핫팬츠|quần đùi, quần chẽn
효율|năng suất, hiệu suất`),
 gram:[
 {t:'-나 보다/-(으)ㄴ가 보다',m:'hình như, có vẻ là',d:'Gắn sau động từ, tính từ để suy đoán dựa trên tình huống hay sự việc mình quan sát được. Động từ dùng -나 보다, tính từ gốc có patchim dùng -은가 보다, không patchim dùng -ㄴ가 보다, danh từ dùng -인가 보다, quá khứ dùng -았/었나 보다, tương lai dùng -(으)ㄹ 건가 보다. Khác -(으)ㄴ/는 것 같다 ở chỗ chỉ dùng khi dựa trên điều chính mình thấy hoặc nghe.',
  ex:[['요즘 피부 관리를 받는 사람들이 많은가 봐요.','Hình như dạo này nhiều người đi chăm sóc da.'],['머리했나 봐요. 스타일이 달라 보여요.','Hình như bạn vừa làm tóc, trông khác hẳn.'],['올해도 미니스커트가 유행인가 봐요.','Hình như năm nay váy ngắn vẫn đang là mốt.']]},
 {t:'-다고요?',m:'… ấy à? (hỏi lại)',d:'Gắn sau động từ, tính từ để hỏi lại điều vừa nghe vì không nghe rõ hoặc không đồng ý, ngạc nhiên. Cuối câu lên giọng. Động từ gốc nguyên âm dùng -ㄴ다고요?, có patchim dùng -는다고요?, tính từ dùng -다고요?, danh từ dùng (이)라고요?',
  ex:[['다이어트 때문에 매일 저녁을 굶는다고요?','Bạn nói là vì ăn kiêng mà nhịn bữa tối mỗi ngày ư?'],['남자가 파마를 한다고요? 말도 안 돼요.','Bạn nói đàn ông đi uốn tóc ư? Vô lý.'],['한 달 전화 요금이 그렇게 많이 나온다고요?','Bạn nói tiền điện thoại một tháng nhiều đến vậy sao?']]},
 {t:'에 따라',m:'tùy theo, theo',d:'Gắn sau danh từ, nghĩa "tùy theo…", dùng khi diễn đạt sự phụ thuộc dựa vào một cơ sở hoặc một tình huống nào đó. Có thể dùng ở dạng 에 따라서.',
  ex:[['사람에 따라 선호하는 스타일이 달라요.','Tùy từng người mà phong cách ưa thích khác nhau.'],['브랜드에 따라 가격 차이가 꽤 많이 나요.','Tùy thương hiệu mà giá chênh lệch khá nhiều.'],['의상에 따라 다를 수도 있어요.','Tùy theo trang phục mà cũng có thể khác nhau.']]}]},
{n:2,ko:'집안일',vi:'Việc nhà',p:35,
 goal:{skill:'Đưa ra lời khuyên về phương pháp làm công việc nhà',vocab:'Từ vựng liên quan đến công việc nhà, giặt giũ, lau dọn',gram:'-잖아요, -자마자, 사동사, -게 하다',culture:'Khuynh hướng phân công việc nhà trong gia đình Hàn Quốc'},
 vocab:V(`굳히다|tôi luyện, làm cho cứng rắn
기름기|chất béo
늘어나다|tăng lên, kéo dài, mở rộng
다듬다|gọt giũa, cắt tỉa, trang hoàng
돌보다|trông nom, trông coi
때|khi, lúc
맞벌이 부부|hai vợ chồng cùng kiếm tiền
문지르다|cọ rửa
미루다|hoãn lại, để lại, dồn lại
미지근하다|âm ấm, lãnh đạm, nhạt nhẽo
미혼|chưa kết hôn
바람직하다|đáng khát khao, đáng làm
반하다|ngược lại, rơi vào bẫy tình
방지|ngăn chặn, ngăn ngừa
방해|cản trở, ngăn cản
보도|đưa tin (ví dụ: đưa tin thời sự)
불리다|được gọi là
브라운관|đèn hình
뿌리다|tưới, rải, rắc
상상|sự tưởng tượng
상 차리기|việc bày bàn ăn, cách bày bàn ăn
성분|thành phần
성장하다|trưởng thành
소독제|chất tiêu độc, tiệt trùng
소중하다|quan trọng
소질|tố chất
수세미|miếng rửa bát, giẻ rửa bát, xơ mướp
수입|thu nhập, nhập khẩu
식초|dấm
액체|chất lỏng
어지럽다|hoa mắt, chóng mặt, hỗn loạn
엉망이다|hoang tàn, tàn tạ, lộn xộn
엉키다|rối tung, rối rắm
여유롭다|thừa, dư thừa, rồi rãi
여전히|vẫn, không thay đổi, như trước
완벽하다|hoàn hảo, hoàn bích
육아|nuôi dạy con nhỏ
응용하다|ứng dụng
인식|nhận thức
적절히|phù hợp, thích hợp
전문화|chuyên môn hóa
정전기|tĩnh điện, tia điện (xảy ra do ma sát)
지저분하다|hỗn độn, bẩn thỉu
참여하다|tham dự
책임|trách nhiệm
챙기다|thu vén, chỉnh đốn, sắp xếp
취향|thị hiếu, sở thích
털다|giũ sạch, phủi bụi
틈|khoảng trống, vết rạn nứt, cơ hội
헹구다|xả (quần áo)
현대|hiện đại
효율적|tính năng suất, hiệu suất`),
 gram:[
 {t:'-잖아요',m:'chẳng phải là… sao',d:'Gắn sau động từ, tính từ, nghĩa "chẳng phải là… còn gì". Dùng khi xác nhận lại điều người nghe đã biết, hoặc nhắc lại điều đối phương không nhớ. Hay dùng với bạn bè, người thân hoặc người dưới.',
  ex:[['세탁기로 하세요. 손빨래를 하면 너무 힘들잖아요.','Hãy dùng máy giặt đi, giặt tay chẳng phải rất mệt sao.'],['정장을 입으세요. 단정해 보이잖아요.','Hãy mặc vest đi, trông chỉnh tề mà.'],['요즘은 전자사전을 더 많이 쓰는 것 같아요. 단어를 찾을 때 편리하잖아요.','Hình như dạo này dùng từ điển điện tử nhiều hơn, vì tra từ rất tiện mà.']]},
 {t:'-자마자',m:'ngay sau khi…',d:'Gắn sau gốc động từ, nghĩa "ngay khi… thì…", dùng khi một việc xảy ra ngay sau việc khác.',
  ex:[['식사를 마치자마자 설거지를 하는 게 좋아요.','Ăn xong nên rửa bát ngay.'],['퇴근하자마자 집으로 가야 해요.','Tan làm xong tôi phải về nhà ngay.'],['대학을 졸업하자마자 취직을 했어요.','Vừa tốt nghiệp đại học tôi đã đi làm.']]},
 {t:'사동사',m:'động từ gây khiến (dạng ngắn)',d:'Gắn hậu tố -이-, -히-, -리-, -기-, -우- vào động từ hoặc tính từ để tạo động từ gây khiến, nghĩa "làm cho, khiến cho ai làm gì". Dùng khi chủ thể hành động không tự làm mà do người khác sai khiến hoặc tác động. Ví dụ 먹다 thành 먹이다, 입다 thành 입히다, 놀다 thành 놀리다, 웃다 thành 웃기다, 자다 thành 재우다.',
  ex:[['주말에는 보통 남편이 아이들을 재웁니다.','Cuối tuần thường chồng cho bọn trẻ đi ngủ.'],['동생 옷 어디 있니? 제가 입힐게요.','Quần áo em ở đâu? Để con mặc cho em.'],['아이에게 책을 읽히는 중이었어요.','Tôi đang cho đứa bé đọc sách.']]},
 {t:'-게 하다',m:'làm cho, bắt, cho phép',d:'Gắn sau động từ, tính từ, nghĩa "làm cho, khiến". Dùng khi chủ ngữ tác động qua lời nói hay phương pháp nào đó để người khác thực hiện hành động. Là dạng gây khiến dài, khác dạng ngắn dùng hậu tố -이-, -히-….',
  ex:[['엄마가 아이에게 옷을 입게 해요.','Mẹ bảo con tự mặc quần áo.'],['선생님께서 수영 씨에게 에어컨을 켜게 했어요.','Cô giáo bảo Suyoung bật máy lạnh.'],['매우 추우니까 아이에게 모자를 쓰게 하세요.','Trời rất lạnh nên hãy cho con đội mũ.']]}]},
{n:3,ko:'감정',vi:'Cảm xúc',p:53,
 goal:{skill:'Nói về những trải nghiệm cuộc sống còn lưu lại trong ký ức',vocab:'Từ vựng liên quan đến tình cảm, cách biểu hiện tình cảm',gram:'-았/었었-, -던, -았/었던, -아/어하다',culture:'Cách biểu hiện tình cảm của người Hàn Quốc'},
 vocab:V(`공손하다|lễ phép kiêm tốn, nhã nhặn lễ độ
긍정적|mang tính tích cực
기념일|ngày kỷ niệm
기분 전환|thay đổi không khí
다스리다|cai trị, điều khiển
만화가|người sáng tác truyện tranh
모|nào đó
분명하다|rõ ràng, phân minh
분위기|không khí, bầu không khí
사망률|tỉ lệ tử vong
사은품|quà tặng khuyến mại
심장병|bệnh tim
안내 창구|cửa/quầy hướng dẫn
용기|dũng khí, dụng cụ
이모티콘|emoticon, hình gương mặt trên máy tính
입장|lối vào, vị trí, địa vị/ quan điểm
최대한|tối đa, hết sức
충격|sốc, sự va chạm`),
 gram:[
 {t:'-았/었었-',m:'đã từng (quá khứ hoàn thành, đã kết thúc hẳn)',d:'Đuôi gắn sau động từ, tính từ để nói một hành động đã hoàn thành hẳn trong quá khứ hoặc một tình huống đã thay đổi sau đó. So với -았/었- thì -았/었었- nhấn mạnh việc đã kết thúc hoàn toàn, hiện nay không còn như thế.',
  ex:[['처음에는 한국어 공부가 그렇게 어렵지 않았었어요.','Lúc đầu học tiếng Hàn không khó đến thế.'],['일을 배울 때는 힘들어서 짜증이 많이 났었지만 이제는 익숙해졌어요.','Lúc học việc vất vả nên đã hay cáu, nhưng giờ quen rồi.'],['어렸을 때는 만화가가 되고 싶었었는데 지금은 교사가 되고 싶어요.','Hồi nhỏ tôi từng muốn làm họa sĩ truyện tranh nhưng giờ muốn làm giáo viên.']]},
 {t:'-던',m:'hồi tưởng việc đã quen, đang dở',d:'Đuôi gắn sau động từ để nói hồi tưởng lại việc mình từng trải nghiệm trong quá khứ, hoặc việc được kéo dài hay lặp lại từ một thời điểm trong quá khứ. Cũng dùng khi hành động còn đang dở.',
  ex:[['제가 자주 가던 찻집이 문을 닫았어요.','Quán trà tôi hay đến đã đóng cửa.'],['아까 제가 읽던 신문 못 보셨어요?','Bạn có thấy tờ báo lúc nãy tôi đang đọc không?'],['하던 일을 마저 끝내고요. 2분이면 돼요.','Để tôi làm nốt việc đang dở, hai phút là xong.']]},
 {t:'-았/었던',m:'đã từng (nhớ lại việc đã xong)',d:'Đuôi dùng để hồi tưởng một việc, hành động hay trạng thái đã xảy ra trong quá khứ mà đã kết thúc hoặc bị dừng lại. Khác -던 ở chỗ -았/었던 diễn tả việc đã hoàn thành, -던 diễn tả việc lặp lại hay còn dang dở.',
  ex:[['가장 기뻤던 일은 대학교에 합격했던 일이다.','Việc vui nhất là đã đậu đại học.'],['이 책은 전에 아이들이 많이 읽었던 책이에요.','Cuốn sách này là sách bọn trẻ đã từng đọc nhiều.'],['그중에서도 여권을 잃어버렸던 일이 생각나네요.','Trong số đó tôi nhớ nhất việc làm mất hộ chiếu.']]},
 {t:'-아/어하다',m:'biến tính từ tâm lý thành động từ',d:'Gắn vào gốc tính từ chỉ cảm xúc (기쁘다, 슬프다, 좋다, 싫다, 무섭다…) để biến thành động từ, diễn tả tình cảm của người thứ hai, thứ ba. Với ngôi thứ nhất thì dùng tính từ gốc (나는 기쁘다), với ngôi thứ ba dùng -아/어하다 (그는 기뻐한다).',
  ex:[['선생님께서 무척 좋아하셨다.','Thầy rất vui.'],['저는 매운 음식을 좋아해서 자주 먹어요.','Tôi thích đồ cay nên hay ăn.'],['다른 친구들은 별로 힘들어하지 않았어요.','Các bạn khác không tỏ ra vất vả lắm.']]}]},
{n:4,ko:'생활 정보',vi:'Thông tin sinh hoạt',p:71,
 goal:{skill:'Truyền đạt thông tin mua bán đồ cũ, cho biết thông tin về thị trường Hàn Quốc',vocab:'Từ vựng liên quan đến việc mua bán, cư trú, sử dụng cơ sở công cộng và các từ liên quan khác',gram:'-대요, -냬요, -(으)래요, -재요',culture:'Tìm kiếm thông tin sinh hoạt ở Hàn Quốc'},
 vocab:V(`가입비|phí gia nhập
농수산물|sản phẩm nông thủy sản
대량|số lượng lớn
사료|thức ăn cho súc vật, sử liệu
수분|thành phần nước
수수료|lệ phí
생활 지원|hỗ trợ sinh hoạt
약재|dược liệu
연장하다|kéo dài, mở rộng, gia hạn
원목|gỗ thô, gỗ chưa sơ chế
유효기간|thời hạn có hiệu lực
인상|ấn tượng
전단지|truyền đơn, tờ rơi quảng cáo
제거|loại trừ, loại bỏ
주거지|nơi cư trú
지정되다|được chỉ định
처리|xử lý
체류|tạm trú, lưu trú
출장소|phân sở, chi nhánh`),
 gram:[
 {t:'-대요',m:'nghe nói là… (thuật lại)',d:'Gắn sau động từ, tính từ, nghĩa "ai đó nói là…, nghe nói là…", dùng khi thuật lại gián tiếp điều nghe từ người khác. Là dạng rút gọn của -다고 해요. Động từ có patchim dùng -는대요, không patchim hoặc ㄹ dùng -ㄴ대요; tính từ dùng -대요; 이다 dùng (이)래요, 아니다 dùng 아니래요; quá khứ -았/었대요; tương lai -(으)ㄹ 거래요 hoặc -겠대요.',
  ex:[['지원 씨는 생활용품을 주로 한국마트에서 산대요.','Nghe nói Jiwon chủ yếu mua đồ dùng ở siêu thị Hàn Quốc.'],['이번 장마는 다 끝났대요.','Nghe nói mùa mưa năm nay đã hết hẳn.'],['사용한 지 9개월 된 책상을 8만원에 판대요.','Nghe nói cái bàn đã dùng 9 tháng được bán 80.000 won.']]},
 {t:'-냬요',m:'hỏi là… (thuật lại câu hỏi)',d:'Gắn sau động từ, tính từ, nghĩa "ai đó hỏi là…", dùng khi truyền đạt gián tiếp câu hỏi của người khác. Là dạng rút gọn của -냐고 해요. Sau 이다 dùng (이)냬요.',
  ex:[['서영 씨가 어디에서 책을 싸게 살 수 있냬요.','Seoyoung hỏi mua sách rẻ ở đâu được.'],['남 씨가 어느 대학교가 한국학 전공으로 가장 유명하냬요.','Nam hỏi trường đại học nào nổi tiếng nhất về ngành Hàn Quốc học.'],['지훈 씨가 베트남에 유학 가면 어디서 사는 게 제일 좋냬요.','Jihun hỏi nếu du học ở Việt Nam thì ở đâu là tốt nhất.']]},
 {t:'-(으)래요',m:'bảo là hãy… (thuật lại yêu cầu)',d:'Gắn sau động từ, nghĩa "ai đó bảo là hãy…, đề nghị…", dùng khi truyền đạt lại yêu cầu, mệnh lệnh nghe từ người khác. Gốc nguyên âm hoặc ㄹ dùng -래요, gốc có patchim dùng -으래요. Riêng 주다 thì dùng 달래요 (khi người nói là người nhận), 주래요 (khi người nhận là người khác).',
  ex:[['선생님께서 금요일까지 여권을 복사해서 제출하래요.','Cô bảo là nộp bản sao hộ chiếu trước thứ Sáu.'],['병원에서 이걸 가지고 약국에 가서 약을 사래요.','Bệnh viện bảo cầm cái này ra hiệu thuốc mua thuốc.'],['란 씨가 서점 앞으로 저녁 6시까지 오래요.','Lan bảo đến trước hiệu sách lúc 6 giờ tối.']]},
 {t:'-재요',m:'rủ là cùng… (thuật lại lời rủ)',d:'Gắn sau động từ, nghĩa "ai đó rủ là cùng…", dùng khi truyền đạt lại lời thỉnh dụ hay đề nghị nghe được từ người khác. Là dạng rút gọn của -자고 해요.',
  ex:[['지원 씨가 유학원에 같이 가재요.','Jiwon rủ cùng đi trung tâm tư vấn du học.'],['민재 씨가 선물을 같이 사재요.','Minjae rủ cùng mua quà.'],['친구들이 오늘 저녁에는 베트남 요리를 먹재요.','Các bạn rủ tối nay ăn món Việt.']]}]},
{n:5,ko:'취직',vi:'Xin việc',p:89,
 goal:{skill:'Trò chuyện về việc chuẩn bị xin việc',vocab:'Các từ vựng liên quan đến việc chuẩn bị xin việc, thủ tục xin việc, nghề nghiệp',gram:'-아/어야, -아/어 놓다, -(으)ㄴ지 알다/모르다',culture:'Những nghề nghiệp được sinh viên Hàn Quốc yêu thích'},
 vocab:V(`가산점|điểm thêm, điểm thưởng
경기가 좋다/나쁘다|thời kỳ kinh tế tốt/xấu
공공 기관|cơ quan công cộng
공모전|lễ công bố, quảng bá
공인 점수|điểm số được công nhận
교원|giáo viên
구직자|người tìm việc
대처|đối phó
말투|lời lẽ, cách nói chuyện
봉사 활동|hoạt động tình nguyện
사본|bản phô tô, bản sao
사원 모집|tìm nhân viên
시범 강의|giờ giảng mẫu
시선|cái nhìn, sự chú ý
유망 직종|ngành nghề có triển vọng
인사 담당자|người phụ trách nhân sự
인증|giấy chứng nhận
일반 상식|thường thức cơ bản
재학 증명서|giấy chứng nhận đang theo học
점차|dần dần
제출 일자|ngày nộp
진급하다|thăng cấp, lên chức
창업|sáng nghiệp, thành lập doanh nghiệp
청년층|tầng lớp thanh niên
취업난|khó xin việc
특기 사항|phần/mục đặc biệt, nổi bật, đáng chú ý
현황|điều kiện hiện tại, hiện trạng, thực trạng
홍보하다|quảng cáo, quảng bá`),
 gram:[
 {t:'-아/어야',m:'chỉ khi… mới…',d:'Gắn sau động từ, tính từ để nêu điều kiện, nghĩa "chỉ khi… mới…". Vế trước là điều kiện thiết yếu cho tình huống ở vế sau. Trong văn nói có thể dùng dạng -아/어야지.',
  ex:[['외국어를 잘해야 원하는 곳에 취직할 수 있어요.','Phải giỏi ngoại ngữ mới xin được vào nơi mình muốn.'],['이 일을 다 끝내야 주말에 편하게 쉴 수 있어요.','Làm xong việc này mới nghỉ cuối tuần thoải mái được.'],['영어 능력 시험을 통과해야 진급할 수 있거든요.','Phải qua kỳ thi năng lực tiếng Anh mới được thăng chức đấy.']]},
 {t:'-아/어 놓다',m:'làm sẵn, để sẵn',d:'Gắn sau động từ để nói một hành động đã xong và trạng thái đó vẫn được giữ, nghĩa "…sẵn, đã có". Dùng khi chuẩn bị trước cho việc khác.',
  ex:[['회사의 지원 서류를 준비할 때 이력서를 미리 써 놓으세요.','Khi chuẩn bị hồ sơ xin việc, hãy viết sẵn lý lịch.'],['지원서에 붙일 사진을 미리 찍어 놓았어요.','Tôi đã chụp sẵn ảnh dán vào đơn.'],['오늘 오후까지 발표 준비를 해 놓아야 해요.','Phải chuẩn bị sẵn phần thuyết trình trước chiều nay.']]},
 {t:'-(으)ㄴ지 알다/모르다',m:'có biết… hay không',d:'Gắn sau động từ, tính từ, thường đi với từ để hỏi ở phía trước (언제, 어디, 누구, 왜, 무엇…), nghĩa "biết/không biết là…". Hiện tại: động từ -는지, tính từ -(으)ㄴ지; quá khứ -았/었는지; tương lai, phỏng đoán -(으)ㄹ지; danh từ (이)ㄴ지.',
  ex:[['취업 시험 합격자 발표를 언제 하는지 잘 모르겠어요.','Tôi không rõ khi nào công bố kết quả thi tuyển.'],['면접시험 날짜가 언제인지 몰라서 전화로 물어봤어요.','Không biết ngày phỏng vấn là khi nào nên tôi gọi điện hỏi.'],['사람들이 왜 그렇게 많이 있는지 모르겠네요.','Tôi không biết vì sao đông người đến vậy.']]}]},
{n:6,ko:'고장',vi:'Hỏng hóc',p:107,
 goal:{skill:'Giải thích những vật dụng bị hư hỏng và yêu cầu sửa chữa',vocab:'Từ vựng liên quan đến phụ tùng, hư hỏng, sửa chữa và dịch vụ bảo hành',gram:'피동사, -아/어지다, -았/었을 때',culture:'Dịch vụ hậu mãi của Hàn Quốc'},
 vocab:V(`가스레인지|bếp ga
교체하다|thay
기능|kỹ năng, khả năng
떨어뜨리다|làm rơi, đánh rơi
망가지다|bị hỏng
멈추다|dừng lại
메모리 카드|thẻ nhớ
반지하|tầng lửng (nhà nửa nằm sâu xuống đất, nửa trên mặt đất)
벽지|giấy dán tường
보일러|máy đun nước, nồi hơi
빠뜨리다|bỏ sót, làm rơi
설정하다|chọn chế độ, cài đặt
소비자 상담실|phòng tư vấn khách hàng
싱크대|chậu rửa chén
(물을) 쏟다|đổ (nước)
안심하다|an tâm
음량|âm lượng
장판|tấm trải sàn
점검하다|kiểm tra
정을 나누다|chia sẻ tình cảm
충분하다|đủ
충전기|máy sạc điện, máy sạc pin
타일|ngói
품질|chất lượng
(청소기) 필터|bộ phận lọc (của máy hút bụi)
(선풍기) 회전날개|cánh quay (của quạt máy)
흘리다|chảy ra, đổ, tháo, cho nước chảy ra
흡수하다|hấp thụ`),
 gram:[
 {t:'피동사',m:'động từ bị động (dạng ngắn)',d:'Động từ biểu thị chủ ngữ không tự thực hiện hành vi mà chịu tác động từ người khác hay đồ vật khác. Thêm -이-, -히-, -리-, -기- vào gốc động từ như 보다 thành 보이다, 닫다 thành 닫히다, 듣다 thành 들리다, 끊다 thành 끊기다, 쌓다 thành 쌓이다.',
  ex:[['문이 고장 나서 안 닫혀요.','Cửa hỏng nên không đóng được.'],['교실이 어두워서 칠판 글씨가 안 보여요.','Lớp tối nên không nhìn thấy chữ trên bảng.'],['학교 공부 때문에 스트레스가 많이 쌓여요.','Vì việc học nên căng thẳng chồng chất.']]},
 {t:'-아/어지다',m:'trở nên, bị, được',d:'Gắn sau động từ để biểu thị nghĩa bị động "bị, được", đây là cách bị động dạng dài khác với bị động dạng ngắn dùng -이/히/리/기-. Gắn sau tính từ thì diễn tả sự thay đổi trạng thái, nghĩa "trở nên".',
  ex:[['텔레비전 전원 버튼을 눌렀는데 안 켜져요.','Tôi bấm nút nguồn tivi mà không bật lên.'],['수업 시간에 갑자기 불이 꺼져서 깜짝 놀랐어요.','Giờ học đột nhiên tắt đèn nên tôi giật mình.'],['한국어 공부를 열심히 해서 제 꿈이 이루어지면 좋겠어요.','Mong rằng nhờ học tiếng Hàn chăm chỉ mà ước mơ của tôi thành hiện thực.']]},
 {t:'-았/었을 때',m:'khi (việc đã xảy ra)',d:'Gắn sau động từ, tính từ và 이다 để nói một thời điểm mà hành động hay trạng thái đã xảy ra trong quá khứ, nghĩa "khi…". Khác -(으)ㄹ 때 ở chỗ -았/었을 때 dùng với việc đã hoàn thành.',
  ex:[['컴퓨터가 고장 났을 때 친구가 고쳐 줬어요.','Khi máy tính bị hỏng bạn đã sửa giúp tôi.'],['지난 방학에 베트남에 돌아갔을 때 한국 친구들이 너무 그리웠어요.','Khi về Việt Nam kỳ nghỉ trước tôi rất nhớ bạn bè Hàn Quốc.'],['한국어를 처음 배웠을 때는 좀 어려웠는데 이제 괜찮아졌어요.','Lúc mới học tiếng Hàn hơi khó nhưng giờ ổn rồi.']]}]},
{n:7,ko:'명절',vi:'Lễ Tết',p:125,
 goal:{skill:'Nói về những việc ngày lễ Tết, lời chúc Tết',vocab:'Từ vựng liên quan đến Tết, Lễ, tết Trung thu, trò chơi dân gian',gram:'얼마나 -(으)ㄴ지, -곤 하다, 에다가',culture:'Ngày Tết nguyên đán của Hàn Quốc'},
 extra:[{h:'Từ vựng về ngày lễ Tết (명절 관련 어휘)',head:['Hàn','Việt'],rows:V(`명절을 쇠다|đón mừng lễ Tết
웃어른을 찾아뵙다|đến thăm người lớn
세시 풍속|phong tục ngày Tết
황금연휴|những ngày nghỉ hoàn kim (nghỉ dài ngày)
귀성객|khách về quê
민족대이동|cả dân tộc di chuyển
명절 증후군|hội chứng ngày lễ`)},
  {h:'Trò chơi dân gian (민속놀이)',head:['Hàn','Việt'],rows:V(`윷놀이|Yutnori (một trò chơi ngày Tết)
연날리기|thả diều
팽이치기|chơi quay vụ
제기차기|chơi đá cầu
강강술래|Ganggangsullae (hát múa dưới trăng rằm)
널뛰기|chơi bập bênh
씨름|đấu vật
줄다리기|chơi kéo co
그네뛰기|chơi đánh đu`)}],
 vocab:V(`견과류|các loại trái quả, hạt phơi khô
곡식|ngũ cốc
곱다|đẹp, tao nhã
깨물다|cắn
단오제|lễ tết Đoan Ngọ
댕기|dây, băng vải trang trí lên bím tóc
덕담|lời nói tốt đẹp
동요|bài hát đồng dao
동지|đồng chí
마땅하다|thích đáng, phù hợp
무효|vô hiệu
반죽|nhào nặn bột
부럼|các loại hạt cứng ăn vào dịp rằm tháng Giêng
부정을 막다|chặn những điều xấu
빚다|nặn, nhào
성묘|viếng mộ
수다를 떨다|tán gẫu
승부를 겨루다|phân thắng bại
오곡밥|cơm ngũ cốc
쟁반|cái mâm
정월 대보름|trăng rằm tháng Giêng
조상|tổ tiên
찜질방|phòng tắm hơi
초하루|ngày đầu tháng
풍습|phong tục
한식|Hansik, ngày Hàn thực, thức ăn Hàn`),
 gram:[
 {t:'얼마나 -(으)ㄴ지',m:'biết bao nhiêu mà…',d:'Gắn sau động từ, tính từ để nhấn mạnh mức độ, nghĩa "chẳng biết là… bao nhiêu". Thay vì 얼마나 cũng có thể dùng 어찌나. Động từ dùng -는지, tính từ dùng -(으)ㄴ지.',
  ex:[['명절 음식을 얼마나 많이 먹었는지 살이 2kg이나 쪘어요.','Ăn đồ Tết nhiều đến nỗi tăng tới 2 ký.'],['영화가 얼마나 지루한지 보다가 중간에 나왔어요.','Phim chán đến mức xem giữa chừng tôi bỏ ra ngoài.'],['고속도로에 차가 얼마나 많은지 갈 때 너무 오래 걸렸어요.','Đường cao tốc xe đông kinh khủng nên lúc đi mất rất lâu.']]},
 {t:'-곤 하다',m:'thường hay…',d:'Gắn sau động từ, nghĩa "thường làm…", dùng khi một tình huống nào đó được lặp lại. Là dạng rút gọn của -고는 하다.',
  ex:[['어렸을 때는 명절에 친구들과 씨름을 하곤 했어요.','Hồi nhỏ ngày Tết tôi hay đấu vật với bạn bè.'],['운동할 시간이 없을 때는 퇴근길에 30분씩 걷곤 해요.','Khi không có thời gian tập thể dục, tôi thường đi bộ 30 phút trên đường về.'],['주말에는 대학로에 가서 연극 한 편씩 보곤 해요.','Cuối tuần tôi hay đến Daehangno xem một vở kịch.']]},
 {t:'에다가',m:'vào, lên (đâu đó)',d:'Gắn sau danh từ để chỉ đối tượng chịu ảnh hưởng của một hành vi nào đó, nghĩa "vào, lên (đâu đó)". Cũng có thể dùng ở dạng rút gọn 에다.',
  ex:[['송편에다가 밤이나 콩을 넣어요.','Cho hạt dẻ hoặc đậu vào bánh songpyeon.'],['이름은 여기에다가 적으세요.','Hãy viết tên vào chỗ này.'],['수첩에다가 메모하세요.','Hãy ghi chú vào sổ tay.']]}]},
{n:8,ko:'여가 생활',vi:'Sinh hoạt giải trí',p:143,
 goal:{skill:'Đề xuất về hoạt động giải trí',vocab:'Từ ngữ về hoạt động giải trí, giải trí và các từ liên quan khác',gram:'-더라고(요), (이)야말로, -(으)ㄹ 만하다',culture:'Sự thay đổi trong sinh hoạt giải trí của người Hàn Quốc'},
 vocab:V(`가야금|đàn Gayageum
경쟁력|tính cạnh tranh
고소공포증|chứng sợ độ cao
구체화하다|cụ thể hóa
귀찮다|phiền phức
다도|trà đạo
더욱|càng
던지다|quăng, ném
도전하다|thử thách
돌아보다|nhìn lại
마라톤|chạy ma-ra-tông
마련하다|chuẩn bị
막상|rút cục, thực tế là
명상|thiền
물음|câu hỏi
방안|phương án
볼링|bô-linh
분야|lĩnh vực
사찰|chùa, xem xét
상류층|tầng thượng lưu, giới thượng lưu
생산적|tính sản xuất
실시하다|thực thi, thực hiện
알차다|có kết quả, có lợi ích
암벽등반|leo núi đá dựng
에너지|năng lượng
요가|môn yoga
운영하다|vận hành
유용하다|hữu dụng
일부|một phần
일석이조|nhất cử lưỡng tiện, một mũi tên trúng hai đích
장비|trang bị
재즈댄스|nhảy điệu jazz
전부|toàn bộ
제대로|nghiêm túc, đúng đắn
조화|điều hòa
지속적|một cách liên tục, bền vững
지원|viện trợ, tài trợ, hỗ trợ
창의적|tính sáng tạo
창조적|một cách sáng tạo
투자하다|đầu tư
패러글라이딩|môn thể thao nhảy dù
포함되다|bao hàm, bao gồm
헬스|tập thể dục (health)
형편|hoàn cảnh`),
 gram:[
 {t:'-더라고(요)',m:'(mình thấy) hóa ra là…',d:'Gắn sau động từ, tính từ, danh từ để nói lại với người khác một sự thật mà mình mới biết nhờ trải qua một kinh nghiệm trong quá khứ. Nghĩa "mình nghiệm ra rằng…, mình thấy rằng…". Chủ ngữ ngôi thứ nhất thường không dùng với cấu trúc này, trừ khi nói cảm xúc, tâm trạng.',
  ex:[['요즘은 취미 활동을 하는 사람들이 많더라고요.','Tôi thấy dạo này nhiều người có sở thích riêng.'],['저도 그 뮤지컬을 봤는데 내용이 재미있더라고요.','Tôi cũng xem vở nhạc kịch đó, thấy nội dung hay lắm.'],['춤을 못 춰서 걱정했는데 생각보다 재미있더라고요.','Tôi lo vì không biết nhảy nhưng thấy thú vị hơn nghĩ.']]},
 {t:'(이)야말로',m:'chính là, đúng là',d:'Gắn sau danh từ để khẳng định và xác nhận nội dung vừa nói trước đó. Sau nguyên âm dùng 야말로, sau phụ âm dùng 이야말로. Nghĩa "đúng là…, đúng thật là…".',
  ex:[['등산이야말로 주말 여가 활동으로 제일 좋은 것 같아요.','Leo núi đúng là hoạt động giải trí cuối tuần tốt nhất.'],['비빔밥이야말로 한국을 대표하는 음식 중 하나지요.','Bibimbap chính là một trong những món tiêu biểu của Hàn Quốc.'],['경복궁이야말로 한국을 대표하는 건축물이에요.','Gyeongbokgung chính là công trình kiến trúc tiêu biểu của Hàn Quốc.']]},
 {t:'-(으)ㄹ 만하다',m:'đáng để…',d:'Gắn sau động từ, nghĩa "xứng đáng để…", dùng khi một hành động có giá trị để làm. Sau nguyên âm hoặc phụ âm ㄹ dùng -ㄹ 만하다, sau phụ âm dùng -을 만하다.',
  ex:[['봉사 활동은 정말 해 볼 만한 것 같아요.','Hoạt động tình nguyện thật đáng để thử.'],['설악산과 동해는 꼭 한번 가 볼 만한 곳이에요.','Núi Seorak và biển Đông là nơi đáng đi một lần.'],['처음에는 힘들었는데 지금은 지낼 만해요.','Lúc đầu vất vả nhưng giờ cũng sống tạm được.']]}]},
{n:9,ko:'직장',vi:'Nơi làm việc',p:161,
 goal:{skill:'Nói về việc thay đổi công việc',vocab:'Từ vựng liên đến sinh hoạt ở chỗ làm, các loại công ty, phòng ban, chức vụ, căng thẳng (stress)',gram:'-(으)ㄹ 뿐만 아니라, -든지 -든지, -아/어 가지고',culture:'Văn hóa công sở của người Hàn Quốc có nhiều thay đổi sau năm 1997'},
 extra:[{h:'Các phòng ban (부서)',head:['Hàn','Việt'],rows:V(`총무부|phòng hành chính tổng hợp
경리부|phòng kế toán
인사부|phòng nhân sự
업무부|phòng nghiệp vụ
영업부|phòng kinh doanh
생산부|phòng sản xuất
무역부|phòng thương mại
품질관리부|phòng quản lý chất lượng sản phẩm`)},
  {h:'Chức vụ, cấp bậc (직급)',head:['Hàn','Việt'],rows:V(`회장|chủ tịch
사장|giám đốc
부사장|phó giám đốc
전무|chánh văn phòng
상무|giám đốc thương mại
이사|thành viên ban giám đốc
부장|trưởng phòng
차장|tổ trưởng
과장|trưởng ban
대리|trưởng nhóm
사원|nhân viên`)},
  {h:'Từ vựng về stress (스트레스 관련 어휘)',head:['Hàn','Việt'],rows:V(`스트레스를 받다|bị căng thẳng (stress)
스트레스를 주다|gây stress
스트레스를 풀다|giải tỏa stress
스트레스가 쌓이다|dồn nén stress
스트레스가 풀리다|căng thẳng được giải tỏa`)}],
 vocab:V(`경의를 표하다|thể hiện sự kính trọng
구내식당|nhà ăn trong công ty
굽히다|gập
까다롭다|nghiêm khắc, khó tính
깜빡하다|chợt, chợt quên
능률|năng suất
다양하다|đa dạng
뒤처지다|tụt hậu
또래|cùng trang lứa
또박또박|rành rọt
비뚤어지다|uốn cong, lệch, gãy
소용없다|không có tác dụng, vô dụng
스테이플러|cái stapler, cái bấm ghim
스트레칭|stressing, các động tác giải tỏa stress
악수|bắt tay
자격증|bằng cấp, giấy chứng nhận
자기 계발|phát triển bản thân
전공을 살리다|phát huy chuyên môn
정성을 다하다|làm hết lòng
(회사를) 차리다|thành lập công ty
첫인상|ấn tượng đầu tiên
청하다|yêu cầu
확대되다|được mở rộng
효율적이다|một cách hiệu quả`),
 gram:[
 {t:'-(으)ㄹ 뿐만 아니라',m:'không những… mà còn…',d:'Gắn sau động từ hoặc tính từ, nghĩa "không những… mà còn…", để thêm một tình huống nữa cho một sự thật nào đó. Gốc kết thúc bằng nguyên âm dùng -ㄹ 뿐만 아니라, phụ âm dùng -을 뿐만 아니라.',
  ex:[['우리 회사는 월급이 많을 뿐만 아니라 휴가도 길어요.','Công ty tôi không những lương cao mà kỳ nghỉ cũng dài.'],['흥 씨는 얼굴이 예쁠 뿐만 아니라 성격도 좋아서 인기가 많아요.','Cô ấy không những xinh mà tính tình cũng tốt nên được nhiều người quý.'],['기온이 높을 뿐만 아니라 습도도 높아서 아주 더워요.','Nhiệt độ cao, độ ẩm cũng cao nên rất nóng.']]},
 {t:'-든지 -든지',m:'hoặc… hoặc…',d:'Gắn sau danh từ, động từ, tính từ, nghĩa "hoặc là… hoặc là…", dùng khi có nhiều lựa chọn, chọn thứ nào cũng không thành vấn đề. Cũng có thể nói -든지 말든지.',
  ex:[['일이 끝나면 저에게 전화를 하든지 메시지를 보내세요.','Xong việc thì gọi điện hoặc nhắn tin cho tôi.'],['이 물건들을 정리하든지 버리든지 하세요.','Những đồ này hãy sắp xếp lại hoặc vứt đi.'],['이번 휴가에는 부산에 가든지 제주도에 가든지 할 거예요.','Kỳ nghỉ này tôi sẽ đi Busan hoặc đảo Jeju.']]},
 {t:'-아/어 가지고',m:'rồi thì…; vì…',d:'Gắn sau động từ hoặc tính từ để thể hiện thứ tự giữa các hành động trước sau, hoặc hành động ở vế trước là phương tiện, nguyên nhân, lý do cho hành động ở vế sau. Nghĩa "rồi thì…". Là hình thức văn nói của -아/어서, có thể rút gọn thành -아/어 갖고.',
  ex:[['이 일을 내일까지 해 가지고 오세요.','Hãy làm xong việc này rồi mang đến vào ngày mai.'],['요즘 업무가 많아 가지고 아주 바빠요.','Dạo này công việc nhiều nên rất bận.'],['감기에 걸려 가지고 병원에 다녀왔어요.','Tôi bị cảm nên đã đi bệnh viện.']]}]},
{n:10,ko:'절약',vi:'Tiết kiệm',p:179,
 goal:{skill:'Nói về những lo lắng đối với tiêu dùng, về tiết kiệm chi phí sinh hoạt',vocab:'Từ vựng liên quan đến tiết kiệm, biểu hiện liên quan đến tiêu dùng, từ vựng về chi phí sinh hoạt, thẻ tín dụng',gram:'-(으)ㄹ수록, -(으)ㄴ/는 모양이다, -느라고',culture:'Anh chàng Ja-rin-gobee'},
 extra:[{h:'Chi phí sinh hoạt (생활비 관련 어휘)',head:['Hàn','Việt'],rows:V(`식비|tiền ăn
외식비|tiền ăn ngoài
문화·레저비|chi phí giải trí văn hóa
육아·교육비|tiền nuôi, giáo dục trẻ nhỏ
경조사비|chi phí đám tiệc
세금|thuế
공과금|tiền đóng phí sinh hoạt (như phí ga, phí điện, phí nước)
의료비|chi phí y tế
가계부|sổ ghi chi tiêu trong nhà
수입|thu nhập
지출|chi phí, chi xuất
잔액|tiền thừa, tiền còn lại`)},
  {h:'Thẻ tín dụng (신용카드 관련 어휘)',head:['Hàn','Việt'],rows:V(`일시불|trả một lần
할부|trả nhiều lần, trả góp
무이자 할부|trả góp không lãi suất
결제하다|thanh toán, quyết toán
결제 대금|tiền trả cuối kỳ
한도 초과|quá định mức`)}],
 vocab:V(`굴비|cá khô
기름|dầu, mỡ
닳다|hao mòn
덩어리|cục
뒷짐을 지다|để hai tay ra sau lưng
등급|đẳng cấp, cấp
리모컨|điều khiển từ xa
매달다|treo
멀티탭|ổ cắm điện có nhiều lỗ
명세서|giấy miêu tả chi tiết số tiền và hàng, hóa đơn chi tiết
물자|vật liệu, nguyên liệu
반복하다|lặp lại
발전시키다|làm cho phát triển
부채|cái quạt
비유하다|ẩn dụ
빼다|trừ ra
뽑다|lựa chọn, rút ra
사항|điều khoản
세기|thế kỷ
세대|thế hệ
센터|trung tâm
소용없다|vô dụng
시기|thời kỳ
시청|xem, tòa thị chính
시청자|người xem (TV), khán giả xem đài
실천하다|thực tiễn, thực hiện
알뜰살뜰|tiết kiệm, tần tiện
용돈 기입장|sổ ghi tiền tiêu dùng
운동(아나바다 운동)|phong trào
원격 조정|điều khiển độ xa gần
유럽|châu Âu
이루어지다|tạo nên, đạt được
이면지|giấy dùng lại mặt sau, giấy một mặt
(운동이) 일어나다|dậy lên, nổi lên
전기가 나가다|mất điện
전력|điện lực
전원|nguồn điện
절다|muối (muối dưa)(tầm muối)
절이다|được muối, đã làm mặn
제사|thờ cúng, giỗ
진정하다|chân chính
참여하다|tham gia
천장|trần nhà
체온|nhiệt độ thân thể
쳐다보다|nhìn chăm chăm
충전|việc nạp điện
태산|Thái sơn
태우다|đốt cháy
통하다|thông qua, hiểu
티끌|bụi
플러그|ổ cắm
형식|hình thức
횟수|số vòng`),
 gram:[
 {t:'-(으)ㄹ수록',m:'càng… càng…',d:'Gắn sau động từ, tính từ, nghĩa "càng… càng…", biểu hiện một trạng thái nào đó càng lúc càng theo chiều hướng của vế trước. Thường đi với 더욱, 더. Gốc nguyên âm hoặc ㄹ dùng -ㄹ수록, có patchim dùng -을수록.',
  ex:[['돈이 많을수록 아껴 써야 해요.','Càng nhiều tiền càng phải tiêu tiết kiệm.'],['가까운 사이일수록 더 예의를 지켜야 해요.','Quan hệ càng gần càng phải giữ lễ độ.'],['한국어 공부는 하면 할수록 재미있는 것 같아요.','Học tiếng Hàn càng học càng thấy thú vị.']]},
 {t:'-(으)ㄴ/는 모양이다',m:'hình như, có vẻ là',d:'Gắn sau động từ, tính từ để phỏng đoán một trạng thái nào đó dựa vào sự việc khác. Nghĩa "hình như…, có vẻ là…". Động từ hiện tại dùng -는 모양이다, quá khứ dùng -(으)ㄴ 모양이다, tính từ dùng -(으)ㄴ 모양이다, tương lai dùng -(으)ㄹ 모양이다, danh từ dùng 인 모양이다.',
  ex:[['저축을 많이 하는 걸 보니 흥 씨는 알뜰한 모양이에요.','Thấy hay tiết kiệm nên chắc cô ấy là người biết chi tiêu.'],['전기 요금이 7천 원밖에 안 나온 걸 보니 전기를 많이 아껴 쓴 모양이에요.','Tiền điện chỉ có 7 nghìn won, chắc là đã tiết kiệm điện nhiều.'],['민재 씨가 전화를 안 받는 걸 보니 회의 중인 모양이에요.','Minjae không nghe điện thoại, chắc đang họp.']]},
 {t:'-느라고',m:'vì mải… nên…',d:'Gắn sau động từ, biểu hiện sự tập trung chú ý làm mệnh đề trước và gây ra lý do của mệnh đề sau. Nghĩa "vì mải lo… nên…". Chủ yếu dùng khi lý do của một việc nào đó khiến không làm được hoặc trái với mong muốn.',
  ex:[['전자사전을 사느라고 이번 달 용돈을 다 썼어요.','Mua từ điển điện tử nên tiêu hết tiền tiêu vặt tháng này.'],['컴퓨터를 고치느라고 돈을 다 써서 여행을 갈 수 없어요.','Sửa máy tính tốn hết tiền nên không đi du lịch được.'],['친구들하고 노느라고 숙제를 못 했어요.','Mải chơi với bạn nên chưa làm bài tập.']]}]},
{n:11,ko:'결혼',vi:'Kết hôn',p:197,
 goal:{skill:'Nói về mong ước của bản thân, thảo luận về những vấn đề liên quan đến hôn nhân',vocab:'Từ vựng liên quan đến kết hôn',gram:'-다면, -(으)ㄹ 텐데, -(으)ㄹ까 봐',culture:'Quan niệm về hôn nhân của giới trẻ Hàn Quốc'},
 vocab:V(`감소하다|giảm
개방되다|đổi mới, mở cửa
개최하다|tổ chức
곤란하다|khó khăn, khó xử
공동으로|cùng nhau
과학적이다|có tính khoa học
교제|quen nhau (làm bạn trao đổi qua lại)
급증하다|tăng đột ngột
꼽다|chỉ ra, tính toán
노동력|lực lượng lao động
대조|sự đối chiếu
만족하다|thỏa mãn
밝히다|làm rõ
방송국|đài truyền thanh, đài truyền hình
부담을 갖다|gánh nặng, lo âu
비율|tỷ lệ
서양식|theo phương tây
세대 차이|khác nhau giữa các thế hệ
수행하다|thi hành, thực thi
양식|hình thức
-에 그치다|dừng lại, cắt
-에 따르면|theo…
-에 불과하다|không quá, không đầy
연상|người bạn đời lớn tuổi hơn
연하|người bạn đời nhỏ tuổi hơn
이루다|đạt được
이루어지다|được tạo nên
인식|nhận thức
일부|một phần
자손이 번성하다|cháu con phồn thịnh
자식|con cái
적절하다|thích hợp
전체적인|toàn bộ
전통 혼례|hôn lễ truyền thống
전형적인|điển hình
절|lễ
절차|nghi thức, thủ tục
제공하다|cấp cho
조건|điều kiện
존중하다|tôn trọng
주선하다|làm chủ, chủ lễ
중점을 두다|làm trọng tâm
증가하다|tăng lên
짝사랑|tình yêu đơn phương
천생연분|bạn đời trăm năm, theo định mệnh, duyên phận thiên sinh
추세|xu thế
축소되다|giảm
합리적이다|hợp lý`),
 gram:[
 {t:'-다면',m:'nếu mà…',d:'Gắn sau động từ hay tính từ, nghĩa "nếu mà…", dùng để giả định một tình huống nào đó và dựa trên tình huống đó để thực hiện hành động hoặc có trạng thái mới. Danh từ dùng (이)라면.',
  ex:[['서로 사랑한다면 국제결혼도 할 수 있다고 생각해요.','Nếu yêu nhau thì tôi nghĩ có thể kết hôn quốc tế.'],['제가 결혼을 한다면 우리 어머니 같은 사람과 하고 싶어요.','Nếu kết hôn, tôi muốn lấy người giống mẹ tôi.'],['다시 태어난다면 남자가 되고 싶어요.','Nếu được sinh ra lần nữa, tôi muốn làm đàn ông.']]},
 {t:'-(으)ㄹ 텐데',m:'chắc là… vậy mà…',d:'Kết hợp của -(으)ㄹ 터 (phỏng đoán hoặc ý chí) và -ㄴ데. Nghĩa "chắc là…, đáng ra là…", dùng khi người nói đưa ra phỏng đoán của mình hoặc đề nghị tình huống sẽ làm. Thỉnh thoảng lược lời nói phía sau. Sau nguyên âm hoặc ㄹ dùng -ㄹ 텐데, sau phụ âm dùng -을 텐데.',
  ex:[['결혼식이 끝나면 신혼여행도 가야 할 텐데 어디로 가고 싶어요?','Cưới xong còn phải đi tuần trăng mật, bạn muốn đi đâu?'],['이번 시험엔 한자도 나올 텐데 어떻게 공부하는 게 좋지요?','Kỳ thi này chắc có cả chữ Hán, nên học thế nào?'],['시험 준비로 바쁠 텐데 이렇게 와 주셔서 고맙습니다.','Chắc bạn đang bận ôn thi mà vẫn đến, cảm ơn bạn.']]},
 {t:'-(으)ㄹ까 봐',m:'sợ rằng, e rằng',d:'Gắn sau động từ hoặc tính từ, nghĩa "sợ rằng, e rằng", diễn đạt phỏng đoán một tình huống nào đó có thể xảy ra, tình huống đó gây lo ngại hoặc để chuẩn bị đối phó. Sau nguyên âm hoặc ㄹ dùng -ㄹ까 봐, sau phụ âm dùng -을까 봐.',
  ex:[['친구 결혼식에 늦을까 봐 지하철을 탔어요.','Sợ muộn đám cưới bạn nên tôi đi tàu điện.'],['청첩장이 제날짜에 나오지 않을까 봐 걱정이 돼요.','Tôi lo thiệp mời không ra đúng ngày.'],['약속을 잊어버릴까 봐 달력에 메모를 했어요.','Sợ quên cuộc hẹn nên tôi ghi vào lịch.']]}]},
{n:12,ko:'사건과 사고',vi:'Sự cố và tai nạn',p:215,
 goal:{skill:'Nói về những sự cố, những tai nạn đã từng trải qua',vocab:'Từ vựng liên quan đến sự cố, tai nạn, từ liên quan đến truyền thanh, báo, đài',gram:'-아/어 보니까, -(으)ㄹ 뻔하다, -아/어 있다',culture:'Người Hàn qua các sự kiện, tai nạn'},
 vocab:V(`강화하다|tăng cường
계곡|thung lũng
고개를 숙이다|cúi đầu
구명조끼|phao cứu hộ
구조 장비|thiết bị cứu hộ
대책을 세우다|lập ra đối sách
도난 사고|sự cố mất cắp
보호구역|khu vực bảo vệ
분석하다|phân tích
붕대로 감다|băng bó bằng bông gạc
삐다|trật khớp
소독약|thuốc khử trùng, thuốc tiêu độc, thuốc sát trùng
심장|tim
쓰러지다|ngã, ngất xỉu
유출 사고|sự cố tràn (dầu) ra ngoài
음주 운전|lái xe khi say rượu
(환자가) 의식이 있다/없다|(bệnh nhân) còn ý thức/mất ý thức
인터넷 보안|bảo mật internet
절벽|vách đứng
조난 사고|tai nạn thảm họa
조치를 취하다|tìm cách xử lý, tìm cách giải quyết, xử trí
찜질하다|xông hơi, làm nóng lên
(야외에서의) 취사 행위|hành động nấu nướng (ngoài trời)
통계|thống kê
평평하다|bằng phẳng
피서객|khách đi nghỉ mát
하천|con kênh, dòng sông nhỏ
화제가 되다|trở thành đề tài bàn tán`),
 gram:[
 {t:'-아/어 보니까',m:'thử làm thì thấy…',d:'Gắn sau động từ để nói một phát hiện mới hoặc cảm nhận một sự thật nào đó sau khi thử làm một điều gì. Nghĩa "thì ra là…, thấy rằng…". Là sự kết hợp giữa cấu trúc thử nghiệm -아/어 보다 và -(으)니까 nêu phát hiện mới. Vế sau không dùng câu mệnh lệnh hoặc đề nghị.',
  ex:[['밖에 나가 보니까 경찰들이 있었어요.','Ra ngoài mới thấy có cảnh sát.'],['시장에 가 보니까 외국인들도 많았어요.','Đến chợ mới thấy có cả nhiều người nước ngoài.'],['한국에 와 보니까 생각보다 교통이 편리한 것 같아요.','Đến Hàn Quốc rồi mới thấy giao thông tiện hơn tôi nghĩ.']]},
 {t:'-(으)ㄹ 뻔하다',m:'suýt nữa thì…',d:'Gắn sau động từ để nói một việc có khả năng xảy ra cao nhưng cuối cùng không xảy ra, nghĩa "suýt chút nữa". Thường dùng với động từ mang ý không mong muốn nên việc không xảy ra là điều may mắn. Luôn dùng ở thì quá khứ.',
  ex:[['학교에 오다가 교통사고가 날 뻔했어요.','Trên đường đến trường tôi suýt gặp tai nạn giao thông.'],['아침에 늦게 일어나서 지각할 뻔했어요.','Sáng dậy muộn nên suýt đi trễ.'],['어렸을 때 수영하다가 물에 빠질 뻔했거든요.','Hồi nhỏ đi bơi tôi suýt chết đuối.']]},
 {t:'-아/어 있다',m:'đang ở trạng thái…, đã…',d:'Gắn sau động từ để thể hiện một sự việc đã xảy ra và vẫn duy trì trạng thái hay kết quả đó. Chỉ dùng được với động từ không cần bổ ngữ và thường dùng ở dạng bị động. Khác -고 있다 chỉ hành động đang diễn ra.',
  ex:[['내가 갔을 때는 이미 사고가 나 있었어요.','Khi tôi đến thì tai nạn đã xảy ra rồi.'],['제가 학교에 왔을 때 교실 불은 꺼져 있었어요.','Khi tôi đến trường, đèn lớp học đang tắt.'],['매일 아침 학교에 가면 책상 위에 꽃이 놓여 있어요.','Sáng nào đến trường cũng có hoa đặt trên bàn.']]}]},
{n:13,ko:'교육제도',vi:'Chế độ giáo dục',p:233,
 goal:{skill:'Nói về ưu và nhược điểm của mỗi chế độ giáo dục, nói về việc cho đi học sớm',vocab:'Từ vựng liên quan đến chế độ giáo dục, thi đại học và các từ vựng có liên quan khác',gram:'-도록, -는 데다가, -(으)며',culture:'Nhiệt tình giáo dục của người Hàn Quốc'},
 vocab:V(`가계|cửa hàng
가족애|tình cảm gia đình
강제성|tính cưỡng chế
거부감|có tính phản cảm
거주하다|cư trú
검증하다|kiểm tra lại, kiểm chứng
경쟁력|sức cạnh tranh
교육부 장관|bộ trưởng Bộ giáo dục
관리|sự quản lý
구성원|thành viên
구체화하다|chi tiết hóa
굴레|sự kìm chế
극복하다|khắc phục
나누다|phân chia
(문제를) 다루다|xử lý vấn đề
들이다|thi đậu
또래|cùng tuổi, cùng cỡ
마련하다|chuẩn bị
막막하다|đơn độc, lẻ loi, tối tăm
맞추다|gắn lại, làm cho hợp nhau
매달리다|phụ thuộc vào, đeo đuổi, treo leo lưng, gắn vào, trì hoãn
물음|câu hỏi
방안|phương án
보육원|viện giáo dục trẻ, trung tâm nuôi dưỡng và giáo dục trẻ em cơ nhỏ
보충하다|bổ sung
부작용|tác dụng phụ
불황|tình trạng, tình hình khó khăn
비롯하다|bao gồm, trong đó có…
사설|bài xã luận, ý kiến cá nhân
생산적|có tính sản xuất
선발하다|tuyển chọn
소속감|cảm giác thuộc về một đoàn thể, nhóm, tổ chức nào đó
시행되다|thi hành
실시하다|thực thi
에너지|năng lượng
운영하다|vận hành
원어민|người nói tiếng mẹ đẻ
유도하다|dẫn luận, đưa vào, dẫn dắt
인문계|hệ/khối nhân văn
인정하다|công nhận
일부|một bộ phận, một phần
일정하다|lập kế hoạch
자격|tư cách
자율적|tính tự điều chỉnh, tính tự quản
적응력|sức thích ứng, chịu đựng
적응하다|thích ứng
전부|toàn bộ
정책|chính sách
정하다|định
조화|sự điều hòa, sự hài hòa
지원하다|tài trợ, hỗ trợ
지정되다|được chỉ định
지출하다|trả tiền
창의적|ý tưởng sáng tạo
창조적|tính sáng tạo
총액|tổng số tiền
치르다|trả tiền, đi qua
해석하다|giải thích
현저히|một cách rõ ràng
형편|tình trạng, gia cảnh
협의회|ban hòa giải, hội đồng tư vấn`),
 gram:[
 {t:'-도록',m:'để mà, đến mức, cho đến khi',d:'Gắn sau động từ và một số tính từ, nghĩa "để mà, đến mức, đến khi", dùng để thể hiện mức độ, tiêu chuẩn, phương thức hoặc giới hạn về thời gian.',
  ex:[['좋은 대학에 입학할 수 있도록 열심히 공부하겠습니다.','Tôi sẽ học chăm chỉ để có thể vào trường đại học tốt.'],['한국에서는 밤늦도록 학원에서 공부하는 학생들이 많대요.','Ở Hàn Quốc nghe nói nhiều học sinh học thêm ở trung tâm đến khuya.'],['부모님께서 걱정하지 않으시도록 고향에 전화를 자주 하세요.','Hãy gọi điện về quê thường xuyên để bố mẹ không lo lắng.']]},
 {t:'-(으)ㄴ/는 데다가',m:'hơn nữa, cộng thêm vào đó',d:'Gắn sau động từ, tính từ, danh từ, nghĩa "cộng thêm, thêm vào đó", dùng để nói mức độ nghiêm trọng hơn khi kết hợp trạng thái trước và sau. Tính từ không patchim -ㄴ 데다가, có patchim -은 데다가; động từ hiện tại -는 데다가; động từ quá khứ -(으)ㄴ 데다가.',
  ex:[['한국은 입시 경쟁이 치열한 데다가 교육열도 높아서 사교육을 많이 받아요.','Cạnh tranh thi cử gay gắt lại thêm nhiệt tình giáo dục cao nên học thêm nhiều.'],['교통이 불편한 데다가 멀어서 학교 근처로 이사하려고 해요.','Giao thông bất tiện lại xa nên tôi định chuyển đến gần trường.'],['늦게 일어난 데다가 길이 막혀서 늦었어요.','Dậy muộn lại thêm kẹt xe nên tôi đến trễ.']]},
 {t:'-(으)며',m:'và (liệt kê, văn viết)',d:'Gắn sau động từ, tính từ, danh từ, nghĩa "và", dùng để liệt kê một cách đối xứng hai hành vi hoặc hai trạng thái trở lên. Sau nguyên âm hoặc ㄹ dùng -며, sau phụ âm dùng -으며. Thường dùng trong văn viết. Có thể diễn tả hai hành động diễn ra song song như -(으)면서.',
  ex:[['올해 대학수학능력시험 원서 마감은 9월 20일이며, 시험은 11월에 시행된다.','Hạn nộp đơn thi đại học năm nay là ngày 20/9, kỳ thi diễn ra vào tháng 11.'],['시민들을 위한 편의 시설이 잘 갖춰져 있으며, 이용률도 높습니다.','Tiện ích cho người dân được trang bị tốt và tỷ lệ sử dụng cũng cao.'],['서울은 한국의 수도이며 정치·경제·문화의 중심지입니다.','Seoul là thủ đô Hàn Quốc và là trung tâm chính trị, kinh tế, văn hóa.']]}]},
{n:14,ko:'생활과 환경',vi:'Cuộc sống và môi trường',p:251,
 goal:{skill:'Nói về phương pháp bảo vệ môi trường',vocab:'Từ liên quan đến bảo vệ môi trường, ô nhiễm môi trường',gram:'-(으)ㄴ/는 반면에, -(으)ㄹ 정도이다, 에 따르면',culture:'Phong trào bảo vệ môi trường của Hàn Quốc'},
 vocab:V(`강조|sự nhấn mạnh
기상청|cục khí tượng
나눔|sự chia sẻ
남한 지역|khu vực Nam Hàn
냉방|phòng có máy điều hòa, phòng có máy lạnh
돗자리|chiếu, chiếu hoa
목적|mục đích
무더위|nóng ẩm, nóng hầm hập
보조 도구|dụng cụ hỗ trợ
분량|lượng
불필요하다|không cần thiết
사막화|sa mạc hóa
상승|sự tăng lên
생물|sinh vật
생태계|hệ sinh thái
역할|vai trò
연착하다|chậm trễ
열대야 현상|hiện tượng nóng nực vào ban đêm
열대우림|mưa rừng nhiệt đới
영하권|khu vực nhiệt độ âm
온수|nước nóng
이산화탄소|ôxit cacbon
이익|lợi ích
일기|nhật ký
자가용|xe ô tô riêng
자원봉사자|người hoạt động tình nguyện
자율적|tính tự quản, tính tự trị
재활용 수거함|thùng thu gom đồ tái chế
진열대|giá bày hàng
톤|tấn
평생|cuộc sống hàng ngày
폐|phế, thải, phối, thói xấu
포장|bao gói
피해|tổn thất, tổn hại
홍수|lũ lụt`),
 gram:[
 {t:'-(으)ㄴ/는 반면(에)',m:'ngược lại, trái lại',d:'Gắn sau động từ, tính từ, nghĩa "đối ngược với, ngược lại", dùng để thể hiện một sự thật đối ngược với sự thật vế trước, có thể lược bỏ trợ từ 에. Hiện tại: động từ -는 반면에, tính từ -(으)ㄴ 반면에. Quá khứ: cả động từ và tính từ -(으)ㄴ 반면에.',
  ex:[['대기오염은 심해진 반면(에) 수질오염은 좀 줄었다.','Ô nhiễm không khí tăng nhưng ô nhiễm nước giảm đôi chút.'],['새로 나온 약은 효과가 좋은 반면(에) 부작용이 심하다.','Thuốc mới hiệu quả tốt nhưng ngược lại tác dụng phụ nặng.'],['이 회사는 월급은 많은 반면(에) 일이 너무 힘들어요.','Công ty này lương cao nhưng công việc quá vất vả.']]},
 {t:'-(으)ㄹ 정도이다',m:'đến mức…',d:'Gắn sau động từ, nghĩa "đến mức", diễn đạt mức độ tương ứng với giá trị hoặc tính chất của hành động trước. Có thể dùng với cấu trúc -(으)ㄹ 정도로.',
  ex:[['요즘은 황사가 아주 심해져서 마스크를 써야 할 정도예요.','Dạo này bụi vàng nặng đến mức phải đeo khẩu trang.'],['어제는 두통이 너무 심해서 일을 할 수 없을 정도였어요.','Hôm qua đau đầu đến mức không làm việc được.'],['비가 온 후 서울에 파란 하늘이 보일 정도로 공기가 맑아졌어요.','Sau mưa không khí trong lành đến mức thấy cả bầu trời xanh ở Seoul.']]},
 {t:'에 따르면',m:'theo…',d:'Gắn sau danh từ, nghĩa "nếu theo… thì", dùng để thể hiện một căn cứ, một tiêu chuẩn cho một tình huống nào đó. Thường dùng để trích dẫn lời ai đó hoặc kết quả nào đó.',
  ex:[['조사 결과에 따르면 최근 서울의 대기오염이 줄었다고 한다.','Theo kết quả điều tra, gần đây ô nhiễm không khí ở Seoul đã giảm.'],['보도에 따르면 지구온난화 때문에 올여름 무더위가 심할 거라고 한다.','Theo bản tin, do trái đất nóng lên nên mùa hè năm nay sẽ rất nóng.'],['일기예보에 따르면 날씨는 맑지만 황사가 심할 거라고 해요.','Theo dự báo thời tiết, trời nắng nhưng bụi vàng sẽ nặng.']]}]},
{n:15,ko:'옛날이야기',vi:'Truyện cổ tích',p:269,
 goal:{skill:'Kể và so sánh truyện cổ tích',vocab:'Từ vựng liên quan đến nhân vật, cảnh vật, câu chuyện',gram:'-자, -다 보니까, -(으)ㄴ 척하다',culture:'Nhân vật chính trong những câu chuyện cổ tích'},
 vocab:V(`가치관|giá trị quan
감옥에 갇히다|bị nhốt vào trại giam
게다가|thêm vào đó
계모|mẹ kế, kế mẫu
고백|việc cáo bạch, tỏ tình, lý giải
괴롭히다|quấy rầy
더하다|thêm vào
말을 시키다|bắt nói
망각|lãng quên
목소리를 내다|cất tiếng nói
몰라보게|không ai biết, không ai nhận ra, lạ thường
못되다|thiếu, xấu, không đàng hoàng, không tốt
반영하다|phản ánh
배경|hoàn cảnh, bối cảnh
벌을 받다|bị trừng phạt, bị phạt
복을 받다|nhận phúc, hưởng phúc
부러뜨리다|bẻ gãy
부임하다|bổ nhiệm
불과|không đầy, không hơn
빼다|trừ đi
사고방식|lối/cách suy nghĩ
생각이 떠오르다|nảy ra ý nghĩ, nghĩ ra, nhớ ra
성대하다|lớn mạnh, trưởng thành
소문|lời đồn đại
숨기다|giấu giếm, che giấu
악기|dụng cụ âm nhạc, nhạc cụ
애니메이션|lòng hăng hái, nhiệt tình
억지로|miễn cưỡng
운명|vận mệnh
유적지|khu di tích
일부러|cố ý
장면|cảnh, khung cảnh
지혜롭다|một cách khôn ngoan
진정한|chân chính, đàng hoàng
처녀|thiếu nữ
총각|chàng trai chưa vợ`),
 gram:[
 {t:'-자',m:'ngay khi…, vừa mới… thì',d:'Gắn sau động từ, nghĩa "vừa mới… thì", thể hiện sự tiếp nối ngay sau hành động trước. Vế sau thường là sự việc xảy ra bất ngờ hoặc ngoài ý muốn, thường dùng trong văn viết.',
  ex:[['영화 상영이 끝나자 관객들은 모두 박수를 쳤다.','Phim vừa kết thúc, khán giả đồng loạt vỗ tay.'],['엄마가 자장가를 불러 주자 아이는 울음을 그치고 잠을 잤다.','Mẹ vừa hát ru, đứa bé ngừng khóc rồi ngủ.'],['쉬는 시간이 되자 졸던 학생들이 책상에 엎드려 자기 시작했다.','Đến giờ nghỉ, mấy học sinh đang gật gù liền gục xuống bàn ngủ.']]},
 {t:'-다 보니까',m:'làm… mãi thì nhận ra…',d:'Gắn sau động từ, nghĩa "làm gì đó thì…", trong quá trình làm một việc nào đó thì phát hiện ra sự thật mới hoặc chuyển sang trạng thái khác. Có dạng -다가 보니까, -다 보니. Khác -다 보면 mang tính phỏng đoán, -다 보니까 mang tính kết quả đã thấy.',
  ex:[['한국 동화를 읽다 보니까 한국어 공부가 더 재미있어졌어요.','Đọc truyện cổ tích Hàn Quốc mãi nên học tiếng Hàn thấy thú vị hơn.'],['일기를 계속 쓰다 보니까 저도 모르게 쓰기 실력이 늘더라고요.','Viết nhật ký liên tục nên không biết từ lúc nào kỹ năng viết đã tiến bộ.'],['한국에 와서 김치를 먹다 보니 이제는 김치 없으면 밥을 못 먹어요.','Ăn kimchi mãi ở Hàn nên giờ không có kimchi thì không ăn cơm được.']]},
 {t:'-(으)ㄴ/는 척하다',m:'làm như, giả vờ',d:'Gắn sau động từ hay tính từ, nghĩa "làm như, giả vờ", thể hiện một hành động giả dối. Sau động từ dùng -는 척하다, sau tính từ không patchim dùng -ㄴ 척하다, có patchim dùng -은 척하다, danh từ dùng 인 척하다. Quá khứ dùng -(으)ㄴ 척하다.',
  ex:[['호랑이 울음소리에 소년은 죽은 척했습니다.','Nghe tiếng hổ gầm, cậu bé giả vờ chết.'],['아이는 안 먹는 척하면서 몰래 먹었다고 합니다.','Đứa trẻ giả vờ không ăn nhưng lén ăn.'],['왕은 자신의 신분을 감추기 위해 바보인 척했다고 합니다.','Nhà vua giả vờ ngốc để che giấu thân phận.']]}]}
];
const nghe={
1:{"a":[["미니스커트가 유행인가 봐요.",["🧥 áo khoác dài","👖 quần dài","👗 váy ngắn có vẻ đang là mốt"],2],["민소매 블라우스를 입었어요.",["🧥 áo khoác dày","👚 áo sát nách","👔 áo vest"],1],["왕관을 쓴 사람이 보여요.",["👑 người đội vương miện","🎩 đội mũ lưỡi trai","🧢 đội mũ"],0],["머리를 염색했어요.",["✂️ cắt móng tay","🧼 rửa mặt","🎨 nhuộm tóc"],2],["스카프를 목에 둘렀어요.",["🧤 đeo găng tay","🧣 quàng khăn ở cổ","🕶️ đeo kính"],1]],"b":{"l":["A: 유나 씨, 머리했나 봐요. 스타일이 완전히 달라 보여요.","B: 네, 조금 자르고 염색도 했어요. 어때요?","A: 정말 잘 어울려요. 개성이 있어 보여요.","B: 사실 사람에 따라 어울리는 색이 다르대요.","A: 맞아요. 유나 씨에게는 밝은 갈색이 딱이에요."],"s":[["유나 씨는 머리를 염색했습니다.","Yuna đã nhuộm tóc.",true],["A는 유나 씨의 머리가 안 어울린다고 합니다.","A bảo tóc Yuna không hợp.",false],["어울리는 색은 사람에 따라 다릅니다.","Màu hợp khác nhau tùy từng người.",true],["유나 씨는 머리를 길렀습니다.","Yuna đã để tóc dài.",false]]},"c":{"l":["A: 요즘 젊은이들 사이에서 핫팬츠가 열풍이라고 하더라고요.","B: 핫팬츠라고요? 겨울에도 입는다고요?","A: 네, 두꺼운 스타킹이랑 같이 입어요. 개성을 표현하는 게 중요한가 봐요.","B: 저는 깔끔한 스타일이 더 좋아서 잘 모르겠어요.","A: 취향은 사람에 따라 다르니까요."],"q":[["Món đồ nào đang là trào lưu?",["quần đùi","áo dài","mũ"],0],["Người ta mặc nó với gì vào mùa đông?",["áo lông","tất dày","găng tay"],1],["B thích phong cách nào hơn?",["lòe loẹt","thể thao","gọn gàng"],2]]},"d":{"r":"Khi patchim ㄱ gặp ㅅ, ㄷ gặp ㅅ hoặc ㅂ gặp ㅅ thì phụ âm sau đọc căng. Ngoài ra patchim kép khi đứng cuối câu thì chỉ đọc một phụ âm: 넓다 đọc là [널따], 읽다 đọc là [익따], 앉다 đọc là [안따], 없다 đọc là [업따].","w":["넓다","읽다","앉다","없다","값"],"s":["책을 읽고 있어요.","방이 넓어요."]}},
2:{"a":[["세탁기로 빨래를 해요.",["🧺 giặt đồ bằng máy","🍳 nấu ăn","🧹 quét nhà"],0],["설거지를 하고 있어요.",["🛁 tắm","🛒 mua đồ","🍽️ rửa bát"],2],["아이에게 옷을 입혀요.",["🍼 cho bé uống sữa","👶 mặc quần áo cho bé","🛌 dỗ bé ngủ"],1],["식사를 마치자마자 청소했어요.",["🧹 ăn xong là dọn ngay","🛋️ ăn xong nằm xem tivi","🚗 ăn xong đi chơi"],0],["아이를 재우고 있어요.",["👶 đang tắm bé","👶 đang cho bé ăn","👶 đang ru bé ngủ"],2]],"b":{"l":["A: 요즘 집안일은 어떻게 나눠서 해요?","B: 맞벌이라서 남편이 설거지를 하고 제가 빨래를 해요.","A: 청소는요?","B: 주말에 같이 하는 편이에요. 아이들에게도 방을 치우게 해요.","A: 서로 도우니까 정말 좋잖아요."],"s":[["B의 남편은 설거지를 합니다.","Chồng của B rửa bát.",true],["B는 혼자 모든 집안일을 합니다.","B làm tất cả việc nhà một mình.",false],["아이들도 방을 치웁니다.","Bọn trẻ cũng dọn phòng.",true],["A는 집안일을 나누는 것을 반대합니다.","A phản đối chia sẻ việc nhà.",false]]},"c":{"l":["A: 욕실 청소를 어떻게 하면 좋을까요?","B: 식초와 물을 섞어서 뿌린 후에 수세미로 문지르세요.","A: 곰팡이가 생기지 않게 하려면요?","B: 샤워하자마자 창문을 열고 환기를 시키세요.","A: 아, 그렇게 하면 되겠네요. 고마워요."],"q":[["Dùng gì để pha xịt làm sạch nhà tắm?",["xà phòng và dầu","rượu và muối","dấm và nước"],2],["Dụng cụ dùng để cọ là gì?",["miếng rửa","bàn chải đánh răng","khăn giấy"],0],["Muốn tránh nấm mốc thì làm gì?",["đóng kín cửa","mở cửa sổ sau khi tắm","dùng nước nóng"],1]]},"d":{"r":"Trong động từ gây khiến và bị động, hậu tố -히- khiến patchim ㄱ, ㄷ, ㅂ, ㅈ bật hơi theo quy tắc ㅎ: 입히다 đọc là [이피다], 앉히다 đọc là [안치다], 읽히다 đọc là [일키다], 먹히다 đọc là [머키다].","w":["입히다","앉히다","읽히다","먹히다","넓히다"],"s":["아이에게 옷을 입혀요.","아이를 의자에 앉혀요."]}},
3:{"a":[["시험에 합격해서 정말 기뻐해요.",["😭 buồn vì thi rớt","🥳 vui mừng vì thi đỗ","😴 buồn ngủ"],1],["친구가 일등을 해서 부러워했어요.",["😍 ngưỡng mộ vì bạn đứng nhất","😡 tức giận","😴 chán nản"],0],["영화가 슬퍼서 눈물이 났어요.",["😂 cười ra nước mắt","😮 ngạc nhiên","😢 phim buồn nên rơi nước mắt"],2],["기념일에 꽃을 선물했어요.",["🍰 mua bánh","💐 tặng hoa ngày kỷ niệm","🎮 chơi game"],1],["어렸을 때 만화가가 되고 싶었어요.",["🧑‍🎨 hồi nhỏ muốn làm họa sĩ truyện tranh","🧑‍🚀 muốn làm phi hành gia","🧑‍🍳 muốn làm đầu bếp"],0]],"b":{"l":["A: 어렸을 때 가장 기뻤던 일이 뭐예요?","B: 초등학교 때 상을 받았던 일이 기억나요. 부모님이 정말 좋아하셨어요.","A: 저는 첫 월급을 받았던 날이 제일 기뻤어요.","B: 그때 부모님께 선물을 드렸어요?","A: 네, 용돈이랑 같이 드렸어요."],"s":[["B는 초등학교 때 상을 받았습니다.","B từng nhận giải hồi tiểu học.",true],["B의 부모님은 별로 기뻐하지 않았습니다.","Bố mẹ B không vui lắm.",false],["A가 가장 기뻤던 날은 첫 월급을 받은 날입니다.","Ngày A vui nhất là ngày nhận lương đầu tiên.",true],["A는 부모님께 선물을 못 드렸습니다.","A đã không tặng được quà cho bố mẹ.",false]]},"c":{"l":["A: 한국 사람들은 감정을 표정으로 잘 드러내지 않는 편이래요.","B: 그렇군요. 저는 기쁘면 바로 웃는 편인데요.","A: 한국에서는 공손하고 차분한 분위기를 중요하게 생각해서 최대한 감정을 다스리려고 해요.","B: 그래서 이모티콘을 많이 쓰나 봐요.","A: 맞아요. 글로는 감정을 쉽게 표현하니까요."],"q":[["Người Hàn thường làm gì với cảm xúc?",["thể hiện hết cỡ","kiềm chế hết mức","giấu hoàn toàn"],1],["B thuộc kiểu người thế nào?",["ít khi cười","hay khóc","vui thì cười ngay"],2],["Họ dùng gì để diễn đạt cảm xúc bằng chữ?",["emoticon","tranh","bài hát"],0]]},"d":{"r":"Khi patchim ㄴ đứng trước ㄹ đứng đầu âm tiết sau hoặc ngược lại thì phát âm thành [ㄹㄹ]. Trong thực tế, 신라 đọc là [실라], 대관령 đọc là [대괄령], còn 의견란 đọc là [의견난] (ngoại lệ ở từ Hán Hàn nhất định). Cần nhớ cách đọc từng từ.","w":["신라","대관령","의견란","생산량","결단력"],"s":["신라 시대를 공부해요.","생산량이 많아요."]}},
4:{"a":[["지원 씨가 같이 가재요.",["🏠 bạn bảo ở nhà","📞 bạn gọi điện","🚶 bạn rủ đi cùng"],2],["전단지를 나눠 주고 있어요.",["📰 đọc báo","📄 phát tờ rơi","🍕 giao pizza"],1],["유효기간을 연장했어요.",["📅 đã gia hạn thời hạn hiệu lực","🗑️ vứt bỏ","🔒 khóa cửa"],0],["안내 창구에서 물어보세요.",["🏦 rút tiền","🛒 mua rau","🙋 hỏi ở quầy hướng dẫn"],2],["수수료를 내야 해요.",["🎁 nhận quà","💰 phải trả lệ phí","📮 gửi thư miễn phí"],1]],"b":{"l":["A: 중고 책상을 사고 싶은데 어디에서 알아봐요?","B: 인터넷 중고 장터에서 사 보세요. 지원 씨는 9개월 쓴 책상을 8만원에 판대요.","A: 정말요? 배달도 해 준대요?","B: 수수료를 내면 배달해 준대요.","A: 좋아요. 지금 바로 연락해 볼게요."],"s":[["지원 씨는 책상을 팔려고 합니다.","Jiwon định bán bàn.",true],["책상은 새것입니다.","Cái bàn còn mới.",false],["배달은 수수료를 내야 합니다.","Giao hàng phải trả phí.",true],["A는 책상을 사지 않기로 했습니다.","A quyết định không mua bàn.",false]]},"c":{"l":["A: 외국인 등록증 유효기간이 곧 끝나는데 어떻게 해요?","B: 출입국 사무소나 출장소에 가서 연장 신청을 하래요.","A: 필요한 서류는요?","B: 여권이랑 등록증, 그리고 수수료가 필요하대요.","A: 알겠어요. 예약부터 해야겠네요."],"q":[["Giấy tờ nào sắp hết hạn?",["thẻ đăng ký người nước ngoài","hộ chiếu","bằng lái"],0],["Nên đến đâu để xin gia hạn?",["ngân hàng","văn phòng xuất nhập cảnh hoặc chi nhánh","siêu thị"],1],["Cần chuẩn bị gì ngoài giấy tờ?",["ảnh gia đình","giấy khen","lệ phí"],2]]},"d":{"r":"Khi patchim ㄴ hoặc ㄹ gặp ㅇ đầu âm tiết sau thì đọc nối bình thường. Còn ㅂ hoặc ㄱ đứng trước ㄴ, ㅁ thì biến thành ㅁ hoặc ㅇ: 합니다 đọc là [함니다], 먹는 đọc là [멍는], 십만 đọc là [심만].","w":["합니다","먹는","십만","국물","앞문"],"s":["감사합니다.","국물이 맛있어요."]}},
5:{"a":[["이력서를 미리 써 놓았어요.",["📄 đã viết sẵn lý lịch","🍳 đã nấu sẵn cơm","🧳 đã gói sẵn hành lý"],0],["면접을 보러 갔어요.",["🛒 đi mua sắm","🏖️ đi biển","🏢 đi phỏng vấn"],2],["합격자 발표를 기다려요.",["🎓 ra trường","📋 chờ công bố kết quả","🏃 chạy bộ"],1],["사진을 찍어서 지원서에 붙였어요.",["📸 chụp ảnh dán vào đơn xin việc","🖼️ treo tranh","🎞️ xem phim"],0],["자격증을 따려고 공부해요.",["🍳 học nấu ăn","🎮 chơi game","📚 học để lấy chứng chỉ"],2]],"b":{"l":["A: 취업 준비는 잘 되고 있어요?","B: 이력서는 미리 써 놓았는데 영어 점수가 부족해요.","A: 요즘은 영어 점수가 있어야 지원할 수 있는 회사가 많잖아요.","B: 맞아요. 그래서 다음 달 시험을 신청해 놓았어요.","A: 열심히 준비하면 꼭 합격할 거예요."],"s":[["B는 이력서를 써 놓았습니다.","B đã viết sẵn lý lịch.",true],["B는 영어 점수가 충분합니다.","B có đủ điểm tiếng Anh.",false],["B는 다음 달 시험을 신청했습니다.","B đã đăng ký kỳ thi tháng sau.",true],["A는 취업 준비를 하지 말라고 합니다.","A bảo B đừng chuẩn bị xin việc.",false]]},"c":{"l":["A: 사원 모집 공고를 봤는데 서류 제출 일자가 언제인지 아세요?","B: 다음 주 금요일까지래요.","A: 필요한 서류는 뭐예요?","B: 이력서와 자기소개서, 그리고 졸업 증명서를 내야 해요.","A: 서류를 미리 준비해 놓아야겠네요."],"q":[["Hạn nộp hồ sơ là khi nào?",["hôm nay","tháng sau","thứ Sáu tuần sau"],2],["Cần nộp những giấy tờ gì?",["lý lịch, thư tự giới thiệu, giấy tốt nghiệp","hộ chiếu","ảnh cưới"],0],["A định làm gì?",["bỏ cuộc","chuẩn bị giấy tờ trước","đi du lịch"],1]]},"d":{"r":"Khi patchim ㅎ gặp ㄱ, ㄷ, ㅈ thì phụ âm sau bật hơi thành [ㅋ, ㅌ, ㅊ]. Ví dụ 좋고 đọc là [조코], 놓다 đọc là [노타], 많지 đọc là [만치], 입학 đọc là [이팍].","w":["좋고","놓다","많지","입학","어떻게"],"s":["지원서를 써 놓았어요.","많지 않아요."]}},
6:{"a":[["휴대전화를 떨어뜨렸어요.",["🔋 sạc pin","📱 làm rơi điện thoại","📞 gọi điện"],1],["싱크대에서 물이 새요.",["🚰 nước rò ở bồn rửa","🚿 nước ở nhà tắm","🍵 pha trà"],0],["충전기를 사야 해요.",["🔌 mua đồ ăn","🧴 mua dầu gội","🔌 phải mua cục sạc"],2],["선풍기가 멈췄어요.",["🔥 lò nướng bốc cháy","🌀 quạt máy ngừng quay","💡 đèn sáng"],1],["수리 센터에 전화했어요.",["🔧 gọi trung tâm sửa chữa","🍕 gọi đồ ăn","🏨 đặt phòng"],0]],"b":{"l":["A: 텔레비전이 안 켜져요. 어떻게 해야 하죠?","B: 전원 버튼을 눌러 봤어요?","A: 네, 눌렀는데 안 켜져요.","B: 그럼 수리 센터에 전화해서 상담해 보세요.","A: 보증 기간이 안 지났으면 무료로 고쳐 준대요."],"s":[["텔레비전이 켜지지 않습니다.","Tivi không bật lên.",true],["A는 전원 버튼을 안 눌러 봤습니다.","A chưa thử bấm nút nguồn.",false],["B는 수리 센터에 전화하라고 합니다.","B bảo gọi trung tâm sửa chữa.",true],["보증 기간이 지나면 무료입니다.","Quá bảo hành vẫn miễn phí.",false]]},"c":{"l":["A: 세탁기가 갑자기 멈췄어요. 물도 흘러나오고요.","B: 언제부터 그랬어요?","A: 어제 빨래했을 때부터요.","B: 서비스 센터에 연락해서 점검을 받아 보세요.","A: 네, 지금 바로 신청할게요."],"q":[["Đồ nào bị hỏng?",["tủ lạnh","máy giặt","tivi"],1],["Triệu chứng nào đi kèm?",["có tiếng ồn","có mùi khét","nước chảy ra"],2],["Người kia khuyên gì?",["liên hệ trung tâm bảo hành","mua cái mới","tự sửa"],0]]},"d":{"r":"Khi patchim ㄷ, ㅌ đứng trước 이 (hậu tố) thì biến thành ㅈ, ㅊ (âm vòm hóa): 닫히다 đọc là [다치다], 굳이 đọc là [구지], 같이 đọc là [가치], 해돋이 đọc là [해도지].","w":["닫히다","굳이","같이","해돋이","붙이다"],"s":["문이 닫혀요.","같이 가요."]}},
7:{"a":[["설날에 웃어른께 세배를 해요.",["🍽️ đi ăn nhà hàng","✈️ đi du lịch","🙇 lạy chúc Tết người lớn"],2],["명절에 윷놀이를 했어요.",["⚽ chơi bóng đá","🎲 chơi Yutnori","🎣 câu cá"],1],["정월 대보름에 부럼을 깨요.",["🌕 rằm tháng Giêng cắn hạt cứng","🎆 bắn pháo hoa","🎂 thổi nến"],0],["송편을 빚어요.",["🍜 nấu mì","🍞 nướng bánh mì","🥟 nặn bánh songpyeon"],2],["연을 날려요.",["🚲 đạp xe","🪁 thả diều","🏊 bơi lội"],1]],"b":{"l":["A: 이번 설에는 고향에 가요?","B: 네, 가족들과 함께 차례를 지내고 웃어른께 세배를 드릴 거예요.","A: 어렸을 때는 설날에 뭘 하곤 했어요?","B: 친척들과 윷놀이를 하곤 했어요. 얼마나 재미있었는지 몰라요.","A: 저도 이번 명절에는 윷놀이를 해 보고 싶어요."],"s":[["B는 설에 고향에 갑니다.","B về quê ăn Tết.",true],["B는 설날에 윷놀이를 해 본 적이 없습니다.","B chưa từng chơi Yutnori.",false],["B는 어렸을 때 윷놀이를 하곤 했습니다.","Hồi nhỏ B hay chơi Yutnori.",true],["A는 윷놀이를 하고 싶지 않습니다.","A không muốn chơi Yutnori.",false]]},"c":{"l":["A: 한국의 대표적인 명절은 설날과 추석이에요.","B: 추석에는 무엇을 먹어요?","A: 송편을 빚어서 먹고 조상께 성묘를 가요.","B: 베트남의 중추절과 비슷하네요. 우리는 월병을 먹어요.","A: 달을 보며 소원을 비는 것도 똑같아요."],"q":[["Tết nào được nhắc đến cùng với Seollal?",["Chuseok","Hanshik","Dano"],0],["Món ăn gắn với Chuseok?",["bibimbap","songpyeon","kimchi"],1],["B nói Việt Nam ăn gì dịp Trung thu?",["cơm ngũ cốc","bánh gạo","bánh trung thu"],2]]},"d":{"r":"Khi patchim ㅅ, ㅈ, ㅊ đứng trước ㄴ, ㅁ thì đọc thành [ㄴ]: 옷만 đọc là [온만], 낫는 đọc là [난는], 있는 đọc là [인는]. Còn patchim ㄷ trước ㄴ cũng đọc [ㄴ]: 믿는 đọc là [민는].","w":["옷만","있는","믿는","맞는","잇몸"],"s":["여기 있는 것이 좋아요.","옷만 사요."]}},
8:{"a":[["주말에 등산을 했어요.",["🥾 leo núi cuối tuần","🏊 bơi lội","🛋️ ở nhà ngủ"],0],["요가를 배우고 있어요.",["🎸 học đàn","🍳 học nấu ăn","🧘 đang học yoga"],2],["볼링을 쳤어요.",["⚽ chơi bóng","🎳 chơi bô-linh","🏓 chơi bóng bàn"],1],["마라톤 대회에 나갔어요.",["🏃 tham gia cuộc thi chạy ma-ra-tông","🚴 đạp xe","🏊 bơi"],0],["사찰에서 명상을 했어요.",["🍽️ ăn tối ở chùa","🎤 hát karaoke","🧘 ngồi thiền ở chùa"],2]],"b":{"l":["A: 요즘 새로 시작한 취미가 있어요?","B: 네, 암벽등반을 해 보고 있어요. 해 보니까 정말 재미있더라고요.","A: 고소공포증은 없어요?","B: 처음에는 무서웠는데 지금은 괜찮아요.","A: 저도 한번 해 볼 만한지 궁금해요."],"s":[["B는 암벽등반을 합니다.","B tập leo núi đá.",true],["B는 암벽등반이 재미없다고 합니다.","B nói leo núi đá chán.",false],["B는 지금은 무섭지 않습니다.","Giờ B không còn sợ.",true],["A는 이미 암벽등반을 해 봤습니다.","A đã leo núi đá rồi.",false]]},"c":{"l":["A: 주말에 시간 있으면 같이 요가 수업 들을래요?","B: 요가요? 해 본 적이 없는데 어때요?","A: 한 번 해 보니까 스트레스가 풀리더라고요.","B: 그럼 한번 가 볼 만하겠네요.","A: 토요일 아침 열 시에 시작이에요."],"q":[["A rủ B làm gì?",["đá bóng","xem phim","học yoga"],2],["A cảm thấy gì sau khi tập?",["giảm căng thẳng","đau lưng","mệt mỏi"],0],["Giờ bắt đầu lớp là mấy giờ?",["9 giờ tối","10 giờ sáng thứ Bảy","8 giờ chủ nhật"],1]]},"d":{"r":"Từ ghép và từ Hán Hàn thường có hiện tượng patchim bị biến đổi khi gặp ㄴ, ㅁ: 국물 đọc là [궁물], 앞마당 đọc là [암마당], 부엌문 đọc là [부엉문], 꽃말 đọc là [꼰말].","w":["국물","앞마당","부엌문","꽃말","십니다"],"s":["국물이 맛있어요.","꽃말이 예뻐요."]}},
9:{"a":[["회의에 참석했어요.",["🏖️ nghỉ mát","🏢 tham dự cuộc họp","🛒 đi chợ"],1],["명함을 주고받았어요.",["📇 trao đổi danh thiếp","🍽️ nhận cơm","🎁 tặng quà"],0],["야근 때문에 스트레스를 받아요.",["😊 vui vì nghỉ sớm","😴 ngủ ngon","😫 stress vì tăng ca"],2],["구내식당에서 점심을 먹었어요.",["🍰 ăn bánh ở tiệm","🍱 ăn trưa ở nhà ăn công ty","🍺 uống ở quán"],1],["과장님께 보고서를 드렸어요.",["📝 đưa báo cáo cho trưởng ban","📞 gọi điện cho bạn","📦 gửi hàng"],0]],"b":{"l":["A: 요즘 회사 생활은 어때요?","B: 일이 많을 뿐만 아니라 야근도 많아서 힘들어요.","A: 스트레스는 어떻게 풀어요?","B: 주말에 운동을 하든지 친구를 만나든지 해요.","A: 건강을 잘 챙기세요."],"s":[["B는 일이 많아서 힘듭니다.","B vất vả vì nhiều việc.",true],["B는 야근을 하지 않습니다.","B không tăng ca.",false],["B는 운동이나 친구 만나기로 스트레스를 풉니다.","B giải stress bằng tập thể dục hoặc gặp bạn.",true],["A는 B에게 일을 그만두라고 합니다.","A bảo B nghỉ việc.",false]]},"c":{"l":["A: 이번 보고서는 언제까지 내야 해요?","B: 내일 오전까지 과장님께 드려야 해요.","A: 사진이랑 자료도 같이 넣어야 해요?","B: 네, 정리해 가지고 메일로 보내세요.","A: 알겠어요. 오늘 안에 끝낼게요."],"q":[["Báo cáo phải nộp khi nào?",["hôm nay","trước sáng mai","tuần sau"],1],["Nộp cho ai?",["nhân viên mới","giám đốc","trưởng ban"],2],["Gửi bằng cách nào?",["qua email","đưa tay","gửi bưu điện"],0]]},"d":{"r":"Từ chỉ chức vụ nối liền với tên thường có hiện tượng căng âm hóa: 과장 đọc là [과짱], 사장 đọc là [사짱], 부장 đọc là [부짱], 대리 đọc là [대리]. Hãy nhớ cách đọc từng từ vì quy tắc không áp dụng đều.","w":["과장","사장","부장","총무부","영업부"],"s":["과장님이 오셨어요.","사장님께 인사했어요."]}},
10:{"a":[["가계부를 쓰고 있어요.",["🍳 đang nấu ăn","🚿 đang tắm","📒 đang ghi sổ chi tiêu"],2],["전기를 아끼려고 플러그를 뽑았어요.",["💡 bật đèn","🔌 rút phích để tiết kiệm điện","📺 xem tivi"],1],["신용카드로 할부로 결제했어요.",["💳 trả góp bằng thẻ","💵 trả tiền mặt","🧾 viết hóa đơn"],0],["이면지를 다시 썼어요.",["🗑️ vứt giấy","🖨️ in màu","📃 dùng lại giấy một mặt"],2],["외식비를 줄이려고 집에서 먹어요.",["🍽️ ăn ngoài nhiều hơn","🏠 ăn ở nhà để giảm tiền ăn ngoài","🚕 đi taxi"],1]],"b":{"l":["A: 이번 달에는 카드 값이 너무 많이 나왔어요.","B: 외식을 많이 했나 봐요.","A: 네, 친구들 만나느라고 자주 사 먹었어요.","B: 가계부를 써 보세요. 쓸수록 돈 관리가 쉬워져요.","A: 좋은 생각이에요. 오늘부터 써 볼게요."],"s":[["A의 카드 값이 많이 나왔습니다.","Tiền thẻ của A nhiều.",true],["A는 집에서만 밥을 먹었습니다.","A chỉ ăn ở nhà.",false],["B는 가계부 쓰기를 권합니다.","B khuyên ghi sổ chi tiêu.",true],["A는 가계부를 쓰지 않겠다고 합니다.","A nói sẽ không ghi sổ.",false]]},"c":{"l":["A: 전기 요금을 줄이는 방법을 알려 주세요.","B: 안 쓰는 플러그를 뽑아 놓는 것이 좋아요.","A: 멀티탭도 쓰면 편하다고 들었어요.","B: 맞아요. 스위치를 끄기만 하면 대기 전력이 없어지거든요.","A: 오늘부터 실천해 볼게요."],"q":[["Chủ đề cuộc trò chuyện là gì?",["giảm tiền điện","mua sắm","du lịch"],0],["Nên làm gì với phích cắm không dùng?",["để yên","rút ra","đập bỏ"],1],["Ổ cắm nhiều lỗ giúp gì?",["sạc nhanh hơn","không cần thiết","tắt công tắc để không hao điện"],2]]},"d":{"r":"Từ vay mượn tiếng Anh thường được đọc theo âm Hàn: 센터 [센터], 플러그 [플러그], 리모컨 [리모콘], 멀티탭 [멀티탭]. Chú ý các âm cuối ㅓ, ㅡ được thêm vào từ gốc, và âm tiết đứng cuối không nhấn mạnh.","w":["센터","플러그","리모컨","멀티탭","스테이플러"],"s":["리모컨이 어디 있어요?","플러그를 뽑으세요."]}},
11:{"a":[["친구 결혼식에 갔어요.",["💒 đi đám cưới của bạn","🏫 đi học","🛒 đi mua sắm"],0],["청첩장을 받았어요.",["📦 nhận hàng","💌 nhận thư tình","📬 nhận được thiệp mời cưới"],2],["신혼여행을 다녀왔어요.",["🏢 đi công tác","🏖️ đi tuần trăng mật về","⛰️ leo núi"],1],["웨딩드레스를 입었어요.",["👰 mặc váy cưới","🧥 mặc áo khoác","👔 mặc vest"],0],["전통 혼례를 구경했어요.",["🎭 xem kịch","🎡 chơi công viên","🎎 xem hôn lễ truyền thống"],2]],"b":{"l":["A: 다시 태어난다면 어떤 사람과 결혼하고 싶어요?","B: 저를 이해해 주는 사람과 하고 싶어요.","A: 조건은 안 보세요?","B: 조건보다 마음이 더 중요하다고 생각해요.","A: 저도 같은 생각이에요."],"s":[["B는 이해해 주는 사람과 결혼하고 싶습니다.","B muốn kết hôn với người thấu hiểu mình.",true],["B는 조건이 제일 중요하다고 합니다.","B nói điều kiện quan trọng nhất.",false],["A와 B는 생각이 같습니다.","A và B có cùng suy nghĩ.",true],["A는 결혼하고 싶지 않습니다.","A không muốn kết hôn.",false]]},"c":{"l":["A: 요즘 결혼 연령이 많이 높아졌대요.","B: 맞아요. 취업이나 집 문제 때문에 결혼이 늦어질까 봐 걱정하는 사람이 많아요.","A: 결혼하지 않고 혼자 사는 사람도 늘고 있어요.","B: 결혼에 대한 인식이 많이 바뀌었네요.","A: 네, 앞으로 더 바뀔 거예요."],"q":[["Tuổi kết hôn thay đổi thế nào?",["thấp hơn","không đổi","cao hơn"],2],["Nguyên nhân người ta lo lắng?",["việc làm và nhà ở","thời tiết","thuế"],0],["Xu hướng nào đang tăng?",["kết hôn sớm","sống độc thân","ở chung bố mẹ"],1]]},"d":{"r":"Từ Hán Hàn có chữ 결 đứng đầu thường gặp trong chủ đề kết hôn: 결혼 [결혼], 결정 [결정]. Khi 혼 sau patchim ㄴ thì ㅎ nhẹ đi: 신혼 đọc là [신혼], còn 안녕히 đọc gần như [안녕이]. Chú ý nhịp điệu khi đọc nhanh.","w":["결혼","신혼","결정","교제","합리적"],"s":["결혼식에 갔어요.","신혼여행을 갈 거예요."]}},
12:{"a":[["교통사고가 났어요.",["🏖️ đi nghỉ mát","🚗 xảy ra tai nạn giao thông","🍜 ăn mì"],1],["다리를 다쳐서 붕대로 감았어요.",["🦵 bị thương chân và băng bó","🧼 rửa tay","🧴 xoa kem"],0],["119에 전화했어요.",["🍕 gọi đồ ăn","🚕 gọi taxi","📞 gọi số cứu hộ 119"],2],["구명조끼를 입었어요.",["🧥 mặc áo khoác","🏊 mặc áo phao cứu hộ","🥼 mặc áo blouse"],1],["길에서 넘어져서 발목을 삐었어요.",["🚶 ngã trật mắt cá","🍎 ăn táo","🎾 chơi tennis"],0]],"b":{"l":["A: 어제 사고가 날 뻔했다면서요?","B: 네, 길을 건너다가 차에 부딪힐 뻔했어요.","A: 다치지는 않았어요?","B: 다행히 괜찮았어요. 그런데 놀라서 한참 쓰러져 있었어요.","A: 앞으로 조심하세요."],"s":[["B는 사고가 날 뻔했습니다.","B suýt gặp tai nạn.",true],["B는 크게 다쳤습니다.","B bị thương nặng.",false],["B는 놀라서 한참 앉아 있었습니다.","B hoảng nên ngồi lại hồi lâu.",true],["A는 B에게 조심하라고 합니다.","A bảo B cẩn thận.",true]]},"c":{"l":["A: 뉴스를 들어 보니까 어제 산에서 조난 사고가 있었대요.","B: 구조대가 바로 출동했나요?","A: 네, 다행히 모두 구조됐대요.","B: 다행이네요. 산에 갈 때는 꼭 준비를 잘해야 해요.","A: 구조 장비와 지도를 챙기는 게 좋겠어요."],"q":[["Tai nạn xảy ra ở đâu?",["trên biển","trên núi","ở thành phố"],1],["Kết quả cứu hộ?",["không ai được cứu","chưa rõ","tất cả đều được cứu"],2],["Nên mang theo gì khi leo núi?",["thiết bị cứu hộ và bản đồ","đồ ăn vặt","tivi"],0]]},"d":{"r":"Từ chỉ tai nạn và sự cố thường có patchim ㄴ + ㅅ, ㅈ... và hiện tượng căng âm: 사건 đọc là [사껀], 사고 [사고], 조난 [조난]. Đọc kỹ từng từ Hán Hàn để tránh nhầm.","w":["사건","사고","조난","구조","응급처치"],"s":["사건이 일어났어요.","응급처치를 했어요."]}},
13:{"a":[["학원에서 밤늦게까지 공부해요.",["🎮 chơi game","🍽️ ăn tối","📚 học ở trung tâm đến khuya"],2],["대학 입학시험을 준비하고 있어요.",["🧗 leo núi","🎓 chuẩn bị thi đại học","🏖️ đi biển"],1],["선생님이 학생들에게 질문을 했어요.",["👩‍🏫 cô hỏi học sinh","👨‍🍳 đầu bếp nấu ăn","👮 cảnh sát bắt trộm"],0],["도서관에서 책을 빌렸어요.",["🛒 mua hoa","🚗 sửa xe","🏛️ mượn sách ở thư viện"],2],["방과 후에 보충 수업을 들어요.",["🏊 bơi lúc 6 giờ","⏰ học bổ sung sau giờ học","🚌 đi dã ngoại"],1]],"b":{"l":["A: 한국 학생들은 왜 그렇게 늦게까지 공부해요?","B: 입시 경쟁이 치열한 데다가 부모님의 교육열도 높아서 그래요.","A: 학원도 많이 다니죠?","B: 네, 학교가 끝난 뒤에도 학원에 가서 공부해요.","A: 정말 힘들겠어요."],"s":[["한국 학생들은 늦게까지 공부합니다.","Học sinh Hàn Quốc học đến khuya.",true],["입시 경쟁이 약합니다.","Cạnh tranh thi cử nhẹ nhàng.",false],["학교가 끝난 뒤 학원에도 갑니다.","Tan học còn đi học thêm.",true],["B는 학생들이 편하다고 말합니다.","B nói học sinh nhàn hạ.",false]]},"c":{"l":["A: 조기유학에 대해 어떻게 생각하세요?","B: 외국어를 잘하게 될 뿐만 아니라 다양한 경험을 할 수 있어서 좋다고 생각해요.","A: 하지만 가족과 떨어져 지내야 하잖아요.","B: 맞아요. 외롭고 적응하기 힘들 수도 있어요.","A: 장단점이 있으니 신중하게 결정해야겠네요."],"q":[["Chủ đề là gì?",["du học sớm","thi đại học","đi làm"],0],["Ưu điểm được nhắc đến?",["tiết kiệm","giỏi ngoại ngữ và trải nghiệm đa dạng","dễ thi"],1],["Nhược điểm?",["tốn thời gian","kém chất lượng","xa gia đình, khó thích nghi"],2]]},"d":{"r":"Khi patchim ㅂ gặp ㄴ hoặc ㅁ thì đọc thành [ㅁ]. 입니다 đọc là [임니다], 협의회 đọc là [혀븨회] hoặc [혀비회] (ㅢ có thể đọc là [ㅣ] khi không đứng đầu từ). 의 đọc [의] ở đầu từ, [이] ở giữa/cuối từ, [에] khi là trợ từ sở hữu.","w":["입니다","협의회","교육의","민주주의","희망"],"s":["한국의 교육제도예요.","민주주의가 중요해요."]}},
14:{"a":[["재활용 쓰레기를 분리해서 버려요.",["♻️ phân loại rác tái chế","🔥 đốt rác","🛍️ mua sắm"],0],["일회용 컵 대신 텀블러를 써요.",["🥤 dùng cốc dùng một lần","🍷 uống rượu","☕ dùng bình giữ nhiệt thay cốc dùng một lần"],2],["자전거를 타고 출근해요.",["🚗 lái ô tô","🚲 đạp xe đi làm","🚇 đi tàu"],1],["나무를 심었어요.",["🌳 trồng cây","🪓 chặt cây","🔥 đốt cây"],0],["황사 때문에 마스크를 썼어요.",["🧢 đội mũ","🕶️ đeo kính","😷 đeo khẩu trang vì bụi vàng"],2]],"b":{"l":["A: 요즘 환경을 위해 어떤 노력을 하고 있어요?","B: 가까운 곳은 걸어 다니고 재활용을 철저히 해요.","A: 차를 안 타면 불편하지 않아요?","B: 불편한 반면에 건강에도 좋고 환경에도 좋아요.","A: 저도 따라 해 봐야겠어요."],"s":[["B는 가까운 곳에 걸어서 갑니다.","B đi bộ những nơi gần.",true],["B는 재활용을 하지 않습니다.","B không tái chế.",false],["B는 걷는 것이 건강에도 좋다고 합니다.","B nói đi bộ tốt cả cho sức khỏe.",true],["A는 따라 하지 않겠다고 합니다.","A nói sẽ không làm theo.",false]]},"c":{"l":["A: 기상청에 따르면 올여름은 무더위가 심할 거래요.","B: 열대야 현상도 많아지겠네요.","A: 네, 냉방을 너무 많이 하면 전기도 낭비되고 환경에도 안 좋아요.","B: 에어컨은 적당한 온도로 켜 놓아야겠어요.","A: 맞아요. 선풍기도 같이 쓰면 좋아요."],"q":[["Dự báo mùa hè năm nay thế nào?",["mát mẻ","nhiều mưa","nóng gắt"],2],["Điều gì hại cho môi trường?",["bật điều hòa quá nhiều","đạp xe","trồng cây"],0],["Nên dùng thêm gì cùng điều hòa?",["lò sưởi","quạt máy","đèn"],1]]},"d":{"r":"Khi ㅎ nằm giữa hai nguyên âm hoặc sau ㄴ, ㄹ, ㅁ, ㅇ thì phát âm yếu hoặc không đọc: 은행 [으냉], 전화 [저놔], 영화 [영와], 낳아요 [나아요], 좋아요 [조아요].","w":["은행","전화","영화","낳아요","좋아요"],"s":["전화를 해요.","영화가 좋아요."]}},
15:{"a":[["옛날 옛적에 호랑이가 살았어요.",["🚗 ô tô chạy","🐯 ngày xưa có con hổ sống","🏢 tòa nhà cao tầng"],1],["왕자가 공주를 구했어요.",["👸 hoàng tử cứu công chúa","🧑‍🍳 đầu bếp nấu ăn","🧑‍🏫 thầy giáo dạy học"],0],["착한 사람은 복을 받았어요.",["👹 người xấu bị phạt","🏃 chạy trốn","🎁 người tốt được hưởng phúc"],2],["도깨비가 나타났어요.",["🌧️ trời mưa","👺 yêu quái xuất hiện","🍽️ bữa ăn"],1],["소년은 죽은 척했어요.",["🙂 giả vờ chết","😴 ngủ say","🤪 cười lớn"],0]],"b":{"l":["A: 한국의 옛날이야기 중에 어떤 이야기를 좋아해요?","B: 흥부와 놀부 이야기를 좋아해요.","A: 어떤 내용이에요?","B: 착한 흥부는 복을 받고 욕심 많은 놀부는 벌을 받아요.","A: 베트남에도 비슷한 이야기가 있어요."],"s":[["B는 흥부와 놀부 이야기를 좋아합니다.","B thích chuyện Heungbu và Nolbu.",true],["놀부는 복을 받습니다.","Nolbu được hưởng phúc.",false],["흥부는 착한 사람입니다.","Heungbu là người tốt.",true],["베트남에는 비슷한 이야기가 없습니다.","Việt Nam không có chuyện tương tự.",false]]},"c":{"l":["A: 이 이야기는 읽다 보니까 어릴 때 들은 이야기와 비슷해요.","B: 어떤 이야기인데요?","A: 호랑이를 만난 소년이 죽은 척해서 살아나는 이야기예요.","B: 지혜롭게 위기를 넘기는 이야기군요.","A: 네, 교훈이 있어서 아이들에게도 좋아요."],"q":[["Ai gặp hổ?",["một ông già","một cậu bé","một công chúa"],1],["Cậu bé làm gì để sống sót?",["chạy trốn","đánh nhau","giả vờ chết"],2],["Câu chuyện có điểm gì tốt?",["có bài học","có nhiều nhân vật","dài dòng"],0]]},"d":{"r":"Khi 의 đứng ở giữa hoặc cuối từ thì thường đọc là [이], còn khi là trợ từ sở hữu thì đọc là [에]: 흥부의 이야기 đọc là [흥부에 이야기]. Còn 의 đứng đầu từ vẫn đọc [의]: 의사 [의사].","w":["의사","흥부의","주의","희망","의의"],"s":["흥부의 이야기예요.","의사가 왔어요."]}}
};
window.KO_LV=window.KO_LV||{};
window.KO_LV[4]={lessons,nghe};
})();
