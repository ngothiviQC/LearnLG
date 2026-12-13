(function(){
const V=s=>s.trim().split('\n').map(l=>l.split('|'));
const lessons=[
{n:1,ko:'만남',vi:'Gặp gỡ',p:17,
 goal:{skill:'Thăm viếng, giới thiệu người khác',vocab:'Từ vựng chỉ các mối quan hệ, từ vựng liên quan đến thăm viếng, các mối quan hệ và lời chào hỏi',gram:'의, -(으)ㄹ 때, -아/어 주다',culture:'Phép tắc trong việc thăm viếng của người Hàn Quốc'},
 vocab:V(`가져오다|mang đến, đem đến
걱정|lo lắng
넣다|cho vào, bỏ vào, để vào
닫다|đóng
댁|nhà (kính ngữ)
들다|cầm, mang (túi, cặp), xách
들어가다|đi vào
만지다|sờ, chạm vào
먼저|trước tiên, đầu tiên
명함|danh thiếp
벗다|cởi ra, bỏ ra
비슷하다|tương tự
사용하다|sử dụng
상담|tư vấn, bàn bạc
상담소|văn phòng tư vấn
설탕|đường (ăn)
소리를 내다|phát ra tiếng
심심하다|buồn chán
씻다|rửa
악수하다|bắt tay
안내|thông báo, chỉ dẫn
연락|liên lạc
예절|lễ nghi, phép tắc
올림|(thường dùng ở cuối thư) kính thư, dâng lên
일찍|sớm
정장|trang phục trang trọng
조심하다|chú tâm, cẩn thận
직원|nhân viên
찍다|chụp (ảnh)
켜다|bật (tivi)
크림|kem`),
 gram:[
 {t:'의',m:'của',d:'Gắn sau danh từ, nối danh từ đó với danh từ đứng sau, nghĩa là "của". Trong lời nói 의 thường được lược bỏ hoặc đọc thành [에]. Dạng rút gọn: 저의 thành 제, 나의 thành 내.',
  ex:[['이것은 선생님의 책입니다.','Đây là sách của thầy giáo.'],['친구의 집에 놀러 갑니다.','Tôi đi chơi nhà bạn.'],['제 가방이 무겁습니다.','Cặp của tôi nặng.']]},
 {t:'-(으)ㄹ 때',m:'khi, lúc',d:'Gắn sau gốc động từ hoặc tính từ để nói thời điểm một việc xảy ra. Gốc kết thúc bằng nguyên âm thì thêm -ㄹ 때 (가다 thành 갈 때), có patchim thì thêm -을 때 (먹다 thành 먹을 때), gốc có patchim ㄹ thì giữ nguyên rồi thêm 때 (만들다 thành 만들 때).',
  ex:[['한국에 갈 때 비행기를 탑니다.','Khi đi Hàn Quốc tôi đi máy bay.'],['밥을 먹을 때 이야기하지 않습니다.','Khi ăn cơm thì không nói chuyện.'],['집에 들어갈 때 신발을 벗어요.','Khi vào nhà thì cởi giày.']]},
 {t:'-아/어 주다',m:'làm giúp, làm cho (ai đó)',d:'Gắn sau gốc động từ để nói làm một việc cho người khác. Gốc có nguyên âm ㅏ, ㅗ thì dùng -아 주다, các nguyên âm khác dùng -어 주다, 하다 thành 해 주다. Với người bề trên đổi 주다 thành 드리다.',
  ex:[['문을 열어 주세요.','Xin hãy mở cửa giúp tôi.'],['제가 짐을 들어 드릴까요?','Tôi xách đồ giúp anh nhé?'],['친구가 저를 도와 줬어요.','Bạn đã giúp tôi.']]}]},
{n:2,ko:'약속',vi:'Hẹn gặp',p:37,
 goal:{skill:'Hẹn gặp, xin phép làm một việc gì đó',vocab:'Từ vựng liên quan đến hứa hẹn, từ vựng liên quan đến địa điểm',gram:'만, -(으)니까, -지 말다, -아/어도 되다',culture:'Điểm hẹn của người Hàn Quốc'},
 vocab:V(`감기|cảm
갑자기|đột nhiên
고치다|sửa, chữa
과 사무실|văn phòng khoa
광장|quảng trường
길|con đường
(마중을) 나가다|đi ra (đón)
(마중을) 나오다|đi ra (đón)
논문|luận văn, bài báo cáo khoa học
늦다|chậm, muộn
늦잠|ngủ dậy muộn
담배|thuốc lá
(손을) 대다|chạm (tay)
등산화|giày leo núi
떠들다|làm ầm ĩ, làm ồn
라이터|cái bật lửa, cái hộp quẹt
문제가 있다|có vấn đề
물세탁|giặt bằng nước
바뀌다|(bị, được) thay đổi
변경|thay đổi
뷔페|ăn tự chọn
빠지다|sót
알다|biết
외출하다|đi ra ngoài
유의 사항|điểm cần lưu ý
잊다|quên
절대|tuyệt đối
(생활) 점검하다|kiểm tra
정각|giờ chính xác
준비물|vật chuẩn bị
피우다|hút (thuốc lá)
확인|xác nhận, chứng thực
회비|hội phí
회의실|phòng họp
휴게실|phòng nghỉ`),
 gram:[
 {t:'만',m:'chỉ',d:'Tiểu từ gắn sau danh từ để giới hạn vào đúng đối tượng đó và loại trừ những đối tượng khác. Có thể đi cùng các tiểu từ khác như 에, 에서, 으로 (ví dụ 평일에만).',
  ex:[['저는 커피만 마셔요.','Tôi chỉ uống cà phê thôi.'],['일요일에만 쉽니다.','Tôi chỉ nghỉ vào Chủ nhật.'],['우리 반에서 저만 남자예요.','Trong lớp chỉ có mình tôi là con trai.']]},
 {t:'-(으)니까',m:'vì, bởi vì (nên)',d:'Nối hai vế câu, vế trước là lý do hoặc căn cứ cho vế sau. Gốc kết thúc bằng nguyên âm hoặc ㄹ thì thêm -니까 (ㄹ bị bỏ: 살다 thành 사니까), có patchim thì thêm -으니까. Vế sau thường là câu rủ rê hoặc mệnh lệnh.',
  ex:[['시간이 없으니까 택시를 탑시다.','Vì không có thời gian nên ta đi taxi nhé.'],['추우니까 창문을 닫으세요.','Trời lạnh nên hãy đóng cửa sổ.'],['바쁘니까 내일 만나요.','Tôi bận nên mai gặp nhé.']]},
 {t:'-지 말다',m:'đừng',d:'Gắn sau gốc động từ để bảo người nghe không làm việc gì. Câu mệnh lệnh dùng -지 마세요 hoặc -지 마십시오, câu rủ rê dùng -지 맙시다.',
  ex:[['여기에서 담배를 피우지 마세요.','Đừng hút thuốc ở đây.'],['수업에 늦지 마세요.','Đừng đến lớp muộn.'],['오늘은 일하지 맙시다.','Hôm nay ta đừng làm việc nhé.']]},
 {t:'-아/어도 되다',m:'được phép, làm… cũng được',d:'Gắn sau gốc động từ hoặc tính từ để nói cho phép hay đồng ý. Gốc có ㅏ, ㅗ dùng -아도 되다, các nguyên âm khác dùng -어도 되다, 하다 thành 해도 되다.',
  ex:[['여기에 앉아도 돼요?','Tôi ngồi ở đây được không?'],['사전을 봐도 됩니다.','Được xem từ điển.'],['지금 가도 돼요.','Bây giờ đi cũng được.']]}]},
{n:3,ko:'물건 사기 (2)',vi:'Mua sắm (2)',p:57,
 goal:{skill:'Cách nói khi mua sắm, cách nói so sánh',vocab:'Danh từ đơn vị (2), từ vựng liên quan đến mua đồ, từ vựng liên quan đến trạng thái của sự vật',gram:'보다, vĩ tố định từ -(으)ㄴ dùng với tính từ, vĩ tố định từ thì hiện tại -는',culture:'Mua sắm ở Hàn Quốc'},
 extra:[{h:'Trạng thái của sự vật (사물의 상태)',head:['Hàn','Việt'],rows:V(`짧다|ngắn
길다|dài
많다|nhiều
적다|ít
두껍다|dày
얇다|mỏng
무겁다|nặng
가볍다|nhẹ
화려하다|sặc sỡ
단순하다|đơn giản
편하다|thoải mái
불편하다|không thoải mái`)}],
 vocab:V(`귤|quả quýt
기능|chức năng, kỹ năng
기분|khí thế, tâm trạng
노트북|máy tính xách tay
누구나|ai cũng thế, mọi người
다양하다|đa dạng
단어|từ
디자인|thiết kế
만|chỉ
빠르다|nhanh
샤프|bút chì kim
설악산|Seorak-san, núi Seorak
쇼핑몰|khu mua sắm, shopping mall
쉽게|một cách dễ dàng
슈퍼|siêu thị
신다|đi, mang
싱겁다|nhạt, nhạt nhẽo
싸다|gói
유행하다|thời trang, thịnh hành
제품|sản phẩm
카드|card, thẻ (như thẻ tín dụng)
튼튼하다|chắc chắn
팔다|bán
필요하다|cần thiết
한라산|Halla-san, núi Halla
할인점|cửa hàng giảm giá
핸드백|túi xách tay`),
 gram:[
 {t:'보다',m:'hơn (tiểu từ so sánh)',d:'Gắn sau danh từ dùng làm chuẩn so sánh, nghĩa là "hơn". Thường đi với 더 (hơn) hoặc 덜 (kém hơn).',
  ex:[['택시가 버스보다 빠릅니다.','Taxi nhanh hơn xe buýt.'],['이 책이 저 책보다 더 두껍습니다.','Cuốn sách này dày hơn cuốn kia.'],['시장이 백화점보다 쌉니다.','Chợ rẻ hơn cửa hàng bách hóa.']]},
 {t:'-(으)ㄴ (định từ của tính từ)',m:'tính từ bổ nghĩa cho danh từ',d:'Gắn sau gốc tính từ để tính từ đó đứng trước và bổ nghĩa cho danh từ. Gốc có patchim thì thêm -은 (좋다 thành 좋은), gốc kết thúc bằng nguyên âm thì thêm -ㄴ (크다 thành 큰), gốc có patchim ㄹ thì bỏ ㄹ rồi thêm -ㄴ (길다 thành 긴).',
  ex:[['큰 가방이 필요해요.','Tôi cần một chiếc cặp to.'],['좋은 제품이 많습니다.','Có nhiều sản phẩm tốt.'],['긴 치마를 사고 싶어요.','Tôi muốn mua chiếc váy dài.']]},
 {t:'-는 (định từ thì hiện tại)',m:'đang…, (người/vật) làm…',d:'Gắn sau gốc động từ để động từ đứng trước và bổ nghĩa cho danh từ, chỉ việc đang xảy ra hoặc thường xuyên xảy ra. Cũng dùng với tính từ kết thúc bằng 있다 và 없다 (맛있다 thành 맛있는).',
  ex:[['지금 찾는 물건이 뭐예요?','Món đồ bạn đang tìm là gì?'],['어머니가 만드는 음식이 맛있어요.','Món mẹ nấu rất ngon.'],['재미있는 영화를 봤어요.','Tôi đã xem một bộ phim thú vị.']]}]},
{n:4,ko:'병원',vi:'Bệnh viện',p:77,
 goal:{skill:'Cách nói về triệu chứng của bệnh, cách nói thể hiện sự bắt buộc',vocab:'Bộ phận cơ thể, từ vựng liên quan đến triệu chứng, thuốc, bệnh viện, biểu hiện thường dùng (trong bệnh viện, hiệu thuốc)',gram:'Vĩ tố định từ thì quá khứ -(으)ㄴ, 마다, -아/어야 하다',culture:'Việc sử dụng bệnh viện và hiệu thuốc ở Hàn Quốc'},
 extra:[{h:'Thuốc (약)',head:['Hàn','Việt'],rows:V(`진통제|thuốc giảm đau
소화제|thuốc tiêu hóa
해열제|thuốc giảm sốt
알약|thuốc viên
가루약|thuốc bột
물약|thuốc nước`)},
 {h:'Bệnh viện (병원)',head:['Hàn','Việt'],rows:V(`내과|khoa nội
외과|khoa ngoại
소아과|khoa nhi
이비인후과|khoa tai mũi họng
안과|khoa mắt
치과|khoa răng
예방주사|tiêm phòng
주사를 맞다|tiêm
처방하다|kê đơn thuốc`)},
 {h:'Câu hay dùng trong bệnh viện, hiệu thuốc',head:['Hàn','Việt'],rows:V(`어떻게 오셨습니까?|Tôi có thể giúp gì cho anh?
어디가 아프십니까?|Anh đau ở đâu?
어떻게 아프십니까?|Anh đau thế nào?
증상이 어떻습니까?|Triệu chứng của anh thế nào?`)}],
 vocab:V(`가렵다|ngứa
감기약|thuốc cảm
검사하다|kiểm tra
끓이다|đun, nấu
냄비|cái nồi
(눈을) 뜨다|mở mắt
두통약|thuốc đau đầu
둘째|thứ hai
따갑다|nhức, buốt
민간요법|liệu pháp dân gian
보관하다|bảo quản, giữ gìn
복용|uống thuốc
부러지다|bị gãy (tay, chân)
붓다|sưng
비타민 C|vitamin C
설사하다|bị tiêu chảy
식후|sau khi ăn
약을 바르다|bôi thuốc
유지하다|duy trì
재채기하다|hắt xì hơi, nhảy mũi
주사|tiêm
주사 맞다|được tiêm
처방전|đơn thuốc
첫째|đầu tiên
치료 받다|được chữa trị
카페인|cafein
코를 풀다|hỉ mũi
파다|đào, khoan
효과|hiệu quả`),
 gram:[
 {t:'-(으)ㄴ (định từ thì quá khứ)',m:'đã…, (người/vật) đã làm…',d:'Gắn sau gốc động từ để động từ đó đứng trước và bổ nghĩa cho danh từ, nói việc đã xảy ra hoặc đã hoàn thành. Gốc kết thúc bằng nguyên âm thì thêm -ㄴ, có patchim thì thêm -은, gốc có patchim ㄹ thì bỏ ㄹ rồi thêm -ㄴ (만들다 thành 만든).',
  ex:[['어제 먹은 음식이 맛있었어요.','Món tôi ăn hôm qua rất ngon.'],['어머니가 만든 김치를 먹어요.','Tôi ăn kim chi mẹ đã làm.'],['베트남에서 온 친구를 만났어요.','Tôi đã gặp người bạn đến từ Việt Nam.']]},
 {t:'마다',m:'mỗi, mọi',d:'Gắn sau danh từ để nói "tất cả, không trừ cái nào", nghĩa là "mỗi, mọi, các".',
  ex:[['월요일마다 수영을 해요.','Tôi bơi vào mỗi thứ Hai.'],['사람마다 생각이 달라요.','Mỗi người một suy nghĩ khác nhau.'],['아침마다 우유를 마십니다.','Sáng nào tôi cũng uống sữa.']]},
 {t:'-아/어야 하다',m:'phải',d:'Động từ bổ trợ gắn sau gốc động từ hoặc tính từ để nói việc cần thiết, nghĩa vụ hay bắt buộc. Gốc có ㅏ, ㅗ dùng -아야 하다, nguyên âm khác dùng -어야 하다, 하다 thành 해야 하다. Có thể đổi 하다 thành 되다.',
  ex:[['내일 일찍 일어나야 해요.','Mai tôi phải dậy sớm.'],['약을 먹고 쉬어야 합니다.','Phải uống thuốc và nghỉ ngơi.'],['숙제를 해야 돼요.','Tôi phải làm bài tập.']]}]},
{n:5,ko:'편지',vi:'Thư tín',p:97,
 goal:{skill:'Cách chuyển lời thăm hỏi và lấy thông tin',vocab:'Phó từ liên kết, từ vựng liên quan tới thư tín (1), từ vựng liên quan tới thư tín (2)',gram:'-지 못하다, -(으)면, vĩ tố định từ thì tương lai -(으)ㄹ',culture:'Email và tin nhắn qua điện thoại'},
 vocab:V(`고장 나다|hỏng hóc, hư
깨지다|vỡ, bể
눈싸움|nghịch tuyết, chọi tuyết
눈썰매장|sân trượt tuyết
(김치를) 담그다|muối (kim chi)
말하기 대회|cuộc thi nói
무게를 재다|cân
수목원|vườn cây
한국어능력시험|kỳ thi năng lực tiếng Hàn
한턱내다|đãi, khao`),
 gram:[
 {t:'-지 못하다',m:'không thể',d:'Động từ bổ trợ gắn sau gốc động từ, nói người nói có ý định làm nhưng không có khả năng hoặc hoàn cảnh không cho phép. Khác với -지 않다 chỉ việc không làm theo ý mình.',
  ex:[['저는 운전을 하지 못해요.','Tôi không biết lái xe.'],['어제는 바빠서 친구를 만나지 못했어요.','Hôm qua bận nên tôi không gặp được bạn.'],['매워서 먹지 못합니다.','Cay quá nên tôi không ăn được.']]},
 {t:'-(으)면',m:'nếu',d:'Đuôi từ gắn sau gốc động từ hoặc tính từ để nêu điều kiện giả định cho việc ở vế sau. Gốc có patchim thì thêm -으면, gốc kết thúc bằng nguyên âm hoặc ㄹ thì thêm -면.',
  ex:[['비가 오면 집에 있을 거예요.','Nếu trời mưa tôi sẽ ở nhà.'],['시간이 있으면 같이 가요.','Nếu có thời gian thì đi cùng nhé.'],['이 약을 먹으면 나을 거예요.','Nếu uống thuốc này sẽ khỏi.']]},
 {t:'-(으)ㄹ (định từ thì tương lai)',m:'sẽ, định…',d:'Gắn sau gốc động từ để động từ đó bổ nghĩa cho danh từ đứng sau, nói việc dự định hoặc chưa xảy ra. Gốc kết thúc bằng nguyên âm thì thêm -ㄹ, có patchim thì thêm -을, gốc có patchim ㄹ thì giữ nguyên ㄹ.',
  ex:[['내일은 할 일이 많아요.','Ngày mai có nhiều việc phải làm.'],['여기가 우리가 살 집이에요.','Đây là ngôi nhà chúng tôi sẽ sống.'],['먹을 음식을 준비했어요.','Tôi đã chuẩn bị đồ ăn sẽ ăn.']]}]},
{n:6,ko:'교통 (2)',vi:'Giao thông (2)',p:117,
 goal:{skill:'Cách xác nhận, chỉ đường',vocab:'Phương tiện giao thông (2), những cấu trúc và từ vựng liên quan đến giao thông (2), toà nhà, phương hướng di chuyển',gram:'-아/어서 (quan hệ trước sau về thời gian), -지요?, số thứ tự',culture:'Biển báo đường của Hàn Quốc'},
 extra:[{h:'Số thứ tự (서수사)',head:['Hàn','Việt'],rows:V(`첫 번째|(lần) thứ nhất
두 번째|(lần) thứ hai
세 번째|(lần) thứ ba
네 번째|(lần) thứ tư
다섯 번째|(lần) thứ năm
여섯 번째|(lần) thứ sáu
일곱 번째|(lần) thứ bảy
열 번째|(lần) thứ mười
스무 번째|(lần) thứ hai mươi
서른 번째|(lần) thứ ba mươi
마흔 번째|(lần) thứ bốn mươi
백 번째|(lần) thứ một trăm
마지막|(lần) cuối cùng`)}],
 vocab:V(`난타|Nanta (loại hình nghệ thuật hiện đại dùng dụng cụ nấu ăn làm nhạc cụ)
담요|chăn, mền
덕수궁|cung Deoksu
(모퉁이를) 돌다|quay đầu xe (tại góc đường)
발표회|buổi phát biểu
배달원|nhân viên giao hàng
색연필|bút chì màu
올림픽공원|công viên Olympic
월드컵경기장|sân vận động Worldcup
콩잎|lá đậu`),
 gram:[
 {t:'-아/어서 (nối hành động theo thứ tự)',m:'rồi, sau đó',d:'Gắn sau gốc động từ để nối hai hành động diễn ra liên tiếp và gắn chặt với nhau, chủ ngữ của hai vế là một. Gốc có ㅏ, ㅗ dùng -아서, nguyên âm khác dùng -어서, 하다 thành 해서. Không gắn thì quá khứ -았/었- vào trước -아/어서.',
  ex:[['사과를 씻어서 먹었습니다.','Tôi rửa táo rồi ăn.'],['도서관에 가서 공부합니다.','Tôi đến thư viện rồi học bài.'],['친구를 만나서 영화를 봤어요.','Tôi gặp bạn rồi đi xem phim.']]},
 {t:'-지요?',m:'…đúng không?',d:'Gắn sau gốc động từ, tính từ hoặc danh từ để hỏi xác nhận điều người nói đã biết hoặc tin là đúng, mong người nghe đồng tình. Có thể đi sau -았/었- và -겠-. Với danh từ có patchim dùng -이지요?, không có patchim dùng -지요?.',
  ex:[['오늘 날씨가 좋지요?','Hôm nay trời đẹp đúng không?'],['어제 영화를 봤지요?','Hôm qua bạn đã xem phim đúng không?'],['저분이 선생님이지요?','Vị kia là giáo viên đúng không?']]},
 {t:'Số thứ tự (서수사)',m:'thứ…, lần thứ…',d:'Dùng số thuần Hàn cộng với 번째 để chỉ thứ tự hoặc số lần: 첫 번째, 두 번째, 세 번째… Hỏi thứ mấy dùng 몇 번째. Từ cuối cùng là 마지막.',
  ex:[['이번이 두 번째입니다.','Đây là lần thứ hai.'],['세 번째 골목에서 오른쪽으로 가세요.','Hãy rẽ phải ở ngõ thứ ba.'],['제가 몇 번째입니까?','Tôi là người thứ mấy vậy?']]}]},
{n:7,ko:'전화 (2)',vi:'Điện thoại (2)',p:137,
 goal:{skill:'Để lại tin nhắn qua điện thoại, đặt chỗ trước',vocab:'Từ vựng liên quan đến điện thoại (1), điện thoại (2), điện thoại di động',gram:'-(으)려고, -기 전에, -(으)ㄹ게요',culture:'Văn hóa thông tin của người Hàn Quốc'},
 vocab:V(`곧|ngay lập tức
관광|du lịch
끄다|tắt
나가다|đi ra
느리다|chậm
담당자|người phụ trách
드림|kính thư (viết sau tên người gửi thư hoặc e-mail khi gửi cho người có vị trí cao hơn)
메모|ghi nhớ, ghi tóm tắt
물어보다|hỏi
부탁드리다|nhờ
비행기 표|vé máy bay
빌리다|mượn
상품|sản phẩm
성함|họ tên
시티 투어 버스|xe buýt đi tham quan trong thành phố
안내하다|hướng dẫn
에 대해서|về, đối với
연결하다|nối
연락드리다|liên lạc (kính trọng)
연락처|địa chỉ liên lạc
예약되다|được đặt trước
예약하다|đặt trước
외출 중이다|đang đi ra ngoài
이용하다|sử dụng
인사|chào hỏi
취소하다|hủy bỏ
투어|chuyến du lịch
팩스|Fax
한국학과|khoa Hàn Quốc học
확인하다|xác nhận`),
 gram:[
 {t:'-(으)려고',m:'để, định (làm gì)',d:'Gắn sau gốc động từ để nói ý định hay mục đích của chủ ngữ, vế sau là việc làm để đạt mục đích đó. Gốc kết thúc bằng nguyên âm hoặc ㄹ thì thêm -려고, có patchim thì thêm -으려고. Hai vế cùng chủ ngữ.',
  ex:[['한국어를 배우려고 학원에 다녀요.','Tôi đi học trung tâm để học tiếng Hàn.'],['선물을 사려고 시장에 갔어요.','Tôi đã ra chợ để mua quà.'],['예약하려고 전화했어요.','Tôi gọi điện để đặt chỗ.']]},
 {t:'-기 전에',m:'trước khi…',d:'Gắn sau gốc động từ để nói việc ở vế sau diễn ra trước việc nói ở vế trước. Không phân biệt gốc có patchim hay không, không gắn thì.',
  ex:[['자기 전에 이를 닦아요.','Tôi đánh răng trước khi ngủ.'],['밥을 먹기 전에 손을 씻어요.','Tôi rửa tay trước khi ăn cơm.'],['출발하기 전에 전화하세요.','Hãy gọi điện trước khi xuất phát.']]},
 {t:'-(으)ㄹ게요',m:'tôi sẽ… (hứa hẹn, ý chí)',d:'Gắn sau gốc động từ để người nói báo ý chí hoặc lời hứa sẽ làm gì cho người nghe. Chủ ngữ thường là ngôi thứ nhất. Gốc kết thúc bằng nguyên âm hoặc ㄹ thì thêm -ㄹ게요 (ㄹ giữ nguyên thì chỉ thêm -게요), có patchim thì thêm -을게요.',
  ex:[['제가 전화를 받을게요.','Tôi sẽ nghe điện thoại.'],['내일은 일찍 올게요.','Mai tôi sẽ đến sớm.'],['제가 표를 예매할게요.','Tôi sẽ đặt vé trước.']]}]},
{n:8,ko:'영화',vi:'Phim ảnh',p:157,
 goal:{skill:'Khuyên nhủ, biểu lộ cảm xúc (cảm thán)',vocab:'Từ vựng liên quan đến phim ảnh, từ vựng liên quan đến trạng thái tình cảm',gram:'-겠-, -네요, -아/어 보다',culture:'Nghệ thuật quần chúng của Hàn Quốc - Hallyu'},
 extra:[{h:'Từ vựng về cảm xúc (감정 관련 어휘)',head:['Hàn','Việt'],rows:V(`기쁘다|vui, mừng
슬프다|buồn
행복하다|hạnh phúc
불행하다|bất hạnh
즐겁다|vui
지루하다|buồn tẻ
외롭다|cô đơn
우울하다|buồn rầu
심심하다|buồn chán (không có việc gì làm)
무섭다|sợ hãi
놀라다|ngạc nhiên
웃기다|buồn cười
웃다|cười
울다|khóc
신나다|thích thú, hứng khởi
화나다|giận dữ, cáu
졸리다|buồn ngủ
그립다|nhớ nhung`)}],
 vocab:V(`값|giá
검색하다|tìm kiếm
경치|cảnh trí
기사|người lái xe, tài xế
날씬하다|thon thả, gầy
매진|bán hết
미래|tương lai
바다낚시|câu cá ở biển
사랑|tình yêu
상상하다|tưởng tượng
상영 시간|giờ chiếu
소중하다|quý trọng
속|trong
애인|người yêu
연기|diễn xuất
영화관|rạp chiếu phim
예매|việc đặt mua trước
우주|vũ trụ
이별|chia ly
인기|có sức hút, được yêu thích
잘생기다|đẹp trai
전쟁|chiến tranh
최고|cao nhất, tối cao
판매|bán
편|phía`),
 gram:[
 {t:'-겠-',m:'chắc là, sẽ',d:'Gắn sau gốc động từ hoặc tính từ để nói sự suy đoán. Khi đi cùng thì quá khứ thì đứng sau -았/었-; khi đi cùng đuôi kính ngữ -(으)시- thì đứng sau -시-. Còn dùng để nói ý chí của người nói ở ngôi thứ nhất.',
  ex:[['하늘이 어두워요. 비가 오겠어요.','Trời tối quá. Chắc sắp mưa.'],['시험을 잘 봐서 기쁘시겠어요.','Thi tốt nên chắc anh vui lắm.'],['그 음식은 정말 맛있겠어요.','Món đó chắc là ngon lắm.']]},
 {t:'-네요',m:'quá, thật đấy (ngạc nhiên, cảm thán)',d:'Gắn sau gốc động từ hoặc tính từ để diễn tả cảm thán hay sự ngạc nhiên của người nói khi nhận ra một điều mới biết.',
  ex:[['한국어를 정말 잘하네요.','Bạn nói tiếng Hàn giỏi thật đấy.'],['오늘은 날씨가 춥네요.','Hôm nay trời lạnh quá.'],['이 가방이 아주 예쁘네요.','Cái túi này đẹp quá.']]},
 {t:'-아/어 보다',m:'thử làm…',d:'Gắn sau gốc động từ để nói thử làm hoặc đã từng trải nghiệm một việc. Gốc có ㅏ, ㅗ dùng -아 보다, nguyên âm khác dùng -어 보다, 하다 thành 해 보다.',
  ex:[['이 음식을 한번 먹어 보세요.','Hãy ăn thử món này một lần.'],['제주도에 가 봤어요?','Bạn đã từng đến đảo Jeju chưa?'],['저도 한국 영화를 봐 봤어요.','Tôi cũng đã thử xem phim Hàn.']]}]},
{n:9,ko:'휴일',vi:'Ngày nghỉ',p:177,
 goal:{skill:'Nói về nguyện vọng và mục đích của bản thân',vocab:'Từ vựng liên quan đến ngày nghỉ, ngày kỷ niệm, từ vựng liên quan đến ngày lễ tết',gram:'(이)나 (chỉ sự lựa chọn), -(으)면 좋겠다, -기 위해서',culture:'Ngày nghỉ lễ của Hàn Quốc'},
 extra:[{h:'Lễ tết (명절 관련 어휘)',head:['Hàn','Việt'],rows:V(`설|Tết
추석 / 한가위|Trung thu
떡국|súp bánh tteok
송편|bánh songpyeon
윷놀이|trò chơi yut
연날리기|thả diều
강강술래|múa vòng tròn
씨름|môn đấu vật
세배를 하다|lạy mừng ông bà, bố mẹ đầu năm mới
세뱃돈을 받다|nhận tiền mừng tuổi
복을 받다|được may mắn, hạnh phúc
보름달이 뜨다|trăng rằm lên
소원을 빌다|ước, cầu mong
차례를 지내다|cúng tổ tiên
고향에 내려가다 / 올라가다|về quê`)}],
 vocab:V(`개교기념일|ngày thành lập trường
글쓰기 대회|hội thi viết
더위팔기|bán cái nóng (tục lệ đuổi cái nóng ngày rằm tháng giêng)
동해|biển Đông
땅콩|lạc, đậu phộng
문화 체험|trải nghiệm văn hóa
묵다|trọ, ở
민속놀이|trò chơi dân gian
보름달|trăng rằm
부럼|quả hạch (các loại quả, hạt được ăn vào rằm tháng giêng)
부침개|bánh rán, bánh xèo
(차가) 밀리다|kẹt (xe)
서해|biển Tây
성탄절|Lễ Giáng sinh
세배|vái lạy
식물원|vườn thực vật
약식|món ăn bổ dưỡng
연날리기|thả diều
오곡밥|cơm ngũ cốc
음력|âm lịch
이동|di động
입에 맞다|hợp khẩu vị
쥐불놀이|trò đốt ống bơ
차례 (제사)|cúng, tế lễ
콘도|chỗ ở (cho nhiều người)
학비|học phí
호두|quả đầu chó
회식|liên hoan`),
 gram:[
 {t:'(이)나',m:'hoặc, hay là',d:'Gắn sau danh từ để liệt kê hai đối tượng trở lên rồi chọn lấy một trong số đó. Danh từ kết thúc bằng phụ âm dùng 이나, kết thúc bằng nguyên âm dùng 나.',
  ex:[['주말에 영화나 연극을 보고 싶어요.','Cuối tuần tôi muốn xem phim hoặc kịch.'],['커피나 차를 마십시다.','Ta uống cà phê hay trà nhé.'],['휴일에 산이나 바다에 갈 거예요.','Ngày nghỉ tôi sẽ đi núi hoặc biển.']]},
 {t:'-(으)면 좋겠다',m:'ước gì, giá mà…',d:'Gắn sau gốc động từ hoặc tính từ để nói mong ước hoặc hy vọng điều khác với thực tế. Gốc có patchim dùng -으면 좋겠다, gốc kết thúc bằng nguyên âm hoặc ㄹ dùng -면 좋겠다.',
  ex:[['저한테 형이 있으면 좋겠어요.','Ước gì tôi có một người anh.'],['내일 날씨가 맑으면 좋겠어요.','Ước gì mai trời quang.'],['방학이 빨리 오면 좋겠어요.','Ước gì kỳ nghỉ đến nhanh.']]},
 {t:'-기 위해서',m:'để, vì mục đích…',d:'Gắn sau gốc động từ để nói mục đích của hành động ở vế sau. Với danh từ thì dùng dạng 을/를 위해서.',
  ex:[['한국어를 배우기 위해서 한국에 왔어요.','Tôi đến Hàn Quốc để học tiếng Hàn.'],['건강을 위해서 운동합니다.','Tôi tập thể dục vì sức khỏe.'],['여행을 하기 위해서 돈을 모았어요.','Tôi đã dành dụm tiền để đi du lịch.']]}]},
{n:10,ko:'외모',vi:'Ngoại hình',p:197,
 goal:{skill:'Cách miêu tả, giải thích lý do',vocab:'Từ vựng liên quan đến miêu tả ngoại hình, màu sắc, động từ có tác động liên quan đến cơ thể người',gram:'-아/어지다, -기 때문에, dạng bất quy tắc của ㅎ',culture:'Người Hàn Quốc'},
 extra:[{h:'Màu sắc (색깔)',head:['Hàn','Việt'],rows:V(`빨간색|màu đỏ
노란색|màu vàng
파란색|màu xanh da trời
하얀색|màu trắng
까만색|màu đen
녹색|màu xanh lá cây
갈색|màu nâu`)},
 {h:'Động từ ăn mặc (착탈 동사)',head:['Hàn','Việt'],rows:V(`입다|mặc
벗다|cởi ra
신다|đi, mang
쓰다|đội, dùng
끼다|đeo`)}],
 vocab:V(`가죽|da
다이어트|ăn kiêng
메다|đeo, khoác
부지런하다|cần cù
선풍기|quạt máy
열쇠고리|móc treo khóa
운동복|quần áo thể thao
주머니|túi
지퍼|khóa kéo
활발하다|nhanh nhẹn, hoạt bát`),
 gram:[
 {t:'-아/어지다',m:'trở nên, dần dần',d:'Gắn sau gốc tính từ để nói trạng thái thay đổi dần, nghĩa là "trở nên, càng ngày càng". Gốc có ㅏ, ㅗ dùng -아지다, nguyên âm khác dùng -어지다, 하다 thành 해지다. Gắn với động từ thì chỉ việc tự nhiên diễn ra và đạt đến một trạng thái.',
  ex:[['날씨가 따뜻해졌어요.','Thời tiết đã ấm lên.'],['요즘 얼굴이 예뻐졌어요.','Dạo này mặt đẹp lên rồi.'],['한국어 공부가 재미있어졌어요.','Việc học tiếng Hàn đã trở nên thú vị.']]},
 {t:'-기 때문에',m:'vì, bởi vì',d:'Gắn sau gốc động từ hoặc tính từ, vế trước là nguyên nhân của vế sau. Không dùng với câu mệnh lệnh và câu rủ rê. Với danh từ thì dùng 때문에 (cảm thì dùng 감기 때문에); danh từ + 이다 thì dùng -이기 때문에.',
  ex:[['비가 오기 때문에 집에 있어요.','Vì trời mưa nên tôi ở nhà.'],['바쁘기 때문에 못 갔어요.','Vì bận nên tôi không đi được.'],['감기 때문에 학교에 안 갔어요.','Vì bị cảm nên tôi không đến trường.']]},
 {t:'Bất quy tắc của ㅎ',m:'tính từ kết thúc bằng ㅎ',d:'Những tính từ chỉ màu sắc và một số tính từ có gốc kết thúc bằng ㅎ (빨갛다, 노랗다, 파랗다, 하얗다, 어떻다, 이렇다…) thì bỏ ㅎ khi gặp nguyên âm. Khi gặp -아/어 thì ㅎ bị bỏ và âm cuối chuyển thành ㅐ (빨갛다 thành 빨개요, 하얗다 thành 하얘요).',
  ex:[['빨간 장미가 예뻐요.','Hoa hồng đỏ đẹp.'],['가을 하늘이 높고 파래요.','Bầu trời mùa thu cao và xanh.'],['저는 까만색보다 하얀색이 더 좋아요.','Tôi thích màu trắng hơn màu đen.']]}]},
{n:11,ko:'여행',vi:'Du lịch',p:217,
 goal:{skill:'Cách nói về kinh nghiệm và cho lời khuyên',vocab:'Từ vựng liên quan đến du lịch, từ vựng liên quan đến việc chuẩn bị cho chuyến đi du lịch',gram:'-거나, -고 있다, -(으)ㄴ 적이 있다',culture:'Điểm du lịch tiêu biểu của Hàn Quốc - Đảo Jeju'},
 vocab:V(`궁전|cung điện
독립광장|quảng trường Độc lập
마차|xe ngựa
문화재|tài sản văn hóa
방문|thăm viếng
쇼|buổi trình diễn
약수|nước suối
유람선|du thuyền
일정|lịch trình
일출|mặt trời mọc
전통 놀이|trò chơi truyền thống
한옥|Hanok, nhà truyền thống của Hàn Quốc`),
 gram:[
 {t:'-거나',m:'hoặc, hay là',d:'Gắn sau gốc động từ hoặc tính từ để chọn một trong hai hay nhiều hành động, trạng thái. Cũng gắn được sau 이다 và -았/었-.',
  ex:[['주말에는 책을 읽거나 영화를 봐요.','Cuối tuần tôi đọc sách hoặc xem phim.'],['점심에는 비빔밥을 먹거나 라면을 먹어요.','Bữa trưa tôi ăn bibimbap hoặc mì tôm.'],['부모님께 전화하거나 이메일을 보내세요.','Hãy gọi điện hoặc gửi e-mail cho bố mẹ.']]},
 {t:'-고 있다',m:'đang…',d:'Gắn sau gốc động từ để nói hành động đang diễn ra. Với 입다, 쓰다, 타다… thì nói trạng thái kết quả vẫn tiếp tục (đang mặc, đang đội, đang đi). Muốn dùng thì thì gắn vào 있다 (있었다, 있겠다). Với người bề trên dùng -고 계시다.',
  ex:[['우리는 한국어를 공부하고 있어요.','Chúng tôi đang học tiếng Hàn.'],['동생은 지금 음악을 듣고 있어요.','Em trai bây giờ đang nghe nhạc.'],['할아버지께서는 책을 읽고 계세요.','Ông đang đọc sách.']]},
 {t:'-(으)ㄴ 적이 있다',m:'đã từng…',d:'Gắn sau gốc động từ để nói đã có kinh nghiệm làm việc gì trong quá khứ. Dạng phủ định là -(으)ㄴ 적이 없다 (chưa từng). Gốc có patchim thì thêm -은, gốc kết thúc bằng nguyên âm thì thêm -ㄴ.',
  ex:[['저는 한국에 가 본 적이 없어요.','Tôi chưa từng đến Hàn Quốc.'],['불고기를 먹어 본 적이 있어요?','Bạn đã từng ăn món bulgogi chưa?'],['길에서 외국인을 도와 준 적이 있어요.','Tôi đã từng giúp một người nước ngoài trên đường.']]}]},
{n:12,ko:'공공장소',vi:'Nơi công cộng',p:237,
 goal:{skill:'Cấm đoán, xin lỗi',vocab:'Nơi công cộng, từ vựng liên quan đến nơi công cộng',gram:'-(으)면서, 요, -(으)면 안 되다',culture:'Phép tắc nơi công cộng của Hàn Quốc'},
 vocab:V(`강|sông
강아지|chó con
공중목욕탕|nhà tắm công cộng
그림|bức tranh
뒷문|cửa sau
면회|thăm nuôi, gặp mặt (tù nhân, quân nhân...)
반납|trả lại, nộp lại
병실|phòng bệnh
연주회|buổi hòa nhạc
왜냐하면|đó là vì
유의 사항|điều cần lưu ý
음악회|buổi biểu diễn ca nhạc
이륙하다|cất cánh
이번|lần này
입원하다|nhập viện
작품|tác phẩm
절대로|tuyệt đối
피아노|đàn piano
환자|bệnh nhân`),
 gram:[
 {t:'-(으)면서',m:'vừa… vừa…',d:'Gắn sau gốc động từ để nói hai hành động diễn ra cùng lúc, chủ ngữ hai vế là một. Gốc kết thúc bằng nguyên âm hoặc ㄹ thì thêm -면서, gốc có patchim thì thêm -으면서.',
  ex:[['커피를 마시면서 친구와 이야기해요.','Tôi vừa uống cà phê vừa nói chuyện với bạn.'],['음악을 들으면서 청소해요.','Tôi vừa nghe nhạc vừa dọn dẹp.'],['공원을 걸으면서 생각해요.','Tôi vừa đi dạo công viên vừa suy nghĩ.']]},
 {t:'요',m:'tiểu từ lịch sự gắn sau danh từ, trạng từ',d:'Gắn sau danh từ, trợ từ hay đuôi liên kết để trả lời câu hỏi mà không cần nhắc lại cả câu, tùy theo tình huống hội thoại. Làm cho câu trả lời ngắn gọn mà vẫn lịch sự.',
  ex:[['A: 어제 어디에 있었어요? B: 집에요.','A: Hôm qua bạn ở đâu? B: Ở nhà ạ.'],['A: 이거 어디에서 샀어요? B: 백화점에서요.','A: Cái này mua ở đâu vậy? B: Ở bách hóa ạ.'],['A: 누구랑 영화 봤어요? B: 지원 씨요.','A: Bạn xem phim với ai? B: Với Jiwon ạ.']]},
 {t:'-(으)면 안 되다',m:'không được…',d:'Gắn sau gốc động từ hoặc tính từ để nói điều cấm đoán, không cho phép. Gốc có patchim thì thêm -으면 안 되다, gốc kết thúc bằng nguyên âm hoặc ㄹ thì thêm -면 안 되다.',
  ex:[['여기에서 담배를 피우면 안 돼요.','Không được hút thuốc ở đây.'],['수업에 늦으면 안 됩니다.','Không được vào lớp muộn.'],['미술관에서 사진을 찍으면 안 돼요.','Không được chụp ảnh trong bảo tàng mỹ thuật.']]}]},
{n:13,ko:'도시',vi:'Đô thị',p:257,
 goal:{skill:'Phỏng đoán và giải thích',vocab:'Từ vựng liên quan đến đô thị, phương hướng',gram:'(이)나 (nhấn mạnh), -(으)ㄹ 것 같다, dạng bất quy tắc của ㅅ',culture:'Đô thị của Hàn Quốc'},
 vocab:V(`(감기가) 낫다|(cảm) đỡ hơn
경제 자유 구역|khu vực kinh tế tự do
국제 무역항|cảng thương mại quốc tế
굽다|nung, nướng
단군신화|thần thoại Tangun
단군왕검|Tangun Wanggeom
단오 (음력 5월 5일)|Tết đoan ngọ (mùng 5 tháng 5 âm lịch)
도자기|đồ gốm sứ
(도자기 굽는) 가마|lò (nung đồ gốm)
면적|diện tích
물가|vật giá, giá cả
불꽃 축제|lễ hội pháo hoa
(얼굴이) 붓다|(mặt) bị sưng
비엔날레|triển lãm mở cách năm (hai năm tổ chức một lần)
상업 도시|thành phố thương nghiệp
예술|nghệ thuật
예전|trước đây
진흙|đất sét
해수욕장|bãi tắm (ở biển)`),
 gram:[
 {t:'(이)나 (nhấn mạnh)',m:'tới, đến, tận (số lượng nhiều)',d:'Gắn sau từ chỉ số lượng để nhấn mạnh số lượng nhiều hơn người nói mong đợi. Danh từ kết thúc bằng phụ âm dùng 이나, kết thúc bằng nguyên âm dùng 나.',
  ex:[['커피를 네 잔이나 마셨어요.','Tôi đã uống tới bốn tách cà phê.'],['어제 한국어 공부를 여섯 시간이나 했어요.','Hôm qua tôi đã học tiếng Hàn tận sáu tiếng.'],['장미꽃을 스무 송이나 샀어요.','Tôi đã mua tận hai mươi bông hoa hồng.']]},
 {t:'-(으)ㄹ 것 같다',m:'hình như, có lẽ',d:'Dùng khi phỏng đoán không chắc chắn về việc trong quá khứ, hiện tại hay tương lai. Gốc kết thúc bằng nguyên âm hoặc ㄹ thì thêm -ㄹ 것 같다, có patchim thì thêm -을 것 같다. Với danh từ dùng -일 것 같다.',
  ex:[['내일은 비가 올 것 같아요.','Có lẽ ngày mai trời sẽ mưa.'],['저 분은 선생님일 것 같아요.','Có lẽ vị kia là giáo viên.'],['이 케이크가 맛있을 것 같아요.','Chắc là bánh này ngon lắm.']]},
 {t:'Bất quy tắc của ㅅ',m:'ㅅ biến mất trước nguyên âm',d:'Một số động từ có gốc kết thúc bằng ㅅ (낫다, 짓다, 붓다, 젓다) thì ㅅ bị bỏ khi gặp nguyên âm. Ví dụ 낫다 thành 나아요. Nhưng 씻다, 웃다, 벗다 thì giữ nguyên ㅅ (씻어요, 웃어요, 벗어요).',
  ex:[['약을 먹고 감기가 나았어요.','Tôi uống thuốc và đã đỡ cảm.'],['여기에는 쇼핑센터를 지을 거예요.','Người ta sẽ xây trung tâm mua sắm ở đây.'],['더우니까 코트를 벗으세요.','Trời nóng nên hãy cởi áo khoác ra.']]}]},
{n:14,ko:'계획',vi:'Kế hoạch',p:277,
 goal:{skill:'Nói về kế hoạch, thông tin cá nhân',vocab:'Học tập, nghề nghiệp, nơi làm việc',gram:'-(으)ㄴ 지, -(으)ㄴ 후에, -기로 하다',culture:'Nghề nghiệp mà người Hàn Quốc yêu thích'},
 vocab:V(`과목|môn học
관광지|điểm du lịch
글쓰기|viết văn
기타|khác
꿈|giấc mơ
끊다|ngắt, ngưng
내려가다|đi xuống
다녀오다|đi rồi về
대상|giải nhất
동안|trong suốt (chỉ thời gian)
등록금|tiền đăng ký, tiền học phí
벌써|đã, rồi
봉사 활동|hoạt động tình nguyện
상|giải thưởng
언제든지|bất kỳ lúc nào
우수상|giải xuất sắc
운동장|sân vận động
응원|cổ vũ
인기상|giải được nhiều người yêu thích
일시|ngày giờ
입학|nhập học
자르다|cắt
졸업|tốt nghiệp
최우수상|giải xuất sắc nhất
취직|xin việc
특히|đặc biệt
학기|học kỳ`),
 gram:[
 {t:'-(으)ㄴ 지',m:'kể từ khi… đã…',d:'Gắn sau gốc động từ để nói khoảng thời gian đã trôi qua sau khi làm một việc, thường đi với 되다 hoặc 지나다. Gốc kết thúc bằng nguyên âm thì thêm -ㄴ 지, có patchim thì thêm -은 지.',
  ex:[['한국어를 배운 지 육 개월이 됐습니다.','Tôi học tiếng Hàn được sáu tháng rồi.'],['점심을 먹은 지 두 시간쯤 됐어요.','Tôi ăn trưa được khoảng hai tiếng rồi.'],['담배를 안 피운 지 사 년이 지났습니다.','Tôi đã bỏ thuốc lá được bốn năm rồi.']]},
 {t:'-(으)ㄴ 후에',m:'sau khi…',d:'Gắn sau gốc động từ để nói việc ở vế sau xảy ra sau việc ở vế trước. Gốc kết thúc bằng nguyên âm thì thêm -ㄴ 후에, có patchim thì thêm -은 후에. Có thể thay bằng -(으)ㄴ 다음에.',
  ex:[['점심을 먹은 후에 차를 마셨습니다.','Sau khi ăn trưa tôi uống trà.'],['수업이 끝난 후에 친구를 만났어요.','Sau khi tan học tôi gặp bạn.'],['졸업한 후에 한국에 가려고 합니다.','Sau khi tốt nghiệp tôi định sang Hàn Quốc.']]},
 {t:'-기로 하다',m:'quyết định, hẹn là…',d:'Gắn sau gốc động từ để nói hứa hẹn hoặc quyết tâm làm việc gì. Thường dùng ở dạng quá khứ -기로 했다.',
  ex:[['내년에 한국에 가기로 했어요.','Tôi đã quyết định sang Hàn Quốc vào năm sau.'],['내일부터 운동을 열심히 하기로 했습니다.','Từ mai tôi đã quyết định chăm chỉ tập thể dục.'],['학교 앞에서 만나기로 해요.','Chúng ta hẹn gặp ở trước trường nhé.']]}]},
{n:15,ko:'한국 생활',vi:'Cuộc sống tại Hàn Quốc',p:297,
 goal:{skill:'Tìm thông tin, tìm nhà',vocab:'Từ vựng liên quan đến cuộc sống sinh hoạt ở Hàn Quốc (1), (2), từ vựng liên quan đến việc tìm nhà',gram:'에게서, 한테서, -(으)ㄴ/는데, dạng bất quy tắc của 르',culture:'Phở Việt Nam ở Hàn Quốc'},
 vocab:V(`가능하다|có khả năng
궁금하다|thắc mắc
규칙|quy tắc
그릇|bát
깨끗하다|sạch sẽ
답변|trả lời
따로|riêng rẽ
똑똑하다|thông minh
마다|mỗi
문의|hỏi
부엌|bếp
비다|trống, rỗng
비용이 들다|tốn chi phí
생기다|xảy ra
선배|tiền bối, người học trước
소포|bưu kiện
시끄럽다|ồn ào
식탁|bàn ăn
신경 쓰다|để tâm, chú ý
아끼다|tiết kiệm
옷장|tủ áo
요금을 내다|trả phí
이사하다|chuyển nhà
잘되다|diễn ra tốt đẹp, tốt
조용하다|yên tĩnh
주인|người chủ
직접|trực tiếp
출근하다|đi làm
포함되다|bao gồm
혹시|liệu, có lẽ, hay là`),
 gram:[
 {t:'에게서, 한테서',m:'từ (người nào đó)',d:'Gắn sau danh từ chỉ người để nói nơi xuất phát của hành động, nghĩa là "từ ai". 한테서 dùng nhiều trong văn nói. Có thể bỏ 서 thành 에게, 한테. Với người cần kính trọng thì dùng 께.',
  ex:[['동생에게서 선물을 받았어요.','Tôi nhận được quà từ em.'],['고향 친구한테서 전화가 왔어요.','Có điện thoại từ người bạn ở quê gọi đến.'],['선생님께 책을 빌렸어요.','Tôi đã mượn sách của thầy.']]},
 {t:'-(으)ㄴ/는데',m:'nhưng / và (dẫn nhập bối cảnh)',d:'Gắn sau động từ hoặc tính từ để nêu bối cảnh trước khi đưa ra đề nghị, yêu cầu hay câu hỏi, và cũng dùng nói hai việc đối lập. Động từ và 있다, 없다 dùng -는데, tính từ dùng -(으)ㄴ데, quá khứ dùng -았/었는데.',
  ex:[['날씨가 좋은데 공원에 놀러 갈까요?','Thời tiết đẹp quá, chúng ta đi chơi công viên chứ?'],['숙제가 어려운데 좀 도와주세요.','Bài tập khó quá, giúp tôi với.'],['밥을 먹었는데 배가 고파요.','Tôi ăn cơm rồi nhưng vẫn đói.']]},
 {t:'Bất quy tắc của 르',m:'르 thành ㄹㄹ',d:'Động từ có gốc kết thúc bằng 르 khi gặp -아/어 thì ㅡ bị bỏ và thêm ㄹ vào âm tiết trước. Nếu nguyên âm trước 르 là ㅏ hoặc ㅗ thì dùng -아요, nguyên âm khác dùng -어요. Ví dụ 모르다 thành 몰라요, 부르다 thành 불러요.',
  ex:[['한국어를 몰라요.','Tôi không biết tiếng Hàn.'],['다 함께 생일 축하 노래를 불렀어요.','Tất cả cùng hát bài chúc mừng sinh nhật.'],['지하철이 택시보다 빨라요.','Tàu điện ngầm nhanh hơn taxi.']]}]}
];
const nghe={
1:{
 a:[['친구가 가방을 들어 줍니다.',['🎒 xách túi giúp','📸 chụp ảnh','🪟 đóng cửa sổ'],0],
    ['사진을 찍어 줍니다.',['📺 bật tivi','📸 chụp ảnh giúp','🧼 rửa tay'],1],
    ['집에 들어갈 때 신발을 벗습니다.',['🧢 đội mũ','🎒 cầm túi','👟 cởi giày'],2],
    ['처음 만나면 악수를 합니다.',['🙏 cúi chào','🤝 bắt tay','👋 vẫy tay'],1],
    ['선물을 가져왔습니다.',['🎁 mang quà đến','🍰 ăn bánh','☕ uống cà phê'],0]],
 b:{l:['A: 안녕하세요? 저는 민수 씨의 친구입니다.','B: 어서 오세요. 신발을 벗고 들어오세요.','A: 이것은 작은 선물이에요. 받으세요.','B: 감사합니다. 가방을 들어 드릴까요?','A: 네, 부탁합니다.','B: 먼저 앉으세요. 차를 가져오겠습니다.'],
    s:[['손님은 민수 씨의 친구입니다.','Khách là bạn của Minsu.',true],['손님은 신발을 신고 들어갑니다.','Khách mang giày đi vào nhà.',false],['손님은 선물을 가져왔습니다.','Khách có mang quà đến.',true],['손님은 가방을 혼자 듭니다.','Khách tự xách túi một mình.',false]]},
 c:{l:['A: 유나 씨, 토요일에 우리 집에 오세요. 제 친구를 소개해 주고 싶어요.','B: 고마워요. 집에 갈 때 뭘 사 갈까요?','A: 과일을 사 오세요. 저는 차를 준비하겠습니다.','B: 알겠습니다. 몇 시에 갈까요?','A: 오후 두 시에 오세요.','B: 네, 두 시에 가겠습니다.'],
    q:[['Yuna được mời đến đâu?',['nhà người A','công ty','nhà hàng'],0],['Yuna được dặn mang gì?',['bánh','hoa quả','trà'],1],['Yuna sẽ đến lúc mấy giờ?',['1 giờ chiều','3 giờ chiều','2 giờ chiều'],2]]},
 d:{r:'Chữ 의 có ba cách đọc. Đứng đầu từ thì đọc [의]; đứng giữa hoặc cuối từ thường đọc [이]; làm tiểu từ "của" thường đọc [에]. Ví dụ 강의 đọc là [강이], 친구의 가방 đọc là [친구에 가방].',
    w:['의자','의미','주의','강의','우리의 집'],s:['이것은 친구의 가방입니다.','저는 강의를 듣습니다.']}
},
2:{
 a:[['담배를 피우지 마세요.',['🚭 đừng hút thuốc','📸 chụp ảnh','🔥 bật lửa'],0],
    ['여기에서 사진을 찍어도 됩니다.',['🍜 ăn mì','🤫 giữ yên lặng','📸 được chụp ảnh'],2],
    ['비가 오니까 우산을 가져가세요.',['☀️ trời nắng','☂️ mang ô','🧣 quàng khăn'],1],
    ['늦잠을 잤습니다.',['🏃 chạy bộ','😴 ngủ dậy muộn','🍳 nấu ăn'],1],
    ['휴게실에서 커피만 마십니다.',['🍵 uống trà','🥛 uống sữa','☕ chỉ uống cà phê'],2]],
 b:{l:['A: 유나 씨, 내일 몇 시에 만날까요?','B: 세 시에 광장 앞에서 만나요.','A: 미안해요. 세 시에는 회의가 있으니까 네 시에 만나요.','B: 좋아요. 그럼 회의실 앞에서 기다려도 돼요?','A: 네, 거기서 기다리세요. 늦지 마세요.','B: 걱정하지 마세요. 정각에 가겠습니다.'],
    s:[['두 사람은 네 시에 만납니다.','Hai người gặp nhau lúc 4 giờ.',true],['A는 세 시에 회의가 없습니다.','A không có họp lúc 3 giờ.',false],['B는 회의실 앞에서 기다립니다.','B đợi trước phòng họp.',true],['B는 늦게 갈 겁니다.','B sẽ đến muộn.',false]]},
 c:{l:['A: 선생님, 지금 교실에 들어가도 돼요?','B: 아직 안 돼요. 수업이 정각에 시작하니까 조금 기다리세요.','A: 휴게실에서 커피를 마셔도 돼요?','B: 네, 마셔도 돼요. 하지만 교실에서는 마시지 마세요.','A: 담배는요?','B: 건물 안에서는 절대 피우지 마세요.'],
    q:[['Người học muốn làm gì trước tiên?',['vào lớp','uống cà phê','hút thuốc'],0],['Có thể uống cà phê ở đâu?',['trong lớp','ở phòng nghỉ','ở hành lang'],1],['Giáo viên nói gì về thuốc lá?',['hút ở sảnh được','tuyệt đối đừng hút trong tòa nhà','hút ở phòng nghỉ được'],1]]},
 d:{r:'Khi gốc động từ kết thúc bằng ㅣ và gặp -어, hai âm thường rút lại thành ㅕ và đọc liền thành một âm: 마시어요 thành 마셔요, 기다리어요 thành 기다려요, 다니어요 thành 다녀요, 가지어요 thành 가져요.',
    w:['마셔요','기다려요','다녀요','가져요','보내요'],s:['커피를 마셔도 돼요.','여기에서 기다려요.']}
},
3:{
 a:[['택시가 버스보다 빠릅니다.',['🚕 taxi nhanh hơn xe buýt','🚌 xe buýt nhanh hơn','🚲 xe đạp'],0],
    ['이 책은 두껍습니다.',['📄 tờ giấy mỏng','📚 sách dày','🪶 lông nhẹ'],1],
    ['긴 치마를 사고 싶어요.',['🩳 quần soóc','👕 áo phông','👗 váy dài'],2],
    ['핸드백을 팝니다.',['🍎 ăn táo','👜 bán túi xách','🛒 mua rau'],1],
    ['귤이 쌉니다.',['🍊 quýt giá rẻ','💎 nhẫn đắt tiền','👟 giày chắc chắn'],0]],
 b:{l:['A: 어서 오세요. 뭘 찾으세요?','B: 가벼운 노트북을 사고 싶어요.','A: 이 노트북이 저 노트북보다 가벼워요. 값도 싸요.','B: 디자인도 예뻐요. 카드로 계산해도 돼요?','A: 네, 됩니다.'],
    s:[['손님은 가벼운 노트북을 사고 싶어 합니다.','Khách muốn mua laptop nhẹ.',true],['저 노트북이 이 노트북보다 가볍습니다.','Cái laptop kia nhẹ hơn cái này.',false],['이 노트북은 값이 쌉니다.','Laptop này giá rẻ.',true],['손님은 카드를 쓸 수 없습니다.','Khách không dùng thẻ được.',false]]},
 c:{l:['A: 이 핸드백이 어때요?','B: 튼튼하지만 좀 무거워요.','A: 저 가방은 이 가방보다 가볍고 유행하는 디자인이에요.','B: 얼마예요?','A: 이 핸드백은 팔만 원이고, 저 가방은 육만 원이에요.','B: 그럼 싼 가방을 사겠습니다.'],
    q:[['Chiếc túi đầu tiên có nhược điểm gì?',['hơi nặng','quá đắt','không chắc'],0],['Chiếc túi thứ hai có đặc điểm gì?',['nặng hơn','nhẹ hơn và có kiểu dáng đang thịnh hành','to hơn'],1],['Người mua chọn chiếc nào?',['túi đắt hơn','không mua','túi rẻ hơn'],2]]},
 d:{r:'Patchim kép chỉ đọc một trong hai phụ âm. Ba cặp hay gặp: ㄳ, ㄵ, ㄼ đọc phụ âm đứng trước; ㄺ, ㄻ đọc phụ âm đứng sau. Vì vậy 값 đọc là [갑], 읽다 đọc là [익따], 젊다 đọc là [점따], 넓다 đọc là [널따].',
    w:['값','없다','읽다','젊다','넓다'],s:['값이 쌉니다.','매일 책을 읽습니다.']}
},
4:{
 a:[['머리가 아픕니다.',['🤧 hắt hơi','🤕 đau đầu','😷 đeo khẩu trang'],1],
    ['약을 먹어야 합니다.',['💊 phải uống thuốc','🍚 ăn cơm','🛌 đi ngủ'],0],
    ['주사를 맞았습니다.',['🦷 nhổ răng','🍎 ăn táo','💉 được tiêm'],2],
    ['열이 납니다.',['🔥 cháy','❄️ trời lạnh','🌡️ bị sốt'],2],
    ['병원에 가야 합니다.',['🏫 đến trường','🏥 phải đi bệnh viện','🏪 vào cửa hàng'],1]],
 b:{l:['A: 어디가 아프세요?','B: 어제부터 목이 아프고 열이 나요.','A: 감기네요. 약을 처방해 드리겠습니다.','B: 하루에 몇 번 먹어야 해요?','A: 식후에 하루 세 번 드세요. 물을 많이 마시고 푹 쉬어야 합니다.','B: 알겠습니다. 감사합니다.'],
    s:[['환자는 어제부터 아팠습니다.','Bệnh nhân đau từ hôm qua.',true],['환자는 배가 아픕니다.','Bệnh nhân đau bụng.',false],['약은 식후에 먹어야 합니다.','Phải uống thuốc sau khi ăn.',true],['약은 하루에 한 번만 먹습니다.','Thuốc chỉ uống một lần mỗi ngày.',false]]},
 c:{l:['A: 민수 씨, 어제 학교에 안 왔어요?','B: 네, 배가 아프니까 병원에 갔어요.','A: 어떤 치료를 받았어요?','B: 주사를 맞고 약을 받았어요. 하루 세 번 먹어야 해요.','A: 커피를 마셔도 돼요?','B: 아니요, 카페인이 있는 음료는 마시지 마세요.'],
    q:[['Vì sao Minsu đi bệnh viện?',['đau đầu','đau bụng','sốt'],1],['Minsu được điều trị thế nào?',['phẫu thuật','chỉ nghỉ ngơi','tiêm và nhận thuốc'],2],['Minsu không nên làm gì?',['uống đồ có cafein','ăn cơm','đi ngủ'],0]]},
 d:{r:'Các phụ âm ㄱ, ㄷ, ㅂ, ㅈ đứng giữa hai nguyên âm, hoặc sau ㄴ, ㄹ, ㅁ, ㅇ, thường được đọc nhẹ và mềm hơn so với khi đứng đầu câu (hữu thanh hóa). Ví dụ 아기, 바보, 고기, 어디, 가방.',
    w:['아기','바보','고기','어디','가방'],s:['어디가 아프세요?','고기를 먹었어요.']}
},
5:{
 a:[['편지를 씁니다.',['📞 gọi điện','✉️ viết thư','🍽️ ăn cơm'],1],
    ['수영하지 못해요.',['🏊 đang bơi','🚴 đi xe đạp','🙅 không bơi được'],2],
    ['날씨가 좋으면 산에 갈 거예요.',['☀️ nắng thì đi núi','🌧️ mưa thì ở nhà','🌙 đêm đi ngủ'],0],
    ['눈이 옵니다.',['🌧️ mưa','❄️ tuyết rơi','☀️ nắng'],1],
    ['메시지를 보냅니다.',['📩 gửi tin nhắn','📖 đọc sách','🎧 nghe nhạc'],0]],
 b:{l:['A: 여보세요? 민수 씨 계세요?','B: 지금 안 계세요. 전화를 받지 못해요.','A: 그러면 메시지를 전해 주세요. 내일 만나요.','B: 네, 전해 드리겠습니다. 성함이 어떻게 되세요?','A: 유나입니다.'],
    s:[['민수 씨는 지금 없습니다.','Minsu hiện không có ở đó.',true],['유나 씨는 전화를 받지 못합니다.','Yuna không nghe được điện thoại.',false],['유나 씨는 내일 만나고 싶어 합니다.','Yuna muốn gặp vào ngày mai.',true],['B는 메시지를 전해 주지 않습니다.','B không chuyển lời nhắn.',false]]},
 c:{l:['A: 이번 주말에 뭐 할 거예요?','B: 날씨가 좋으면 산에 갈 거예요. 비가 오면 집에서 쉴 거예요.','A: 저는 한국어 시험을 준비해야 하니까 같이 가지 못해요.','B: 아쉽네요. 시험이 끝나면 같이 가요.','A: 좋아요. 그때는 제가 점심을 한턱내겠습니다.'],
    q:[['B sẽ làm gì nếu thời tiết đẹp?',['đi núi','ở nhà','đi mua sắm'],0],['Vì sao A không đi được?',['bị ốm','phải chuẩn bị cho kỳ thi','phải đi làm'],1],['Khi nào hai người đi cùng nhau?',['khi trời mưa','trước kỳ thi','khi kỳ thi kết thúc'],2]]},
 d:{r:'Sau patchim ㄱ, ㄷ, ㅂ, các phụ âm ㄱ, ㄷ, ㅂ, ㅅ, ㅈ đứng ngay sau thường được đọc căng (âm căng hóa). Ví dụ 학교 đọc là [학꾜], 식당 đọc là [식땅], 입다 đọc là [입따], 잡지 đọc là [잡찌].',
    w:['학교','식당','약속','입다','잡지'],s:['학교에 갑니다.','식당에서 먹어요.']}
},
6:{
 a:[['사거리에서 오른쪽으로 가세요.',['⬅️ rẽ trái','➡️ rẽ phải','⬆️ đi thẳng'],1],
    ['지하철을 타고 갑니다.',['🚶 đi bộ','🚲 đi xe đạp','🚇 đi tàu điện ngầm'],2],
    ['첫 번째 골목에서 왼쪽으로 가세요.',['1️⃣ ngõ thứ nhất rẽ trái','3️⃣ ngõ thứ ba rẽ phải','2️⃣ ngõ thứ hai rẽ trái'],0],
    ['횡단보도를 건너세요.',['🛑 dừng xe','🚦 qua vạch sang đường','🅿️ đỗ xe'],1],
    ['버스에서 내려서 지하철을 탑니다.',['🚌 xuống xe buýt rồi đi tàu','🚕 đi taxi','✈️ đi máy bay'],0]],
 b:{l:['A: 실례합니다. 서울역에 어떻게 가요?','B: 이 길로 쭉 가세요. 사거리에서 왼쪽으로 가세요.','A: 사거리에서 왼쪽이지요?','B: 네, 맞아요. 두 번째 건물이 서울역이에요.','A: 감사합니다.'],
    s:[['A는 서울역에 가고 싶어 합니다.','A muốn đến ga Seoul.',true],['사거리에서 오른쪽으로 갑니다.','Đến ngã tư thì rẽ phải.',false],['서울역은 두 번째 건물입니다.','Ga Seoul là tòa nhà thứ hai.',true],['A는 택시를 탑니다.','A đi taxi.',false]]},
 c:{l:['A: 민수 씨, 월드컵경기장에 어떻게 가요?','B: 먼저 지하철을 타세요. 합정역에서 내려서 버스로 갈아타세요.','A: 버스는 몇 번이에요?','B: 7011번이에요. 세 번째 정류장에서 내리세요.','A: 정말 고마워요. 시간이 많이 걸리지요?','B: 아니요, 한 시간쯤 걸려요.'],
    q:[['Người A muốn đến đâu?',['sân Worldcup','cung Deoksu','công viên Olympic'],0],['Phải xuống tàu ở ga nào?',['Seoul','Hapjeong','Gangnam'],1],['Xuống xe buýt ở trạm nào?',['trạm thứ nhất','trạm thứ hai','trạm thứ ba'],2]]},
 d:{r:'Khi một âm tiết có patchim đứng trước âm tiết bắt đầu bằng ㅇ (không âm), patchim được nối sang làm phụ âm đầu của âm tiết sau (nối âm). Ví dụ 음악 đọc là [으막], 한국어 đọc là [한구거], 집에 đọc là [지베], 옷이 đọc là [오시].',
    w:['음악','한국어','집에','옷이','앞으로'],s:['집에서 쉬어요.','음악을 들어요.']}
},
7:{
 a:[['전화를 받을게요.',['📺 xem tivi','📞 sẽ nghe điện thoại','📖 đọc sách'],1],
    ['자기 전에 이를 닦아요.',['🍜 ăn mì','🚿 tắm','🪥 đánh răng trước khi ngủ'],2],
    ['비행기 표를 예약합니다.',['✈️ đặt vé máy bay','🚗 mua xe','🏨 trả phòng'],0],
    ['휴대 전화를 끕니다.',['🔊 mở loa','📱 tắt điện thoại','💡 bật đèn'],1],
    ['팩스를 보냅니다.',['📚 mượn sách','🍽️ đặt bàn','📠 gửi fax'],2]],
 b:{l:['A: 여보세요? 한국여행사입니다.','B: 안녕하세요. 서울 시티 투어를 예약하려고 전화했어요.','A: 몇 분이세요?','B: 두 명이에요. 내일 아침 아홉 시에 가고 싶어요.','A: 성함과 연락처를 말씀해 주세요.','B: 김유나입니다. 연락처는 010-1234-5678이에요.'],
    s:[['B는 투어를 예약하려고 전화했습니다.','B gọi để đặt tour.',true],['B는 세 명이 갑니다.','B đi ba người.',false],['투어는 내일 아침입니다.','Tour diễn ra vào sáng mai.',true],['B는 연락처를 말하지 않았습니다.','B không đọc số liên lạc.',false]]},
 c:{l:['A: 여보세요? 마이클 씨 계세요?','B: 지금 외출 중이에요. 메모를 남길까요?','A: 네, 부탁드립니다. 저는 유나예요.','A: 내일 회의가 열 시에 시작해요. 오기 전에 저에게 전화해 주세요.','B: 알겠어요. 꼭 전해 드릴게요.'],
    q:[['Người gọi muốn tìm ai?',['Yuna','giám đốc','Michael'],2],['Cuộc họp bắt đầu lúc mấy giờ?',['9 giờ','10 giờ','11 giờ'],1],['Người gọi nhờ nhắn điều gì?',['mang tài liệu','hủy cuộc họp','gọi cho cô ấy trước khi đến'],2]]},
 d:{r:'Khi ㄴ đứng cạnh ㄹ, ㄴ thường đổi thành ㄹ và đọc thành ㄹㄹ (âm lưỡi hóa). Ví dụ 연락 đọc là [열락], 신라 đọc là [실라], 설날 đọc là [설랄], 편리 đọc là [펼리].',
    w:['연락','신라','설날','편리','한라산'],s:['연락처를 알려 주세요.','설날에 고향에 갑니다.']}
},
8:{
 a:[['영화를 보고 울었어요.',['😂 cười lớn','😢 xem phim rồi khóc','😴 ngủ'],1],
    ['내일은 비가 오겠어요.',['☀️ ngày mai nắng','❄️ ngày mai tuyết','🌧️ ngày mai chắc mưa'],2],
    ['이 음식을 한번 먹어 보세요.',['🍜 thử ăn món này','🚫 đừng ăn','🍳 tự nấu'],0],
    ['무섭네요.',['😠 giận dữ','😨 sợ hãi','😍 yêu thích'],1],
    ['영화표가 매진이에요.',['🎟️ vé đã bán hết','🍿 ăn bắp rang','🎬 quay phim'],0]],
 b:{l:['A: 어제 그 영화를 봤어요?','B: 네, 영화관에서 봤어요. 연기도 좋고 내용이 슬프니까 많이 울었어요.','A: 저도 한번 봐야겠네요. 상영 시간이 몇 시예요?','B: 저녁 일곱 시예요. 인기가 많으니까 표를 예매하세요.','A: 네, 지금 예매하겠습니다.'],
    s:[['B는 영화관에서 영화를 봤습니다.','B đã xem phim ở rạp.',true],['B는 영화가 지루했습니다.','B thấy phim buồn tẻ.',false],['영화는 저녁 일곱 시에 시작합니다.','Phim bắt đầu lúc bảy giờ tối.',true],['A는 표를 예매하지 않을 겁니다.','A sẽ không đặt vé trước.',false]]},
 c:{l:['A: 민수 씨, 요즘 기분이 어때요?','B: 조금 외로워요. 애인과 이별했어요.','A: 정말 힘들겠네요. 주말에 같이 바다낚시를 해 보세요.','B: 좋은 생각이에요. 경치도 좋으니까 기분이 좋아지겠어요.','A: 네, 제가 준비할게요.'],
    q:[['Minsu cảm thấy thế nào?',['cô đơn','vui vẻ','giận dữ'],0],['Vì sao Minsu buồn?',['thi trượt','chia tay người yêu','mất việc'],1],['A đề nghị làm gì vào cuối tuần?',['xem phim','leo núi','câu cá ở biển'],2]]},
 d:{r:'Khi patchim ㄱ, ㄷ, ㅂ đứng trước ㄴ hoặc ㅁ, chúng biến thành âm mũi: ㄱ thành ㅇ, ㄷ thành ㄴ, ㅂ thành ㅁ (âm mũi hóa). Ví dụ 국물 đọc là [궁물], 한국말 đọc là [한궁말], 입니다 đọc là [임니다], 먹는 đọc là [멍는].',
    w:['국물','한국말','입니다','먹는','감사합니다'],s:['한국말을 배웁니다.','밥을 먹는 사람이 많아요.']}
},
9:{
 a:[['설날에 세배를 합니다.',['🏃 chạy bộ','🙇 lạy mừng năm mới','🛒 mua sắm'],1],
    ['추석에 보름달을 봅니다.',['🌕 ngắm trăng rằm','☀️ ngắm mặt trời','🌧️ ngắm mưa'],0],
    ['연을 날립니다.',['⚽ đá bóng','🎣 câu cá','🪁 thả diều'],2],
    ['휴일에 산이나 바다에 가고 싶어요.',['🏙️ thành phố','🏖️ biển hoặc núi','🏫 trường học'],1],
    ['세뱃돈을 받았어요.',['💴 nhận tiền mừng tuổi','🎁 nhận sách','🍎 nhận táo'],0]],
 b:{l:['A: 이번 추석에 뭐 할 거예요?','B: 고향에 내려가서 가족들과 차례를 지내려고 해요.','A: 차가 밀리니까 일찍 출발하세요.','B: 네. 송편이나 과일을 사 가려고 해요.','A: 좋겠네요. 즐거운 추석 보내세요.'],
    s:[['B는 고향에 내려갈 겁니다.','B sẽ về quê.',true],['B는 설날에 고향에 갑니다.','B về quê vào dịp Tết.',false],['차가 밀리니까 일찍 출발해야 합니다.','Vì kẹt xe nên phải xuất phát sớm.',true],['B는 아무것도 사 가지 않습니다.','B không mua gì mang theo.',false]]},
 c:{l:['A: 설날에 한국 사람들은 뭘 해요?','B: 아침에 세배를 하고 떡국을 먹어요. 어른들께 세뱃돈도 받아요.','A: 오후에는 뭘 해요?','B: 가족들과 윷놀이나 연날리기를 해요.','A: 저도 한국 가족과 설날을 보내면 좋겠어요.'],
    q:[['Buổi sáng ngày Tết người Hàn làm gì?',['lạy mừng năm mới và ăn súp tteok','đi núi','xem phim'],0],['Họ nhận gì từ người lớn?',['sách','tiền mừng tuổi','quần áo'],1],['Buổi chiều họ chơi gì?',['bóng đá','bơi lội','chơi yut hoặc thả diều'],2]]},
 d:{r:'Phụ âm ㅎ đứng giữa hai nguyên âm hoặc sau ㄴ, ㄹ, ㅁ, ㅇ thường yếu đi hoặc không đọc. Khi ㅎ gặp ㄱ, ㄷ, ㅈ thì tạo thành âm bật hơi tương ứng (ㅋ, ㅌ, ㅊ). Ví dụ 좋아요 đọc là [조아요], 괜찮아요 đọc là [괜차나요], 좋다 đọc là [조타], 많다 đọc là [만타], 어떻게 đọc là [어떠케].',
    w:['좋아요','괜찮아요','좋다','많다','어떻게'],s:['날씨가 좋아요.','사람이 많아요.']}
},
10:{
 a:[['빨간 모자를 썼어요.',['🧤 đeo găng tay','🧢 đội mũ đỏ','👟 đi giày'],1],
    ['하얀 신발을 신어요.',['🧥 mặc áo khoác','🧣 quàng khăn','👟 đi giày trắng'],2],
    ['날씨가 더워졌어요.',['🥵 trời nóng lên','🥶 trời lạnh đi','🌧️ trời mưa'],0],
    ['운동복을 입었어요.',['👔 mặc vest','👘 mặc hanbok','🏃 mặc đồ thể thao'],2],
    ['선풍기를 켰어요.',['🌀 bật quạt máy','🔥 nhóm lửa','📺 bật tivi'],0]],
 b:{l:['A: 민수 씨, 오늘 옷이 멋있네요.','B: 고마워요. 빨간 티셔츠와 까만 바지를 입었어요.','A: 그 가방도 예뻐요. 가죽이에요?','B: 네, 가죽 가방이에요. 주머니가 많으니까 편해요.','A: 저도 하나 사고 싶어요.'],
    s:[['B는 빨간 티셔츠를 입었습니다.','B mặc áo phông đỏ.',true],['B는 하얀 바지를 입었습니다.','B mặc quần trắng.',false],['B의 가방은 가죽입니다.','Túi của B làm bằng da.',true],['A는 가방을 사고 싶지 않습니다.','A không muốn mua túi.',false]]},
 c:{l:['A: 유나 씨, 요즘 얼굴이 좋아졌어요.','B: 다이어트를 하고 운동을 열심히 했기 때문에 건강해졌어요.','A: 어떤 운동을 해요?','B: 매일 아침 한 시간 동안 걸어요. 그래서 기분도 좋아졌어요.','A: 저도 운동복을 사서 같이 해야겠어요.'],
    q:[['Vì sao Yuna trông khỏe hơn?',['ăn kiêng và tập luyện chăm chỉ','đi du lịch','ngủ nhiều'],0],['Yuna đi bộ bao lâu mỗi sáng?',['30 phút','1 giờ','2 giờ'],1],['A định làm gì?',['nghỉ việc','mua thuốc','mua đồ thể thao rồi tập cùng'],2]]},
 d:{r:'Khi từ đứng trước kết thúc bằng phụ âm, còn từ đứng sau bắt đầu bằng 이, 야, 여, 요, 유 thì thường thêm âm ㄴ vào đầu từ sau (thêm ㄴ), và có thể kéo theo biến âm khác. Ví dụ 꽃잎 đọc là [꼰닙], 한국 요리 đọc là [한궁뇨리], 무슨 일 đọc là [무슨닐], 색연필 đọc là [생년필].',
    w:['꽃잎','한국 요리','무슨 일','집안일','색연필'],s:['무슨 일이에요?','한국 요리를 좋아해요.']}
},
11:{
 a:[['제주도에 가 본 적이 있어요.',['🏔️ đang leo núi','🏝️ đã từng đến đảo','🏙️ ở thành phố'],1],
    ['지금 사진을 찍고 있어요.',['🎥 đang quay phim','🎨 đang vẽ','📸 đang chụp ảnh'],2],
    ['한옥에서 잤어요.',['🏯 ngủ ở nhà hanok','🏨 ngủ ở khách sạn','⛺ cắm trại'],0],
    ['배를 타고 있어요.',['🚗 đang lái xe','🚢 đang đi tàu thủy','🚉 đang đợi tàu'],1],
    ['일출을 봤어요.',['🌅 ngắm mặt trời mọc','🌃 ngắm đêm','🌈 ngắm cầu vồng'],0]],
 b:{l:['A: 이번 휴가에 어디에 갈 거예요?','B: 제주도에 가려고 해요. 가 본 적이 있어요?','A: 네, 작년에 가 봤어요. 한라산에 올라가거나 바닷가에서 쉬세요.','B: 일출도 볼 수 있어요?','A: 네, 아침 일찍 가면 볼 수 있어요.'],
    s:[['B는 제주도에 갈 겁니다.','B sẽ đi đảo Jeju.',true],['A는 제주도에 가 본 적이 없습니다.','A chưa từng đến Jeju.',false],['A는 산에 올라가거나 바닷가에서 쉬라고 합니다.','A khuyên leo núi hoặc nghỉ ngơi ở bãi biển.',true],['일출은 볼 수 없습니다.','Không thể ngắm mặt trời mọc.',false]]},
 c:{l:['A: 지금 어디예요?','B: 유람선을 타고 있어요. 경치가 정말 아름다워요.','A: 부럽네요. 오늘 일정이 어떻게 돼요?','B: 오전에는 배를 타고 오후에는 한옥 마을에 가요. 저녁에는 쇼를 볼 거예요.','A: 사진을 많이 찍어 오세요.'],
    q:[['Người B hiện đang làm gì?',['đi du thuyền','ăn cơm','ngắm hanok'],0],['Buổi chiều B đi đâu?',['bãi biển','làng hanok','quảng trường'],1],['Buổi tối B sẽ làm gì?',['đi ngủ sớm','mua sắm','xem buổi trình diễn'],2]]},
 d:{r:'Các patchim ㅅ, ㅆ, ㅈ, ㅊ, ㅌ, ㅎ khi đứng cuối từ hoặc trước một phụ âm đều đọc là [ㄷ]. Ví dụ 옷 đọc là [옫], 낮 đọc là [낟], 꽃 đọc là [꼳], 밭 đọc là [받], 있다 đọc là [읻따].',
    w:['옷','낮','꽃','밭','있다'],s:['꽃도 좋아요.','옷 가게에 가요.']}
},
12:{
 a:[['도서관에서 떠들면 안 됩니다.',['🎤 hát to','🤫 không được ồn ào','📞 gọi điện'],1],
    ['음악을 들으면서 걷습니다.',['🎧 vừa nghe nhạc vừa đi bộ','🏊 bơi','🍜 ăn mì'],0],
    ['여기에서 사진을 찍으면 안 됩니다.',['🍔 cấm ăn','🚗 cấm đỗ xe','📸 cấm chụp ảnh'],2],
    ['책을 반납합니다.',['📚 trả sách','🛒 mua sách','✏️ viết sách'],0],
    ['환자가 병실에 있습니다.',['🍽️ ở nhà hàng','🛏️ bệnh nhân ở phòng bệnh','🏫 ở trường'],1]],
 b:{l:['A: 실례합니다. 여기서 음식을 먹어도 돼요?','B: 아니요, 도서관에서는 음식을 먹으면 안 돼요.','A: 그럼 물은 마셔도 돼요?','B: 물은 괜찮아요. 하지만 큰 소리로 이야기하면 안 돼요.','A: 알겠습니다. 죄송합니다.'],
    s:[['도서관에서 음식을 먹을 수 있습니다.','Có thể ăn đồ ăn trong thư viện.',false],['물은 마셔도 됩니다.','Được uống nước.',true],['큰 소리로 이야기해도 됩니다.','Được nói chuyện to tiếng.',false],['A는 사과했습니다.','A đã xin lỗi.',true]]},
 c:{l:['A: 병원에 처음 오셨어요?','B: 네, 친구가 입원했어요. 병실에 가려고 해요.','A: 지금은 면회 시간이 아니에요. 오후 두 시부터예요.','B: 그럼 기다려도 돼요?','A: 네, 로비에서 기다리세요. 하지만 큰 소리로 통화하면 안 돼요.'],
    q:[['B đến bệnh viện để làm gì?',['khám bệnh','thăm bạn nhập viện','lấy thuốc'],1],['Giờ thăm bệnh bắt đầu lúc nào?',['1 giờ chiều','2 giờ chiều','3 giờ chiều'],1],['Ở sảnh không được làm gì?',['ngồi chờ','đọc báo','nói điện thoại to'],2]]},
 d:{r:'Phụ âm ㄹ đứng giữa hai nguyên âm đọc nhẹ, gần như âm [r] (một cái búng lưỡi); ㄹ đứng cuối âm tiết đọc là [l] với đầu lưỡi chạm vòm trên. Ví dụ 라디오, 마루 (ㄹ nhẹ) và 달, 물, 서울 (ㄹ cuối).',
    w:['라디오','마루','달','물','서울'],s:['물을 마셔요.','서울에 살아요.']}
},
13:{
 a:[['내일은 비가 올 것 같아요.',['☀️ ngày mai nắng','🌧️ có lẽ ngày mai mưa','❄️ ngày mai tuyết'],1],
    ['커피를 다섯 잔이나 마셨어요.',['🍵 một tách trà','🥛 uống sữa','☕ uống tới năm tách cà phê'],2],
    ['약을 먹고 감기가 나았어요.',['😊 cảm đã đỡ','🤒 cảm nặng hơn','🏥 nhập viện'],0],
    ['해수욕장에 갔어요.',['🏔️ leo núi','🏖️ đi bãi tắm biển','🏙️ vào thành phố'],1],
    ['도자기를 굽습니다.',['🏺 nung đồ gốm','🍞 nướng bánh','🔨 đóng đinh'],0]],
 b:{l:['A: 이 도시는 처음이에요?','B: 네, 처음이에요. 생각보다 사람이 많네요.','A: 주말이니까 사람이 많을 것 같아요.','B: 오늘 저녁에 불꽃 축제가 있어요?','A: 네, 일곱 시에 시작해요. 사람들이 많이 올 것 같아요.'],
    s:[['B는 이 도시에 처음 왔습니다.','B lần đầu đến thành phố này.',true],['오늘은 평일입니다.','Hôm nay là ngày thường.',false],['불꽃 축제는 일곱 시에 시작합니다.','Lễ hội pháo hoa bắt đầu lúc bảy giờ.',true],['사람이 적을 것 같습니다.','Có lẽ sẽ ít người.',false]]},
 c:{l:['A: 이곳은 도자기로 유명한 도시예요.','B: 가마에서 도자기를 굽는 모습을 볼 수 있어요?','A: 네, 체험도 할 수 있어요. 진흙으로 직접 만들어 볼 수 있어요.','B: 재미있을 것 같아요. 물가는 비싼 편이에요?','A: 서울보다 싼 것 같아요.'],
    q:[['Thành phố này nổi tiếng về gì?',['đồ gốm','cảng biển','công nghệ'],0],['Du khách có thể trải nghiệm gì?',['lái xe','tự làm đồ gốm bằng đất sét','lặn biển'],1],['Vật giá ở đây so với Seoul thế nào?',['đắt hơn','bằng nhau','rẻ hơn'],2]]},
 d:{r:'Khi patchim ㄷ hoặc ㅌ gặp 이 hoặc 히 ở âm tiết sau thì biến thành ㅈ hoặc ㅊ (âm vòm hóa). Ví dụ 같이 đọc là [가치], 굳이 đọc là [구지], 해돋이 đọc là [해도지], 닫히다 đọc là [다치다].',
    w:['같이','굳이','해돋이','닫히다','붙이다'],s:['친구와 같이 가요.','문이 닫히면 안 돼요.']}
},
14:{
 a:[['졸업한 후에 취직할 거예요.',['🎂 sinh nhật','🎓 tốt nghiệp rồi xin việc','🛫 đi du lịch'],1],
    ['운동장에서 응원합니다.',['🏟️ cổ vũ ở sân vận động','🏫 học trong lớp','🏥 khám bệnh'],0],
    ['머리를 잘랐어요.',['👗 mua váy','🍰 làm bánh','✂️ cắt tóc'],2],
    ['상을 받았습니다.',['📉 mất tiền','🏆 nhận giải thưởng','🎬 xem phim'],1],
    ['내일 친구를 만나기로 했어요.',['🤝 hẹn gặp bạn','🛌 ngủ cả ngày','📝 đi thi'],0]],
 b:{l:['A: 졸업한 지 얼마나 됐어요?','B: 벌써 삼 년이 됐어요.','A: 지금은 무슨 일을 해요?','B: 회사에서 일해요. 내년에 대학원에 가기로 했어요.','A: 정말요? 열심히 하세요.'],
    s:[['B는 졸업한 지 삼 년이 됐습니다.','B đã tốt nghiệp được ba năm.',true],['B는 지금 학교에 다닙니다.','B hiện đang đi học.',false],['B는 내년에 대학원에 가기로 했습니다.','B quyết định năm sau học cao học.',true],['A는 B의 계획에 반대합니다.','A phản đối kế hoạch của B.',false]]},
 c:{l:['A: 방학 동안 뭐 할 거예요?','B: 봉사 활동을 하기로 했어요. 그 후에 한국으로 여행을 갈 거예요.','A: 한국어를 배운 지 얼마나 됐어요?','B: 일 년쯤 됐어요. 한국에 다녀온 후에 시험을 보려고 해요.','A: 좋은 계획이네요.'],
    q:[['B quyết định làm gì trong kỳ nghỉ?',['hoạt động tình nguyện','đi làm thêm','nghỉ ngơi ở nhà'],0],['B học tiếng Hàn được bao lâu?',['nửa năm','khoảng một năm','ba năm'],1],['B định thi khi nào?',['sau khi từ Hàn Quốc về','trước khi đi Hàn Quốc','không thi'],0]]},
 d:{r:'Trong tiếng Hàn hiện đại, ㅐ và ㅔ gần như được đọc giống nhau, nên khi nghe cần dựa vào ngữ cảnh để phân biệt, ví dụ 개 (con chó) và 게 (con cua) hoặc 내 (của tôi) và 네 (vâng).',
    w:['개','게','내일','네','세계'],s:['내일 만나요.','네, 좋아요.']}
},
15:{
 a:[['선배에게서 전화가 왔어요.',['📞 có điện thoại từ tiền bối','📧 gửi thư','🚪 gõ cửa'],0],
    ['부엌에서 요리를 해요.',['🛋️ nghỉ ở phòng khách','🛁 tắm','🍳 nấu ăn ở bếp'],2],
    ['소포를 받았어요.',['📦 nhận bưu kiện','💸 gửi tiền','📖 đọc sách'],0],
    ['이사를 했어요.',['🎒 đi học','🚚 chuyển nhà','🛒 đi chợ'],1],
    ['식탁에 그릇이 있어요.',['🍽️ bát đĩa trên bàn ăn','🛏️ gối trên giường','👕 áo trong tủ'],0]],
 b:{l:['A: 새 집은 어때요?','B: 조용하고 깨끗한데 좀 멀어요.','A: 월세는 얼마예요?','B: 오십만 원인데 관리비가 포함돼 있어요.','A: 그럼 괜찮네요. 주인에게 직접 문의해 보세요.'],
    s:[['새 집은 조용하고 깨끗합니다.','Nhà mới yên tĩnh và sạch sẽ.',true],['집이 회사에서 가깝습니다.','Nhà gần công ty.',false],['관리비가 월세에 포함돼 있습니다.','Phí quản lý đã bao gồm trong tiền thuê.',true],['A는 선배에게 물어보라고 합니다.','A bảo hỏi tiền bối.',false]]},
 c:{l:['A: 요즘 이사할 집을 찾고 있는데 잘 모르겠어요.','B: 인터넷에서 찾아봤어요? 선배에게서 들었는데 학교 근처가 싸대요.','A: 시끄러운 곳은 싫어요.','B: 그럼 이 동네는 어때요? 조용하고 지하철역도 가까워요.','A: 고마워요. 주인에게 전화해 볼게요.'],
    q:[['A đang tìm gì?',['nhà để chuyển đến','việc làm','xe hơi'],0],['A không thích nơi như thế nào?',['xa trường','ồn ào','đắt đỏ'],1],['A sẽ làm gì tiếp theo?',['gọi cho chủ nhà','đến trường','đi ngủ'],0]]},
 d:{r:'Trong cách nói tự nhiên, 의 làm trợ từ sở hữu thường đọc là [에], ví dụ 나의 책 đọc là [나에 책]. Còn 의 ở đầu từ đọc là [의], ở giữa từ hoặc sau phụ âm thường đọc là [이].',
    w:['나의','친구의','의사','회의','희망'],s:['친구의 책이에요.','의사를 만났어요.']}
}
};
window.KO_LV=window.KO_LV||{};
window.KO_LV[2]={lessons,nghe};
})();
