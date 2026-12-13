(function(){
const V=s=>s.trim().split('\n').map(l=>l.split('|'));
const lessons=[
{n:1,ko:'가족제도',vi:'Chế độ gia đình',p:17,
 goal:{skill:'Nói về sự thay đổi của cơ cấu gia đình ở hiện tại và quá khứ. Hình thái và vai trò của gia đình Hàn Quốc trong sự biến đổi của xã hội',vocab:'Từ vựng liên quan đến chế độ gia đình, từ xưng hô, từ chỉ vai vế và các vấn đề gia đình',gram:'-(으)ㄴ 나머지, -기 짝이 없다, -았/었더라면, 더러/보고',culture:'가족 갈등의 새로운 풍속도 (Bức tranh mới về mâu thuẫn gia đình)'},
 vocab:V(`가부장적|tính gia trưởng
감면|giảm
개선하다|cải thiện
거듭나다|cải cách
건전하다|khỏe mạnh, lành mạnh
결항되다|bị hủy bỏ
고부 갈등|mâu thuẫn mẹ chồng - nàng dâu
기피하다|né tránh
난감하다|nan giải
다각도|đa góc độ, nhiều chiều
단발성|dứt điểm, chỉ làm việc gì đó 1 lần
당위성|tính thích đáng
대두되다|được đặt lên hàng đầu
대변되다|được đại diện, được thay mặt cho
뒷바라지|sự hậu thuẫn
드물다|hiếm hoi
면제|sự miễn (thuế, nghĩa vụ...)
미미하다|tầm thường, nhẹ
배려|sự tôn trọng
붕괴되다|bị tan vỡ, bị sụp đổ
선뜻|nhanh chóng, dễ dàng
선입견|thành kiến, định kiến
소외되다|bị xa lánh, bị cô lập
소재지|vị trí
씁쓸하다|chua chát
신조어|từ mới được tạo ra
안중에 없다|không tâm, không để mắt tới
안쓰럽다|thương hại, ái ngại, ngại
안타깝다|thương xót, tiếc
애로 사항|những khó khăn, những ngặt nghèo
애처롭다|buồn thương, xót xa
야기하다|gây nên, tạo nên
양극화|sự phân cực (dần dần trở nên khác và xa nhau)
어색하다|lạ lẫm, ngượng ngùng, không thoải mái, gượng gạo
왕래하다|lui tới
외면 받다|bị lờ đi, bị làm ngơ
장년층|lớp trẻ
장서 갈등|mâu thuẫn mẹ vợ - con rể
저변|nền, cơ sở, căn cứ
전환|sự thay đổi
절실하다|hết sức, đầy đủ
정비하다|thành lập, tổ chức
집착하다|ám ảnh, bận tâm
진작|sớm hơn một chút
편견|thành kiến, định kiến
편부/편모|bố độc thân / mẹ độc thân (gia đình chỉ có bố hoặc mẹ)
핏줄|huyết thống, dòng máu
한심하다|thương tâm, khốn khổ`),
 gram:[
 {t:'-(으)ㄴ 나머지',m:'vì quá… nên…',d:'Gắn sau tính từ và động từ, có nghĩa tương đương "kết quả của việc quá… nên, do quá… nên…", dùng để biểu thị kết quả được tạo ra do thực hiện một hành động nào đó hoặc bởi sự tiến triển của một trạng thái nào đó. Chủ yếu được dùng trong trường hợp thể hiện hành động hoặc trạng thái trở nên thái quá dẫn đến kết quả tiêu cực. Khác với -(으)ㄴ 결과 dùng cho cả kết quả tích cực lẫn tiêu cực.',
  ex:[['자녀 양육의 문제로 출산을 기피한 나머지 출산율이 급격히 떨어졌다.','Vì né tránh sinh con do vấn đề nuôi dạy nên tỉ lệ sinh giảm mạnh.'],['핵가족화가 급속히 이루어진 나머지 가족에 대한 가치관이 붕괴되었다.','Gia đình hạt nhân hóa quá nhanh nên giá trị quan về gia đình sụp đổ.'],['그 영화배우는 상을 받고 너무 기쁜 나머지 사람들 앞에서 울음을 터뜨렸다.','Nam diễn viên nhận giải vui quá nên bật khóc trước mọi người.']]},
 {t:'-기 짝이 없다',m:'… hết chỗ nói, vô cùng…',d:'Gắn vào sau tính từ, có nghĩa tương đương "thật là, không còn gì… hơn, quá ư là…", dùng để nhấn mạnh mức độ trầm trọng không gì so sánh được.',
  ex:[['저출산·고령화 문제에 대한 정부의 정책은 실망스럽기 짝이 없다.','Chính sách của chính phủ về vấn đề sinh ít và già hóa thật thất vọng hết chỗ nói.'],['어제 TV에 독거노인의 생활이 나왔는데 정말 애처롭기 짝이 없더라.','Hôm qua TV chiếu cuộc sống người già sống một mình, thật xót xa vô cùng.'],['어린 나이니까 부모의 사랑도 받으면 좋을 텐데 안쓰럽기 짝이 없어요.','Nhỏ vậy lẽ ra phải được cha mẹ yêu thương, thật tội nghiệp vô cùng.']]},
 {t:'-았/었더라면',m:'giá mà đã…, nếu như đã…',d:'Gắn vào sau động từ hay tính từ, có nghĩa tương đương "giá mà, giá như mà", dùng để đưa ra giả định ngược lại với sự thực đã xảy ra trong quá khứ nhằm thể hiện sự hối tiếc hoặc tiếc nuối.',
  ex:[['부모님께서 계속 살아계셨더라면 자주 찾아뵙고 효도했을 겁니다.','Nếu cha mẹ còn sống tôi đã thường xuyên thăm và báo hiếu.'],['대가족 제도가 좀 더 유지되었더라면 가정불화가 심해지지는 않았을 텐데.','Giá mà chế độ đại gia đình còn được giữ thì mâu thuẫn gia đình đã không nặng đến vậy.'],['정부가 출산 장려 정책을 빨리 마련했더라면 저출산 문제가 발생하지는 않았을 거야.','Nếu chính phủ sớm có chính sách khuyến khích sinh con thì đã không có vấn đề sinh ít.']]},
 {t:'더러/보고',m:'(nói) với…',d:'Gắn vào sau danh từ chỉ đối tượng hướng đến của động từ, có nghĩa tương đương "với" hoặc có khi không có từ ứng với tiếng Việt. Chỉ dùng với động từ tác động đến đối tượng biểu hiện nghĩa liên quan đến hành động nói và có thể thay thế bằng 에게/한테. Sau 더러/보고 thường là hình thức gián tiếp.',
  ex:[['시부모님이 나보고 빨리 아기를 가지라고 하셔서 스트레스를 많이 받고 있어.','Bố mẹ chồng bảo tôi sớm có con nên tôi rất căng thẳng.'],['사촌 동생보고 이번 주말에 같이 외할머니 댁에 가자고 해야겠다.','Tôi phải rủ em họ cuối tuần này cùng về nhà bà ngoại.'],['맞벌이를 하게 돼서 장모님더러 아기를 봐 달라고 할 수밖에 없었다.','Vì cả hai vợ chồng đều đi làm nên tôi đành nhờ mẹ vợ trông con.']]}]},
{n:2,ko:'과학과 미래',vi:'Khoa học và tương lai',p:35,
 goal:{skill:'Thảo luận theo hình thức chia nhóm tán thành và phản đối về việc điều chỉnh sự phát triển của khoa học công nghệ. Thử nói về những ảnh hưởng của khoa học hiện đại đối với đời sống con người và đời sống trong tương lai',vocab:'Từ vựng liên quan đến lĩnh vực khoa học, khoa học đời sống, phát minh, hóa học',gram:'-고자, -(ㄴ/는)다기에, 마저, -(으)ㄴ 탓',culture:'한국의 과학 유산 (Di sản khoa học của Hàn Quốc)'},
 vocab:V(`(빛이) 닿다|dừng, rọi (ánh sáng)
간직하다|giữ kỹ
고작이다|chỉ là, chỉ có
괄목할 만하다|đáng chú ý
금발|tóc vàng
금이 가다|bị rạn, bị nứt, bị vỡ
기발하다|độc đáo
깔끔하게|gọn gàng, ngăn nắp
노벨물리학상|giải thưởng Nobel vật lý
도입하다|dẫn nhập
동력 비행|máy bay động lực
뒤덮다|bao trùm, bao phủ
땔감|chất đốt
명암|sáng và tối, hạnh phúc và bất hạnh
무기|vũ khí
미생물|vi sinh vật
방사선|tia phóng xạ
빨아들이다|thấm thấu, hấp thụ
살상하다|sát thương
소음|tiếng ồn
쇳덩이|khối kim loại
수압|thủy lực, thủy áp
신종|chủng loại mới
열기구 비행|khinh khí cầu
요긴하다|cần thiết, quan trọng
원자폭탄|bom nguyên tử
인공수정|thụ tinh nhân tạo
자가 수리|tự sửa chữa tại nhà
진공청소기|máy hút bụi chân không
체세포|tế bào soma, tế bào thể
촉망받다|được kỳ vọng
취학 전|trước khi đi học (chưa đến tuổi đi học)
친근하다|thân cận, thân thiết
탄원서|đơn kiến nghị
태양열 조리기|thiết bị nấu ăn sử dụng năng lượng mặt trời
폐질환|bệnh phổi
포유류|động vật hữu nhũ, động vật có vú
표면|bề mặt
표정을 짓다|tạo ra một vẻ mặt, nhăn mặt
한결|cao hơn 1 bậc (so với trước đây)
항생제|thuốc kháng sinh
해저|đáy biển
행성|hành tinh
호전되다|được tiến triển
후퇴하다|quay về vị trí cũ (ban đầu), tụt lùi, thoái triển
흠집이 생기다|có vết nứt, khe hở`),
 gram:[
 {t:'-고자',m:'để, nhằm mục đích…',d:'Gắn sau động từ hoặc danh từ, có nghĩa tương đương với tiếng Việt là "để/nhằm mục đích…", dùng để thể hiện mục đích của một hành động, ý đồ hoặc hy vọng của người nói. Cấu trúc này chủ yếu được dùng trong văn viết hoặc lời nói mang tính nghi thức như diễn văn, phỏng vấn, báo cáo. Chỉ dùng khi vế trước và vế sau có cùng chủ ngữ.',
  ex:[['인간 생활에 다양한 혜택을 주고자 끊임없이 연구하고 있습니다.','Chúng tôi không ngừng nghiên cứu để mang lại nhiều lợi ích cho đời sống con người.'],['오늘 저는 첨단 과학의 영향에 대해 발표하고자 이 자리에 섰습니다.','Hôm nay tôi đứng đây nhằm thuyết trình về ảnh hưởng của khoa học tiên tiến.'],['실업률을 낮추고자 일자리를 계속 창출할 계획입니다.','Chúng tôi dự định liên tục tạo việc làm nhằm giảm tỉ lệ thất nghiệp.']]},
 {t:'-(ㄴ/는)다기에',m:'vì nghe nói… nên…',d:'Gắn vào sau động từ, có nghĩa tương đương trong tiếng Việt là "vì nghe nói là… nên…", là dạng viết rút gọn của -(ㄴ/는)다고 하기에, dùng khi muốn thể hiện rằng một sự việc nghe được từ 1 người khác, là căn cứ của sự phán đoán hay nguyên nhân của hành vi của câu sau. Tùy vào lời nói ở vế trước mà dùng -ㄴ다기에, -라기에, -다기에, hoặc -자기에.',
  ex:[['친구가 요즘 너무 바쁘다기에 약속을 다음으로 미뤘다.','Nghe bạn nói dạo này bận quá nên tôi hẹn lại lần sau.'],['위대한 발명가가 되려면 고정관념을 깨야 한다기에 그렇게 하려고 노력하고 있어요.','Nghe nói muốn thành nhà phát minh vĩ đại phải phá định kiến nên tôi đang cố làm vậy.'],['친구들이 벌써 다 밥을 먹었다기에 그냥 혼자 먹으러 왔어요.','Nghe nói bạn bè đã ăn rồi nên tôi đến ăn một mình.']]},
 {t:'마저',m:'ngay cả, thậm chí cả…',d:'Gắn vào sau danh từ, có nghĩa tương đương trong tiếng Việt là "kể cả, ngay cả, thậm chí…", dùng để thể hiện sự cộng thêm nội dung khác ngoài nội dung của danh từ trước đó. Cấu trúc này cũng được dùng khi muốn nói về một việc còn lại sau cùng. 마저 chỉ dùng trong các trường hợp tiêu cực.',
  ex:[['동물 복제에 이어 인간 복제마저 행해진다면 인류 사회는 큰 혼란에 빠질 것이다.','Sau nhân bản động vật mà đến nhân bản người cũng được làm thì xã hội loài người sẽ hỗn loạn lớn.'],['자유무역이 확대됨에 따라 농업마저 위협받는 상황이 되어 농민들의 반발이 크다.','Mậu dịch tự do mở rộng đến cả nông nghiệp cũng bị đe dọa nên nông dân phản đối lớn.'],['큰딸은 결혼했고 둘째는 유학 갔고 막내마저 군대에 가 버려서 참 허전해요.','Con gái cả lấy chồng, con thứ du học, đến cả út cũng nhập ngũ nên thấy trống trải.']]},
 {t:'-(으)ㄴ 탓',m:'do, tại…',d:'Gắn sau động từ hoặc tính từ, có nghĩa tương đương trong tiếng Việt là "do, tại…", dùng khi thể hiện một nguyên nhân hay nguồn gốc dẫn đến một hiện tượng mang tính phủ định. Cấu trúc này thường được dùng dưới dạng -(으)ㄴ 탓에, -(으)ㄴ 탓으로, -(으)ㄴ 탓이다. Dùng sau danh từ chỉ cần thêm 탓.',
  ex:[['과학이 발달해도 윤리 의식이 부족한 탓에 부작용이 생긴다.','Dù khoa học phát triển, do thiếu ý thức đạo đức nên sinh ra tác dụng phụ.'],['맛있는 음식만 보면 무조건 많이 먹는 탓에 살이 자꾸 찐다.','Cứ thấy đồ ngon là ăn nhiều nên tôi cứ tăng cân.'],['로봇이 사람들의 일을 대신하는 탓에 일자리가 점점 줄고 있다.','Do robot làm thay công việc của con người nên việc làm giảm dần.']]}]},
{n:3,ko:'한국어와 사회',vi:'Tiếng Hàn và xã hội',p:53,
 goal:{skill:'Nói về những khó khăn trong việc học tiếng Hàn, thảo luận về việc tán thành hay phản đối việc sử dụng từ ngoại lai. Đặc trưng của tiếng Hàn và những thay đổi của nó cùng với sự biến đổi của xã hội Hàn Quốc',vocab:'Từ liên quan đến từ vựng, phát âm, ngữ pháp và các biểu hiện liên quan đến lời nói',gram:'-(으)ㄹ 겸, -고말고요, -(ㄴ/는)다고, -더라도',culture:'세종대왕과 훈민정음 (Vua Sejong và Huấn dân chính âm)'},
 vocab:V(`가량|khoảng
개최하다|khai mạc, mở, tổ chức
개통하다|khai thông
겨루다|ganh đua, tranh tài
경어법|phép kính ngữ
공유하다|cộng hữu, cùng sử dụng, dùng chung
급속도|tốc độ nhanh chóng
난처하다|bối rối, lúng túng, khó xử
널리|rộng khắp
독점|độc chiếm, độc quyền
떠오르다|hiện lên
문물|văn vật
문장 성분|thành phần câu
반론|sự phản luận, phản bác
발음 기관|cơ quan phát âm
번갈아|luân phiên, xen kẽ, so le, cách một
변천|biến thiên, thay đổi
본뜨다|bắt chước, mô phỏng, học theo
본의 아니게|vô tình, không cố ý
빛을 발하다|tỏa sáng, phát sáng
상징|biểu tượng, vật tượng trưng
생성|hình thành, tạo ra, sinh trưởng
선두주자|thủ lĩnh, người cầm đầu
속뜻|ý nghĩ trong lòng, thâm ý
쌍방향 개념|khái niệm hai chiều
언짢다|khó chịu, không tốt, không ổn
예능|năng lực nghệ thuật, nghệ năng
예컨대|ví dụ
음절|âm tiết
의성어|từ tượng thanh
의태어|từ tượng hình
임금|vua, hoàng thượng
입력하다|nhập vào
자리를 마련하다|chuẩn bị chỗ, sắp chỗ
자만하다|tự mãn
제자 원리|nguyên lý sáng tạo chữ
제출하다|đưa ra, đề xuất
조합하다|tổ hợp, kết hợp
좌절하다|lung lay, nghiêng ngả
창제하다|sáng chế
채널|kênh
친목을 다지다|củng cố tình thân
큰코다치다|bị trả giá, chịu hậu quả
통틀어|gộp tất cả lại, cả thảy
편찬|biên soạn
표기하다|ghi lại, phiên âm, sao lại, chép lại
표음문자|chữ biểu âm
획|nét
IT 기기|thiết bị IT`),
 gram:[
 {t:'-(으)ㄹ 겸',m:'kiêm, đồng thời…',d:'Gắn sau động từ, có nghĩa tương đương với tiếng Việt là "kiêm, đồng thời", dùng để biểu hiện hai hành vi, động tác được thực hiện cùng nhau. 겸 cũng có thể dùng để kết hợp hai danh từ chỉ chức năng, thường là hai chức năng của một sự vật hoặc một người.',
  ex:[['요즘은 한국어 실력도 기를 겸 시험 문제 유형도 익힐 겸해서 TOPIK 문제집을 풀고 있어요.','Dạo này tôi làm đề TOPIK vừa để nâng trình tiếng Hàn vừa để làm quen dạng đề.'],['어제는 옷도 살 겸 한국 사람들의 생활도 구경할 겸 동대문시장에 다녀왔어요.','Hôm qua tôi đến chợ Dongdaemun vừa mua áo vừa xem đời sống người Hàn.'],['이 사람은 감독 겸 영화배우입니다.','Người này vừa là đạo diễn vừa là diễn viên.']]},
 {t:'-고말고요',m:'đương nhiên rồi, chứ sao',d:'Gắn sau động từ, có nghĩa tương đương với tiếng Việt là "chắc chắn là… rồi, …chứ", dùng để biểu hiện ý chí mạnh mẽ của bản thân về một việc gì đó hoặc đồng tình mạnh mẽ với lời nói, ý kiến của đối phương. Thường được dùng kèm với các phó từ nhấn mạnh như 그럼, 물론.',
  ex:[['한국어의 높임말을 배우기가 어렵지요? 그럼요, 어렵고말고요.','Học kính ngữ tiếng Hàn khó nhỉ? Dĩ nhiên khó chứ.'],['이번 장학금은 디엠 씨에게 주려고 하는데 괜찮을까요? 물론이지요. 괜찮고말고요.','Học bổng lần này tôi định trao cho Diệm được không? Dĩ nhiên rồi, được chứ.'],['열심히 하면 틀림없이 좋은 학교에 진학할 수 있겠지요? 그럼요, 그렇고말고요.','Chăm chỉ thì chắc chắn vào được trường tốt nhỉ? Đương nhiên rồi.']]},
 {t:'-(ㄴ/는)다고',m:'cứ lấy lý do là… mà…',d:'Gắn sau động từ, tính từ, danh từ, có nghĩa tương đương "cứ lấy lý do là…, chỉ vì lý do…", dùng để biểu hiện lý do, nguyên nhân của hành động hoặc tình huống nào đó (theo dạng câu gián tiếp). Cấu trúc này thường được dùng để biểu hiện nghĩa không nên lấy hành động hoặc tình huống ở vế trước làm lý do để thực hiện hành động ở vế sau. Thường dùng nhiều trong tục ngữ hoặc quán ngữ.',
  ex:[['어렵다고 자꾸 얘기를 안 해 버릇하면 결국에는 끝까지 한국말을 잘할 수 없을 거예요.','Cứ lấy cớ khó rồi không nói thì cuối cùng không thể giỏi tiếng Hàn.'],['다른 사람보다 조금 더 능력이 있다고 잘난 척 하는 것은 옳은 행동이 아니에요.','Chỉ vì giỏi hơn người khác một chút mà làm ra vẻ tài giỏi là không đúng.'],['한국어 실력이 좀 늘었다고 단어와 문법 공부를 게을리 하면 안 됩니다.','Không được vì tiếng Hàn tiến bộ chút mà lơ là học từ và ngữ pháp.']]},
 {t:'-더라도',m:'dù, dù rằng…',d:'Gắn sau động từ, tính từ, danh từ, có nghĩa tương đương với tiếng Việt là "dù, dù rằng…", dùng để biểu hiện ý nhượng bộ hoặc giả định và được sử dụng khi biểu hiện rằng mặc dù có công nhận sự thật ở vế trước nhưng hành động được yêu cầu ở vế sau hoàn toàn không liên quan đến vế trước.',
  ex:[['이번 일에 실패하더라도 좌절하지 말고 용기를 내서 다시 도전해 보세요.','Dù lần này thất bại cũng đừng nản, hãy lấy dũng khí thử lại.'],['시험에 모르는 것이 나오더라도 당황해 하지 말고 침착하게 풀어 나가세요.','Dù gặp câu không biết cũng đừng hoảng, cứ bình tĩnh làm tiếp.'],['다소 기분 나쁜 일이 있더라도 손님들 앞에서는 항상 미소를 잃지 말아야 합니다.','Dù có chuyện khó chịu cũng phải luôn giữ nụ cười trước khách.']]}]},
{n:4,ko:'한국문학',vi:'Văn học Hàn Quốc',p:71,
 goal:{skill:'Phát biểu về thơ, phát biểu về tiểu thuyết của Hàn Quốc. Tìm hiểu về tác phẩm văn học của Hàn Quốc và thử nói về một số tác giả và tác phẩm tiêu biểu',vocab:'Từ vựng liên quan đến thể loại văn học, tác phẩm văn học, tiểu thuyết và những từ vựng liên quan khác',gram:'-고서, -고요, -던가요?, (이)나 (이)나 할 것 없이',culture:'한국의 대표 시인 김소월 (Kim Sowol, nhà thơ tiêu biểu của Hàn Quốc)'},
 vocab:V(`각광을 받다|được chú ý đến
간결하다|ngắn gọn, súc tích
감각|cảm giác
감상|cảm nhận, cảm tưởng
개울|suối
경지|cảnh trí
계승하다|kế thừa
고뇌|nỗi đau khổ, nỗi khổ não
고백|sự thú nhận, sự bày tỏ, sự cáo bạch
광복|quang phục, độc lập
긍정|sự khẳng định, sự quả quyết
기리다|trau dồi, nâng cao
끔찍이|rất nhiều
나풀거리다|phấp phới, phất phơ
낙천|sự lạc quan
남짓하다|khá ngắn, ngắn ngủi
노년층|lớp người cao tuổi
달아오르다|nóng bừng lên
대가 끊기다|tuyệt tông
대하소설|tiểu thuyết dài kỳ
도교(道敎)|đạo Lão
도달하다|đạt tới
도랑|máng nước
독백|độc bạch, lẩm bẩm một mình
독후감|cảm nhận sau khi đọc
되새기다|làm sống lại
등단하다|bắt đầu, đăng đàn
목덜미|gáy (phía sau cổ)
묘사|sự miêu tả
미련|sự nuối tiếc, sự lưu luyến
보조개|lúm đồng tiền
본질|bản chất
비유|ví dụ, ẩn dụ, so sánh
비키다|né sang một bên
선보이다|được xem mắt
섬세하다|thanh nhã, tinh tế, mềm mại
성찰|sự tự xem xét nội tâm
세속|thế tục, trần tục
소란하다|ồn ã, ồn ào
속삭이다|thì thầm
시련|sự thử thách
심리|tâm lý, tâm trạng
안도|sự cứu giúp, sự cứu rỗi
앓다|chịu, bị
애상|nỗi đau đớn, sự buồn phiền
역설|sự nghịch lý
욕망|sự khao khát
원숙하다|chín chắn, trưởng thành
유명을 달리하다|qua đời
유언|di ngôn, lời trăn trối
윤회설|thuyết luân hồi
잠자코 있다|giữ im lặng
재직하다|tại chức
저항하다|kháng cự, chống lại
정서|xúc cảm, tình cảm
조약돌|viên đá cuội
조형물|công trình điêu khắc
증손녀|chắt gái
집착|nỗi ám ảnh
징검다리|cầu đá (những tảng đá lớn bắc ngang sông cho người đi ngang sông thay cho cầu)
청량하다|trong và mát
초월|sự siêu việt, sự siêu nhiên
추서|sự phong tước sau khi qua đời
타계하다|qua đời, lìa trần, tạ thế
특유|đặc hữu, đặc biệt
파악하다|nắm rõ, tìm hiểu rõ
팔방미인|người đẹp toàn diện (đẹp người đẹp nết)
표출하다|bày tỏ, phơi bày
함축|hàm súc
향토|vùng thôn dã
회화|tranh vẽ`),
 gram:[
 {t:'-고서',m:'sau khi… (rồi mới)…',d:'Là đuôi liên kết, gắn sau động từ, có nghĩa tương đương với tiếng Việt là "sau khi", dùng để thể hiện mối quan hệ hữu cơ giữa hai sự việc của mệnh đề trước và mệnh đề sau. So với đuôi liên kết thể hiện sự tiếp nối -고 thì sự việc ở mệnh đề trước -고서 được nhấn mạnh là tiền đề của sự việc ở mệnh đề sau.',
  ex:[['다음 주 월요일까지 황순원의 소설 \'소나기\'를 읽고서 독후감을 써 오세요.','Đọc xong tiểu thuyết "Cơn mưa rào" của Hwang Sun-won rồi viết cảm nhận nộp trước thứ hai tuần sau.'],['그는 오랫동안 난치병으로 고생했는데 친구의 소개로 찾아간 한의원에서 지어준 약을 먹고서 금방 다 나았다.','Anh ấy bệnh nan y lâu năm, uống thuốc ở phòng đông y bạn giới thiệu xong thì khỏi ngay.'],['\'위기에 처한 지구\'라는 다큐멘터리를 보고서 환경문제의 심각성에 대해 다시 한 번 생각해 보게 되었어요.','Xem phim tài liệu "Trái đất lâm nguy" xong tôi nghĩ lại về mức nghiêm trọng của vấn đề môi trường.']]},
 {t:'-고요',m:'và, còn… nữa',d:'Là đuôi kết thúc, gắn sau tính từ hoặc động từ, có nghĩa tương đương trong tiếng Việt là "và, còn… nữa, không những thế…", dùng để liên kết hai sự việc đồng đẳng trở lên hay liên kết và thể hiện mối quan hệ hữu cơ giữa mệnh đề trước và mệnh đề sau. -고 đi cùng với -요 để thể hiện sự tôn trọng đối với người nghe. Có khi -고요 kết thúc một câu mà lược bỏ đi nội dung phía sau.',
  ex:[['김소월의 시 \'진달래꽃\'은 어조가 여성적이고요. 한국의 보편적인 정서인 \'한(恨)\'을 노래한 시예요.','Bài thơ "Hoa đỗ quyên" của Kim Sowol giọng điệu nữ tính, và là bài thơ hát về "han", tình cảm phổ biến của Hàn Quốc.'],['수빈이는 화가인 아버지를 닮아서 그림을 참 잘 그려요. 그리고 피아니스트인 어머니를 닮아서 피아노도 잘 치고요.','Subin giống bố là họa sĩ nên vẽ giỏi, giống mẹ là nghệ sĩ dương cầm nên chơi piano cũng giỏi.'],['서울은 겨울에 기온이 영하로 떨어지면서 굉장히 추워요. 한겨울에는 눈도 많이 내리고요.','Mùa đông Seoul nhiệt độ xuống dưới 0 độ rất lạnh, giữa đông tuyết còn rơi nhiều.']]},
 {t:'-던가요?',m:'… hả? (hỏi về việc quá khứ)',d:'Là đuôi kết thúc, gắn vào sau động từ hoặc tính từ, có nghĩa tương đương với tiếng Việt là "…không ạ?", "…sao ạ?", dùng để thể hiện sự phỏng đoán hay hỏi về một sự thật xảy ra trong quá khứ. Sau danh từ dùng (이)던가요?.',
  ex:[['한국의 대표적인 저항 시인으로 유명한 분들이 윤동주 시인과 이육사 시인이던가요?','Các nhà thơ kháng chiến nổi tiếng của Hàn Quốc là Yun Dong-ju và Yi Yuk-sa phải không nhỉ?'],['흐엉 씨, 일요일에 한국어능력시험을 보았다고 들었는데 문제가 쉽던가요?','Hương này, nghe nói chủ nhật cậu thi năng lực tiếng Hàn, đề dễ không?'],['아까 호텔에서 저녁 식사로 나온 메뉴가 한정식이던데 드실 만하던가요?','Lúc nãy bữa tối ở khách sạn là cơm Hàn truyền thống, ăn được không?']]},
 {t:'(이)나 (이)나 할 것 없이',m:'bất kể… hay…, không phân biệt',d:'Gắn vào sau danh từ có ý nghĩa đối lập, chủ yếu dùng để nhấn mạnh sự không phân biệt hay loại trừ một hiện tượng, hành động nào cả, có nghĩa tương đương với tiếng Việt là "bất kể là…". (이)나 (이)나 có thể được lược bỏ.',
  ex:[['허균의 \'홍길동전\'은 아이나 어른이나 할 것 없이 누구에게나 잘 알려진 소설이다.','"Truyện Hong Gil-dong" của Heo Gyun là tiểu thuyết ai cũng biết, bất kể trẻ em hay người lớn.'],['수빈이는 책이라면 비싼 것이나 싼 것이나 할 것 없이 모두 사들인다.','Subin cứ là sách thì bất kể đắt hay rẻ đều mua hết.'],['유명한 가수의 공연을 보기 위해 모여든 관중들은 젊은이나 노인이나 할 것 없이 흥분해 있었다.','Khán giả đến xem ca sĩ nổi tiếng, bất kể trẻ hay già đều phấn khích.']]}]},
{n:5,ko:'한국의 문화유산',vi:'Di sản văn hóa Hàn Quốc',p:89,
 goal:{skill:'So sánh và nói về di sản văn hóa phi vật thể; giới thiệu di sản văn hóa. Giới thiệu các loại di sản văn hóa; chiêm ngưỡng di sản văn hóa; nói chuyện về việc bảo tồn và lưu truyền di sản văn hóa',vocab:'Từ vựng liên quan đến loại hình di sản văn hóa, từ vựng phân loại di sản văn hóa, bảo tồn di sản văn hóa và tên gọi các di sản văn hóa được UNESCO công nhận',gram:'-기는커녕, -(으)니만큼, -(으)ㄹ 따름이다, -는 수가 있다',culture:'유네스코 등재 한국의 문화유산 (Những di sản văn hóa được UNESCO công nhận của Hàn Quốc)'},
 vocab:V(`가교|cầu nối
강구하다|nghĩ ra, tìm ra, phát minh ra
궁중무용|múa trong cung đình
권고|sự khuyến cáo
당대|đương đại
독보적|không gì sánh được, vô song, vô địch
돈화문|Donhwamun (cổng chính của cung Changdeok, một trong những công trình kiến trúc gỗ lâu đời nhất, được công nhận là báu vật số 383 của Hàn Quốc)
되짚어 보다|nhìn lại
드라마틱|kịch tính
마력|ma lực
무당|thầy pháp, pháp sư (người lên đồng để cúng bái trừ tà ma theo tín ngưỡng dân gian)
무속|đạo Saman
밀집|tập trung đông, tụ tập
보유하다|có, sở hữu
사관|quan sử (vị quan nhận nhiệm vụ ghi chép lại lịch sử)
산신령|thần núi
선사시대|thời tiền sử
성곽|vòng thành
소멸되다|bị mai một, bị tiêu tan, bị mất đi
소제|làm sạch, làm vệ sinh
시대적|mang tính thời đại
악귀|ác quỷ
왕족|hoàng tộc
용왕|Long vương
의례|nghi lễ
자긍심|lòng tự hào
자연 친화적|mang tính gần gũi với thiên nhiên
재정적|về mặt tài chính
정자|mái lều
좌우하다|ảnh hưởng, tác động, làm xoay chuyển
총체|tổng thể
춤사위|động tác múa
충족시키다|đáp ứng
탁월하다|tuyệt vời, xuất chúng
토종개|chó ta, chó thuần giống Hàn
톡톡히|dày dặn
풍어|mẻ cá to, mẻ lưới đầy cá
풍작|vụ mùa bội thu, sự được mùa
필사본|bản viết tay, bản thảo
협약국|nước tham gia công ước`),
 gram:[
 {t:'-기는커녕',m:'đừng nói là…, ngay cả… còn không',d:'Gắn sau động từ hay tính từ, diễn tả ý nghĩa phủ định tuyệt đối nội dung nêu ra ở vế trước và lại thêm vào một cấp độ nhấn mạnh hơn ở vế sau; có thể dịch tương đương trong tiếng Việt là "chẳng những không… mà lại còn". Khi đứng sau danh từ thì dùng ở dạng 는커녕. -기는커녕 thường được dùng kèm với các trợ từ bổ nghĩa là 도, 조차, 마저.',
  ex:[['국토 개발을 이유로 문화재를 보호하기는커녕 훼손하고 있어서 큰일이에요.','Không bảo vệ di sản văn hóa, vì lý do phát triển đất đai lại còn phá hủy nên rất nghiêm trọng.'],['주말에 편히 쉬기는커녕 회사에서 늦게까지 일만 했어요.','Cuối tuần đừng nói là nghỉ ngơi thoải mái, tôi còn làm việc ở công ty đến khuya.'],['목이 너무 아파서 밥을 먹기는커녕 물조차 마시기 힘들어요.','Họng đau quá, cơm không ăn nổi, đến nước cũng khó uống.']]},
 {t:'-(으)니만큼',m:'vì… nên (xứng với)…',d:'Gắn sau động từ hay tính từ, được dùng để diễn đạt ý nghĩa công nhận sự thật ở vế trước và căn cứ vào mức độ của sự thật đó để đưa ra một đề nghị (phán đoán, mệnh lệnh, yêu cầu); có thể dịch tương đương trong tiếng Việt là "do là… nên", "bởi vì… nên", "đến mức… cho nên".',
  ex:[['이것은 삼국 시대의 유물이니만큼 소중하게 보존해야 합니다.','Đây là di vật thời Tam Quốc nên phải bảo tồn cẩn thận.'],['오늘은 설날이니만큼 창덕궁이나 경복궁 같은 고궁에 가는 게 어때?','Hôm nay là Tết nên mình đến cố cung như Changdeok hay Gyeongbok nhé?'],['그동안 열심히 공부했으니만큼 이번에는 시험에 꼭 합격할 수 있을 거예요.','Vì đã học chăm chỉ bấy lâu nên lần này chắc chắn thi đậu.']]},
 {t:'-(으)ㄹ 따름이다',m:'chỉ… mà thôi',d:'Gắn sau động từ, diễn tả ý nghĩa ngoài tình huống hiện tại thì không có một khả năng nào khác hay một sự chọn lựa nào khác nữa; có thể dịch tương đương trong tiếng Việt là "chỉ có…", "chỉ còn biết…", "không thể khác là…".',
  ex:[['우리가 보존해야 할 유적지가 지진으로 훼손된 현장을 보니 안타까울 따름입니다.','Nhìn hiện trường di tích cần bảo tồn bị động đất phá hoại tôi chỉ thấy tiếc nuối.'],['저를 믿고 이렇게 큰일을 맡겨 주시니 그저 감사할 따름입니다.','Tin tưởng giao cho tôi việc lớn thế này, tôi chỉ biết cảm ơn.'],['저는 아직 배우는 과정에 있으니까 제가 할 일을 열심히 할 따름이에요.','Tôi còn đang học nên chỉ biết chăm chỉ làm việc của mình.']]},
 {t:'-는 수가 있다',m:'có khi, có thể…',d:'Gắn sau động từ, diễn tả ý nghĩa có một ít khả năng xảy ra một hành vi hay sự thật nào đấy; có thể dịch tương đương trong tiếng Việt là "có khả năng sẽ…", "có thể sẽ…".',
  ex:[['이대로 방치하다가는 우리의 소중한 문화재가 사라져 버리는 수가 있어요.','Cứ để mặc thế này thì di sản quý giá của ta có thể biến mất.'],['국제 관계에서는 언제나 예상 밖의 변수가 작용하는 수가 있다.','Trong quan hệ quốc tế có khi xuất hiện biến số ngoài dự đoán.'],['지나치게 욕심을 부려 운동을 무리하게 하다 보면 오히려 병에 걸리는 수가 있다.','Tham quá mà tập luyện quá sức thì có khi lại sinh bệnh.']]}]},
{n:6,ko:'국제사회',vi:'Xã hội quốc tế',p:107,
 goal:{skill:'Nói về sự nỗ lực giải quyết những vấn đề của xã hội quốc tế. Tìm hiểu về sự giao lưu và hợp tác giữa các quốc gia, các tổ chức quốc tế; việc giải quyết những vấn đề của xã hội quốc tế',vocab:'Những tổ chức quốc tế chính, hội đàm giữa các nước, vấn đề quốc tế, hợp tác quốc tế',gram:'-(으)ㄹ 법하다, (이)나마, -더라고요, -(으)려마는',culture:'한국과 국제사회 (Hàn Quốc và xã hội quốc tế)'},
 vocab:V(`가속화|sự tăng tốc, tăng
개도국|nước đang phát triển
개입하다|sự can thiệp, sự xen vào
고용 우선 정책|chính sách ưu tiên tuyển dụng
공존|sự cộng sinh
공영|sự quản lý công cộng, cùng quản lý, thịnh vượng chung
교리|giáo lý, học thuyết
국가 원수|nguyên thủ quốc gia
글로벌 금융 안전 네트워크|hệ thống an toàn tín dụng toàn cầu
글로벌화|sự toàn cầu hóa
내전|nội chiến
냉전|chiến tranh lạnh
다방면|đa phương diện
대두되다|trở nên đối đầu
데탕트|trở nên giảm bớt căng thẳng
물적 지원|viện trợ vật chất
미력|sức mọn, sức hèn
발언권|quyền phát ngôn
복구|sự phục hồi, sự khôi phục
봉사단원|tình nguyện viên
브릿지 사업|công việc môi giới
빈민|dân nghèo
빙하|sông băng
서세동점|sự bành trướng thế lực của phương Tây về phương Đông
신흥공업국|những nước công nghiệp mới (NICs)
신흥국|nước mới nổi
실무진|đội ngũ thực thi, tổ công tác
야학|việc học đêm
양립|sự chung sống, sự cùng tồn tại
양자|hai bên, hai phía
영양실조|sự thiếu dinh dưỡng
오산|sự đánh giá sai, sự phán xét sai
오존층|tầng ozon
원조|viện trợ
위배되다|trở nên vi phạm, bị vi phạm
이데올로기|hệ tư tưởng
인류애|tình yêu nhân loại
인적 지원|hỗ trợ về con người
자유무역|tự do thương mại
자유무역협정(FTA)|Hiệp định tự do thương mại
쟁점|điểm tranh luận, điều tranh cãi
저개발국가|nước kém phát triển
전수하다|chuyển giao kỹ thuật
지구 온난화|sự nóng dần của trái đất
파견 사업|công việc được phái đi, cử đi
풀뿌리 교육|giáo dục cơ bản
피교육자|người được giáo dục
해체|xóa bỏ, tan rã, giải thể`),
 gram:[
 {t:'-(으)ㄹ 법하다',m:'có lẽ, đáng lẽ ra…',d:'Gắn sau động từ hoặc tính từ, dùng để diễn đạt sự phán đoán của người nói về một tình huống hay một sự thật nào đó cũng đáng, cũng đến mức như thế; có thể dịch nghĩa tương đương trong tiếng Việt là "đáng lẽ ra…/ lẽ ra…".',
  ex:[['이번 분쟁에는 국제연합이 개입할 법한데 아직 움직임이 없지요?','Lẽ ra Liên Hợp Quốc phải can thiệp vào tranh chấp lần này nhưng vẫn chưa thấy động tĩnh nhỉ?'],['그 지역에서 전쟁이 10년이나 계속되었으니 국민들이 다른 나라로 이주하고 싶은 마음이 생길 법도 하네요.','Chiến tranh kéo dài 10 năm ở khu vực đó thì người dân muốn di cư cũng là điều dễ hiểu.'],['요즘 세상에 그만한 조건이면 마음이 흔들릴 법한데 그 친구가 그러지 않았다니 정말 대단한 사람인 것 같아요.','Thời nay điều kiện thế đáng lẽ phải dao động, bạn ấy không như vậy thật đáng nể.']]},
 {t:'(이)나마',m:'dù chỉ là…, ít ra cũng…',d:'Gắn vào danh từ có phụ âm cuối (patchim), được dùng để thể hiện ý nghĩa rằng dù không vừa lòng nhưng cũng là mức độ chấp nhận được hoặc trong tình huống hiện tại thì không còn sự lựa chọn nào khác, có thể dịch nghĩa tương đương trong tiếng Việt là "mặc dù chỉ là".',
  ex:[['아프리카 빈민을 돕는 일에 작은 정성이나마 보태려고 돼지 저금통을 들고 오는 사람들이 있었어요.','Có người mang heo đất đến để góp chút lòng thành giúp người nghèo châu Phi.'],['별로 하는 일 없이 1년이 다 지나가는데 남은 시간이나마 후회 없이 살려고 합니다.','Một năm sắp qua chẳng làm gì, tôi muốn sống không hối tiếc dù chỉ thời gian còn lại.'],['이번 홍수로 인한 피해 복구에 미력이나마 힘이 되어 드리고 싶어서 왔습니다.','Tôi đến vì muốn góp chút sức mọn khắc phục thiệt hại do lũ lụt lần này.']]},
 {t:'-더라고요',m:'(tôi thấy) hóa ra là…',d:'Được dùng khi truyền đạt với người khác một nội dung hồi tưởng về một sự thật mà bản thân mình đã trực tiếp trải nghiệm trong quá khứ mà biết được. Khi nhận thức đó là một sự thật đã hoàn tất thì dùng cấu trúc -았/었더라고요.',
  ex:[['오늘 아침 신문을 보니 요즘 기후변화 문제가 국제사회에서 가장 큰 쟁점이 되어 있더라고요.','Sáng nay xem báo thấy biến đổi khí hậu đang là vấn đề tranh luận lớn nhất của cộng đồng quốc tế.'],['어제 기아 문제를 다룬 TV프로그램을 봤는데 지구상에서 매년 600만 명의 어린이가 영양실조로 목숨을 잃더라고요.','Hôm qua xem chương trình về nạn đói, mỗi năm có 6 triệu trẻ em chết vì suy dinh dưỡng.'],['1년쯤 가족과 떨어져서 살아보니 가족이 얼마나 소중한지를 알겠더라고요.','Sống xa gia đình khoảng một năm mới thấy gia đình quý giá thế nào.']]},
 {t:'-(으)려마는',m:'giá mà… thì tốt, nhưng…',d:'Gắn vào sau động từ và tính từ, gắn với -았- để diễn đạt sự giả định một mong đợi về một tình huống thỏa mãn điều kiện nào đó, nhưng sự thật tiếp theo đó lại không được như vậy. Chủ yếu dùng với dạng -(으)면 -(으)려마는. Có thể dịch nghĩa tương đương trong tiếng Việt là "nếu mà…thì… nhưng/ giá mà được…thì…nhưng".',
  ex:[['지구상에서 전쟁, 가뭄, 질병이 사라지면 좋으련마는 아직도 해결할 수 있는 좋은 방법이 없네요.','Giá mà chiến tranh, hạn hán, bệnh tật biến mất thì tốt, nhưng vẫn chưa có cách giải quyết.'],['그 정도 했으면 그만 할 때도 됐으련마는 아직도 포기하지 않고 계속 하고 있네요.','Làm đến mức đó đã đến lúc dừng rồi, nhưng vẫn chưa bỏ cuộc mà làm tiếp.'],['이번에는 아시아 지역으로 발령이 나면 좋으련마는 또 다른 지역으로 발령이 날 것 같아요.','Lần này giá mà được điều đến châu Á thì tốt nhưng có vẻ lại bị điều đến vùng khác.']]}]},
{n:7,ko:'현대사회와 스포츠',vi:'Xã hội hiện đại và thể thao',p:125,
 goal:{skill:'Nói về những thay đổi của vị trí thể thao hiện nay và quá khứ. Nói về vị trí, vai trò và sự phát triển của thể thao trong xã hội hiện đại',vocab:'Từ vựng liên quan các môn thi đấu và tiến trình thi đấu, từ vựng liên quan đến nghề nghiệp và công nghiệp thể thao, từ vựng liên quan đến vai trò và văn hóa thể thao',gram:'-기 십상이다, -(으)ㄹ뿐더러, -(ㄴ/는)다거나, -(으)ㄹ지라도/(으)ㄹ지언정',culture:'\'붉은 악마\'와 거리 응원 (“Những con quỷ đỏ” và văn hóa cổ vũ trên đường phố)'},
 vocab:V(`간주되다|được xem là
겨냥하다|nhắm vào, hướng tới
계량화|số hóa, đo lường hóa
공인되다|được công nhận
구사하다|dùng thuần thục
구애를 받다|chịu hạn chế, bị giới hạn
굳건히 하다|khẳng định, tăng cường
기구학|ngành học về máy móc, động học
기반|cơ bản, nền tảng
낭패를 보다|gặp khó khăn, rơi vào tình trạng tiến thoái lưỡng nan
내수시장|thị trường nội địa
노하우|know-how, bí quyết
돌입하다|đột nhập, xâm nhập, đi vào
뒷걸음질 치다|tránh mặt, lùi ra
마찰|ma sát
만연하다|lan tràn
망신당하다|bị thất bại, bị xấu hổ
망치다|phá hủy, phá vỡ
맞물리다|khớp với, hợp với, hòa với
무예|võ nghệ
무턱대고|bất kể, không suy tính
물꼬를 트다|tháo nước ra
바둑|cờ vây
반증하다|phản chứng, bác bỏ, chứng minh là sai
발돋움하다|vươn tới
부리나케|một cách vội vã
비견하다|làm cho ngang bằng nhau, sánh vai cùng
선호하다|yêu chuộng
수준 미달|không đạt tiêu chuẩn
스노보드|snow-board trượt ván trên tuyết
승복하다|qui phục, chấp nhận
시범을 보이다|thí điểm, thị phạm
역학|động lực học
육성하다|nuôi dưỡng
이바지하다|đóng góp vào
인라인 스케이트|inline skate, trượt patin
재활 운동|luyện tập phục hồi
저력|tiềm lực
정정당당|đường đường chính chính
점유율|tỉ lệ chiếm giữ, tỉ lệ chiếm lĩnh
제고하다|được nâng cao
주도하다|chủ đạo
지구력|sức chịu đựng, sức bền
직결되다|được liên kết trực tiếp
채택되다|được chọn vào
출전하다|vào thi đấu
파급 효과|hiệu quả nhân lên
파장|tác động
판정을 내리다|ra phán quyết
폐해|yếu tố có hại
표적|mục tiêu
합숙|việc sống tập thể
허점|điểm sơ hở, điểm yếu
확충하다|đẩy mạnh, tăng cường
환급금|tiền bồi hoàn lại
훌리건(hooligan)|côn đồ
휩쓸다|bao trùm, bao phủ, tràn vào`),
 gram:[
 {t:'-기 십상이다',m:'rất dễ…, dễ bị…',d:'Gắn vào sau các động từ, thể hiện ý tình huống được biểu thị bởi động từ đứng trước cấu trúc này sẽ dễ dàng xảy ra hoặc khả năng xảy ra lớn. Có nghĩa tương đương với tiếng Việt là "sẽ dễ dàng…". Cấu trúc này có thể dùng thay bằng -기가 쉽다.',
  ex:[['아무런 준비운동 없이 훈련에 돌입하면 부상 당하기 십상이다.','Nếu vào tập luyện mà không khởi động thì rất dễ bị thương.'],['수준 미달인 선수들이 대회에 참가했다가는 망신 당하기 십상이다.','Vận động viên chưa đạt chuẩn tham gia giải thì rất dễ bị xấu hổ.'],['자신에게 맞는지 살펴보지 않고 무턱대고 장비를 구입했다가는 낭패 보기 십상이다.','Không xem có hợp mình không mà cứ mua dụng cụ thì rất dễ gặp rắc rối.']]},
 {t:'-(으)ㄹ뿐더러',m:'không những… mà còn…',d:'Gắn vào sau động từ hay tính từ, thể hiện ý nghĩa cộng thêm một sự thật hay tình huống khác vào một sự thật hay tình huống nào đó. Có nghĩa tương đương với tiếng Việt là "không những chỉ… mà còn". Chủ ngữ của vế trước và vế sau là một, phần nhiều trường hợp thì tình huống sự thật ở vế sau nghiêm trọng hơn hay mức độ cao hơn so với vế trước. Có thể thay bằng -(으)ㄹ 뿐만 아니라. Được dùng chủ yếu trong văn viết hơn là văn nói, khi dùng sau danh từ thì có dạng 일뿐더러.',
  ex:[['국가 대표 선수들은 연속되는 훈련에 적응해야 할뿐더러 식사 조절도 해야 한다.','Tuyển thủ quốc gia không những phải thích nghi với tập luyện liên tục mà còn phải điều chỉnh ăn uống.'],['스포츠 중계권의 단독 구매로 경제적 손실이 클뿐더러 사회적 파장도 적지 않다.','Mua độc quyền bản quyền truyền hình thể thao không những thiệt hại kinh tế lớn mà tác động xã hội cũng không nhỏ.'],['컨디션 조절을 못한다면 좋은 성적을 거둘 수 없을뿐더러 동료 선수들과도 마찰이 생길 수 있다.','Không điều chỉnh thể trạng thì không những không đạt thành tích tốt mà còn có thể mâu thuẫn với đồng đội.']]},
 {t:'-(ㄴ/는)다거나',m:'hay là…, hoặc là…',d:'Gắn sau động từ hay tính từ với dạng "động từ + ㄴ/는다거나" hay "tính từ + 다거나". Có nghĩa tương đương với tiếng Việt là "hay là", "hoặc là", dùng khi vừa giải thích vừa liệt kê bằng ví dụ của nhiều hành vi. Khi dùng sau danh từ thì có dạng (이)라거나.',
  ex:[['운동을 시작한다고 해서 바로 근육이 늘어난다거나 체력이 증진되는 것은 아니다.','Bắt đầu tập không có nghĩa là cơ bắp tăng ngay hay thể lực cải thiện ngay.'],['스포츠의 인기는 선수들의 인지도가 높아진다거나 대회 입장권 판매량이 증가하는 것으로 알 수 있다.','Có thể biết độ nổi tiếng của thể thao qua việc độ nhận biết của vận động viên tăng hay vé vào xem tăng.'],['합숙 훈련에 빠진다거나 건강관리를 잘 못하면 탈락될 수도 있으니까 주의하도록 하세요.','Nếu bỏ tập tập thể hoặc quản lý sức khỏe không tốt có thể bị loại nên hãy chú ý.']]},
 {t:'-(으)ㄹ지라도/-(으)ㄹ지언정',m:'cho dù… cũng…, thà… chứ không…',d:'Gắn sau động từ và tính từ. Có nghĩa tương đương với tiếng Việt là "cho dù có…". Thể hiện ý nghĩa nhấn mạnh mặc dù vế trước đưa ra một tình huống nào đó và công nhận hay giả định điều đó nhưng kết quả ở vế sau đối lập hay khác với sự mong đợi của vế trước. Khi đứng sau danh từ thì được dùng với dạng 일지라도/일지언정.',
  ex:[['스포츠에서는 라이벌과 함께 우승을 다툴지라도 페어플레이 정신을 지켜야 한다.','Trong thể thao dù cùng đối thủ tranh vô địch cũng phải giữ tinh thần fair-play.'],['아무리 바쁠지언정 꾸준히 운동하는 습관을 길러야 체력을 증진시킬 수 있다.','Dù bận đến mấy cũng phải tập thể dục đều đặn mới tăng được thể lực.'],['이번 경기로 부상이 심각해질지언정 난 출전을 포기하지 않을 거야.','Cho dù chấn thương nặng thêm vì trận này tôi cũng không bỏ thi đấu.']]}]},
{n:8,ko:'정치제도',vi:'Chế độ chính trị',p:143,
 goal:{skill:'Trao đổi về chính trị gia, tình hình chính trị, sự phát triển chính trị. Tìm hiểu về chính trị, tình hình chính trị, chế độ chính trị, quan hệ Nam - Bắc',vocab:'Từ vựng liên quan đến các tổ chức quốc tế chính, hội đàm giữa các quốc gia, vấn đề quốc tế, hợp tác quốc tế',gram:'-(으)ㄹ 바에야, -(으)ㄴ/는 만큼, -고 들다, -(ㄴ/는)다마는',culture:'한국의 정치제도 (Chế độ chính trị của Hàn Quốc)'},
 vocab:V(`공론화|đưa ra công luận
광역자치단체|Tổ chức tự trị địa phương, hội đồng địa phương
남북 공동체|xã hội cộng đồng Nam Bắc
다당제|chế độ đa đảng
단원제|chế độ đơn nguyên
대담|đối thoại
면회소|nơi gặp gỡ, nơi đoàn tụ
불복하다|không phục, không nghe theo
비례대표제|chế độ đại diện theo tỷ lệ
비파시스트|phi phát xít
법안|dự án luật
상공인|doanh nhân
상봉|tương phùng, gặp gỡ
식민지 정책|chính sách thực dân
안보 문제|vấn đề bảo an
양보 문제|vấn đề nhượng bộ
연합국|liên hợp quốc
왕정|chế độ quân chủ
육성|bồi dưỡng, giáo dục
연임|bổ nhiệm lại, tái đắc cử
임기|nhiệm kỳ
통일부|Bộ thống nhất
자유선진당|đảng tự do phát triển
전국구|khu vực bầu cử toàn quốc
정계|chính giới, giới chính trị
정례화|thường xuyên hóa
정부조직법|luật tổ chức chính phủ
정수|số nguyên, tổng thể, toàn bộ
조정하다|điều chỉnh
지역구|khu vực bầu cử địa phương
지정학적|địa chính trị (geopolitics)
파시스트|chủ nghĩa phát xít`),
 gram:[
 {t:'-(으)ㄹ 바에야',m:'đằng nào cũng…, thà… còn hơn…',d:'Kết hợp sau động từ biểu hiện nghĩa tương đương với cấu trúc "đối với việc… mà nói thì…" trong tiếng Việt. Được dùng khi đưa ra một phương án thay thế khác tốt hơn so với một tình huống nào đó đang được đề cập đến hoặc so với một tình huống được giả định trong tương lai.',
  ex:[['선거 결과가 불확실한데 집을 팔아서 선거에 출마할 바에야 그 돈으로 사업을 하는 것이 더 낫겠다.','Kết quả bầu cử không chắc, thà lấy tiền bán nhà đó đi kinh doanh còn hơn ra tranh cử.'],['그 돈으로 서울에서 작은 아파트를 살 바에야 서울 근교에 있는 큰 아파트를 사는 것이 더 좋을 것이다.','Thà mua căn hộ to ngoại ô Seoul còn hơn mua căn nhỏ ở Seoul bằng số tiền đó.'],['마음에 안 드는 사람을 찍을 바에야 기권하는 게 낫지 않아요?','Thà bỏ phiếu trắng còn hơn bầu người mình không ưa, đúng không?']]},
 {t:'-(으)ㄴ/는 만큼',m:'vì… nên…, tương ứng với…',d:'Được dùng khi dự tính một kết quả tương ứng với một lý do hay một nguyên nhân đang tồn tại nào đó. Tương đương với nghĩa "bằng việc…, với việc…, do…" trong tiếng Việt. Cấu trúc này thường dùng khi người nói đưa ra lý do hoặc nguyên nhân nào đó và do có nguyên nhân, lý do đó mà sẽ có kết quả tương ứng sau đó. So với -(으)니까, -(으)ㄴ/는 만큼 không dùng để biểu thị phát hiện qua kết quả của hành vi nào đó.',
  ex:[['그 나라는 대통령을 중심으로 하여 국민 모두가 힘을 합치고 있는 만큼 곧 빈곤에서 벗어나게 될 것이다.','Đất nước đó mọi người dân cùng đoàn kết quanh tổng thống nên sẽ sớm thoát nghèo.'],['이번에 출마한 후보들이 공정하게 선거운동을 한 만큼 선거 결과에 불복하는 사람은 없을 것으로 예상된다.','Các ứng viên đã vận động công bằng nên dự kiến sẽ không ai bất phục kết quả bầu cử.'],['그 회사는 근무 조건도 좋고 월급도 많은 만큼 취업 준비생들에게 인기가 높다.','Công ty đó điều kiện làm việc tốt lương cao nên được người tìm việc ưa chuộng.']]},
 {t:'-고 들다',m:'cứ… (hăm hở, cố chấp)',d:'Biểu hiện dáng vẻ thực hiện một hành động nào đó ấn bên trong về mặt không gian, sâu sắc về mức độ. Tương đương với nghĩa "cứ…, tập trung vào, xoáy vào…" trong tiếng Việt.',
  ex:[['여당은 이번 사건이 빨리 해결되기를 바라고 있지만 야당은 사건의 원인이 무엇이고 책임이 누구에게 있는지를 계속 따지고 든다.','Đảng cầm quyền muốn vụ việc sớm kết thúc nhưng đảng đối lập cứ truy xét nguyên nhân và trách nhiệm.'],['날씨가 추우니까 아기가 엄마 품속으로 계속 파고드는 것 같아요.','Trời lạnh nên em bé cứ rúc vào lòng mẹ.'],['별 것도 아닌 문제에 대하여 그렇게 따지고 들지 마세요. 사람들이 싫어합니다.','Đừng cứ vặn vẹo vấn đề chẳng đáng gì như vậy, mọi người không thích đâu.']]},
 {t:'-(ㄴ/는)다마는',m:'đúng là… nhưng…',d:'Kết hợp với động từ, tính từ biểu hiện nghĩa mặc dù có công nhận sự thật được đề cập ở vế trước nhưng vẫn đặt trọng tâm nhấn mạnh hơn vào sự thật ở vế sau. Tương đương với nghĩa "đúng là… nhưng…, công nhận là… nhưng…" trong tiếng Việt. -(ㄴ/는)다마는 là dạng giản lược và được sử dụng nhiều trong văn nói; trong trường hợp không lịch sự nên trong tình huống cần phải lịch sự thì sử dụng ở dạng -ㅂ/습니다마는.',
  ex:[['경제가 발전하여 중산층이 형성되면 민주주의가 자리를 잡는다마는 나라에 따라서는 경제가 발전해도 민주주의가 뿌리를 내리지 못하는 경우도 있는 법이다.','Kinh tế phát triển, tầng lớp trung lưu hình thành thì dân chủ cắm rễ, nhưng tùy nước cũng có nơi kinh tế phát triển mà dân chủ không bén rễ.'],['선거에서 이기면 큰 명예를 얻는다마는 떨어지게 되면 경제적으로 어려운 상황에 빠지게 될 테니 좀 더 신중하게 생각해 보는 게 좋겠다.','Thắng cử thì được danh dự lớn nhưng rớt thì rơi vào cảnh khó khăn kinh tế nên hãy cân nhắc thận trọng hơn.'],['전 세계가 합심해서 기후변화에 대처한다고 합니다마는 결과를 낙관하기는 어려울 것 같아요.','Nghe nói cả thế giới cùng chung tay ứng phó biến đổi khí hậu nhưng khó lạc quan về kết quả.']]}]},
{n:9,ko:'생활과 경제',vi:'Đời sống và kinh tế',p:161,
 goal:{skill:'Nói về nỗi lo lắng đầu tư, so sánh giữa nền thương mại tự do với nền thương mại được bảo hộ. Nền tảng kinh tế gắn liền với đời sống sinh hoạt',vocab:'Từ liên quan đến kinh tế, mậu dịch và đầu tư',gram:'-(으)ㄹ락 말락 하다, -(으)ㄹ 리가 없다, -(으)ㄴ/는 마당에, -느니 차라리',culture:'현대 한국인의 경제관념의 변화 (Sự biến đổi trong quan niệm kinh tế của người Hàn Quốc hiện đại)'},
 vocab:V(`가계 부채|nợ kinh tế hộ gia đình
감수하다|giảm
걷잡다|kìm lại, giữ lại
고정적으로|một cách cố định
고질적인|có tính cố hữu, có tính khó sửa
공략하다|công phá
관세|thuế quan
괴리|chia rẽ, ngăn cách
구제역|dịch lở mồm long móng
단정 짓다|quyết định, kết luận
도약하다|nhảy lên, phát triển cao hơn
뒤처지다|lấp sau, khuất sau
막연하다|mơ hồ, lờ mờ, mập mờ
명심하다|ghi nhớ
발행 주체|nơi phát hành, người phát hành
발효되다|có hiệu quả
방사능|tính phóng xạ
보유 시기|thời gian bảo lưu
복귀|quay lại, thực hiện lại
부과하다|chịu, gánh chịu
승자 독식|kiểu chân lý thuộc về kẻ mạnh
악재|điều kiện không thuận lợi
앞서다|đứng ra, đứng trước
완화되다|bị giảm nhẹ
외침|ngoại xâm
용도|cách sử dụng
운용하다|hoạt động, vận hành
원자재|nguyên liệu thô
원활하다|tròn trịa, suôn sẻ
유치 산업|ngành công nghiệp non trẻ
육성하다|đào tạo, giáo dục
윤택해지다|trở nên thịnh vượng
재고량|lượng cổ phiếu
재분배|tái phân phối
재원|nguồn tài chính
전망치|chỉ số dự kiến
주목하다|chú ý, quan tâm
중동 사태|tình hình Trung Đông
지식경제부|Bộ kinh tế tri thức
차용 증서|chứng từ (ghi) nợ
창출하다|tạo ra
최고 기록 경신|phá kỷ lục, lập kỷ lục mới
취약하다|yếu ớt
타격을 입다|bị tổn hại
통제하다|khống chế, kiểm soát
합치다|hợp lại
해명하다|giải minh, làm rõ
행렬|diễu hành
호전되다|trở nên tốt hơn, được cải tiến, khởi sắc
활력을 불어넣다|truyền cảm hứng`),
 gram:[
 {t:'-(으)ㄹ락 말락 하다',m:'sắp… mà chưa…, chực… lại thôi',d:'Kết hợp sau một số động từ biểu hiện một việc nào đó gần như xảy ra nhưng rồi lại không xảy ra. Qua đó để chỉ trạng thái của hành động gần đạt đến mức độ nào đó. Tương đương với biểu hiện chỉ trạng thái chập chờn của hành động dạng "dọa…lại thôi, tưởng…mà lại không, gần như…rồi lại thôi" trong tiếng Việt.',
  ex:[['계속 흐리더니 비가 내릴락 말락 하네요.','Trời cứ âm u, mưa chực rơi rồi lại thôi.'],['채권형 펀드가 주식형 펀드의 수익률을 따라잡을락 말락 해요.','Quỹ trái phiếu sắp đuổi kịp mà chưa kịp lợi suất quỹ cổ phiếu.'],['이번 달에는 가족 행사 때문에 돈을 많이 썼더니 적자가 될락 말락 해요.','Tháng này chi nhiều vì việc gia đình nên suýt rơi vào thâm hụt.']]},
 {t:'-(으)ㄹ 리가 없다',m:'làm gì có chuyện…',d:'Kết hợp sau động từ và tính từ thể hiện một việc nào đó không có khả năng xảy ra. Có thể thay 없다 bằng 있다 để chuyển thành dạng -(으)ㄹ 리가 있다 được dùng trong câu nghi vấn. -(으)ㄹ 리가 없다 có thể chuyển thành dạng -(으)ㄹ 턱이 없다 để sử dụng với nghĩa tương đương. Nghĩa tiếng Việt là "không có lý nào…".',
  ex:[['그런 일로 그 회사 주가가 떨어질 리가 없어요.','Vì chuyện như vậy thì giá cổ phiếu công ty đó làm gì mà giảm.'],['주식 투자를 한다고 해서 모두 부자가 될 리가 있겠어?','Đầu tư cổ phiếu thì làm gì ai cũng giàu được?'],['평소에 노력을 안 했으니 시험 결과가 좋을 리가 없어요.','Bình thường không cố gắng nên kết quả thi làm gì tốt được.']]},
 {t:'-(으)ㄴ/는 마당에',m:'trong hoàn cảnh…, đang lúc…',d:'Kết hợp với động từ hoặc tính từ biểu hiện một hoàn cảnh hoặc một tình huống tạo điều kiện cho một việc nào đó xảy ra. Tương đương với nghĩa "trong hoàn cảnh…, với tình hình…" trong tiếng Việt. Khi nói về một tình huống đã xảy ra trong quá khứ thì dùng dạng -(으)ㄴ 마당에, nhưng cấu trúc -(으)ㄹ 마당에 thì không được sử dụng để chỉ thời tương lai.',
  ex:[['환율이 이렇게 오른 마당에 어떻게 해외여행을 가겠어요?','Tỉ giá tăng thế này thì làm sao đi du lịch nước ngoài?'],['학기가 끝나는 마당에 열심히 공부하지 않은 걸 후회해도 소용이 없죠.','Đã đến lúc kết thúc học kỳ thì hối hận vì không chăm học cũng vô ích.'],['공공요금까지 오를 것으로 전망되는 마당에 물가 상승 부담은 더욱 커져 갈 것이다.','Trong lúc dự báo cả phí dịch vụ công cũng tăng, gánh nặng vật giá sẽ càng lớn.']]},
 {t:'-느니 차라리',m:'thà… còn hơn…',d:'Kết hợp sau động từ thể hiện tình huống ở vế sau tốt hơn tình huống ở vế trước cho dù tình huống ở phía sau cũng không phải là tình huống đáng để thỏa mãn. Có thể sử dụng 아예 thay cho 차라리. Tương đương với nghĩa "thà… còn hơn" trong tiếng Việt.',
  ex:[['차 안에서 시간을 보내느니 차라리 걷는 게 낫겠어요.','Thà đi bộ còn hơn ngồi mất thời gian trong xe.'],['계속 폭락하는 주식을 그냥 두느니 차라리 손해를 봐도 팔겠어요.','Thà chịu lỗ mà bán còn hơn cứ để cổ phiếu tiếp tục rớt.'],['요즘 은행 금리도 낮은데 저축을 하느니 차라리 위험하더라도 주식 투자를 하겠어요.','Lãi suất ngân hàng đang thấp, thà đầu tư cổ phiếu dù rủi ro còn hơn gửi tiết kiệm.']]}]},
{n:10,ko:'한국의 역사',vi:'Lịch sử Hàn Quốc',p:179,
 goal:{skill:'Hỏi và nói về các sự thật lịch sử, phát biểu về các di vật tiêu biểu. Tìm hiểu khái quát về lịch sử Hàn Quốc cùng với các sự kiện lịch sử, và mối quan hệ của Hàn Quốc với các quốc gia lân cận',vocab:'Từ vựng liên quan đến thời đại, đại cương lịch sử, chiến tranh, các sự kiện lịch sử, các tầng lớp xã hội, tôn giáo',gram:'-(으)랴 -(으)랴, -기 일쑤다, -(ㄴ/는)다는 점에서, (으)로 말미암아',culture:'대한민국, Korea (Korea, Đại Hàn Dân Quốc)'},
 vocab:V(`간과하다|không chú ý tới
강화|tăng cường, củng cố
걸터앉다|ngồi trên
거듭나다|sửa đổi
고리타분하다|cổ hủ, lạc hậu
(법을) 공포하다|công bố (luật)
국수주의|chủ nghĩa dân tộc
교원임용시험|cuộc thi do nhà nước tiến hành để tuyển dụng nhân viên trong ngành giáo dục (giáo sư, giáo viên...)
궁녀|cung nữ
난리|sự hỗn loạn, loạn li
난장판|sự rối loạn, sự náo loạn
내분|sự phân tranh nội bộ
능수능란하다|lão luyện, thành thạo
단절되다|bị cắt đứt, bị chia cắt
당국자|nhà cầm quyền, nhà chức trách
대수롭지 않다|không đáng được xem trọng
독립선언서|bản tuyên ngôn độc lập
둘러싸이다|bị bao quanh, bị bao vây
반구|bán cầu
방안|phương án
배척하다|bài trừ, bài ngoại
보살|Bồ tát
샤머니즘|Shaman giáo
솟다|dựng lên, vút lên
스며있다|cắm vào, thấm vào
시조|tổ tiên
식민 지배|ách thống trị thực dân
쑥|cây ngải cứu
약탈|sự cướp bóc, sự chiếm đoạt
양감|cảm giác về lượng
억압|sự áp bức
여백|khoảng trắng
역량|khả năng, thực lực
연전연승|bách chiến bách thắng (chiến thắng liên tục)
왜곡되다|bị xuyên tạc, bị bóp méo
원형|hình dạng ban đầu, hình tròn
정당화|sự bào chữa, sự biện hộ
제자|học trò, đệ tử
제정하다|ban hành
진정제 역할|vai trò xoa dịu, làm giảm đau khổ
추정|sự ước đoán
탄압|sự đàn áp
폭격|sự thả bom
항거하다|ngăn chặn, kháng cự
혈연|hệ huyết thống
화강암|đá granit
황폐화|bỏ hoang, hoang hóa`),
 gram:[
 {t:'-(으)랴 -(으)랴',m:'vừa… vừa… (bận rộn)',d:'Gắn sau động từ, có nghĩa tương đương trong tiếng Việt là "vừa lo (làm việc..)… vừa lo (làm việc)…", dùng để thể hiện sự bận rộn khi phải thực hiện 2 hành động trở lên. Do đó ở mệnh đề sau chỉ có những từ thể hiện sự bận rộn.',
  ex:[['그 당시 국왕은 외세의 침략을 막아내랴 국내 정치에 힘쓰랴 여념이 없었다.','Lúc đó nhà vua bận rộn vừa chống ngoại xâm vừa lo chính trị trong nước.'],['오늘은 하루 종일 바이어 접대하랴 사장님께 상황 보고 드리랴 정신이 하나도 없었어요.','Hôm nay cả ngày vừa tiếp khách vừa báo cáo giám đốc, tôi quay cuồng.'],['그 분은 주중에는 회사 다니랴 주말에는 봉사 활동하러 다니랴 하루도 쉴 날이 없어요.','Người đó trong tuần vừa đi làm cuối tuần vừa đi tình nguyện, chẳng có ngày nào nghỉ.']]},
 {t:'-기 일쑤다',m:'thường hay…',d:'Gắn sau động từ mang nghĩa nghiêng về chiều hướng không tốt, có nghĩa tương đương trong tiếng Việt là "thường xuyên, thường, hay…", biểu hiện việc thực hiện thường xuyên một hành vi không mong muốn.',
  ex:[['그 나라는 지리적 특성으로 인해 주위 국가로부터 약탈과 침략을 당하기 일쑤였다.','Nước đó do đặc điểm địa lý thường xuyên bị các nước xung quanh cướp bóc và xâm lược.'],['요즘은 나이가 들어서 그런지 조금 전에 생각했던 일도 금방 잊어버리기 일쑤다.','Dạo này có lẽ do tuổi tác nên việc vừa nghĩ cũng hay quên ngay.'],['아무리 마음이 잘 통하는 사람이라고 해도 일을 하다가 보면 본의 아니게 의견 차이가 나기 일쑤랍니다.','Dù hợp ý đến mấy, làm việc cũng thường vô tình bất đồng ý kiến.']]},
 {t:'-(ㄴ/는)다는 점에서',m:'ở điểm…, về mặt…',d:'Gắn sau động từ, tính từ, danh từ, có nghĩa tương đương trong tiếng Việt là "với đặc trưng, về điểm…", dùng khi nói lên một đặc trưng hay một sự thật nào đó ở mệnh đề trước và ở mệnh đề sau thì đưa ra kết luận hoặc đánh giá về điều đó.',
  ex:[['창덕궁은 조선 시대의 궁궐로서 무엇보다 그 원형이 거의 그대로 남아 있다는 점에서 문화유산으로서의 가치가 크다.','Changdeokgung là cung điện thời Joseon, quan trọng nhất là còn giữ nguyên hình dạng ban đầu nên giá trị di sản lớn.'],['이 수술법은 수술 후에도 외관상 흉터가 남지 않는다는 점에서 여성들에게 인기가 많은데 비용이 좀 비싼 점이 흠이다.','Phương pháp phẫu thuật này không để lại sẹo nên được phụ nữ ưa chuộng, nhược điểm là hơi đắt.'],['한글은 독창적이고 과학적인 문자 체계를 갖고 있다는 점에서 여러 언어학자들로 하여금 높은 평가를 받고 있다.','Hangeul có hệ thống chữ độc đáo, khoa học nên được nhiều nhà ngôn ngữ học đánh giá cao.']]},
 {t:'(으)로 말미암아',m:'vì, do (nguyên nhân dẫn đến kết quả xấu)',d:'Gắn sau danh từ, có nghĩa tương đương trong tiếng Việt là "vì, do…", dùng để thể hiện nguyên nhân hay lý do của sự vật hay một hiện tượng nào đó ở mệnh đề trước làm xuất hiện một kết quả không tốt xảy ra ở mệnh đề sau.',
  ex:[['그는 대통령 취임 후 여러 개혁을 시도했으나 정계의 부패로 말미암아 인기를 잃고 말았다.','Sau khi nhậm chức tổng thống ông thử nhiều cải cách nhưng do tham nhũng trong chính giới nên mất uy tín.'],['그 나라는 잦은 내전으로 말미암아 국토의 2/3 이상이 황폐화 되었고 인구의 1/3 이상이 난민 신세가 되었다.','Nước đó do nội chiến liên miên mà hơn 2/3 lãnh thổ bị hoang tàn và hơn 1/3 dân thành người tị nạn.'],['요즘 무분별한 개발로 말미암아 생태계 파괴 현상이 심각하여 UN 등 국제기구에서는 생태계 보존을 주요 의제로 채택하고 있다.','Do khai thác bừa bãi, hệ sinh thái bị tàn phá nghiêm trọng nên các tổ chức quốc tế như UN đưa bảo tồn sinh thái thành nghị đề chính.']]}]},
{n:11,ko:'현대의 의학',vi:'Y học hiện đại',p:197,
 goal:{skill:'Nói về kỹ thuật và những vấn đề còn đang tranh luận trong y học hiện đại. Sự phát triển của y học hiện đại và khả năng của nó',vocab:'Từ vựng liên quan đến chẩn đoán, điều trị; từ vựng liên quan đến ngành y và bảo hiểm y tế; từ vựng liên quan đến đạo đức nghề y',gram:'-(으)ㄴ들, -(으)면 몰라도, -길래, -기나 하면',culture:'한국의 전통 의학: 동의보감과 사상의학 (Y học truyền thống của Hàn Quốc: Đông y bảo giám và y học tứ tượng)'},
 vocab:V(`가이드라인|sách hướng dẫn
(인식을) 고양하다|nâng cao (nhận thức)
고취시키다|cổ súy, khích động, cổ động
고혈압|cao huyết áp
골격을 이루다|hình thành cốt cách
급성 감염|truyền nhiễm cấp tính
난자|trứng; vết mổ cạn, vết rạch nông
내성이 생기다|hình thành tính kháng thuốc
내장|nội tạng
뇌사자|người bị chết não
대별되다|được phân loại
등재되다|được ghi vào, vào sổ
뜸을 뜨다|xông huyệt
레이저 시술|phẫu thuật laser
만병통치약|thuốc chữa bách bệnh
무력하다|không có sức, yếu ớt
무병장수|trường thọ vô bệnh, khỏe mạnh sống lâu
미세하다|nhỏ, cặn kẽ, chi li, kỹ lưỡng
배란기|kỳ rụng trứng
법제화|pháp chế hóa
부흥시키다|làm phục hưng, làm sống dậy
불임|không thể sinh nở
숙지하다|biết rõ, tỏ tường
슈퍼박테리아|siêu vi khuẩn
식물인간|người thực vật, người sống cuộc sống thực vật
신성장 동력|động lực trưởng thành mới
유치하다|trẻ con, vụng về, ngây thơ
이변|dị biến
입을 모으다|thống nhất ý kiến, đồng tình
자궁|tử cung
장수하다|trường thọ, sống lâu
장애|tàn tật
저술하다|viết sách, chấp bút
저칼로리|ít calo
집대성하다|sưu tập, sưu tầm
정자|tinh trùng
줄기세포|tế bào gốc
체질|thể chất
통용되다|thông dụng
합법화|hợp pháp hóa
항우울제|thuốc chống trầm cảm
화두가 되다|trở thành đề tài bàn tán, trở thành đề tài nóng hổi`),
 gram:[
 {t:'-(으)ㄴ들',m:'cho dù… thì cũng…',d:'Kết hợp với động từ và tính từ, biểu hiện nghĩa cho dù nội dung giả định ở vế trước được công nhận thì kết quả xảy ra ở vế sau cũng khác với dự kiến. Tương đương với nghĩa "cứ cho là… thì…" trong tiếng Việt. Khi kết hợp với danh từ có thể sử dụng ở dạng (이)ㄴ들.',
  ex:[['이제 와서 운동을 시작한들 무슨 소용이 있겠어요?','Giờ mới bắt đầu tập thể dục thì có ích gì?'],['의학이 발달한들 모든 질병을 극복할 수는 없을 것이다.','Dù y học phát triển cũng không thể chinh phục mọi bệnh tật.'],['이미 시기를 놓쳐서 지금 치료한들 완치되기는 어려울 거예요.','Đã lỡ thời điểm rồi, giờ có chữa cũng khó khỏi hẳn.']]},
 {t:'-(으)면 몰라도',m:'nếu là… thì không biết, chứ…',d:'Kết hợp sau động từ và tính từ, tương đương với biểu hiện "nếu là trường hợp/ nếu… thì chưa biết nhưng…", "nếu… thì tính sau nhưng…" trong tiếng Việt. Thường được dùng trong trường hợp tình huống ở vế sau có khả năng thực hiện khi giả định một tình huống không xảy ra hoặc trái ngược với tình huống hiện tại. Khi kết hợp với danh từ, có thể sử dụng dạng (이)면 몰라도.',
  ex:[['몸에 이상이 있으면 몰라도 병원에 가고 싶지 않아요.','Nếu cơ thể có bất thường thì không nói, chứ không thì tôi không muốn đi bệnh viện.'],['위중한 상태면 몰라도 가벼운 증상은 우선 개인병원으로 가세요.','Nếu tình trạng nghiêm trọng thì không nói, còn triệu chứng nhẹ thì cứ đến phòng khám tư trước.'],['건강 보험이 적용되면 몰라도 그렇지 않다면 의료비 부담이 클 거예요.','Nếu được bảo hiểm y tế chi trả thì không sao, chứ không thì gánh nặng viện phí sẽ lớn.']]},
 {t:'-길래',m:'vì… nên…, thấy… nên…',d:'Kết hợp sau động từ và tính từ, được sử dụng khi biểu hiện nguyên nhân, lý do hoặc cơ sở cho hành động của vế sau. Khi kết hợp với danh từ, có thể kết hợp với dạng (이)길래. Vế sau của câu không được sử dụng với dạng câu mệnh lệnh hoặc thỉnh dụ. Cấu trúc này chủ yếu thường được sử dụng trong văn nói, trong văn viết thường dùng ở dạng -기에.',
  ex:[['어제부터 감기 기운이 있길래 병원에 갔다 왔지.','Từ hôm qua có dấu hiệu cảm nên tôi đã đi bệnh viện.'],['동의보감은 어떤 책이길래 현대 의학에서도 주목을 받고 있을까?','Đông y bảo giám là cuốn sách gì mà cả y học hiện đại cũng chú ý?'],['사상의학이 뭐길래 사람들이 그렇게 관심을 갖는 거야?','Y học tứ tượng là gì mà mọi người quan tâm thế?']]},
 {t:'-기나 하면',m:'giá mà…, chỉ cần… thôi thì…',d:'Kết hợp sau động từ và tính từ, biểu hiện nghĩa nuối tiếc, đáng tiếc vì khó có kỳ vọng, mong đợi vào một việc gì đó mặc dù đó chỉ là điều nhỏ nhất. Tương đương với nghĩa tiếng Việt là "chỉ cần… thôi thì…", "ít nhất là nếu… thì…". Được sử dụng nhiều khi người nói ở trạng thái mong mỏi việc gì đó. Được sử dụng ở dạng (이)기나 하면 khi kết hợp sau danh từ.',
  ex:[['건강검진 비용이 싸기나 하면 한 번 받아 보라고 할 텐데…….','Giá mà phí khám sức khỏe rẻ thì tôi đã bảo bạn đi khám thử.'],['수술 후 재발률이 낮기나 하면 시도라도 할 텐데…….','Giá mà tỉ lệ tái phát sau phẫu thuật thấp thì ít ra cũng thử.'],['식습관이 좋기나 하면 다행이지만 그렇지 않기 때문에 건강이 염려된다.','Giá mà thói quen ăn uống tốt thì may, nhưng không nên lo cho sức khỏe.']]}]},
{n:12,ko:'인간과 자연',vi:'Con người và thiên nhiên',p:215,
 goal:{skill:'Nói về đặc tính của nhà kiểu truyền thống được phát triển phù hợp với khí hậu và đặc tính địa lý. Tìm hiểu sự ảnh hưởng mà môi trường tự nhiên tác động đến cuộc sống con người và nói về mối quan hệ đó',vocab:'Từ vựng liên quan đến phong thủy và trạm phát điện, khí hậu, đặc điểm địa lý, sự phân chia địa phương',gram:'-(으)나 마나, -건마는, -은/는 고사하고, -거니와',culture:'풍수지리 (Địa lý phong thủy)'},
 vocab:V(`견고하다|kiên cố
경험담|câu chuyện kinh nghiệm
고리타분|sự ngột ngạt, sự thiếu không khí
광택|sự sáng bóng
귀틀집|nhà nhỏ làm bằng cây gỗ ghép
극존칭|sự tôn trọng cao nhất
길하다|may mắn
껴입다|mặc chồng lên
너와|ván lợp nhà
너와집|nhà lợp ván
단열|sự cách nhiệt
당도|lượng đường, tiến đến
대대손손|nhiều đời
대비하다|đối phó
대청마루|sảnh có sàn gỗ (giữa hai phòng của nhà truyền thống Hàn)
동반|sự cùng nhau
모시|vải gai
무명 (옷감)|bông(vải)
물대기|sự tưới nước
발육|sự phát triển
방한용|dùng để chống lạnh
비옥하다|phì nhiêu, màu mỡ
산신|sơn thần
산신도|sơn thần đồ, bức tranh thần núi
산하|sự trực thuộc
삼베|vải dệt bằng cây gai dầu
생육|sinh sôi nảy nở
설비|thiết bị
소방방재청|Cơ quan quản lý tai nạn và cứu hỏa
속삭임|lời thầm thì
수납|sự thu nạp, sự cất giữ
스며들다|thấm qua, ngấm qua
억새|cỏ tranh
얽어매다|trói buộc
열전도율|độ dẫn nhiệt
엿보다|nhìn trộm
오감|ngũ giác
운세|vận may
월등하다|vượt trội, hơn hẳn
유독|có độc, đơn độc, duy nhất
인테리어|trang trí nội thất
일조 시간|lúc bình minh, thời gian lúc bình minh
잇다|nối liền, liên kết
잦다|thường xuyên xảy ra
저물다|trời tối, mặt trời lặn
정복하다|chinh phục
진상하다|cống nộp, tặng, dâng lên
쪼개다|chia nhỏ ra
천연두|bệnh đậu mùa
천체|thiên thể
케이스|cái hộp, trường hợp
풍토|phong thổ
한지|hanji, một loại giấy mỏng truyền thống của Hàn Quốc được làm bằng tay từ cây dâu tằm
헐렁하다|lỏng, không chặt, chùng, không căng, không khít, rời ra, lung lay, long ra, lòng thòng
험하다|hiểm trở, hiểm nguy`),
 gram:[
 {t:'-(으)나 마나',m:'có… cũng như không',d:'Gắn vào sau động từ, có nghĩa tương đương trong tiếng Việt là "có cũng như không, dù có làm cũng như không", thể hiện một việc vô ích hoặc sự không cần thiết phải làm hành vi nào đó vì dù có làm hay không cũng không có gì khác nhau.',
  ex:[['더운 지방은 보나 마나 온돌보다 마루가 발달하지 않았을까요?','Vùng nóng chắc chắn sàn gỗ phát triển hơn ondol, đúng không?'],['울릉도는 겨울에 눈이 하도 많이 와서 눈을 치우나 마나예요.','Ulleungdo mùa đông tuyết nhiều quá nên dọn tuyết cũng như không.'],['다른 사람의 보고서를 베끼는 숙제는 하나 마나예요.','Bài tập chép báo cáo của người khác làm hay không làm cũng như nhau.']]},
 {t:'-건마는',m:'tuy… nhưng…',d:'Gắn vào sau động từ và tính từ, có nghĩa tương đương trong tiếng Việt là "thế nhưng, nhưng mà", thể hiện sự xuất hiện của một sự kiện hay động tác nào đó ngược lại với những điều mong đợi hay lý giải từ một sự thật của mệnh đề trước đó.',
  ex:[['겨울에 눈이 오는 것은 당연한 일이건마는 올해는 예년보다 눈이 자주 내리는 것 같아 힘드네요.','Mùa đông có tuyết là chuyện đương nhiên nhưng năm nay tuyết rơi nhiều hơn mọi năm nên mệt.'],['할 일은 많건마는 일이 손에 잡히지 않아 큰일이에요.','Việc phải làm thì nhiều mà không làm nổi, thật là phiền.'],['이제는 부모님 마음을 이해할 만도 하건마는 아직도 철없는 행동을 하네요.','Đến lúc phải hiểu lòng cha mẹ rồi mà vẫn còn hành động thiếu suy nghĩ.']]},
 {t:'-은/는 고사하고',m:'nói gì đến…, đừng nói…',d:'Gắn vào sau danh từ, có nghĩa tương đương trong tiếng Việt là "nói gì đến…", có thể dùng thay thế với 은/는커녕, thể hiện ý "không cần nói điều ở mệnh đề trước thì hành vi ở sau cũng khó khăn hoặc không thể thực hiện".',
  ex:[['이 지역은 강수량이 적어 이모작은 고사하고 일모작도 쉽지 않습니다.','Vùng này lượng mưa ít, nói gì hai vụ, một vụ cũng không dễ.'],['임진강 하류 지역은 천연기념물인 철새들의 안식처인데 보호는 고사하고 오히려 자연을 훼손시키고 있어 큰 문제가 되고 있다.','Hạ lưu sông Imjin là nơi trú của chim di cư, đừng nói bảo vệ, còn đang phá hoại thiên nhiên nên thành vấn đề lớn.'],['이번 올림픽경기에서는 메달은 고사하고 본선에도 진출하지 못했다.','Ở kỳ Olympic này, chưa nói huy chương, còn không vào nổi vòng chung kết.']]},
 {t:'-거니와',m:'không những… mà còn…',d:'Gắn vào sau động từ hay tính từ, có nghĩa tương đương trong tiếng Việt là "…thêm vào đó", có nghĩa là "vừa công nhận nội dung phía trước và vừa công nhận sự thật cộng thêm ở phía sau", thể hiện ý "은/는 물론이고 이에 더 나아가, -기도 하고 또한 더욱이", thường dùng trong văn viết và ít dùng trong tiếng Hàn hiện đại.',
  ex:[['대구는 분지라서 여름은 무덥거니와 겨울은 매우 추워서 기온의 연교차가 심하다.','Daegu là vùng trũng nên mùa hè nóng mà mùa đông lại rất lạnh, chênh lệch nhiệt độ lớn.'],['갈매기들이 이곳을 찾는 것은 날씨가 따뜻하기도 하거니와 인근 바다에 먹잇감이 풍부하기 때문이다.','Hải âu đến đây vì vừa ấm vừa gần biển có nhiều mồi.'],['속담은 뜻이 분명한 것은 물론이거니와 간결하기도 하여 외우기 쉽다.','Tục ngữ không chỉ nghĩa rõ ràng mà còn ngắn gọn nên dễ thuộc.']]}]},
{n:13,ko:'정보와 통신',vi:'Thông tin và truyền thông',p:233,
 goal:{skill:'Nói về tình hình phát triển thông tin truyền thông và những vấn đề còn tồn tại. Nói đến sự phát triển về mặt kỹ thuật của thông tin truyền thông hiện đại và tính năng của nó',vocab:'Từ vựng về các loại hình thông tin truyền thông, từ vựng chuyên môn kỹ thuật thông tin truyền thông, từ vựng về dịch vụ ubiquitous, từ vựng về bảo vệ an toàn thông tin truyền thông',gram:'-(으)ㄹ 줄이야, -기 마련이다, -(으)ㄹ래야 -(으)ㄹ 수 없다, 도 -(으)려니와',culture:'정보 통신 기술의 발달에 따라 변화하는 한국인의 생활 (Cuộc sống của người Hàn Quốc thay đổi cùng với sự phát triển của công nghệ truyền thông thông tin)'},
 vocab:V(`결제|sự thanh toán
골치(가) 아프다|đau đầu
과속|vượt quá tốc độ
구현하다|thấy rõ
기틀|nền tảng, cơ bản
다짐하다|hứa, cam đoan
단속|kiểm soát, kiểm tra
당사자|đương sự, người có liên quan trực tiếp
대두하다|nổi lên, xuất hiện
미개봉|chưa công bố, chưa công khai
미아|đứa trẻ bị mất tích
방범|ngăn chặn tội phạm
뺑소니|hành động bỏ chạy
보급|cung cấp, phổ cập
분비물|nước bài tiết, chất bài tiết
비방|bí quyết
삽입|sự sáp nhập
상거래|giao dịch mua bán
상용|thường dùng
소모|tiêu thụ
손해배상|bồi thường tổn hại
수상하다|lạ, khác thường
스며들다|thấm vào
시가지|khu vực thành thị
악용|sử dụng với mục đích xấu
애플리케이션 (= 앱)|ứng dụng
연동하다|liên động
열람|sự nghiên cứu kỹ
유포|sự lan truyền
융합|sự dung hợp
위축되다|bị rút ngắn, bị nhỏ lại
익명성|tình trạng nặc danh
인수하다|nhận (bàn giao)
자기 계발|phát triển bản thân
자못|rất
저해|trở lực, chướng ngại
절도|tên trộm, sự trộm cắp
주치의|bác sĩ điều trị riêng
증대되다|được tăng lên
지배적이다|chiếm ưu thế, trội hơn hẳn
착용하다|dùng
촬영하다|quay hình, thu hình
침해|sự xâm hại
패러다임|mô thức
해상도|độ phân giải
헐값|giá cực rẻ (rẻ hơn giá vốn có)
현장|hiện trường
호출|còi hiệu
화두|chủ đề
화창하다|sáng, rõ ràng
황폐화되다|bị bỏ rơi, bị bỏ hoang`),
 gram:[
 {t:'-(으)ㄹ 줄이야',m:'ai ngờ… (không ngờ lại…)',d:'Kết hợp sau động từ, tính từ chỉ một tình huống hoặc một trạng thái không thể lường trước được. Cấu trúc này thường dùng khi nói về một việc ngoài dự kiến hoặc một tình huống mà người nói ngạc nhiên, bối rối. Cấu trúc này tương đương với biểu hiện "không ngờ là…, ai mà biết được là…, biết đâu được là…" trong tiếng Việt. Khi kết hợp với danh từ hoặc đại từ, được dùng ở dạng 일 줄이야.',
  ex:[['시골에서도 이렇게 인터넷이 빠를 줄이야.','Ai ngờ ở nông thôn mà mạng cũng nhanh thế này.'],['컴퓨터를 사러 전자 상가에 갔는데 그렇게 일찍 문을 닫을 줄이야.','Tôi đến khu điện tử mua máy tính, ai ngờ họ đóng cửa sớm vậy.'],['병원 건물이 지하철역에서 보여서 걸어갔더니 20분이나 걸렸다. 이렇게 멀 줄이야.','Thấy bệnh viện từ ga tàu nên đi bộ, mất những 20 phút. Không ngờ xa đến vậy.']]},
 {t:'-기 마련이다',m:'chắc chắn sẽ…, đương nhiên…',d:'Kết hợp sau động từ, tính từ biểu hiện nghĩa một việc nào đó hoặc một trạng thái nào đó xảy ra là đương nhiên. Cấu trúc này tương đương với biểu hiện "chắc chắn là…, đương nhiên là…" trong tiếng Việt. Cấu trúc này cũng có thể dùng ở dạng -게 마련이다.',
  ex:[['어려서부터 온라인 게임에 중독된 사람은 사회성이 부족하기 마련이야.','Người nghiện game online từ nhỏ thường sẽ thiếu tính xã hội.'],['한국 사람과 인터넷으로 채팅을 하다 보면 한국어 타자가 늘기 마련이에요.','Chat với người Hàn qua mạng thì chắc chắn gõ tiếng Hàn sẽ nhanh hơn.'],['아무리 성격이 긍정적인 사람이라도 큰 병에 걸리면 마음이 약해지기 마련이다.','Dù tích cực đến mấy, mắc bệnh nặng thì lòng cũng yếu đi.']]},
 {t:'-(으)ㄹ래야 -(으)ㄹ 수 없다',m:'muốn… cũng không thể…',d:'Kết hợp sau động từ biểu hiện nghĩa mặc dù có ý định thực hiện một việc gì đó nhưng có tình huống ngược lại với ý định đó xảy ra nên cuối cùng không thực hiện được ý định ban đầu. Tương đương với nghĩa "có muốn… thế nào đi nữa cũng không thể…, có bảo… cũng không thể…" trong tiếng Việt.',
  ex:[['인터넷 사기를 너무 많이 당해서 이제는 인터넷 사이트를 믿을래야 믿을 수 없다.','Bị lừa qua mạng nhiều quá nên giờ muốn tin các trang web cũng không tin nổi.'],['내 친구 집 대문 앞에는 크고 무서운 개가 두 마리나 있어서 들어갈래야 들어갈 수 없다.','Trước cổng nhà bạn tôi có hai con chó to dữ nên muốn vào cũng không vào được.'],['학교 앞 분식집에서 파는 떡볶이는 너무 맛있어서 지나갈 때마다 사먹지 않을래야 않을 수 없다.','Tteokbokki ở quán trước trường ngon quá nên mỗi lần đi qua muốn không mua cũng không được.']]},
 {t:'도 -(으)려니와',m:'đã… lại còn…',d:'Kết hợp sau động từ, tính từ, thể hiện nghĩa công nhận nội dung ở vế trước đồng thời thêm thông tin ở vế sau. Cấu trúc này thường được dùng trong trường hợp đã có một sự thật ở vế trước lại cộng thêm một sự thật khác được giải thích ở vế sau. Khi kết hợp với danh từ và đại từ, nó hoạt động ở dạng (이)려니와. Tương đương với nghĩa "đã… thêm vào đó lại… nên…" trong tiếng Việt.',
  ex:[['인터넷으로 제품을 구입하면 가격도 싸려니와 다양한 물건을 쉽게 비교해 볼 수 있어서 좋다.','Mua hàng qua mạng đã rẻ lại dễ so sánh nhiều loại nên tốt.'],['김 선생님은 얼굴도 예쁘시려니와 마음씨까지 고우셔서 학생들에게 인기가 많아요.','Cô Kim đã đẹp lại tốt bụng nên được học sinh yêu mến.'],['우리 집 강아지는 밥도 잘 먹으려니와 매일 한 시간씩 운동을 하기 때문에 아주 건강해요.','Chó nhà tôi ăn khỏe lại mỗi ngày vận động một tiếng nên rất khỏe.']]}]},
{n:14,ko:'현대사회의 문제',vi:'Các vấn đề của xã hội hiện đại',p:251,
 goal:{skill:'Nói về các vấn đề xã hội hiện đại của Hàn Quốc. Trao đổi về các vấn đề trong xã hội hiện đại và thảo luận về phương án giải quyết các vấn đề đó',vocab:'Từ vựng liên quan đến tỷ lệ thất nghiệp, tội phạm, cấu trúc và mâu thuẫn xã hội',gram:'을/를 막론하고, -(으)리라, -아/어 봤자, -(으)ㄹ망정',culture:'현대 한국 사회의 문제 (Các vấn đề của xã hội Hàn Quốc hiện đại)'},
 vocab:V(`가로채다|giành lấy, nắm lấy
간과하다|phớt lờ, vô tâm
감량시키다|giảm cân
감면|sự cắt giảm
감수하다|chịu đựng
개인주의|chủ nghĩa cá nhân
걸음마|bước đầu
고도 비만|sự béo phì cao độ
고용 창출|sự tạo việc làm
고질적|sự cố hữu, tính cố hữu, sự ăn sâu
공채|sự tuyển mộ rộng rãi
과밀|sự tập trung đông đúc
과잉보호|sự bảo hộ quá mức
굳이|một cách ngoan cố, một cách cứng nhắc
꺼려하다|lánh xa, tách rời
내몰리다|bị đẩy ra, bị tống ra
내분비적|nội tiết tố
다급해지다|trở nên cấp bách
독거노인|người già neo đơn
동서고금|đông tây kim cổ
모색하다|tìm kiếm
무기력하다|hôn mê, bất tỉnh
무용지물|người vô dụng, vật vô dụng
미흡하다|không đủ, thiếu, không thỏa mãn
방황하다|đi lang thang, đi lệch hướng
부정부패|sự thối nát, sự tham nhũng
사유재산|tài sản tư hữu
사칭하다|giả danh
솔선수범|gương mẫu, sự làm gương cho người khác noi theo
수법|phương pháp, cách thức
시급하다|cấp bách, nguy cấp
악성 댓글|lời bình phẩm ác ý
안주하다|an cư
야기되다|nảy sinh, xảy ra
약화시키다|làm cho xấu đi
언어 습득|tiếp nhận ngôn ngữ, học ngôn ngữ
위기감|cảm giác sợ hãi, cảm giác khủng hoảng
위협하다|uy hiếp
유발|sự dẫn đến
유아기|sơ sinh, giai đoạn sơ sinh
의식 전환|chuyển đổi/ thay đổi ý thức
이기주의|chủ nghĩa vị kỷ, suy nghĩ ích kỷ
입찰|sự đấu thầu, sự mời thầu
잔혹하다|độc ác, hung tợn
조성되다|được tạo dựng nên
증설|sự xây dựng thêm, sự trang bị thêm
중추|trung tâm, nhân
지급정지|đình chỉ thanh toán, tạm ngưng chi trả
지능화|sự linh hoạt hóa (của tội phạm)
진작부터|từ lâu rồi
체감|cảm giác (cảm nhận được bằng cơ thể)
추구하다|theo đuổi, mưu cầu
출범시키다|lên đường, rời bến
터무니없다|vô lý, không chính đáng
퇴치|sự triệt tiêu, sự hủy diệt
패륜 범죄|tội phạm trái luân thường đạo lý
학벌주의|chủ nghĩa học vị
학업 부진|học lực yếu
합병증|biến chứng
현저히|đáng chú ý, rõ ràng
혼재되다|bị trộn lẫn
힘 닿다|dùng hết sức, dùng hết quyền lực`),
 gram:[
 {t:'을/를 막론하고',m:'bất kể…, không phân biệt…',d:'Gắn vào sau danh từ, có nghĩa tương đương trong tiếng Việt là "không kể…", "bất chấp…", dùng khi không tính toán hoặc kén chọn việc này việc kia. Đây là dạng biểu hiện kết hợp sử dụng tiểu từ 을/를 và dạng ứng dụng 막론하고 của động từ 막론하다.',
  ex:[['지위의 높고 낮음을 막론하고 부정부패를 없애야 한다.','Bất kể địa vị cao thấp, phải diệt trừ tham nhũng.'],['현대사회에서는 남녀노소를 막론하고 스트레스를 받는다.','Trong xã hội hiện đại, bất kể già trẻ trai gái đều bị căng thẳng.'],['나는 범죄를 저지르면 이유를 막론하고 법에 따라 다스린다.','Tôi xử lý theo pháp luật khi có tội phạm, bất kể lý do.']]},
 {t:'-(으)리라',m:'chắc sẽ…, định sẽ…',d:'Gắn vào sau động từ hoặc tính từ, có nghĩa tương đương trong tiếng Việt là "định là sẽ…", "chắc là sẽ…", thể hiện ý định hoặc dự đoán của người nói.',
  ex:[['올해에는 꼭 취업하리라.','Năm nay nhất định tôi sẽ có việc làm.'],['그 문제는 보기에 심각하지 않으리라 생각되었다.','Vấn đề đó nhìn có vẻ không nghiêm trọng.'],['나이가 들어 생각이 많아지니 그저 앞만 보고 살아가리라 생각하던 시절이 그리웠다.','Khi tuổi cao thêm nhiều suy nghĩ, nhớ thời chỉ nghĩ cứ nhìn về phía trước mà sống.']]},
 {t:'-아/어 봤자',m:'dù có… cũng vô ích',d:'Gắn vào sau động từ, có nghĩa tương đương trong tiếng Việt là "cho dù là…", thể hiện ý "cho dù cho là cố gắng như thế đi nữa".',
  ex:[['아무리 성적이 좋아 봤자 영어를 못하면 한국에서는 취업하기 힘들다.','Điểm cao đến mấy mà không giỏi tiếng Anh thì ở Hàn khó xin việc.'],['전화를 하고 이메일을 보내 봤자 그분은 절대로 연락을 받지 않을 거예요.','Dù gọi điện hay gửi email, người đó cũng sẽ không liên lạc.'],['아동 복지 시설이 늘어나 봤자 아동 문제를 위한 근본적인 대책이 없으면 해결되지 않을 것이다.','Dù cơ sở phúc lợi trẻ em tăng, nếu không có biện pháp căn bản thì vấn đề vẫn không giải quyết.']]},
 {t:'-(으)ㄹ망정',m:'dù… nhưng không…, thà… chứ…',d:'Gắn vào sau động từ hoặc tính từ, có nghĩa tương đương trong tiếng Việt là "cho dù… nhưng…", "thà là… chứ…" dùng khi nhấn mạnh sự thật như thế nào đó ở vế sau hoàn toàn khác với suy nghĩ thông thường mặc cho sự thật ở câu về trước. Ngoài ra, cấu trúc này đứng sau động từ, còn được sử dụng khi muốn nhấn mạnh sự vững vàng không lay chuyển được của nội dung trong vế sau cho dù tình hình có tiêu cực thế nào đi nữa.',
  ex:[['혼자 사는 게 불편할망정 결혼을 하지는 않겠다.','Thà sống một mình bất tiện còn hơn không kết hôn.'],['나는 가난하게 살망정 불법적으로 돈을 벌진 않겠다.','Tôi thà sống nghèo chứ không kiếm tiền bất hợp pháp.'],['우리 회사는 작은 회사일망정 비정규직 보호법을 준수하는 기업이다.','Công ty chúng tôi dù nhỏ vẫn là doanh nghiệp tuân thủ luật bảo vệ lao động phi chính thức.']]}]},
{n:15,ko:'취업과 직장 생활',vi:'Tìm việc và sinh hoạt nơi công sở',p:269,
 goal:{skill:'Nghe câu chuyện về tìm việc làm, sinh hoạt nơi công sở và cho lời khuyên. Tìm hiểu về tìm việc làm, sinh hoạt nơi công sở, chiến lược tìm việc của sinh viên Hàn Quốc',vocab:'Từ liên quan đến tìm việc, làm việc và nghiệp vụ, chiến lược tìm việc, loại nghề nghiệp triển vọng trong tương lai',gram:'-기 나름이다, -는 김에, -는 둥 마는 둥, -(으)ㄴ/는걸요',culture:'한국 대학생의 취업 준비 (Sự chuẩn bị tìm việc làm của sinh viên Hàn Quốc)'},
 vocab:V(`간단 명료|súc tích, ngắn gọn
고갈|sự cạn kiệt, sự suy giảm
고령화|sự lão hóa, già hóa
고시원|Gosiwon, nơi ở để học thi
공모전|cuộc thi, hội thi, cuộc trưng bày
글로벌 시대|thời đại toàn cầu
공인 인증 영어 시험|kì thi công nhận năng lực tiếng Anh
답변|câu trả lời
말끝을 흐리다|phần cuối câu bị nói không rõ, phần cuối câu bị nói khó nghe
매출|doanh số bán hàng
무역 박람회|cuộc triển lãm thương mại
봉사 동아리|câu lạc bộ tình nguyện
비전|triển vọng
사회적 지명도|mức độ được biết đến về mặt xã hội
시니어 컨설턴트|nhà tư vấn cao cấp
심층 토론|sự thảo luận chuyên sâu
어투|phong cách nói, giọng nói
업무량|lượng công việc
웰스 매니저 (wealth manager)|tư vấn đầu tư quản lý tài chính
유망 직업군|nhóm công việc có triển vọng
일쑤이다|phổ biến, thông thường
직무 발전성|khả năng phát triển của vị trí công việc
직업 안정성|tính ổn định của công việc
진솔한|thẳng thắng, ngay thẳng
창의적|mang tính sáng tạo
포부|nguyện vọng, kế hoạch
행정고시|cuộc thi công chức cao cấp`),
 gram:[
 {t:'-기 나름이다',m:'tùy vào…',d:'Có thể dịch tương đương trong tiếng Việt là "tùy vào sự/ việc…", gắn vào sau động từ, thể hiện ý nghĩa một việc hay một hành vi nào đó có thể thay đổi tùy theo việc thực hiện công việc hay hành vi đó như thế nào.',
  ex:[['요즘 취직하기가 힘들다고 하지만 취직은 준비하기 나름이에요.','Dạo này nghe nói xin việc khó nhưng còn tùy cách chuẩn bị.'],['자신의 삶에 대하여 비관적인 사람이 많은데 행복은 생각하기 나름이에요.','Nhiều người bi quan về cuộc sống nhưng hạnh phúc tùy cách nghĩ.'],['비싼 카메라인데 너무 자주 망가져요. 아무리 좋은 것이라도 사용하기 나름이에요.','Máy ảnh đắt mà hay hỏng. Tốt đến mấy cũng tùy cách dùng.']]},
 {t:'-는 김에',m:'nhân tiện…',d:'Có thể dịch tương đương trong tiếng Việt là "nhân tiện, vào dịp…", gắn vào sau động từ, thể hiện ý nghĩa nhân dịp trong lúc làm một hành vi nào đó thì thực hiện luôn một việc có liên quan mà vốn không dự định trước. Cấu trúc -는 김에 được dùng đa dạng với các loại câu như câu trần thuật, câu hỏi, câu cầu khiến, câu mệnh lệnh. Lưu ý so sánh -는 김에 (nhân dịp làm một việc nào đó mà làm cùng thêm việc khác) với -는 길에 (nhân lúc đi tới địa điểm nào đó thì thực hiện thêm việc khác).',
  ex:[['언론사에서 인턴을 하는 김에 언론사 취업 노하우를 배워야겠어요.','Nhân dịp thực tập ở tòa soạn, tôi phải học cách xin việc ngành báo chí.'],['늦은 나이에 어렵게 공부를 다시 시작한 김에 다른 것들도 많이 배워보고 싶어요.','Đã bắt đầu học lại ở tuổi muộn, tôi muốn học thêm nhiều thứ khác.'],['미국으로 장기 출장을 가는 김에 주말에 캐나다에 잠깐 들러 친구를 만날까 해요.','Nhân chuyến công tác dài ngày sang Mỹ, tôi định cuối tuần ghé Canada gặp bạn.']]},
 {t:'-는 둥 마는 둥',m:'làm cho có, làm qua loa',d:'Có thể dịch tương đương trong tiếng Việt là "làm cũng như không làm, làm sơ sài, không làm gì cả, làm qua loa, làm cho có", gắn vào sau động từ, thể hiện ý nghĩa không làm chăm chỉ hoặc hoàn toàn không làm một hành vi nào đó. Khi diễn đạt tình huống ở quá khứ thì dùng -은 둥 만 둥 và tình huống ở tương lai thì dùng -을 둥 말 둥.',
  ex:[['뚜안 씨는 요즘 가족에 대한 그리움 때문에 회사 일을 하는 둥 마는 둥 해요.','Dạo này Tuấn nhớ gia đình nên làm việc công ty cho có lệ.'],['아침에 늦게 일어나서 밥을 먹는 둥 마는 둥 하고 집을 나오는 사람이 많아요.','Nhiều người dậy muộn rồi ăn qua loa rồi ra khỏi nhà.'],['밤새 보고서를 쓰느라고 잠을 자는 둥 마는 둥 했더니 의자에 앉기만 하면 졸음이 오네요.','Cả đêm viết báo cáo ngủ chẳng ra ngủ nên cứ ngồi xuống ghế là buồn ngủ.']]},
 {t:'-(으)ㄴ/는걸요',m:'có lẽ…, cơ đấy',d:'Có thể dịch tương đương trong tiếng Việt là "có lẽ, chắc là…", gắn vào sau động từ và tính từ, thể hiện ý nghĩa người nói nêu lên một sự thật mới biết nào đó hoặc suy nghĩ hay cảm xúc của bản thân. Tuy nhiên, thỉnh thoảng cấu trúc này cũng được dùng để nêu thêm căn cứ bổ sung mạnh mẽ cho điều được nêu ra trước đó, có thể dịch tương đương trong tiếng Việt là "cơ đấy, đấy chứ".',
  ex:[['오늘 오후까지 그 일을 다 끝내는 것은 힘들겠는걸요.','Hoàn thành hết việc đó trước chiều nay chắc khó đấy.'],['남 씨가 일을 하는 걸 보니 이젠 아무도 못 따라오겠는걸요.','Nhìn Nam làm việc, giờ chắc không ai theo kịp nữa đấy.'],['제가 한국어능력시험에서 5급을 받은 건 우연이 아니에요. 날마다 세 시간씩 한국어를 공부한걸요.','Tôi được cấp 5 TOPIK không phải ngẫu nhiên đâu, ngày nào cũng học ba tiếng đấy.']]}]}
];
const nghe={
1:{"a":[["삼대가 함께 살고 있어요.",["🏢 ở một mình","👨‍👩‍👧‍👦 ba thế hệ sống cùng nhau","🏖️ đi biển"],1],["핵가족이 늘고 있어요.",["🏠 gia đình hạt nhân tăng","🌳 nhiều cây","📚 nhiều sách"],0],["혼자 사는 노인이 많아요.",["🎓 sinh viên","⚽ cầu thủ","👴 nhiều người già sống một mình"],2],["맞벌이 부부가 아이를 맡겼어요.",["🍜 nấu ăn","👶 vợ chồng đi làm gửi con","🚌 đi xe"],1],["아이를 낳지 않는 부부가 늘었어요.",["💑 cặp vợ chồng không sinh con tăng","🌧️ mưa nhiều","🎂 tiệc"],0]],"b":{"l":["A: 요즘은 결혼해도 아이를 낳지 않는 부부가 많대요.","B: 양육비 부담이 크다 보니 그런 것 같아요.","A: 정부가 출산을 장려하는 정책을 더 만들었더라면 좋았을 텐데요.","B: 맞아요. 저출산은 사회 전체가 함께 해결해야 할 문제예요.","A: 앞으로 가족의 모습도 많이 달라지겠지요."],"s":[["아이를 낳지 않는 부부가 많습니다.","Nhiều cặp không sinh con.",true],["양육비 부담이 적습니다.","Chi phí nuôi con ít.",false],["저출산은 사회가 함께 해결할 문제입니다.","Sinh ít là việc xã hội cùng giải quyết.",true],["가족의 모습은 변하지 않을 것입니다.","Hình thái gia đình sẽ không đổi.",false]]},"c":{"l":["A: 요즘 시어머니와 며느리 사이에 갈등이 많대요.","B: 서로 생각하는 가족의 모습이 달라서 그럴 거예요.","A: 대화를 많이 하면 줄어들까요?","B: 서로 배려하는 마음이 있으면 충분히 줄어들 거예요.","A: 맞아요."],"q":[["Chủ đề?",["thời tiết","mua sắm","mâu thuẫn mẹ chồng nàng dâu"],2],["Nguyên nhân?",["khác biệt về quan niệm gia đình","giá cả","xe cộ"],0],["Giải pháp?",["chuyển nhà","đối thoại và quan tâm nhau","im lặng"],1]]},"d":{"r":"Khi patchim ㄱ gặp ㄴ, ㅁ thì biến thành [ㅇ]: 먹는 [멍는], 국물 [궁물], 작년 [장년]. Ví dụ 부모님 [부모님], 독립 [동닙].","w":["국물","작년","독립","먹는","막내"],"s":["작년에 결혼했어요.","국물이 맛있어요."]}},
2:{"a":[["과학자가 실험실에서 연구해요.",["🍳 đầu bếp","🎤 ca sĩ","🔬 nhà khoa học nghiên cứu trong phòng thí nghiệm"],2],["로봇이 공장에서 일해요.",["🌾 nông dân","🤖 robot làm việc ở nhà máy","🏊 vận động viên"],1],["우주선이 달에 도착했어요.",["🚀 tàu vũ trụ đến Mặt Trăng","🚗 xe hơi","🚲 xe đạp"],0],["인공지능이 번역을 해 줘요.",["📖 đọc sách","🍲 nấu ăn","💻 AI dịch giúp"],2],["백신 덕분에 병이 줄었어요.",["🍔 ăn nhanh","💉 nhờ vắc-xin bệnh giảm","🛌 ngủ"],1]],"b":{"l":["A: 요즘 인공지능이 사람의 일을 대신한다기에 걱정이 돼요.","B: 일자리가 줄어드는 탓에 걱정하는 사람이 많아요.","A: 하지만 새로운 직업도 생기지 않을까요?","B: 맞아요. 과학 기술을 잘 활용하고자 하는 노력이 필요해요.","A: 저도 공부를 더 해야겠어요."],"s":[["A는 인공지능 때문에 걱정합니다.","A lo vì AI.",true],["일자리가 늘어나고 있습니다.","Việc làm đang tăng.",false],["B는 기술을 잘 활용하자고 합니다.","B bảo hãy tận dụng công nghệ tốt.",true],["A는 공부를 그만두겠다고 합니다.","A nói bỏ học.",false]]},"c":{"l":["A: 이번 노벨 과학상 소식 들었어요?","B: 네, 새로운 의약품을 개발한 연구팀이 받았대요.","A: 앞으로 많은 환자들에게 도움이 되겠네요.","B: 연구에 오랜 시간이 걸렸다고 하더라고요.","A: 정말 대단해요."],"q":[["Tin tức gì?",["thể thao","giải Nobel khoa học","thời tiết"],1],["Nhóm nghiên cứu làm gì?",["dạy học","du lịch","phát triển thuốc mới"],2],["Nghiên cứu mất bao lâu?",["rất lâu","một ngày","một tuần"],0]]},"d":{"r":"Từ khoa học Hán Hàn: 과학 [과학], 실험 [시럼], 발명 [발명], 연구 [연구]. Chú ý nối âm: 실험 [시럼] (ㄹ nối sang ㅎ rồi nhẹ đi).","w":["과학","실험","발명","연구","미래"],"s":["과학이 발전했어요.","실험을 했어요."]}},
3:{"a":[["한글을 배우고 있어요.",["🔤 đang học Hangeul","🍳 nấu ăn","⚽ chơi bóng"],0],["사전을 찾아봤어요.",["📺 xem TV","🛒 mua đồ","📖 tra từ điển"],2],["발음 연습을 열심히 해요.",["🏃 chạy bộ","🗣️ luyện phát âm chăm chỉ","🎮 chơi game"],1],["외래어를 많이 써요.",["💬 dùng nhiều từ ngoại lai","🌳 trồng cây","🚗 lái xe"],0],["신조어를 몰라서 물어봤어요.",["🍜 ăn mì","🏊 bơi","❓ hỏi vì không biết từ mới"],2]],"b":{"l":["A: 한국어 높임말이 정말 어려워요.","B: 처음에는 어렵더라도 계속 연습하면 익숙해질 거예요.","A: 그럼 연습할 겸 같이 한국 드라마를 볼까요?","B: 좋고말고요. 자막 없이 보는 게 도움이 돼요.","A: 오늘 저녁에 시작해요."],"s":[["A는 높임말이 어렵다고 합니다.","A nói kính ngữ khó.",true],["B는 연습하지 말라고 합니다.","B bảo đừng luyện.",false],["두 사람은 드라마를 볼 계획입니다.","Hai người định xem phim.",true],["A는 드라마를 보기 싫어합니다.","A không muốn xem phim.",false]]},"c":{"l":["A: 요즘 영어 단어를 섞어서 말하는 사람이 많아요.","B: 외래어를 사용하는 것에 대해 어떻게 생각하세요?","A: 편리하지만 우리말이 사라질까 걱정돼요.","B: 저는 적당히 쓰는 건 괜찮다고 생각해요.","A: 균형이 중요하겠네요."],"q":[["Chủ đề?",["dùng từ ngoại lai","thời tiết","du lịch"],0],["A lo lắng gì?",["giá cả","tiếng Hàn thuần có thể biến mất","giao thông"],1],["B nghĩ sao?",["cấm hoàn toàn","không biết","dùng vừa phải thì được"],2]]},"d":{"r":"Patchim ㅂ + ㄴ/ㅁ thành [ㅁ]: 십만 [심만], 입니다 [임니다], 감사합니다 [감사함니다]. Nhớ nối âm khi nói nhanh.","w":["입니다","십만","합니다","갑니다","읍니다"],"s":["한국어입니다.","공부합니다."]}},
4:{"a":[["시를 한 편 낭송했어요.",["🍜 nấu mì","📜 ngâm một bài thơ","🚗 lái xe"],1],["소설책을 읽고 있어요.",["📖 đang đọc tiểu thuyết","🏊 bơi","🎮 chơi game"],0],["작가가 사인회를 열었어요.",["🏭 nhà máy","🚇 tàu điện","✍️ tác giả mở buổi ký tặng"],2],["서점에서 신간을 샀어요.",["🍎 mua táo","📚 mua sách mới ở hiệu sách","🎁 tặng quà"],1],["도서관에서 책을 빌렸어요.",["🏛️ mượn sách ở thư viện","🏥 khám bệnh","🏖️ ra biển"],0]],"b":{"l":["A: 김소월의 시 '진달래꽃' 읽어 봤어요?","B: 네, 읽고서 이별의 슬픔이 크게 느껴졌어요.","A: 그 시는 한국 사람들이 아이나 어른이나 할 것 없이 좋아한다고 해요.","B: 저도 외우고 싶을 정도로 아름다웠어요.","A: 다음에는 다른 시도 같이 읽어요."],"s":[["B는 '진달래꽃'을 읽어 봤습니다.","B đã đọc \"Hoa đỗ quyên\".",true],["그 시는 어른만 좋아합니다.","Chỉ người lớn thích bài thơ.",false],["B는 시가 아름답다고 생각합니다.","B thấy bài thơ đẹp.",true],["A는 시를 읽지 않으려고 합니다.","A không muốn đọc thơ.",false]]},"c":{"l":["A: 황순원의 '소나기'는 어떤 소설이에요?","B: 시골 소년과 소녀의 순수한 사랑 이야기예요.","A: 결말이 슬프다고 들었는데요.","B: 네, 읽고 나면 오래 여운이 남아요.","A: 꼭 읽어 봐야겠어요."],"q":[["Tác phẩm?",["\"Hoa đỗ quyên\"","\"Hong Gil-dong\"","\"Cơn mưa rào\""],2],["Nội dung?",["tình yêu trong sáng của cậu bé cô bé","trinh thám","lịch sử"],0],["Cảm giác sau khi đọc?",["buồn chán","dư âm kéo dài","tức giận"],1]]},"d":{"r":"Khi patchim ㄹ + ㄴ phát âm [ㄹㄹ]: 설날 [설랄], 실내 [실래]. Nhưng ㄴ + ㄹ trong từ Hán Hàn cũng [ㄹㄹ]: 신라 [실라], 난로 [날로].","w":["설날","신라","난로","실내","독후감"],"s":["설날에 만나요.","독후감을 썼어요."]}},
5:{"a":[["경복궁에서 사진을 찍었어요.",["🏖️ ra biển","🏭 nhà máy","🏯 chụp ảnh ở cung Gyeongbok"],2],["박물관에서 도자기를 구경했어요.",["🍜 ăn mì","🏺 ngắm đồ gốm ở bảo tàng","🚗 lái xe"],1],["탈춤 공연을 봤어요.",["🎭 xem biểu diễn múa mặt nạ","🎬 xem phim","⚽ đá bóng"],0],["문화재를 보호해야 해요.",["🛒 mua đồ","🍳 nấu ăn","🛡️ phải bảo vệ di sản văn hóa"],2],["유네스코 세계유산으로 지정됐어요.",["🚌 xe buýt","🌍 được UNESCO công nhận di sản thế giới","🏠 nhà ở"],1]],"b":{"l":["A: 한국의 문화유산 중에서 유네스코에 등재된 게 많다고 들었어요.","B: 네, 창덕궁과 석굴암 같은 곳이 유명해요.","A: 문화재를 보호하기는커녕 훼손하는 사람도 있다던데요.","B: 소중한 유산이니만큼 모두 아끼고 지켜야 해요.","A: 맞아요. 후손에게 잘 물려줘야지요."],"s":[["창덕궁은 유네스코에 등재되었습니다.","Changdeokgung được UNESCO công nhận.",true],["문화재를 훼손하는 사람은 없습니다.","Không ai phá hoại di sản.",false],["B는 문화유산을 보호해야 한다고 합니다.","B nói phải bảo vệ di sản.",true],["A는 문화재에 관심이 없습니다.","A không quan tâm di sản.",false]]},"c":{"l":["A: 제주도의 해녀 문화가 유네스코 무형문화유산이래요.","B: 바다에서 숨을 참으며 일하는 해녀들이 정말 대단하지요.","A: 지금은 해녀 수가 줄어서 걱정이에요.","B: 이 문화가 사라지는 수가 있으니 보존 노력이 필요해요.","A: 맞아요."],"q":[["Di sản nào được nhắc?",["Cung Gyeongbok","văn hóa nữ thợ lặn Jeju","Kim chi"],1],["Lo lắng gì?",["thời tiết","giá cả","số nữ thợ lặn giảm"],2],["Cần gì?",["nỗ lực bảo tồn","thêm du lịch","xây nhà"],0]]},"d":{"r":"Patchim ㄷ, ㅌ, ㅅ, ㅈ, ㅊ, ㅎ khi đứng cuối âm tiết đọc là [ㄷ]: 옷 [옫], 꽃 [꼳], 밖 [박], 부엌 [부억]. Khi nối nguyên âm thì đọc nối: 옷이 [오시].","w":["꽃","옷","밖","부엌","무형"],"s":["꽃이 피었어요.","밖에 나가요."]}},
6:{"a":[["유엔 회의에 각국 대표가 모였어요.",["🇺🇳 đại biểu các nước họp ở LHQ","🏖️ ra biển","🏭 nhà máy"],0],["해외 봉사 활동을 신청했어요.",["📺 xem TV","🍜 ăn mì","🤝 đăng ký tình nguyện nước ngoài"],2],["난민을 돕는 모금을 했어요.",["🛒 mua sắm","🎗️ quyên góp giúp người tị nạn","🎶 hát"],1],["두 나라가 협정을 맺었어요.",["📝 hai nước ký hiệp định","🍳 nấu ăn","🚗 lái xe"],0],["지구 온난화가 심해지고 있어요.",["❄️ trời lạnh","🌧️ mưa","🌡️ trái đất nóng lên"],2]],"b":{"l":["A: 이번 국제회의에서 기후 문제가 가장 큰 쟁점이더라고요.","B: 각국이 이해관계가 달라서 합의가 쉽지 않대요.","A: 개도국과 선진국의 입장 차이가 크지요?","B: 네, 하지만 서로 양보하면 해결될 법도 한데요.","A: 협력이 꼭 필요한 시대예요."],"s":[["기후 문제가 큰 쟁점입니다.","Biến đổi khí hậu là vấn đề lớn.",true],["각국 입장은 모두 같습니다.","Lập trường các nước giống nhau.",false],["협력이 필요하다고 말합니다.","Nói cần hợp tác.",true],["B는 합의가 쉽다고 말합니다.","B nói dễ đạt đồng thuận.",false]]},"c":{"l":["A: 한국도 개발도상국에 원조를 하고 있다고 들었어요.","B: 네, 교육과 보건 분야에 인적·물적 지원을 하고 있어요.","A: 한국 봉사단도 파견된다면서요?","B: 맞아요. 작은 도움이나마 현지 주민들에게 큰 힘이 된대요.","A: 의미 있는 일이네요."],"q":[["Hàn Quốc làm gì?",["viện trợ nước đang phát triển","đóng cửa","xuất khẩu vũ khí"],0],["Lĩnh vực?",["chỉ thể thao","giáo dục và y tế","chỉ du lịch"],1],["Tình nguyện viên?",["ở nhà","không có","được cử ra nước ngoài"],2]]},"d":{"r":"Từ Hán Hàn có ㄴ+ㄹ → [ㄹㄹ]: 원료 [월료], 신라 [실라]. 국제 [국쩨] (ㄱ + ㅈ căng âm), 협력 [혐녁].","w":["국제","협력","원조","난민","개입"],"s":["국제 사회에 협력해요.","원조를 받아요."]}},
7:{"a":[["월드컵 경기를 응원했어요.",["🍳 nấu ăn","⚽ cổ vũ trận World Cup","📚 học bài"],1],["선수가 금메달을 땄어요.",["🥇 vận động viên giành huy chương vàng","🥈 huy chương bạc","🏁 về cuối"],0],["마라톤 대회에 참가했어요.",["🏊 bơi","🚴 đạp xe","🏃 tham gia giải marathon"],2],["코치가 선수를 훈련시켜요.",["🍜 ăn mì","🧑‍🏫 huấn luyện viên huấn luyện","🎤 hát"],1],["경기장에 관중이 가득해요.",["🏟️ khán giả chật sân","🏠 nhà trống","🌧️ mưa"],0]],"b":{"l":["A: 요즘 운동을 시작했는데 무릎이 아파요.","B: 준비운동 없이 무리하게 하면 부상 당하기 십상이에요.","A: 그렇군요. 바쁠지라도 스트레칭은 꼭 해야겠어요.","B: 맞아요. 꾸준히 하는 것이 가장 중요해요.","A: 오늘부터 시작할게요."],"s":[["A는 무릎이 아픕니다.","A đau gối.",true],["B는 준비운동이 필요 없다고 합니다.","B nói không cần khởi động.",false],["꾸준한 운동이 중요합니다.","Tập đều đặn là quan trọng.",true],["A는 운동을 포기했습니다.","A bỏ tập.",false]]},"c":{"l":["A: 월드컵 때 거리 응원은 정말 대단했어요.","B: 붉은 옷을 입은 사람들이 광장에 가득 모였지요.","A: 스포츠가 사람들을 하나로 묶어 준다고 생각해요.","B: 맞아요. 승패를 떠나서 함께 즐기는 문화가 좋아요.","A: 다음 대회가 기대되네요."],"q":[["Chủ đề?",["thời tiết","nấu ăn","cổ vũ đường phố"],2],["Màu trang phục?",["đỏ","xanh","đen"],0],["Thể thao mang lại điều gì?",["chia rẽ","gắn kết mọi người","tiêu tốn thời gian"],1]]},"d":{"r":"Patchim ㄱ gặp ㅅ → căng âm: 경기 [경기], 득점 [득쩜], 축구 [축꾸]. Với tên môn thể thao: 농구 [농구], 수영 [수영], 야구 [야구].","w":["축구","득점","농구","야구","수영"],"s":["축구를 좋아해요.","득점을 했어요."]}},
8:{"a":[["국민이 투표를 했어요.",["🍜 ăn mì","🏊 bơi","🗳️ người dân bỏ phiếu"],2],["국회에서 법을 만들어요.",["🏭 nhà máy sản xuất","🏛️ Quốc hội làm luật","🎤 ca sĩ hát"],1],["대통령이 연설을 했어요.",["🎙️ tổng thống phát biểu","📺 xem TV","🚌 đi xe"],0],["선거 포스터가 붙어 있어요.",["🌳 cây xanh","🏠 nhà","📋 áp phích bầu cử dán"],2],["후보자가 토론을 해요.",["🏃 chạy bộ","💬 ứng viên tranh luận","🍳 nấu ăn"],1]],"b":{"l":["A: 이번 선거에 투표하러 갈 거예요?","B: 물론이죠. 투표하는 만큼 내 목소리를 낼 수 있으니까요.","A: 마음에 드는 후보가 없다는 사람도 있던데요.","B: 마음에 안 드는 사람을 찍을 바에야 기권하는 게 낫다고도 해요.","A: 그래도 참여하는 게 중요하다고 생각해요."],"s":[["B는 투표를 할 생각입니다.","B định đi bỏ phiếu.",true],["B는 투표가 중요하지 않다고 합니다.","B nói bỏ phiếu không quan trọng.",false],["A는 참여가 중요하다고 생각합니다.","A cho rằng tham gia là quan trọng.",true],["모두 마음에 드는 후보가 있습니다.","Ai cũng có ứng viên ưng ý.",false]]},"c":{"l":["A: 한국의 대통령 임기는 몇 년이에요?","B: 5년이고 한 번만 할 수 있어요.","A: 국회의원은요?","B: 4년이에요. 선거로 뽑는다면서요.","A: 맞아요. 지역구와 비례대표가 있어요."],"q":[["Nhiệm kỳ tổng thống?",["4 năm","5 năm","10 năm"],1],["Có thể tái đắc cử?",["có, nhiều lần","không biết","không, chỉ một lần"],2],["Nghị sĩ có mấy loại?",["khu vực và đại diện tỷ lệ","chỉ khu vực","chỉ toàn quốc"],0]]},"d":{"r":"Từ Hán Hàn về chính trị: 정치 [정치], 선거 [선거], 국회 [구쾨] (ㄱ + ㅎ thành [ㅋ]), 법원 [버붠]. Chú ý nối âm và bật hơi.","w":["국회","법원","정치","선거","투표"],"s":["국회에서 일해요.","투표를 했어요."]}},
9:{"a":[["월급을 은행에 저축했어요.",["🏦 gửi tiết kiệm lương ở ngân hàng","🍳 nấu ăn","🚌 đi xe"],0],["주식 가격이 올랐어요.",["📉 giá giảm","🌧️ mưa","📈 giá cổ phiếu tăng"],2],["환율이 올라서 여행 비용이 늘었어요.",["🏠 mua nhà","💱 tỉ giá tăng nên chi phí du lịch tăng","🎤 hát"],1],["물가가 올라서 장보기가 부담돼요.",["🛒 đi chợ thấy nặng vì giá tăng","😊 vui","🏃 chạy bộ"],0],["카드로 결제했어요.",["💵 trả tiền mặt","🎁 tặng quà","💳 thanh toán bằng thẻ"],2]],"b":{"l":["A: 요즘 물가가 너무 올라서 장 보기가 무서워요.","B: 월급은 그대로인데 지출만 늘었어요.","A: 이런 마당에 저축을 하기가 쉽지 않네요.","B: 그래도 가계부를 쓰면 지출을 줄일 수 있어요.","A: 오늘부터 써 봐야겠어요."],"s":[["물가가 올랐습니다.","Vật giá tăng.",true],["월급이 많이 올랐습니다.","Lương tăng nhiều.",false],["가계부를 쓰면 지출을 줄일 수 있습니다.","Ghi sổ chi tiêu giúp giảm chi.",true],["A는 가계부를 쓰지 않을 겁니다.","A sẽ không ghi sổ.",false]]},"c":{"l":["A: 주식 투자를 시작해 볼까 하는데 어떻게 생각해요?","B: 안전하게 하려면 저축을 하느니 차라리 펀드를 알아보는 게 좋을 수도 있어요.","A: 하지만 손해 볼 수도 있잖아요.","B: 그래서 여유 자금으로 해야 해요.","A: 신중하게 생각해 볼게요."],"q":[["A định làm gì?",["đầu tư cổ phiếu","mua nhà","du lịch"],0],["Rủi ro?",["không có","có thể bị lỗ","luôn lãi"],1],["Lời khuyên của B?",["vay nợ","bán nhà","dùng tiền nhàn rỗi"],2]]},"d":{"r":"Từ kinh tế: 경제 [경제], 주식 [주식] (ㄱ nhẹ), 저축 [저축], 투자 [투자]. Chú ý nối âm: 금리 [금니], 은행 [은행].","w":["금리","경제","주식","저축","투자"],"s":["금리가 올랐어요.","저축을 해요."]}},
10:{"a":[["박물관에서 유물을 봤어요.",["🍜 ăn mì","🏺 xem di vật ở bảo tàng","🏃 chạy"],1],["역사책을 읽고 있어요.",["📚 đang đọc sách lịch sử","🎮 chơi game","🍳 nấu ăn"],0],["삼일절에 태극기를 달았어요.",["🎄 trang trí cây","🎂 thổi nến","🇰🇷 treo cờ Hàn ngày 1/3"],2],["고궁을 관람했어요.",["🏖️ ra biển","🏯 tham quan cố cung","🏢 đi làm"],1],["독립운동가를 기념해요.",["🕊️ tưởng niệm nhà hoạt động độc lập","🎤 hát","🛒 mua sắm"],0]],"b":{"l":["A: 한국의 역사에 대해 더 알고 싶어요.","B: 먼저 조선 시대부터 공부해 보세요. 한글이 만들어진 때예요.","A: 일제강점기도 중요하다고 들었어요.","B: 네, 독립운동을 이해하는 데 꼭 필요해요.","A: 역사책을 한 권 추천해 주세요."],"s":[["A는 한국 역사를 더 알고 싶어 합니다.","A muốn biết thêm lịch sử Hàn.",true],["B는 현대사부터 공부하라고 합니다.","B bảo học từ hiện đại.",false],["한글은 조선 시대에 만들어졌습니다.","Hangeul được tạo thời Joseon.",true],["A는 책을 추천하고 싶지 않습니다.","A không muốn gợi ý sách.",false]]},"c":{"l":["A: 한국의 건국 신화가 궁금해요.","B: 단군 이야기가 유명해요. 하늘에서 내려온 환웅과 곰이 변한 웅녀의 이야기예요.","A: 곰은 쑥과 마늘을 먹었다면서요?","B: 네, 백 일 동안 동굴에서 참고 견뎠대요.","A: 정말 흥미로운 이야기네요."],"q":[["Thần thoại nhắc đến?",["Hồ Chí Minh","Sejong","Dangun"],2],["Gấu ăn gì?",["ngải cứu và tỏi","cơm","thịt"],0],["Thời gian chịu đựng?",["10 ngày","100 ngày","1 năm"],1]]},"d":{"r":"Tên riêng lịch sử: 단군 [단군], 고구려 [고구려], 백제 [백쩨], 신라 [실라], 조선 [조선]. Chú ý căng âm 백제 [백쩨] và biến âm 신라 [실라].","w":["단군","고구려","백제","신라","조선"],"s":["신라는 삼국 중 하나예요.","조선은 오백 년 이어졌어요."]}},
11:{"a":[["의사가 환자를 진찰해요.",["🍳 đầu bếp nấu","🏫 thầy dạy","🩺 bác sĩ khám bệnh nhân"],2],["정기 검진을 받으러 병원에 갔어요.",["🏖️ ra biển","🏥 đi bệnh viện khám định kỳ","🛒 mua sắm"],1],["약국에서 약을 샀어요.",["💊 mua thuốc ở hiệu thuốc","🍰 mua bánh","👕 mua áo"],0],["수술을 받고 회복 중이에요.",["🏃 chạy bộ","🎤 hát","🛏️ đang hồi phục sau phẫu thuật"],2],["예방 접종을 맞았어요.",["🎁 nhận quà","💉 tiêm phòng","📚 đọc sách"],1]],"b":{"l":["A: 요즘 계속 피곤해서 병원에 가 볼까 해요.","B: 어디가 아프길래 그렇게 피곤해요?","A: 딱히 아픈 곳은 없는데 잠을 못 자요.","B: 몸에 이상이 있으면 몰라도 먼저 생활습관부터 바꿔 보세요.","A: 일단 운동부터 시작해 볼게요."],"s":[["A는 요즘 피곤합니다.","A dạo này mệt.",true],["A는 특별히 아픈 곳이 있습니다.","A có chỗ đau cụ thể.",false],["B는 생활습관을 바꾸라고 합니다.","B bảo đổi thói quen sinh hoạt.",true],["A는 운동을 하지 않겠다고 합니다.","A nói sẽ không tập thể dục.",false]]},"c":{"l":["A: 요즘 줄기세포 치료가 화제라고 하던데요.","B: 네, 난치병 치료에 도움이 될 수 있다고 해서 주목받고 있어요.","A: 하지만 윤리적인 문제도 있다면서요?","B: 맞아요. 기술이 발전한들 윤리적 논의가 없다면 문제가 될 수 있어요.","A: 균형 있는 논의가 필요하겠네요."],"q":[["Chủ đề?",["du lịch","liệu pháp tế bào gốc","bóng đá"],1],["Vấn đề được nhắc?",["giá cả","giao thông","vấn đề đạo đức"],2],["Cần gì?",["thảo luận cân bằng","im lặng","ngừng hẳn"],0]]},"d":{"r":"Từ y học Hán Hàn: 의학 [의학], 치료 [치료], 진단 [진단], 수술 [수술]. Chú ý: 의 đọc [의] ở đầu từ, [에] khi là trợ từ sở hữu (예: 환자의 [환자에]).","w":["의학","치료","진단","수술","약국"],"s":["의학이 발전했어요.","약국에서 약을 샀어요."]}},
12:{"a":[["산에서 단풍을 구경했어요.",["🍁 ngắm lá đỏ trên núi","🏊 bơi ở biển","🍜 ăn mì"],0],["비가 와서 우산을 썼어요.",["☀️ nắng","❄️ tuyết","☔ mưa nên che ô"],2],["태풍 때문에 비행기가 취소됐어요.",["🎁 nhận quà","🌀 bão nên hủy chuyến bay","🍰 ăn bánh"],1],["한옥 마당에 앉아 있어요.",["🏡 ngồi ở sân nhà truyền thống","🏢 ở văn phòng","🚇 đi tàu"],0],["강가를 따라 걸었어요.",["🏋️ tập tạ","🎬 xem phim","🚶 đi dạo dọc bờ sông"],2]],"b":{"l":["A: 한옥은 왜 마루와 온돌이 모두 있어요?","B: 여름에는 시원하고 겨울에는 따뜻하게 지내려고 그랬어요.","A: 정말 기후에 맞게 지은 집이네요.","B: 네, 집을 지을 때 자연과 어울리게 하는 게 중요했어요.","A: 한번 가서 보고 싶어요."],"s":[["한옥에는 마루와 온돌이 있습니다.","Nhà hanok có sàn gỗ và ondol.",true],["마루는 겨울에 따뜻하게 하려고 만들었습니다.","Sàn gỗ làm để ấm mùa đông.",false],["한옥은 자연과 어울리게 지었습니다.","Hanok xây hài hòa với thiên nhiên.",true],["A는 한옥에 가고 싶지 않습니다.","A không muốn đi hanok.",false]]},"c":{"l":["A: 한국의 풍수지리는 무엇이에요?","B: 집이나 무덤을 지을 자리를 자연 조건으로 판단하는 전통 사상이에요.","A: 어떤 곳이 좋은 자리예요?","B: 뒤에는 산이 있고 앞에는 물이 흐르는 곳이 좋다고 해요.","A: 그래서 마을이 산 아래에 많군요."],"q":[["Phong thủy là gì?",["chọn vị trí theo điều kiện tự nhiên","trò chơi","món ăn"],0],["Vị trí tốt?",["sa mạc","núi sau, nước trước","giữa đường"],1],["Làng nằm ở đâu?",["trên biển","trong hang","dưới chân núi"],2]]},"d":{"r":"Từ về thiên nhiên: 자연 [자연], 바람 [바람], 기후 [기후], 풍수 [풍수]. Phụ âm ㅎ ở giữa từ rất nhẹ: 기후 [기후]. Chú ý 환경 [환경].","w":["자연","기후","풍수","환경","바람"],"s":["자연이 아름다워요.","바람이 불어요."]}},
13:{"a":[["스마트폰으로 사진을 찍었어요.",["📻 nghe radio","📱 chụp ảnh bằng điện thoại","🖨️ in giấy"],1],["컴퓨터로 이메일을 보냈어요.",["💻 gửi email bằng máy tính","🍳 nấu ăn","🚌 đi xe"],0],["인터넷으로 물건을 주문했어요.",["🏪 ra chợ","🎤 hát","🛒 đặt hàng qua mạng"],2],["화상 회의를 하고 있어요.",["🏃 chạy bộ","🎥 đang họp video","🍰 ăn bánh"],1],["비밀번호를 잊어버렸어요.",["🔑 quên mật khẩu","🎁 nhận quà","📚 đọc sách"],0]],"b":{"l":["A: 요즘 인터넷 뱅킹을 쓰는 사람이 많아졌어요.","B: 편하기도 하려니와 은행에 가지 않아도 되니까요.","A: 그래도 보안이 걱정돼요.","B: 비밀번호를 자주 바꾸면 안전하게 쓸 수 있어요.","A: 오늘 바로 바꿔야겠어요."],"s":[["인터넷 뱅킹을 쓰는 사람이 늘었습니다.","Người dùng internet banking tăng.",true],["B는 인터넷 뱅킹이 불편하다고 합니다.","B nói bất tiện.",false],["A는 보안을 걱정합니다.","A lo về bảo mật.",true],["A는 비밀번호를 바꾸지 않을 겁니다.","A sẽ không đổi mật khẩu.",false]]},"c":{"l":["A: 요즘 개인 정보 유출 뉴스가 많아요.","B: 맞아요. 인터넷을 쓰다 보면 개인 정보가 노출되기 마련이에요.","A: 어떻게 해야 안전할까요?","B: 의심스러운 링크는 열지 않고 비밀번호를 자주 바꾸세요.","A: 알겠어요. 조심해야겠네요."],"q":[["Chủ đề?",["du lịch","nấu ăn","rò rỉ thông tin cá nhân"],2],["Lời khuyên?",["không mở link khả nghi","mở mọi link","chia sẻ mật khẩu"],0],["Nên làm gì với mật khẩu?",["không bao giờ đổi","đổi thường xuyên","ghi lên tường"],1]]},"d":{"r":"Từ công nghệ: 인터넷 [인터넫], 컴퓨터 [컴퓨터], 비밀번호 [비밀번호], 정보 [정보]. Patchim ㅅ cuối âm đọc [ㄷ]: 인터넷 [인터넫].","w":["인터넷","컴퓨터","정보","통신","보안"],"s":["인터넷을 써요.","정보가 중요해요."]}},
14:{"a":[["일자리를 구하고 있어요.",["🎓 tốt nghiệp","🏖️ nghỉ mát","💼 đang tìm việc"],2],["사람들이 시위를 하고 있어요.",["🎉 tiệc","📢 mọi người đang biểu tình","🏃 chạy"],1],["출퇴근 시간에 길이 막혀요.",["🚗 giờ cao điểm kẹt xe","🍜 ăn mì","🛌 ngủ"],0],["노인 복지 센터가 생겼어요.",["🏫 trường mới","🏭 nhà máy","👵 có trung tâm phúc lợi người già"],2],["쓰레기를 분리수거해요.",["🎤 hát","♻️ phân loại rác","🛒 mua sắm"],1]],"b":{"l":["A: 요즘 청년 실업이 큰 문제라고 해요.","B: 맞아요. 아무리 열심히 준비해 봤자 일자리가 부족해요.","A: 정부가 대책을 마련해야 하지 않을까요?","B: 네, 기업과 함께 일자리를 늘리는 정책이 필요해요.","A: 저도 같은 생각이에요."],"s":[["청년 실업이 문제입니다.","Thất nghiệp thanh niên là vấn đề.",true],["일자리가 충분합니다.","Việc làm đầy đủ.",false],["정부가 대책을 마련해야 합니다.","Chính phủ cần có đối sách.",true],["B는 정책이 필요 없다고 합니다.","B nói không cần chính sách.",false]]},"c":{"l":["A: 한국은 저출산이 심각하다던데요.","B: 네, 아이를 키우는 비용 때문에 낳지 않으려는 사람이 많아요.","A: 정부는 어떤 지원을 하고 있어요?","B: 출산 지원금과 육아 휴직 제도를 확대하고 있어요.","A: 효과가 있으면 좋겠네요."],"q":[["Vấn đề được nói đến?",["giao thông","tỉ lệ sinh thấp","thời tiết"],1],["Lý do?",["thích sống một mình","không có nhà","chi phí nuôi con"],2],["Chính phủ hỗ trợ?",["trợ cấp sinh và nghỉ nuôi con","giảm lương","đóng cửa trường"],0]]},"d":{"r":"Từ về xã hội: 사회 [사회], 문제 [문제], 실업 [시렁] (nối âm), 고령화 [고령화], 출산 [출싼] (căng âm ㅅ). Chú ý nối âm 실업 [시렁].","w":["사회","문제","실업","출산","복지"],"s":["사회 문제가 많아요.","복지가 중요해요."]}},
15:{"a":[["면접을 보러 회사에 갔어요.",["🏢 đến công ty phỏng vấn","🏖️ nghỉ mát","🍜 ăn mì"],0],["이력서를 제출했어요.",["🎤 hát","🛒 mua sắm","📄 nộp sơ yếu lý lịch"],2],["회의 자료를 준비하고 있어요.",["😴 ngủ","📊 chuẩn bị tài liệu họp","🏃 chạy bộ"],1],["동료와 점심을 먹었어요.",["🍱 ăn trưa cùng đồng nghiệp","🎬 xem phim","🚌 đi xe"],0],["월급을 받았어요.",["🎁 tặng quà","📚 đọc sách","💵 nhận lương"],2]],"b":{"l":["A: 이번 주에 면접이 있다면서요?","B: 네, 긴장되지만 열심히 준비했어요.","A: 면접은 준비하기 나름이니까 너무 걱정하지 마세요.","B: 고마워요. 회사에 가는 김에 근처도 둘러보려고요.","A: 좋은 결과 있기를 바랄게요."],"s":[["B는 이번 주에 면접이 있습니다.","B có phỏng vấn tuần này.",true],["B는 준비를 하지 않았습니다.","B chưa chuẩn bị.",false],["A는 B를 격려합니다.","A động viên B.",true],["B는 회사에 가지 않을 겁니다.","B sẽ không đến công ty.",false]]},"c":{"l":["A: 직장 생활에서 가장 어려운 게 뭐예요?","B: 저는 사람들과의 관계가 제일 어려워요.","A: 저도 처음에는 그랬어요.","B: 어떻게 극복하셨어요?","A: 먼저 인사하고 먼저 도와주면 점점 나아져요."],"q":[["Điều khó nhất của B?",["quan hệ với mọi người","lương thấp","đi lại xa"],0],["A từng thế nào?",["không gặp khó","cũng gặp khó khăn như vậy","chưa đi làm"],1],["Lời khuyên của A?",["im lặng","nghỉ việc","chào và giúp đỡ trước"],2]]},"d":{"r":"Từ nơi làm việc: 직장 [직짱] (căng âm ㅈ), 회사 [회사], 면접 [면접], 월급 [월급]. Chú ý 직장 [직짱], 면접 [면접], 월급 [월급]. 취업 [취업].","w":["직장","회사","면접","월급","취업"],"s":["직장에 다녀요.","월급을 받았어요."]}}
};
window.KO_LV=window.KO_LV||{};
window.KO_LV[6]={lessons,nghe};
})();
