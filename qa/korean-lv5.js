(function(){
const V=s=>s.trim().split('\n').map(l=>l.split('|'));
const lessons=[
{n:1,ko:'만남과 교류',vi:'Gặp gỡ và giao lưu',p:17,
 goal:{skill:'Nói chuyện với người mình rất mang ơn; phỏng vấn. Giới thiệu các chương trình giao lưu văn hóa xã hội giữa các nước, nói về những cuộc gặp cá nhân đầy ý nghĩa',vocab:'Từ vựng về sự gặp gỡ và chia ly, giao lưu, văn hóa, nhân duyên',gram:'-게 (연결어미), -(으)ㄹ걸, (으)로 인해',culture:'옷깃만 스쳐도 인연 (Gấu áo chạm vào nhau cũng đã là duyên nợ)'},
 vocab:V(`강화|sự tăng cường, sự đẩy mạnh
개최|sự tổ chức
경제협력|sự hợp tác kinh tế
구축|việc xây dựng
글로벌 라운지(Global Lounge)|khu vực không gian dành cho các hoạt động quốc tế
내빈|khách quý
만찬|tiệc ăn tối
분야|lĩnh vực
뷔페식|tiệc buffet, tiệc đứng
십분 발휘하다|phát huy tối đa, phát huy hết
(인터뷰에) 응하다|ứng đáp, trả lời (phỏng vấn)
이민을 가다|đi di dân
자리잡다|nắm lấy, nắm giữ, chiếm giữ, xâm chiếm
(공부에/일에) 전념하다|toàn tâm toàn ý (vào việc học/vào công việc)
전역|chuyển đơn vị (quân đội), xuất ngũ
주관하다|chủ quản
중략|bỏ qua phần giữa (bài viết)
지속적|một cách liên tục
참가자|người tham gia
캠프|hội trại
포럼(Forum)|diễn đàn
형편|hoàn cảnh
후략|bỏ qua phần sau (bài viết)`),
 gram:[
 {t:'-게',m:'để, để được',d:'Gắn sau động từ hay tính từ, nghĩa "để, để được", dùng để thể hiện mục đích hay lý do của hành động ở mệnh đề sau. Mệnh đề trước -게 chính là mục đích dẫn đến hành động của mệnh đề sau. Khi diễn tả mục đích, kết quả, mức độ, phương cách của một hành động thì -게 có ý nghĩa giống như -도록.',
  ex:[['이 선생님께서는 제가 공부를 계속 할 수 있게 도와주셨습니다.','Thầy này đã giúp để tôi có thể tiếp tục học.'],['공부 좀 하게 조용히 해 주세요.','Xin hãy yên lặng để tôi học bài một chút.'],['늦지 않게 서둘러서 출발합시다.','Hãy nhanh lên để xuất phát cho khỏi muộn.']]},
 {t:'-(으)ㄹ걸',m:'phải chi, giá mà (hối tiếc)',d:'Gắn sau động từ, nghĩa "phải chi, giá mà", diễn tả sự hối hận hay tiếc nuối của người nói. Thường dùng để nói một mình. Ngoài ra còn dùng với bạn bè, người nhỏ hơn mình để diễn đạt phán đoán không chắc chắn, nghĩa "chắc có lẽ là".',
  ex:[['부모님이 한국으로 유학을 가라고 하셨을 때 유학을 갈걸.','Phải chi lúc bố mẹ bảo đi du học Hàn thì mình đi.'],['한국에 오기 전에 한국어 공부를 열심히 할걸.','Phải chi trước khi đến Hàn mình học tiếng Hàn chăm chỉ.'],['비도 안 오는데 우산을 괜히 가지고 왔네. 가져오지 말걸.','Trời không mưa mà mang ô làm gì. Biết thế đừng mang.']]},
 {t:'(으)로 인해',m:'do, bởi, vì',d:'Gắn sau danh từ, nghĩa "do, nhờ, bởi", diễn tả nguyên nhân hay lý do của một tình trạng nào đó. Chủ yếu dùng trong văn viết hoặc ở những nơi trang nghiêm. Có thể lược bỏ 인해 và chỉ dùng (으)로.',
  ex:[['저는 박 선생님과의 특별한 인연으로 인해 한국에 오게 되었습니다.','Do mối duyên đặc biệt với thầy Park mà tôi đã đến Hàn Quốc.'],['우천으로 인해 경기가 취소되었습니다.','Do trời mưa nên trận đấu đã bị hủy.'],['강풍으로 인해 비행기 출발이 지연되고 있습니다.','Do gió mạnh nên chuyến bay đang bị hoãn.']]}]},
{n:2,ko:'서울',vi:'Seoul',p:35,
 goal:{skill:'So sánh và nói về hiện tại và quá khứ của Seoul. Tìm hiểu những đặc trưng và vai trò chức năng của thủ đô Seoul',vocab:'Từ vựng liên quan đến lịch sử, văn hóa, du lịch, sự thay đổi',gram:'-(으)ㄴ/는 만큼, -(으)ㄹ 뿐이다, (으)로서',culture:'서울의 역사 (Lịch sử của Seoul)'},
 vocab:V(`개칭되다|được đổi tên
계기|cơ hội
고령화|sự lão hóa dân số
광복|sự độc lập, sự quang phục
대로(큰 도로)|đại lộ
도약|sự nhảy vọt lên
둔화되다|sự chậm lại
밴드 음악|nhạc nhóm
삼국시대(고구려, 백제, 신라)|thời kỳ tam quốc (Gokuryo, Baekjae, Shilla)
세대원|nhân khẩu (những người cùng số hộ khẩu với chủ hộ)
시급하다|cấp bách
~시대|thời đại, thời kỳ ~
고려 시대|thời kỳ Goryo
조선 시대|thời kỳ Chosun
요충지|điểm chính, vùng trọng yếu
(행사를) 유치하다|thu hút
위상을 높이다|nâng cao vị trí
유래되다|được lưu truyền
인구밀집|mật độ dân cư cao, sự phân bố dân cư dày đặc
저렴하다|phải chăng, vừa phải, hợp lý (giá cả)
출산율|tỉ lệ sinh sản
토속상품|sản phẩm truyền thống, đặc sản của địa phương
통합 관람제|khu tham quan tổng hợp
풍물|phong cảnh, nét đặc sắc phong cảnh hay đặc trưng văn hóa một địa phương
하회탈|mặt nạ truyền thống ở vùng Hahoe`),
 gram:[
 {t:'-(으)ㄴ/는 만큼',m:'đến mức, tương xứng với',d:'Gắn sau động từ, tính từ hay danh từ, nghĩa "bằng với, xứng với, giống như, đến mức", dùng để so sánh nội dung của vế trước hay một mức độ, một số lượng tương đương giữa vế sau và vế trước. Cũng dùng để nói "căn cứ" hay "nguyên nhân" của nội dung vế sau.',
  ex:[['경주는 유명한 관광지인 만큼 매년 그곳을 찾는 방문객 수도 증가하고 있다.','Gyeongju là điểm du lịch nổi tiếng nên lượng khách đến mỗi năm cũng tăng.'],['서울은 역사가 긴 만큼 많은 변화와 발전을 해왔고 지금에 이르렀다.','Seoul lịch sử lâu đời nên đã trải qua nhiều thay đổi, phát triển đến hôm nay.'],['주말에는 외국인 관광객이 붐비는 만큼 다양한 언어로 안내를 합니다.','Cuối tuần khách nước ngoài đông nên hướng dẫn bằng nhiều ngôn ngữ.']]},
 {t:'-(으)ㄹ 뿐이다',m:'chỉ, chỉ là',d:'Gắn sau động từ, tính từ, nghĩa "chỉ, chỉ là", diễn tả một sự việc không hơn không kém so với vế trước. Tương tự có -(으)ㄹ 따름이다. -(으)ㄹ 뿐이다 dùng trong văn viết hay văn nói, còn -(으)ㄹ 따름이다 dùng trong văn viết hay hoàn cảnh trang nghiêm.',
  ex:[['이곳에는 전에 작은 집들만 있었을 뿐, 큰 아파트는 찾아볼 수 없었어요.','Ở đây trước chỉ có nhà nhỏ, không thấy chung cư lớn.'],['함께 여행 온 그 친구는 쇼핑만 할 뿐이었고 다른 것에는 관심이 없었다.','Người bạn đi cùng chỉ lo mua sắm, không quan tâm gì khác.'],['아니요, 그냥 TV드라마나 영화에서만 서울을 봤을 뿐이에요.','Không, tôi chỉ nhìn thấy Seoul qua phim truyền hình hoặc điện ảnh thôi.']]},
 {t:'(으)로서',m:'với tư cách là',d:'Gắn sau danh từ, nghĩa "với tư cách là", thể hiện thân phận, vị trí hay tư cách của danh từ đứng trước. Khác (으)로써 nghĩa là "bằng cách", chỉ phương pháp, phương tiện.',
  ex:[['한강은 한국의 대표적인 강으로서 서울의 중심을 동서로 가로지른다.','Sông Hàn là con sông tiêu biểu của Hàn Quốc, chảy ngang trung tâm Seoul theo hướng đông tây.'],['서울은 한국의 수도로서 정치, 경제, 문화 등 여러 기능의 중심지이다.','Seoul là thủ đô nên là trung tâm của nhiều chức năng như chính trị, kinh tế, văn hóa.'],['명동은 서울의 쇼핑 일번지로서 관광객이 많이 찾는 곳이야.','Myeongdong là khu mua sắm số một của Seoul nên nhiều khách du lịch đến.']]}]},
{n:3,ko:'현대인의 건강',vi:'Sức khỏe của người hiện đại',p:53,
 goal:{skill:'Nói về những thói quen trong việc giữ gìn sức khỏe. Tìm hiểu về những vấn đề liên quan đến việc quản lý sức khỏe của người hiện đại',vocab:'Từ vựng liên quan đến dược phẩm, thói quen ăn uống, bệnh và triệu chứng; thực phẩm; sức khỏe',gram:'-(으)ㄴ 채로, -(으)ㄹ 수밖에 없다, -되',culture:'사상의학 (Y học cổ truyền chữa bệnh theo thuyết Tứ tượng và cơ địa mỗi người)'},
 vocab:V(`각종|các loại
거르다|lọc ra, bài tiết ra
금물|điều cấm kỵ
기름지다|béo, có nhiều mỡ
뚫리다|đục lỗ
배출하다|thải ra, bỏ ra
보폭|một bước dài
부각되다|được thêm vào
부서지다|bị gãy
부작용|tác dụng phụ
분해되다|hòa tan
뻥(의성어)|đùng (từ tượng thanh)
삼가다|cẩn thận, dè dặt, tránh
서구화|Âu hóa
섭취|(sự) ăn vào, nuốt vào
수면|giấc ngủ
습관적|theo thói quen
억제하다|đè nén, kềm chế
열량|ca-lo
위산|men chua bao tử
자연 친화적|mang tính gần gũi với tự nhiên
장애|trở ngại
제철|theo mùa, đúng mùa
조절하다|điều chỉnh
중독|bị nghiện
카페인|ca-phê-in, chất caffeine
함유되다|chứa trong, bao gồm
호르몬|hoóc-môn
활력|sinh lực, sinh khí`),
 gram:[
 {t:'-(으)ㄴ 채로',m:'giữ nguyên trạng thái, cứ để vậy mà…',d:'Gắn sau động từ, nghĩa "giữ nguyên trạng thái, trong trạng thái, để nguyên, để y vậy", thể hiện một hành vi nào đó vẫn được giữ nguyên trạng thái đang tiến hành và tiếp nối bởi nội dung của mệnh đề phía sau. Không dùng ở thì hiện tại hay dự đoán điều gì đó sẽ xảy ra trong tương lai.',
  ex:[['책을 읽다가 눈을 감은 채로 잠시 생각에 잠겼습니다.','Đang đọc sách tôi nhắm mắt chìm vào suy nghĩ một lúc.'],['그 사람은 고개를 숙인 채로 아무 말도 하지 않았어요.','Người đó cúi đầu, không nói một lời.'],['밥을 많이 먹은 채로 계속 앉아 있으니 속이 더부룩합니다.','Ăn nhiều cơm rồi cứ ngồi mãi nên bụng đầy khó chịu.']]},
 {t:'-(으)ㄹ 수밖에 없다',m:'chỉ còn cách…, không thể không…',d:'Gắn sau động từ hay tính từ, nghĩa "không thể nào khác được, chỉ còn có cách là…", diễn tả ngoài cách đó không còn cách nào khác.',
  ex:[['운동을 하지 않으면 건강이 나빠질 수밖에 없지요.','Không tập thể dục thì sức khỏe chắc chắn xấu đi.'],['아무리 참으려고 해도 너무 화가 나서 화를 낼 수밖에 없었어요.','Dù cố nhịn đến mấy cũng quá tức nên không thể không nổi giận.'],['오늘 아침에 지각을 했는데 교실에 들어갈 용기가 나지 않아 교실 밖에서 기다릴 수밖에 없었다.','Sáng nay đến muộn mà không dám vào lớp nên đành đứng chờ ngoài.']]},
 {t:'-되',m:'nhưng mà, với điều kiện là…',d:'Gắn sau động từ hay tính từ, nghĩa "nhưng mà, nhưng với điều kiện là…", dùng để thể hiện ý công nhận một việc nào đó nhưng đồng thời cũng đưa ra thêm điều kiện cho sự việc đó. Ngoài ra còn dùng để mô tả và giải thích cụ thể nội dung liên quan đến một sự thật. Thường dùng trong văn viết và mang phong thái lịch sự.',
  ex:[['운동을 하되 자신에게 맞는 운동을 하는 것이 필요하다.','Cần tập thể dục nhưng phải chọn môn hợp với mình.'],['하고 싶은 것을 하되 자신의 행동에 책임을 져야 합니다.','Được làm điều mình muốn nhưng phải chịu trách nhiệm cho hành động của mình.'],['짠 음식을 드시되 너무 많이 드시지는 마세요.','Có thể ăn đồ mặn nhưng đừng ăn quá nhiều.']]}]},
{n:4,ko:'사회와 봉사',vi:'Xã hội và tình nguyện',p:71,
 goal:{skill:'Thảo luận về việc tính điểm thi đua khi tham gia hoạt động tình nguyện. Tìm hiểu về đa dạng nhiều loại hình của hoạt động tình nguyện nhằm tạo ra một xã hội cùng chia sẻ',vocab:'Từ vựng về hoạt động từ thiện, người hoạt động từ thiện, các trang thiết bị phúc lợi, người khó khăn quanh mình',gram:'-아/어다가, -았/었더니, -자면',culture:'한국의 자원 봉사 (Hoạt động tình nguyện của sinh viên Hàn Quốc)'},
 vocab:V(`결식아동|trẻ em thiếu ăn
공동 경작|canh tác tập thể
덕목|đức hạnh, phẩm hạnh
몸소|bản thân, với tư cách cá nhân
문맹 퇴치|xóa nạn mù chữ
미덕|mỹ đức, đức tính tốt đẹp
미풍양속|thuần phong mỹ tục
상류층|tầng lớp thượng lưu
상부상조|sự tương trợ giúp đỡ lẫn nhau
소질|tư chất, bẩm chất, tố chất
영예|vinh dự
육훈|lục huấn, sáu điều giáo huấn
인도주의 사상|tư tưởng nhân đạo chủ nghĩa
인색하다|hà tiện, keo kiệt
주축을 이루다|xây dựng được khung nền tảng
차츰|dần dần
탈바꿈|chuyển đổi, biến đổi, biến hóa
환원하다|khôi phục, phục hồi, trùng tu
후원자|nhà tài trợ`),
 gram:[
 {t:'-아/어다가',m:'… rồi (mang đến nơi khác)…',d:'Gắn sau động từ, nghĩa "…rồi…", diễn tả việc hoàn thành một hành động nào đó xong, rồi mang kết quả của hành động đó đến một nơi khác để thực hiện một hành động khác. Có thể dùng thay thế cấu trúc -아/어다가 bằng -아서/어서 hay -아/어 가지고, nhưng không thể hiện phương pháp, phương tiện, lý do hay nguyên nhân. Khi viết ngắn có thể lược thành -아/어다.',
  ex:[['일요일에는 집에서 밥을 지어다가 노숙자에게 주는 봉사자를 종종 볼 수 있다.','Chủ nhật hay thấy tình nguyện viên nấu cơm ở nhà rồi mang đến cho người vô gia cư.'],['길가에 피어 있는 꽃을 꺾어다가 꽃병에 꽂아 두었다.','Tôi hái hoa nở bên đường rồi cắm vào bình.'],['학교가 끝나면 은행에 들러서 돈을 좀 찾아다가 어머니께 드려야 해요.','Tan học tôi ghé ngân hàng rút tiền rồi đưa mẹ.']]},
 {t:'-았/었더니',m:'thế mà…, hóa ra…',d:'Gắn sau động từ, có hai cách dùng. Một là khi nói về sự việc diễn ra trễ hơn so với sự việc khác trong quá khứ, dịch là "thế nhưng… đã rồi". Hai là khi nói về nguyên nhân hoặc lý do dẫn đến kết quả nào đó trong quá khứ, dịch là "thế là…". Chủ ngữ của vế trước thường là ngôi thứ nhất.',
  ex:[['이번 행사에 자원 봉사를 하려고 지원서를 보냈더니 벌써 마감이 되었다고 연락이 왔네요.','Tôi gửi đơn tình nguyện cho sự kiện này thì họ báo đã hết hạn rồi.'],['오랜만에 일찍 일어나서 학교에 갔더니 휴강되었다.','Lâu rồi mới dậy sớm đến trường, hóa ra nghỉ học.'],['냉장고에 오래 두었던 과일을 꺼내 먹었더니 배가 아파요.','Ăn trái cây để trong tủ lạnh lâu nên đau bụng.']]},
 {t:'-자면',m:'nếu muốn… thì…',d:'Gắn sau động từ, nghĩa "nếu như muốn cùng…, nếu như muốn…", diễn tả một sự giả định về một ý đồ hay một mục đích nào đó, hoặc đưa ra tình huống dự đoán trước và nói lên điều kiện ở vế sau. Không dùng chung với thể phủ định như 못 hoặc -지 못하다, -지 말다. Có thể thay bằng -(으)려면.',
  ex:[['그 나라 사람들을 배고픔에서 구하자면 지금보다 훨씬 많은 구호기금이 필요해요.','Muốn cứu người dân nước đó khỏi đói thì cần nhiều quỹ cứu trợ hơn hiện nay.'],['컴퓨터 타자 속도를 늘리자면 열심히 연습하는 수밖에 없다.','Muốn tăng tốc độ đánh máy thì chỉ còn cách luyện tập chăm chỉ.'],['기말 시험에서 좋은 점수를 받자면 지금보다 두 배는 더 열심히 노력해야 한다.','Muốn đạt điểm cao kỳ thi cuối kỳ thì phải nỗ lực gấp đôi hiện nay.']]}]},
{n:5,ko:'뉴스와 신문',vi:'Tin tức và báo chí',p:89,
 goal:{skill:'Nói về ưu điểm của mỗi loại phương tiện, thảo luận dạng tán thành và phản đối việc phải trả tiền khi xem tin trên mạng. Tìm hiểu về sự gia tăng số người xem tin tức trên mạng, phương tiện thông tin đại chúng và các loại hình của báo',vocab:'Từ liên quan đến phương tiện thông tin, báo chí, nhà báo và các bài báo',gram:'-고 말다, -(ㄴ/는)다지요?, -는 한',culture:'한국의 주요 일간지 (Những tờ báo hàng ngày của Hàn Quốc)'},
 vocab:V(`검증|sự kiểm chứng
금남|cấm nam, những ngành học không dành cho nam
길들여지다|được huấn luyện, được dạy dỗ
논란|sự tranh cãi, sự bàn tán
네티켓|netiquette, phép lịch sự trên mạng, phép xã giao đúng đắn trên mạng
대담|sự đối thoại, buổi tọa đàm, buổi nói chuyện
대폭|mạnh mẽ
독자적|độc đáo, riêng
몰리다|dồn vào, gom vào
무가지(무료 신문)|báo miễn phí, báo tặng
상호작용성|tính tương tác
선별적|mang tính lựa chọn
성역할|vai trò của giới tính, vai trò của phái
섹션(section)|bộ phận, phần
속보성|tính gây sốc, tính giật gân
순방|chuyến viếng thăm, sự viếng thăm
숨지다|tắt thở
악플(악성댓글)|câu đáp từ có ác ý, lời bình có ác ý
앤틱(antique)|lỗi thời, cổ xưa
오락성|tính giải trí
유가지(유료 신문)|báo bán, báo có tính tiền
자체적으로|mang tính tự mình, mang tính tự bản thân
정제|sự tinh lọc
제약|sự hạn chế
종속|sự lệ thuộc, sự phụ thuộc
주류|chiều hướng chính
주저하다|ngần ngại, do dự
합의점|điểm thống nhất chung
해당|(sự) thích hợp, phù hợp, ứng với
허물다|đánh ngã, hạ gục
현장감|cảm giác thật với hiện trường, cảm giác thật
희귀하다|hiếm có, quý hiếm`),
 gram:[
 {t:'-고 말다',m:'cuối cùng thì, rốt cuộc là…',d:'Gắn sau động từ, nghĩa "cuối cùng thì, kết cuộc thì", dùng để diễn tả sự tiếc nuối vì một việc nào đó đã xảy ra ngoài ý muốn, hoặc một kết quả đạt được sau quá trình phấn đấu vất vả. Có khi dùng -고 말겠다 để thể hiện ý chí mạnh mẽ muốn làm một việc gì đó của người nói, lúc này chủ ngữ luôn ở ngôi thứ nhất.',
  ex:[['급하게 뛰어가다가 옷에 커피를 쏟고 말았어요.','Chạy vội nên cuối cùng làm đổ cà phê lên áo.'],['며칠 동안 밤을 새워서 보고서를 다 끝내고 말았어요.','Thức mấy đêm liền cuối cùng cũng viết xong báo cáo.'],['다음 시험에서는 꼭 일등하고 말겠습니다.','Kỳ thi tới tôi nhất định phải đứng nhất.']]},
 {t:'-(ㄴ/는)다지요?',m:'nghe nói… phải không?',d:'Gắn sau động từ hay tính từ, nghĩa "nghe nói… phải không?", người nói dùng để hỏi lại hoặc kiểm tra lại thông tin mà mình đã biết. Động từ không patchim hoặc ㄹ dùng -ㄴ다지요?, có patchim dùng -는다지요?, sau 있다, 없다 hay tính từ dùng -다지요?, sau 이다, 아니다 dùng -(이)라지요?.',
  ex:[['이번 주에 한 달 예정으로 대통령이 유럽 순방을 떠난다지요?','Nghe nói tuần này tổng thống lên đường thăm châu Âu một tháng, phải không?'],['토마토와 마늘이 세계 10대 건강 음식 중 하나라지요?','Nghe nói cà chua và tỏi nằm trong 10 món ăn tốt cho sức khỏe thế giới à?'],['제주도는 봄에 유채꽃이 노랗게 피어서 아주 아름답다지요?','Nghe nói đảo Jeju mùa xuân hoa cải nở vàng rất đẹp phải không?']]},
 {t:'-는 한',m:'chừng nào… thì, miễn là…',d:'Gắn sau động từ, nghĩa "trong trường hợp, chỉ với điều kiện", diễn tả điều kiện, tiền đề hay yêu cầu về một hành động hay một trạng thái nào đó. Cũng có dạng 될 수 있는 한 hoặc 가능한 한 (hết mức có thể).',
  ex:[['양측이 서로 양보하지 않는 한 합의점에 도달할 수 없을 거예요.','Chừng nào hai bên không nhượng bộ thì không thể đạt điểm chung.'],['뉴스에서 사실을 정직하게 보도하는 한 사람들은 언론을 신뢰할 겁니다.','Chừng nào bản tin đưa tin trung thực thì người dân sẽ tin báo chí.'],['유료 회원으로 가입하지 않는 한 볼 수 없어요.','Nếu không đăng ký thành viên trả phí thì không xem được.']]}]},
{n:6,ko:'역사 속의 인물',vi:'Nhân vật trong lịch sử',p:107,
 goal:{skill:'So sánh các nhân vật lịch sử. Tìm hiểu về các nhân vật lịch sử của các nước',vocab:'Từ vựng liên quan đến nhân vật; các loại tư liệu và tranh ảnh về nhân vật; biểu hiện quán ngữ và thành ngữ liên quan đến nhân vật',gram:'-다시피, -(으)ㅁ으로써, 이며, -았/었더라면',culture:'한국의 역사 인물 (Nhân vật lịch sử của Hàn Quốc)'},
 vocab:V(`가이드라인(guide-line)|nguyên tắc chỉ đạo, đường lối chỉ đạo
감염성 질병|bệnh truyền nhiễm
거북선|thuyền con rùa
고매하다|cao thượng, cao quý
고취시키다|cổ súy, khuấy động
구제하다|cứu tế, giúp đỡ
귀감으로 삼다|coi như hình mẫu
난중일기|Nạn trung nhật ký (tên một cuốn sách)
노예해방|giải phóng nô lệ
도산서원|Đào Sơn thư viện (gt: Trường học do học giả Toe-gye Y-hwang xây dựng nên để dạy Nho học vào thời xưa ở Hàn Quốc)
무력|vũ lực
문필가|người viết văn
미생물학자|người nghiên cứu vi sinh vật
바로잡다|chỉnh đốn, giải quyết
벼슬|cán bộ cốt cán, trụ cột chính quyền
불매|không giao dịch, không mua bán
사법고시|kỳ thi công chức tư pháp
사상가|nhà tư tưởng
서평|sách bình luận
성리학|Tân Khổng giáo, Tân Nho giáo (Nho giáo theo cách tiếp nhận của người Hàn Quốc)
수재|tài năng, năng lực ưu tú
시조|Sijo (gt: tên một thể loại thơ)
식민국|nước thực dân
식민 지배|(nền) thống trị thực dân
실천가|người hành động thực tế
실험실|phòng thí nghiệm
유교 사회|xã hội Nho giáo
일화|câu chuyện, mẩu chuyện, giai thoại
입양|nhận nuôi
자긍심|lòng tự hào, tự tôn
재조명하다|làm sáng tỏ lại, giải thích lại
저술을 남기다|để lại kiệt tác
주석|chủ tịch
집현전|Tập Hiền Điện (gt: Cung điện được xây dựng làm nơi tập trung hiền tài nghiên cứu học thuật vào thời xưa ở Hàn Quốc)
창제하다|sáng chế
침략|sự xâm lược
타협하다|thỏa hiệp
페니실린|thuốc kháng sinh penicillin
품성|phẩm hạnh
함양|sự bồi dưỡng
항일운동|phong trào vận động kháng Nhật
허송세월을 보내다|trải qua thời gian một cách vô nghĩa
호국인물|người đấu tranh bảo vệ đất nước`),
 gram:[
 {t:'-다시피',m:'như đã…, như bạn biết',d:'Tương đương nghĩa "như… đã…", thường kết hợp với các động từ biểu hiện sự cảm nhận, tri giác như biết, nhìn, cảm thấy, nghe… tạo nên nghĩa "như đã biết, như đã nghe, như đã thấy" và thường dùng khi khẳng định sự xác nhận nội dung ở vế sau. Cũng có dạng -다시피 하다, nghĩa "gần như vậy".',
  ex:[['여러분도 아시다시피 한글을 창제한 분은 세종대왕입니다.','Như các bạn biết, người sáng tạo ra Hangeul là vua Sejong.'],['보시다시피 한국의 돈에는 한국을 빛낸 인물의 초상이 그려져 있습니다.','Như bạn thấy, trên tiền Hàn Quốc có in chân dung các nhân vật làm rạng danh đất nước.'],['요즘 새로운 약품 개발 때문에 실험실에서 살다시피 했어요.','Dạo này do phát triển thuốc mới tôi gần như sống luôn ở phòng thí nghiệm.']]},
 {t:'-(으)ㅁ으로써',m:'bằng việc…',d:'Tương đương nghĩa "với việc…, bằng việc…", được sử dụng khi nói đến kết quả ở vế sau có được do đã thực hiện hành động nào đó ở vế trước. Gắn sau động từ; sau nguyên âm dùng -ㅁ으로써, sau phụ âm dùng -음으로써.',
  ex:[['그는 주어진 일에 최선을 다함으로써 주변 사람들로부터 좋은 평판을 얻을 수 있었다.','Bằng việc cố gắng hết sức trong công việc, anh ấy được người xung quanh đánh giá tốt.'],['큰 위기에서 자신을 희생하는 길을 택함으로써 그는 위기에서 벗어날 수 있었다.','Bằng việc chọn hy sinh bản thân, anh ấy đã thoát khỏi khủng hoảng lớn.'],['한국이 2010 월드컵에서 16강에 진출함으로써 한국 축구 실력을 세계에 널리 알릴 수 있게 되었다.','Nhờ vào vòng 16 đội World Cup 2010, Hàn Quốc đã cho thế giới thấy trình độ bóng đá của mình.']]},
 {t:'이며',m:'đồng thời là…, vừa là… vừa là…',d:'Tương đương nghĩa "đồng thời là…, cũng là…, còn là…", được dùng để liên kết giữa hai danh từ biểu hiện ý nghĩa chủ thể đó là giống nhau. Nói cách khác, dùng khi một chủ thể đồng thời mang hai ý nghĩa biểu hiện bởi hai danh từ đi kèm.',
  ex:[['그 사람은 사업가이며 정치가로 알려져 있다.','Người đó được biết đến vừa là doanh nhân vừa là chính trị gia.'],['율곡 이이는 조선 시대의 대표적인 학자이며 위대한 정치가이다.','Yulgok Yi I vừa là học giả tiêu biểu vừa là chính trị gia vĩ đại thời Joseon.'],['한국은 반도 국가이며 작은 나라이었기 때문에 외국으로부터 많은 침략을 받았다.','Hàn Quốc là quốc gia bán đảo và là nước nhỏ nên bị ngoại bang xâm lược nhiều.']]},
 {t:'-았/었더라면',m:'giá mà đã…, nếu như đã…',d:'Tương đương nghĩa "chẳng hạn như…, nếu như đã…, giả dụ như…". Được dùng khi giả định về một tình huống đã không xảy ra hoặc không tồn tại trong thực tế. Đứng sau biểu hiện này thường là kết quả xảy ra theo giả định và thường là dạng -(았/었)을 텐데, -(았/었)을 거예요, -(았/었)지요.',
  ex:[['내가 조금 더 일찍 사회에 눈을 떴더라면 그렇게 어려운 일을 겪지 않았을 거예요.','Nếu tôi sớm hiểu chuyện xã hội hơn chút thì đã không gặp khó khăn như vậy.'],['세종대왕이 백성을 생각하는 마음이 크지 않았더라면 한글을 창제하지 못했을 거예요.','Nếu vua Sejong không thương dân thì đã không sáng tạo ra Hangeul.'],['부모님이 민수를 좀 더 뒷받침해 주었더라면 그는 더욱 큰 인물이 되었을 거예요.','Nếu bố mẹ hỗ trợ Minsu hơn thì anh ấy đã thành nhân vật lớn hơn.']]}]},
{n:7,ko:'속담과 관용표현',vi:'Tục ngữ và quán ngữ',p:125,
 goal:{skill:'Dùng các biểu hiện quán ngữ khi nói, phát biểu nhấn mạnh dùng các câu tục ngữ. Hiểu và có thể dùng các biểu hiện quán ngữ, tục ngữ tiếng Hàn',vocab:'Từ vựng liên quan đến tục ngữ; tục ngữ về lời nói; tục ngữ liên quan đến các động vật; biểu hiện quán ngữ và tục ngữ liên quan đến các bộ phận cơ thể',gram:'-(ㄴ/는)다고, -(으)ㄴ/는 법이다, -(으)ㄴ/는 듯이',culture:'속담 속의 한국 문화 (Văn hóa Hàn Quốc qua tục ngữ)'},
 vocab:V(`각색|sự thêm thắt
경계하다|cảnh giác
고생 끝에 낙이 온다|hết cơn bĩ cực đến hồi thái lai
규모|quy mô
기존|sự sẵn có
길고 짧은 것은 대봐야 안다|dài ngắn phải đo mới biết (có đo mới biết ngắn dài; phải trải qua thì mới biết hư thực thế nào)
꺼리다|né tránh
그림의 떡|bánh tteok trong tranh (bánh vẽ; mơ điều ngoài tầm tay)
누워서 떡먹기|dễ như nằm mà ăn bánh tteok (dễ như chơi; dễ như trở bàn tay)
떡 줄 사람은 생각도 않는데 김칫국부터 마신다|người cho tteok còn chưa nghĩ tới đã lo uống nước kim chi (chưa giàu đã lo ăn cướp; mơ tưởng viển vông)
돌다리도 두들겨 보고 건너라|cầu đá cũng phải gõ vào rồi mới đi qua (cẩn tắc vô ưu; cẩn thận trước vẫn tốt hơn)
무방하다|không sao, không có vấn đề gì
문맥|mạch văn, ngữ cảnh
바늘 가는 데 실 간다|kim đâu chỉ đó (như cá với nước)
번지다|lan ra
부풀려지다|bị thổi phồng lên
뻔히|một cách rõ ràng
비 온 뒤에 땅이 굳어진다|sau khi mưa thì đất chắc hơn (lửa thử vàng, gian nan thử sức)
사은품|tặng phẩm, quà tặng khuyến mãi
서민|dân thường
속셈|ý đồ, mưu đồ
슬쩍|một cách nhẹ nhàng, một cách lướt nhẹ qua
시작이 반이다|bắt đầu đã là một nửa (bắt đầu khởi sự là đã thành công một nữa)
시중|trong thành phố
신중하다|thận trọng
쏨쏨이|cách đối đãi; cách chi dùng
연관시키다|làm cho có liên quan
옷깃|ve áo, gấu áo
요건|điều kiện
용량|dung lượng
입에 쓴 약이 몸에 좋다|thuốc đắng thì tốt cho cơ thể (thuốc đắng giã tật)
자격증|bằng cấp, chứng chỉ
저출산|tỉ lệ sinh thấp
정형화|sự định hình hóa, sự sử dụng cố định
쥐구멍에도 볕 들 날 있다|trong ổ chuột cũng có ngày có nắng (không ai giàu ba họ, không ai khó ba đời; vận may có ngày sẽ đến)
축소판|bản thu nhỏ
천 리 길도 한 걸음부터|nghìn dặm đường cũng bắt đầu từ bước một (tháp cao chín tầng cũng bắt đầu từ từng nắm đất; việc gì cũng bắt đầu từ cái nhỏ nhất)
후하게|một cách rộng rãi`),
 gram:[
 {t:'-(ㄴ/는)다고',m:'(có câu) rằng…',d:'Có thể dịch tương đương "có câu rằng, lời rằng…", được dùng sau các động từ, có tác dụng trích dẫn lại một câu thành ngữ, tục ngữ hay một lời nói của ai đó, với ngụ ý "cũng như câu nói…". Cấu trúc này có chức năng đưa ra một lời giải thích ở vế sau căn cứ vào một sự thật phổ biến hay một câu tục ngữ nào đó nêu ra ở vế trước.',
  ex:[['비 온 뒤에 땅이 굳어진다고 한차례 큰 시련을 겪고 나니 직원들 간의 결속력이 더욱 강화됐다.','Như câu "sau mưa đất cứng hơn", trải qua một thử thách lớn thì sự đoàn kết giữa nhân viên mạnh hơn.'],['발 없는 말이 천 리 간다고 어떻게 알았는지 시골에서도 소문을 듣고 찾아온 환자가 있을 정도예요.','Đúng như câu "tiếng đồn bay ngàn dặm", có cả bệnh nhân ở quê nghe tin tìm đến.'],['고생 끝에 낙이 온다고 지금은 비록 고생스러워도, 이 다음에는 아마 웃으면서 즐거워할 때가 있을 거야.','Như người ta nói hết khổ đến sướng, giờ dù vất vả nhưng sau này sẽ có lúc vui cười.']]},
 {t:'-(으)ㄴ/는 법이다',m:'đương nhiên là…, tất nhiên là…',d:'Có thể dịch tương đương nghĩa "hiển nhiên là, chắc chắn là…". Được dùng sau các động từ và 있다/없다 thể hiện ý nghĩa rằng nội dung của vế trước là một sự đương nhiên.',
  ex:[['속담에는 그 사회 구성원의 문화와 사고방식이 반영되는 법이다.','Tục ngữ đương nhiên phản ánh văn hóa và cách nghĩ của các thành viên trong xã hội.'],['아무리 좋은 말도 여러 번 들으면 듣기 싫은 법이다.','Lời hay đến mấy nghe nhiều lần cũng chán.'],['다른 사람 돈을 빌렸으면 당연히 갚아야 하는 법이야.','Mượn tiền người khác thì đương nhiên phải trả.']]},
 {t:'-(으)ㄴ/는 듯이',m:'như thể là…, cứ như…',d:'Có thể dịch tương đương nghĩa "thiếu điều như, cứ như là…". Được dùng sau động từ thể hiện động tác ở vế câu sau gần giống như một điều gì đó nêu lên ở vế câu trước. Hay dùng trong các thành ngữ.',
  ex:[['민우는 대학에 합격했다는 소식에 떨 듯이 기뻐했다.','Minwoo mừng run lên khi nghe tin đậu đại học.'],['아이는 눈을 감고 자는 듯이 가만히 누워 있었다.','Đứa bé nhắm mắt nằm yên như đang ngủ.'],['다 알면서 아무것도 모르는 듯이 시치미 떼지 마.','Đã biết hết rồi thì đừng làm bộ như không biết gì.']]}]},
{n:8,ko:'광고',vi:'Quảng cáo',p:143,
 goal:{skill:'Giải thích về quảng cáo, thảo luận về việc tán thành và phản đối trong việc phạt quảng cáo sai sự thật. Nói về hình thức và chủng loại quảng cáo, hiệu quả và kỹ năng của quảng cáo',vocab:'Từ vựng liên quan đến phương tiện quảng cáo, từ liên quan đến quảng cáo, thể hiện hình thức quảng cáo',gram:'-(으)ㄹ 테니까, -(으)ㄴ/는가 하면, -(ㄴ/는)단/란 말이에요?',culture:'한국의 사회 변화를 반영하는 공익 광고 (Quảng cáo công ích phản ánh sự thay đổi của xã hội Hàn Quốc)'},
 vocab:V(`강화하다|đẩy mạnh
개혁|sự cải cách
계몽하다|khai sáng
기호|ký hiệu
노출시키다|làm cho hiện ra, làm cho phơi bày ra
도모하다|lên kế hoạch, đặt ra kế hoạch
면역력|sức miễn dịch
부추기다|kích động, xúi giục
불합리하다|bất hợp lý
비참함|sự bi thảm, sự khốn cùng
소음|tiếng ồn
소품|món hàng nhỏ
안보 의식|ý thức bảo an, ý thức bảo vệ an ninh
언급하다|đề cập đến, nhắc đến
열대야|đêm nhiệt đới, đêm hè oi bức
우유부단하다|do dự, lưỡng lự, không có tính quyết đoán
유용하다|hữu dụng
지불하다|chi trả
처벌하다|phạt, trừng phạt
초라하다|tiều tụy, tồi tàn, khốn khổ
촉진하다|xúc tiến, đẩy nhanh tiến độ công việc
추구하다|tìm kiếm, lục lọi, mưu cầu
충동구매|mua hàng ngẫu hứng
취향|khuynh hướng, sở thích
탈출하다|thoát ra khỏi
항의|ý chống đối
협찬|sự hiệp ý và tán thành
횡단|lối băng qua`),
 gram:[
 {t:'-(으)ㄹ 테니까',m:'vì chắc là… / vì sẽ… nên…',d:'Gắn sau động từ hoặc danh từ, nghĩa "vì, vì sẽ…", dùng để thể hiện sự phán đoán chắc chắn của người nói và nhằm lưu ý người nghe nội dung đi theo sau. Chủ ngữ không phải là người nói. Có khi viết ngắn thành -(으)ㄹ 테니. Ngoài ra còn dùng khi người nói nói ý chí, thiện ý của mình đồng thời cũng gợi ý cho người nghe làm theo ý mình một việc gì đó, nghĩa "tôi sẽ làm gì đó, thế còn anh/chị hãy làm gì đó đi".',
  ex:[['인터넷에서 이삿짐센터를 검색해 보면 광고가 여럿 나올 테니까 잘 보고 참고하세요.','Tìm công ty chuyển nhà trên mạng sẽ có nhiều quảng cáo nên hãy xem kỹ để tham khảo.'],['내일 오후부터 비가 내릴 테니 아침에 우산을 챙겨 가는 것이 좋겠다.','Chiều mai sẽ mưa nên sáng nhớ mang theo ô thì hơn.'],['오늘 저녁 생일 파티 준비는 내가 해 놓을 테니까 나중에 점심이나 사 줘.','Tôi sẽ chuẩn bị tiệc sinh nhật tối nay, sau này bạn đãi tôi bữa trưa nhé.']]},
 {t:'-(으)ㄴ/는가 하면',m:'có… thì cũng có…',d:'Gắn sau động từ hoặc tính từ, nghĩa "nếu có… thì cũng có…", dùng để diễn tả hai nội dung đối lập nhau, trong nội dung mệnh đề sau thường dùng chữ 도.',
  ex:[['광고는 정보를 전달하는 등의 긍정적인 기능을 갖는가 하면 충동구매를 하게 하는 부정적인 기능도 갖고 있다.','Quảng cáo có chức năng tích cực như truyền đạt thông tin, nhưng cũng có chức năng tiêu cực là khiến người ta mua hàng ngẫu hứng.'],['내 친구는 주변 사람들의 말을 잘 들어 주어 착하다는 말을 듣는가 하면 우유부단하다는 말을 듣기도 합니다.','Bạn tôi nghe lời người xung quanh nên có người khen hiền, nhưng cũng có người chê thiếu quyết đoán.'],['한국 사람이라도 김치를 좋아하는 사람이 있는가 하면 싫어하는 사람도 있다.','Người Hàn cũng có người thích kim chi, có người không thích.']]},
 {t:'-(ㄴ/는)단/란 말이에요?',m:'bạn nói là… à?',d:'Đứng ở cuối câu, nghĩa "Bạn nói là… sao?" hay "Bạn nói là…à?", dùng để hỏi lại nội dung vừa nghe và biểu hiện sự ngạc nhiên hoặc cảm thán, hay là một sự việc không thể tin được. Sau -이다 hay 아니다 thì dùng -란 말이에요?. Trong cách nói thân thiện, cách nói trống không thì dùng -단/란 말이야?.',
  ex:[['1588-8282가 택배 회사 전화번호란 말이에요?','Bạn nói 1588-8282 là số điện thoại công ty chuyển phát à?'],['여기 온 지 얼마나 되었다고 벌써 간단 말이야?','Mới đến đây chưa bao lâu mà đã đi rồi sao?'],['아까 데리고 온 사람이 형이 아니라 동생이란 말이에요?','Bạn nói người lúc nãy dẫn đến không phải anh mà là em à?']]}]},
{n:9,ko:'생활의 변화와 주거',vi:'Thay đổi trong cuộc sống và nhà ở',p:161,
 goal:{skill:'Nói về những điều bất tiện trong sinh hoạt cộng đồng, tán thành và phản đối về việc chỉ định ra khu vực nhà ở truyền thống. Tìm hiểu sự thay đổi của mô hình nhà ở và những vấn đề gặp phải trong quá trình sống',vocab:'Từ liên quan đến sự thay đổi của cuộc sống, quản lý và sửa chữa nhà cửa, từ liên quan đến bất động sản, từ liên quan đến nhà kiểu truyền thống',gram:'(이)라도, -는 통에, -기에',culture:'참살이 (Cuộc sống tốt đẹp)'},
 extra:[
  {h:'확장 어휘 (1) 전통 가옥 구조 관련 어휘 — Từ vựng liên quan đến kiến trúc nhà ngói truyền thống Hàn Quốc',head:['Hàn','Việt'],rows:V(`온돌|hệ thống sưởi ấm sàn
대문|cửa lớn, cổng
마당|sân
안방|phòng chính
건넌방|phòng đối diện với phòng chính
사랑방|phòng cho khách quý
대청|đại sảnh
아궁이|miệng lò
굴뚝|ống khói lò sưởi
부뚜막|lò nấu bếp
-칸|gian (nhà)
외양간|chuồng`)},
  {h:'확장 어휘 (2) 부동산 관련 어휘 2 — Từ vựng liên quan đến bất động sản 2',head:['Hàn','Việt'],rows:V(`투자|(sự) đầu tư
투기|(sự) đầu cơ
주택 청약|(sự) đặt chỗ mua nhà
분양|(sự) phân lô, bán từng phần
분양가|giá bán, giá phân lô
임대주택|nhà ở cho thuê
부동산 거래|giao dịch bất động sản
부동산 경기 침체|sự lắng dịu trong kinh doanh bất động sản
부동산 경기 활성화|sự sôi động trong kinh doanh bất động sản
재건축|xây dựng lại
재개발|(sự) tái tạo lại
부동산 대책|chính sách bất động sản
주택난 해소|giảm nạn thiếu nhà ở
내 집 마련|(sự) chuẩn bị mua nhà cho mình`)}],
 vocab:V(`가결하다|thông qua
가지각색|mỗi nơi một vẻ
감지기|thiết bị cảm ứng điện
개별 난방|hệ thống sưởi riêng biệt
경관|cảnh quan
경사면|mặt dốc nghiêng
공공재정|tài chính chung
공실|phòng dùng cho việc công
단말기|máy đọc thẻ
덩어리|khối, tảng
들이닥치다|ập đến đột ngột
미련하다|ương ngạnh, cứng đầu
바이오리듬|biorhythm, nhịp sinh học
백방으로 수소문하다|đón đi khắp nơi
부양하다(부모를)|phụng dưỡng (cha mẹ)
산출|sự tạo ra, sự làm ra
상극|(sự) không hòa hợp, sự đối lập (như lửa với nước)
서민|thường dân, người dân bình thường
수상 주택|nhà cửa trên sông nước
시멘트|xi măng
쓰레기 분리 배출|việc phân loại rác thải khi bỏ
용이하다|dễ, đơn giản
유도하다|hướng người nào đó, lôi kéo, dẫn dắt
유비쿼터스|Ubiquitous, môi trường công nghệ thông tin mở rộng
절충안|đề án bổ sung
지표|chỉ số
채광|sự khai thác mỏ
천장|trần nhà
청약저축통장|sổ tài khoản tiết kiệm vì mục đích cụ thể nào đó
취약하다|yếu ớt
치솟다|dâng cao, nhảy vọt lên
친환경|thân thiện môi trường
콘크리트|concrete, bê tông
크나크다|to lớn, hùng vĩ
통풍|bệnh gút, bệnh thống phong
트랜드|trend, xu thế, xu hướng`),
 gram:[
 {t:'(이)라도',m:'dù là… cũng được (lựa chọn tối thiểu)',d:'Gắn sau danh từ, nghĩa "dù là…", thể hiện một sự lựa chọn tối thiểu hoặc là dù không thích đối tượng danh từ đứng trước đó nhưng không còn giải pháp nào khác. Dạng viết tắt của "dù không thích nhưng mà…".',
  ex:[['방 세 개짜리 집이 없다면 두 개짜리라도 한 번 알아봐 주세요.','Nếu không có nhà ba phòng thì nhà hai phòng cũng xem giúp tôi.'],['취업이 안 되니 부모님의 경제적 부담을 덜어드리기 위해서 아르바이트 자리라도 찾아봐야겠어요.','Chưa xin được việc nên để đỡ gánh nặng cho bố mẹ, tôi phải tìm tạm việc làm thêm.'],['시장하실 텐데 우선 과일이라도 좀 드세요.','Chắc bạn đói rồi, trước hết ăn tạm chút trái cây đi.']]},
 {t:'-는 통에',m:'do, bởi vì (kết quả không tốt)',d:'Gắn sau động từ, nghĩa "do, bởi vì, là vì", nói lên căn cứ hay nguyên nhân làm xảy ra một kết quả không tốt. Ngoài ra còn dùng sau một số danh từ như 전쟁 통에, 난리 통에. Chú ý: -는 통에 thường dùng để thể hiện nguyên nhân và kết quả không tốt, nếu là việc tốt thì dùng -는/ㄴ 덕분에.',
  ex:[['집주인이 자꾸 집값을 올려 달라고 하는 통에 급하게 집을 구하게 됐어요.','Vì chủ nhà cứ đòi tăng giá nên tôi phải vội tìm nhà.'],['사람들이 옆에서 하도 떠드는 통에 무슨 말인지 하나도 못 들었어요.','Người ta nói chuyện ồn ào bên cạnh nên tôi chẳng nghe được gì.'],['전쟁통에 잃어버린 부모님을 찾고자 백방으로 수소문했지만 헛일이었다.','Tìm khắp nơi người cha mẹ lạc trong chiến tranh nhưng vô ích.']]},
 {t:'-기에',m:'để mà…, với việc… thì',d:'Gắn sau động từ, nghĩa "để mà, với việc…", thể hiện một tiêu chuẩn phán đoán, là dạng rút gọn của nghĩa "nếu mà nhìn với tiêu chuẩn đánh giá như thế". Một số tính từ như 좋다, 나쁘다, 크다, 바쁘다, 적당하다, 늦다, 부족하다, 익숙하다, 지치다 có thể đứng ở mệnh đề sau -기에.',
  ex:[['이 집은 우리 가족이 살기에 좀 작은 것 같군요.','Căn nhà này với gia đình tôi ở thì hơi nhỏ.'],['이 문제를 해결하기에는 우리 힘이 너무 부족해요.','Để giải quyết vấn đề này sức chúng ta còn quá yếu.'],['오늘은 대청소하기에 아주 좋은 날씨예요.','Hôm nay thời tiết rất hợp để tổng vệ sinh.']]}]},
{n:10,ko:'대중문화',vi:'Văn hóa đại chúng',p:179,
 goal:{skill:'Nói về những hình thức văn hóa tiêu biểu và đặc tính. Nói về loại hình đặc tính và vai trò xã hội của những hình thức văn hóa đại chúng ở Hàn Quốc',vocab:'Văn hóa đại chúng, biểu diễn, làn sóng Hàn',gram:'-더니, -(으)ㄹ걸요, -아/어 버리다',culture:'한국의 팬클럽 문화 (Văn hóa câu lạc bộ người hâm mộ (fan club) của Hàn Quốc)'},
 vocab:V(`감춰지다|được che giấu
곁들이다|xen vào
고개를 돌리다|ngoảnh mặt, trở nên lạnh nhạt
고수|người thành thạo, cao thủ
광대|tên hề
국한되다|bị giới hạn
규제책|chính sách hạn chế
난무하다|quay cuồng
다가서다|đến đứng gần; đến gần
대중매체|phương tiện thông tin đại chúng
동일시하다|nhìn như nhau
매스미디어|phương tiện truyền thông
매출액|doanh thu, doanh số bán hàng
물의를 일으키다|làm dấy lên dư luận
민망하다|xấu hổ
밀착되다|trở nên mật thiết
박진감|cảm giác gần như chân thật
반영하다|phản ánh
반항정신|tinh thần phản kháng
변형|biến hình
보급되다|được phổ cập
보완|được chỉnh sửa, tu bổ
부추기다|xúi giục, kích động
불륜 행각|hành vi phi luân lý
불신|bất tín
비보이(B-boy)|nhóm nhạc hiphop
성취감을 맛보다|nếm trải sự thành công
손색이 없다|không kém hơn
스크린 쿼터제|chế độ giới hạn màn ảnh
시장점유율|tỉ lệ xâm nhập thị trường
시청률|tỉ lệ người xem
신명나다|thỏa thích
역량을 강화시키다|làm mạnh thêm lực lượng
영향력이 상당하다|mức ảnh hưởng đáng kể
온상이 되다|trở thành ổ, trở thành nơi nuôi dưỡng
우러나오다|xuất phát từ
우상|thần tượng`),
 gram:[
 {t:'-더니',m:'mới khi nào… mà…',d:'Có thể dịch tương đương "mới khi nào… mà", dùng sau các động từ và tính từ; biểu hiện ý nghĩa về một tình huống hay sự thật trong quá khứ được tiếp nối bằng một sự thật hay tình huống mới khác. Tình huống sau có thể là sự đối nghịch với tình huống trước cũng có thể là một hệ quả tạo ra từ nguyên nhân là tình huống hay sự thật ở vế trước. Động từ gắn sau -더니 không thể dùng thì quá khứ ở vế đầu (nói -았/었더니 chứ không phải -더니 khi muốn nói hành động đã hoàn tất của ngôi thứ nhất).',
  ex:[['처음에는 하나도 못 알아듣더니 이제 거의 다 이해하는군요.','Lúc đầu chẳng hiểu gì mà giờ đã hiểu gần hết rồi.'],['요즘 그렇게 공격적으로 광고를 하더니 매출액이 2배나 올랐다고 들었어요.','Dạo này quảng cáo mạnh tay như vậy nên nghe nói doanh thu tăng gấp đôi.'],['그 영화배우는 예전에는 한국에서만 활동을 하더니 한류 덕분에 해외 활동도 많아졌네요.','Diễn viên đó trước chỉ hoạt động ở Hàn mà nhờ làn sóng Hàn nay hoạt động nước ngoài nhiều.']]},
 {t:'-(으)ㄹ걸요',m:'biết đâu chừng, có lẽ',d:'Có nghĩa "biết đâu chừng, có lẽ". Được dùng sau động từ, tính từ và danh từ để thể hiện sự phỏng đoán của người nói về một sự việc chưa diễn ra hay một điều không biết chắc chắn. Chủ yếu có thể dùng để phản bác một cách nhẹ nhàng rằng điều mình dự đoán sẽ khác điều mà người nghe biết hay mong đợi.',
  ex:[['요즘 아시아 지역에서는 그 가수를 모르는 사람이 없을걸요.','Dạo này ở châu Á chắc không ai không biết ca sĩ đó.'],['이제는 인터넷의 발달로 다른 나라의 문화도 쉽게 접할 수 있을걸요.','Giờ nhờ internet phát triển, chắc dễ tiếp cận văn hóa nước khác.'],['아마 집에서 인터넷으로 드라마 보고 있을걸요.','Chắc đang ở nhà xem phim qua mạng đấy.']]},
 {t:'-아/어 버리다',m:'… hết rồi, … mất rồi',d:'Có nghĩa "hết sạch, hết nốt". Dùng sau động từ, diễn tả tính hoàn toàn về kết quả của một hành động. Ngoài ra còn có ý nghĩa giải phóng khỏi những nặng nề do việc thực hiện hành động, hay còn lại chút tiếc nuối do kết quả của hành động.',
  ex:[['너무 배가 고파서 남은 음식을 다 먹어 버렸다.','Đói quá nên tôi ăn hết đồ ăn còn lại.'],['그동안 쌓였던 일을 오늘 다 끝내 버려서 마음이 편하다.','Hôm nay xong hết việc dồn đọng nên thấy nhẹ lòng.'],['너무 보고 싶었던 공연이어서 티켓 값이 비싸지만 사 버렸어.','Buổi biểu diễn rất muốn xem nên dù vé đắt tôi cũng mua luôn.']]}]},
{n:11,ko:'관광과 안내',vi:'Du lịch và hướng dẫn',p:197,
 goal:{skill:'Nói về hiện trạng ngành du lịch, phân tích những tư liệu thống kê về tham quan du lịch. Giới thiệu những địa điểm du lịch và những danh lam thắng cảnh nổi tiếng; nói về những nghề nghiệp, công việc liên quan đến du lịch và ngành du lịch',vocab:'Từ vựng liên quan đến loại hình tham quan và các địa điểm du lịch, từ vựng liên quan đến ngành du lịch, hướng dẫn du lịch và các từ vựng khác',gram:'-(으)ㄴ/는데도, -(으)ㄴ/는 셈이다, 여간 -지 않다',culture:'한국의 관광 코스, 제주 올레길 (Con đường Olle-gil Jeju, một tua du lịch của Hàn Quốc)'},
 vocab:V(`개론|phần mở đầu
격차|khoảng cách
공양|sự cúng dường
공인어학시험|kì thi công nhận trình độ ngoại ngữ
관광법규|luật du lịch
국사|quốc sử, lịch sử nước nhà
목탁|cái mõ (để tụng kinh)
북단|đường mép, rìa phía bắc
뼈|xương
빽빽하다|tăm tắp, thẳng tắp
산사|sơn tự, chùa trên núi
성행하다|phổ biến, xảy ra nhiều
소속되다|trực thuộc
수련복|quần áo, trang phục trong tập luyện
시차 적응|sự thích ứng với chênh lệch múi giờ
스님|vị sư
실태|thực trạng
야생|hoang dã
연등|đèn lồng
염주|tràng hạt (dùng niệm kinh Phật)
예불|lễ Phật
온전히|một cách trầm mặc
우위|(so với đối phương) vị thế, vị trí cao hơn, vượt trội hơn
운행|vận chuyển lưu thông
인프라|cơ sở hạ tầng
재충전하다|tái nạp năng lượng, bổ sung năng lượng
정화시키다|làm sạch, làm tinh khiết
제조 과정|quá trình chế tạo
종사자|người thuộc lĩnh vực nào đó
주력하다|tập trung lực vào
쥐락펴락하다|(khéo nhào nặn) linh hoạt, giỏi giang điều khiển việc gì đó, thao túng
지출액|doanh số chi tiêu
철저히|kỹ càng, kỹ lưỡng
친선 관계|quan hệ hữu nghị
탐방로|đường thám hiểm
트레킹|trekking, việc du lịch theo kiểu tản bộ quanh rừng, núi hay ruộng đồng
풋풋하다|tươi tắn, tươi rói
한우|bò Hàn Quốc, thịt bò Hàn Quốc
호흡법|cách hô hấp
혼합|hỗn hợp
효용가치|giá trị hiệu quả`),
 gram:[
 {t:'-(으)ㄴ/는데도',m:'mặc dù… nhưng…',d:'Được gắn vào sau động từ hay tính từ để diễn đạt nghĩa rằng bất kể tình huống hay trạng thái như thế nào nhưng kết quả mang đến hay sự thật xảy ra hoàn toàn không như điều mong đợi. Có thể dịch tương đương "mặc dù, cho dù". Để nhấn mạnh có thể dùng -는데도 불구하고.',
  ex:[['공부를 열심히 하는데도 성적이 오르지 않아요.','Học chăm chỉ vậy mà điểm vẫn không lên.'],['체험 관광의 종류가 아주 많은데도 사람들은 아직 잘 모른다.','Du lịch trải nghiệm có rất nhiều loại mà mọi người vẫn chưa biết rõ.'],['그 곳은 지은 지 200년이 넘었는데도 보존이 잘 되어 있어요.','Nơi đó xây hơn 200 năm rồi mà vẫn được bảo tồn tốt.']]},
 {t:'-(으)ㄴ/는 셈이다',m:'coi như là…, xem như…',d:'Được gắn vào sau động từ; diễn đạt nghĩa rằng nếu xét kĩ theo nhiều tình huống mà kết luận thì thấy rằng kết quả sẽ gần giống như một sự thật nào đó; có thể dịch tương đương "coi như là".',
  ex:[['방학 때마다 여행을 가니까 일 년에 두 번 정도 여행가는 셈이다.','Mỗi kỳ nghỉ đều đi du lịch nên coi như mỗi năm đi hai lần.'],['총 100페이지 중에서 다섯 페이지 남았으니까 이 책은 다 읽은 셈이다.','Còn năm trang trong tổng 100 trang nên coi như đọc xong cuốn sách.'],['결혼 후 처음으로 함께 가는 여행이니까 이번 여행이 곧 신혼여행인 셈이다.','Là chuyến đi cùng nhau đầu tiên sau cưới nên coi như tuần trăng mật.']]},
 {t:'여간 -지 않다',m:'hết sức…, vô cùng…',d:'Được dùng với động từ hay tính từ, diễn đạt nghĩa một trạng thái mà mức độ hơn hẳn thông thường; có thể dịch tương đương với "hết sức…, vô cùng". Với danh từ được dùng dưới dạng 여간 N이/가 아니다.',
  ex:[['관광 코스가 너무 다양해서 결정하는 게 여간 어렵지 않아요.','Tua du lịch quá đa dạng nên quyết định hết sức khó.'],['머리가 좋아서 그런지 그 아이는 공부를 여간 잘 하지 않아요.','Chắc do thông minh nên đứa trẻ đó học cực giỏi.'],['기쁘기는 한데 너무 갑작스러운 일이라서 여간 놀라지 않았어요.','Vui thì vui nhưng việc quá đột ngột nên tôi hết sức ngạc nhiên.']]}]},
{n:12,ko:'산업과 경제',vi:'Công nghiệp và kinh tế',p:215,
 goal:{skill:'Lấy các chỉ tiêu kinh tế làm trọng tâm để trao đổi về kinh tế và công nghiệp. Nói về kinh tế và công nghiệp, yếu tố mang ý nghĩa quan trọng trong xã hội hiện đại',vocab:'Công nghiệp chủ yếu, chỉ tiêu kinh tế, kinh tế và cuộc sống, công nghệ thông tin (IT)',gram:'-(으)ㅁ에 따라, 만 해도, -는 대로',culture:'박정희 대통령의 경제 발전 정책 (Chính sách phát triển kinh tế của tổng thống Park Jeong Hee)'},
 vocab:V(`거론되다|chuẩn bị vấn đề thảo luận, nhận xét
개편|việc cải tổ, thay đổi tổ chức
경공업|công nghiệp nhẹ
경영전략|chiến lược kinh doanh
관세장벽|hàng rào thuế quan
구매력|sức mua, khả năng mua
군사 쿠데타|đảo chính quân sự
군정|chính quyền quân sự
금리|lãi suất
망각하다|lãng quên
문화 콘텐츠|sản phẩm văn hóa
물결|làn sóng
발굴되다|được tìm ra, được khai quật
복지예산|ngân sách cho phúc lợi xã hội
빈곤층|tầng lớp nghèo
사생활 보호|bảo vệ cuộc sống riêng tư, bảo vệ đời tư
사회간접시설|cơ sở vật chất (cầu, đường) phục vụ cho lợi ích xã hội
성장 동력|động lực cho việc tăng trưởng
수출 주도형|hình thức lấy xuất khẩu làm chính
신성장 산업|công nghiệp tăng trưởng mới
연료 전지|pin nhiên liệu
웰빙 산업|công nghiệp liên quan đến những sản phẩm dành cho sức khỏe và hạnh phúc
자조|sự tự lực, sự tự dựa vào sức mình
전문 관료|cán bộ chuyên ngành, cán bộ chuyên môn cao cấp
조립가공 산업|công nghiệp gia công lắp ráp
주력 산업|ngành công nghiệp chủ lực
지역 불균형|bất cân đối giữa các vùng
차세대 이동통신|thông tin di động thế hệ sau
초대형 컨테이너선|tàu biển container trọng tải lớn
추격을 뿌리치다|vượt khỏi sự truy đuổi, cắt sự đuổi kịp của đối phương
크루즈선|tàu biển du lịch (cruise ship)
태양광 발전|sự phát điện từ năng lượng mặt trời
파괴되다|bị phá hủy, bị tàn phá
폐유|dầu cặn, dầu thải qua sử dụng
풍력 발전|sự phát điện từ sức gió
해양 구조물|các cơ sở vật chất của vùng biển (cảng biển, tòa nhà..)
허브 공항|sân bay trung chuyển trọng điểm`),
 gram:[
 {t:'-(으)ㅁ에 따라',m:'theo đó, cùng với việc…',d:'Là dạng thay đổi trạng thái (-아/어지다) của động từ hoặc tính từ được sử dụng với ý nghĩa tiếng Việt là "theo, tùy theo". Biểu hiện ý nghĩa một hoàn cảnh biến đổi làm cho hoàn cảnh khác biến đổi theo. Khác với -에 따라 (tùy theo danh từ): -(으)ㅁ에 따라 là xuất hiện hoàn cảnh mới sau khi có sự biến đổi của một hành động.',
  ex:[['사람들은 시간이 지남에 따라 과거의 일을 망각하게 된다.','Con người theo thời gian dần quên chuyện quá khứ.'],['인간 사회는 경제 수준이 변함에 따라 생활 수준이 달라지게 마련이다.','Xã hội loài người khi mức kinh tế thay đổi thì mức sống tất nhiên cũng khác.'],['경제가 발전함에 따라 사람들은 삶의 질에 관심을 가지기 시작했기 때문이에요.','Vì kinh tế phát triển nên mọi người bắt đầu quan tâm đến chất lượng cuộc sống.']]},
 {t:'만 해도',m:'chỉ cần… thôi cũng…',d:'Dùng trong trường hợp cần nhấn mạnh biểu hiện chỉ cần điều kiện tối thiểu loại trừ tất cả những điều kiện khác, ý nghĩa tiếng Việt là "chỉ cần, chỉ có, chỉ kể đến".',
  ex:[['50년 전만 해도 한국은 경제적으로 많이 어려웠어요.','Chỉ mới 50 năm trước thôi Hàn Quốc còn rất khó khăn về kinh tế.'],['그 회사는 본사 종업원만 해도 200명이 넘어요.','Công ty đó chỉ riêng nhân viên trụ sở đã hơn 200 người.'],['그때 일은 생각만 해도 웃음이 저절로 나요.','Chuyện hồi đó chỉ nghĩ thôi cũng tự nhiên bật cười.']]},
 {t:'-는 대로',m:'như, theo như…; ngay khi…',d:'Đứng sau động từ, biểu hiện ý nghĩa "như hành vi đang xảy ra đứng trước đó" hoặc là "xảy ra ngay tức khắc sau hành vi nào đó đứng trước nó". Khi nói về trạng thái hoặc hành động trong quá khứ thì dùng -(으)ㄴ 대로. Có thể sử dụng sau danh từ với ý nghĩa không khác với nội dung của danh từ đứng trước nó.',
  ex:[['크게 성공한 기업이 하는 대로 우리 회사도 따라 하면 성공할 수 있을까요?','Công ty ta làm theo những gì doanh nghiệp thành công làm thì có thành công không?'],['이 설명서대로 하면 사용하는 데에 문제가 없겠지요?','Làm theo hướng dẫn này thì dùng không có vấn đề gì nhỉ?'],['회사에 도착하는 대로 전화 주시면 바로 현관으로 내려가겠습니다.','Vừa đến công ty bạn gọi thì tôi sẽ xuống ngay sảnh.']]}]},
{n:13,ko:'한국인의 사고방식',vi:'Lối suy nghĩ của người Hàn Quốc',p:233,
 goal:{skill:'Thử đoán lối suy nghĩ của người Hàn Quốc, và so sánh với lối suy nghĩ của người Hàn với người Việt. Tìm hiểu về lối suy nghĩ của người Hàn Quốc và những nhân tố ảnh hưởng đến lối suy nghĩ đó',vocab:'Lối suy nghĩ của người Hàn Quốc; đặc tính dân tộc; chữ tình và từ ngữ liên quan',gram:'-(으)면서도, -기가 무섭게, -아/어서 그런지',culture:'수와 관련된 한국인의 사고방식 (Lối suy nghĩ của người Hàn Quốc về các con số)'},
 vocab:V(`간섭|sự can thiệp
경로|lòng kính trọng người già (kính lão)
경어법|phép kính ngữ
경쟁력|tính cạnh tranh
고맥락 문화|văn hóa mang tính ngữ cảnh cao (văn hóa sử dụng ngôn ngữ phi trực tiếp và phụ thuộc nhiều vào ngữ cảnh, ví dụ văn hóa của một số nước châu Á v.v…)
그르치다|làm hư, làm hỏng
농경생활|cuộc sống nông nghiệp
단호하다|vững chắc
대처하다|đối phó, đương đầu
되갚다|trả thù, trả đũa
맥락|văn cảnh, ngữ cảnh
무례하다|vô lễ
바이러스|vi-rút
산업화|sự công nghiệp hoá
소통|sự thông suốt, sự thông hiểu
유대|mối quan hệ, sự liên kết
의아하다|khả nghi
저맥락 문화|văn hóa mang tính ngữ cảnh thấp (văn hóa sử dụng ngôn ngữ cụ thể, linh hoạt và ít dựa vào ngữ cảnh, ví dụ như văn hóa của châu Âu v.v…)
존중|sự tôn trọng
종종|thỉnh thoảng
주의를 기울이다|chú ý đến, quan tâm đến
직급|địa vị, cấp bậc
창의성|tính sáng tạo
파괴|sự phá huỷ
효성|sự hiếu thảo, tính hiếu thảo`),
 gram:[
 {t:'-(으)면서도',m:'mặc dù… nhưng…',d:'Được gắn sau động từ hoặc tính từ, có thể dịch trong tiếng Việt là "mặc dù… nhưng". Thông thường diễn đạt ý nghĩa là dẫn đến một sự đối ngược, một sự đối ứng với động tác hay trạng thái nêu ra ở vế trước. Khi kết hợp với 이다 thì trở thành -(이)면서도, và danh từ trước đó làm một danh từ chỉ người.',
  ex:[['나는 부르는 소리를 들었으면서도 못 들은 척 가만히 있었다.','Tôi nghe tiếng gọi mà vẫn giả vờ như không nghe, đứng im.'],['이번 일에 대해서는 냉정하면서도 단호하게 대처해야 합니다.','Về việc này phải xử lý vừa lạnh lùng vừa dứt khoát.'],['형은 전기 기술자이면서도 고장 난 텔레비전을 못 고쳤어요.','Anh trai là thợ điện mà vẫn không sửa được tivi hỏng.']]},
 {t:'-기가 무섭게',m:'ngay sau khi…, vừa mới… thì',d:'Được gắn vào sau động từ hoặc tính từ. Có thể dịch tương đương "ngay sau khi, vừa sau khi". Dùng để thể hiện ý nghĩa một hành động gì đó diễn ra liền ngay sau khi hành động ở vế trước kết thúc.',
  ex:[['그는 자리에 앉기가 무섭게 새로 시작하는 사업 이야기를 꺼냈다.','Anh ta vừa ngồi xuống đã nói chuyện công việc kinh doanh mới.'],['그 작가가 쓴 책은 서점에 나오기가 무섭게 다 팔려서 금세 베스트셀러가 되었다.','Sách của tác giả đó vừa ra hiệu sách đã bán hết, thành sách bán chạy ngay.'],['한국 사람들은 만나기가 무섭게 나이를 묻는 경우가 많아 외국인들이 예의가 없다고 오해하는 경우가 있습니다.','Người Hàn hay hỏi tuổi ngay khi gặp nên người nước ngoài đôi khi hiểu lầm là vô lễ.']]},
 {t:'-아/어서 그런지',m:'chẳng biết có phải vì… không mà…',d:'Gắn vào sau động từ. Có thể dịch tương đương "vì… hay sao mà", "chẳng biết có phải vì… hay không mà". Dùng để thể hiện ý nghĩa vì vế trước mà dẫn đến xảy ra vế sau mặc dù lý do này có thể không chắc chắn. Nếu dùng với động từ 이다 thì sẽ ở dạng -(이)라서 그런지.',
  ex:[['요즘 제일 인기 있는 배우가 출연한 영화라서 그런지 극장에 사람이 많다.','Không biết có phải vì phim có diễn viên hot nhất không mà rạp rất đông.'],['한국 사람들은 정이 많아서 그런지 지하철에서 무거운 가방을 들고 있는 사람을 보면 가방부터 받아 주려고 합니다.','Chắc vì giàu tình cảm nên người Hàn thấy ai xách túi nặng trên tàu thì đỡ giúp túi trước.'],['저는 왠지 이번에도 떨어질 것 같아요. 지난 번 시험에 떨어져서 그런지 자꾸 자신이 없어지네요.','Có lẽ vì trượt lần trước nên tôi cứ mất tự tin.']]}]},
{n:14,ko:'한국인의 일생',vi:'Cuộc đời của người Hàn Quốc',p:251,
 goal:{skill:'Bàn bạc thống nhất về chi tiêu cho đám cưới. Tìm hiểu phong tục nghi lễ truyền thống phải trải qua để biết cuộc sống của người Hàn Quốc',vocab:'Từ mới về tang lễ hiếu hỷ, về các nghi lễ phải trải qua',gram:'-(ㄴ/는)다면서요?, -게 마련이다, 조차',culture:'한국의 통과의례 풍습 (Phong tục nghi lễ phải trải qua của Hàn Quốc)'},
 extra:[
  {h:'(5) 제사와 차례 관련 어휘 — Từ liên quan đến cúng giỗ và tế lễ',head:['Hàn','Việt'],rows:V(`제사상|cỗ cúng giỗ
제주|chủ buổi lễ cúng; rượu tế lễ
차례(지내다)|tiến hành tế lễ
성묘|sự viếng mộ, sự tảo mộ
제수용품|đồ dùng cho cúng giỗ
위패(모시다)|(thờ) bài vị của người chết`)},
  {h:'확장 어휘 (1) 관혼상제 관련 어휘 — Từ liên quan đến ngày lễ, hiếu hỷ',head:['Hàn','Việt'],rows:V(`잔치를 하다/열다/치르다/벌이다|mở tiệc
혼례를 올리다/치르다|tiến hành hôn lễ
장례를 치르다|làm lễ tang
제사를 지내다/모시다/드리다|làm lễ cúng giỗ`)},
  {h:'(2) 관혼상제 관련 관용표현과 사자성어 — Những câu bốn chữ và câu thường dùng có liên quan đến ngày lễ, hiếu, hỷ',head:['Hàn','Việt'],rows:V(`백년가약|bách niên gia ước: thề ước trọn đời bên nhau
백년해로|bách niên giai lão (sống trọn đời bên nhau)
선남선녀|thiện nam, thiện nữ (từ chỉ người, người nữ tính cách tốt, trong hôn lễ từ này được dùng để chỉ cô dâu, chú rể)
천생연분|thiên sinh duyên phận (duyên số do trời định)
만수무강|vạn thọ vô cương (sống lâu, sống khỏe)
무병장수|vô bệnh trường thọ (sống thọ, khỏe không bệnh tật)
국수를 먹다|ăn lễ cưới (trong lễ cưới truyền thống thường tiếp đãi món kuk-su (mì) nên cách nói ăn mì là thể hiện ý nói ăn tiệc cưới, giống như cách nói uống rượu mừng của Việt Nam)
세상을 뜨다|mất, lìa đời, tạ thế
눈을 감다|nhắm mắt, chết`)}],
 vocab:V(`감소세|xu thế giảm
격식|cách thức, nghi thức
계승|sự kế thừa, sự kế vị
관습|tập quán
군침이 돌다|chảy nước dãi, nước miếng (thèm ăn; khao khát, thèm muốn một điều gì đó)
두드러지다|phồng ra, nhô lên, nổi bật
만수무강|vạn thọ vô cương, sống thọ sống khỏe
맏며느리|con dâu cả
문헌|tài liệu, văn kiện, văn thư
베풀다|chiêu đãi, tổ chức tiệc
부유층|tầng lớp giàu có, lớp nổi trên mặt
섬기다|phục vụ, chăm sóc cho
성대하게|một cách chu đáo, một cách to lớn
세대|thế hệ, một thế hệ
앞장서다|đứng đầu, đứng trước
연령층|lớp tuổi, phân theo tuổi
유대감|tình cảm gần gũi
융통성|tính mềm dẻo, tính uyển chuyển
위주|chủ yếu
의뢰하다|thỉnh cầu, yêu cầu, phụ thuộc
인륜지대사|sự kiện trọng đại trong cuộc đời
일컫다|gọi là, cho là, coi là
주류를 이루다|tạo nên trào lưu, bè phái
주목을 받다|nhận được sự chú ý
천수를 누리다|sống trong một khoảnh khắc
추세|xu hướng, xu thế
환경 친화적|một cách thân thiện với môi trường
희로애락|hỷ nộ ái lạc`),
 gram:[
 {t:'-(ㄴ/는)다면서요?',m:'nghe nói là… đúng không?',d:'Đứng sau động từ hoặc tính từ, nghĩa "Nghe nói là… có đúng không?/phải không?", dùng để hỏi lại nhằm xác nhận nội dung mà người nói đã nghe từ người khác. -다면서요? có thể dùng dưới dạng rút gọn là -다며?. Ngoài ra, nếu đứng sau danh từ thì dùng -(이)라면서요?, -(이)라며?. Giống như -(ㄴ/는)다면서, khi biểu hiện ý muốn xác nhận với đối phương sau khi nghe một thông tin từ người khác thì có dạng -(ㄴ/는)다지요?.',
  ex:[['한국은 1월에 눈이 많이 내리고 엄청나게 춥다면서요?','Nghe nói tháng 1 Hàn Quốc tuyết rơi nhiều và lạnh khủng khiếp phải không?'],['지난주에 열린 한국어 말하기 대회에서 대상을 받은 사람이 흐엉 씨라며?','Nghe nói người giành giải nhất cuộc thi nói tiếng Hàn tuần trước là Hương à?'],['박 선생님이 남자 친구와 3년 동안 사귀시더니 드디어 이번 가을에 결혼을 하신다면서요?','Nghe nói cô Park hẹn hò bạn trai ba năm rồi cuối cùng mùa thu này kết hôn phải không?']]},
 {t:'-게 마련이다',m:'tất nhiên là…, đương nhiên…',d:'Đứng sau động từ hoặc tính từ với nghĩa "tất nhiên", "đương nhiên là…", biểu hiện ý nghĩa một sự việc đương nhiên xảy ra. Thường sử dụng với châm ngôn, tục ngữ, hoặc những sự việc hợp với lẽ tự nhiên. Có thể thay thế bằng -기 마련이다. Tương tự còn có -(으)ㄴ/는 법이다.',
  ex:[['결혼 날짜는 보통 여자 쪽 집에서 정하게 마련입니다.','Ngày cưới thường do nhà gái quyết định.'],['장례를 치를 때 상을 당한 가족들은 계속 빈소를 지키며 문상을 받게 마련이지요.','Khi làm tang lễ, gia đình có tang tất nhiên phải túc trực ở linh đường và nhận người đến viếng.'],['흐린 날이 있으면 반드시 맑은 날도 있게 마련이에요.','Có ngày u ám thì đương nhiên cũng có ngày nắng.']]},
 {t:'조차',m:'thậm chí cả…',d:'Đứng sau danh từ, có nghĩa "thậm chí, đến", thể hiện nội dung bao hàm cả danh từ trước đó và thậm chí còn vượt qua ý nghĩa của danh từ trước đó. Thông thường nó thể hiện những trường hợp cực đoan mà người nói không trông đợi hoặc khó dự đoán trước. Tương tự -까지, -마저, nhưng -조차 nên dùng trong câu phủ định.',
  ex:[['수빈 씨가 중국 남자와 결혼을 할 것이라고는 상상조차 못했어요.','Tôi thậm chí không tưởng tượng được Subin kết hôn với người Trung Quốc.'],['이번 중간시험이 너무 어려워서 우등생인 루이엔조차 점수가 많이 떨어졌다.','Bài thi giữa kỳ khó đến mức học sinh giỏi như Luyên cũng bị tụt điểm nhiều.'],['서울에서는 집값이 계속 오르고 있어서 지금 받는 월급을 쓰지 않고 3년을 모아도 전세조차 얻기 힘들 것 같다.','Giá nhà ở Seoul cứ tăng nên dù để dành lương 3 năm cũng khó thuê nổi nhà jeonse.']]}]},
{n:15,ko:'한국 유학',vi:'Du học Hàn Quốc',p:269,
 goal:{skill:'Nói về việc chuẩn bị du học Hàn Quốc và những vấn đề gặp phải khi du học; nói về cuộc sống du học và kế hoạch sau 10 năm nữa',vocab:'Từ vựng liên quan đến nhập học đại học, cuộc sống đại học, đăng ký môn học, lớp học, định hướng tương lai',gram:'-거든, -아/어 내다, (이)라든가',culture:'Dịch vụ giáo dục dành cho du học sinh nước ngoài tại Hàn Quốc'},
 extra:[{h:'Từ vựng về lớp học (수업 관련 어휘)',head:['Hàn','Việt'],rows:V(`전공 선택(전선)|chọn chuyên ngành
선수 과목|môn học tiên quyết, môn học phải nghe trước khi học một chuyên ngành nào đó
학점|tín chỉ, điểm
교양과목|môn chung
계열 기초 과목|môn học cơ bản của chuyên ngành
폐강|việc môn học bị hủy
시간표|thời khóa biểu
결석|sự vắng mặt
보강|buổi học bù
보고서|bài báo cáo
답사|sự khảo sát
강의 계획서|kế hoạch bài giảng, đề cương bài giảng
출석|sự có mặt
휴강|được nghỉ học
과제|bài tập
발표|sự phát biểu
실습|sự thực tập
강의 평가|đánh giá giờ giảng`)},
  {h:'Từ vựng về định hướng tương lai (진로 관련 어휘)',head:['Hàn','Việt'],rows:V(`사회에 진출하다|ra xã hội
적성에 맞다|hợp với sở trường
종사하다|làm việc
진로를 결정하다|quyết định hướng sắp tới
소질이 있다|có tài
전공을 살리다|phát triển chuyên môn`)}],
 vocab:V(`경로|con đường, cách
디플레이션(deflation)|sự giải lạm phát
(학업에) 매진하다|tập trung vào
메이크업(make-up)|việc trang điểm
물질|vật chất
바리스타(barista)|người làm nghề pha chế cà phê
반환|sự hoàn lại, sự trả lại
발효|sự lên men
발휘하다|phát huy
변상|sự bồi thường
불리하다|bất lợi
상실|sự tổn thất, sự mất mát
상의하다|trao đổi ý kiến
수소문|sự xác minh, sự tìm hỏi người này người kia
수속|thủ tục
시험 범위|phạm vi thi, phạm vi nội dung thi
약재|dược liệu
연체료 부과|việc đóng phạt trễ hạn
예상 문제|câu hỏi dự đoán trước
왕래|sự qua lại
유인물|bảng in, ấn phẩm
유전자|gen di truyền
융합|sự hỗn hợp, sự hợp nhất
의논하다|trao đổi, bàn luận
이색|dị sắc, màu sắc đặc biệt, sự đặc biệt
이의|ý kiến khác, quan điểm khác
인플레이션(inflation)|sự lạm phát
일체|tất cả, mọi thứ
자료집|tập tài liệu
자발적이다|mang tính tự phát
잦다|thường xuyên
전념|sự tập trung hết mình vào việc gì đó
제출|việc nộp, việc đưa lên
좌우하다|ảnh hưởng, có ảnh hưởng
중점을 두다|tập trung, đặt trọng tâm vào
짜임새|tổ chức
창제|sự sáng chế
체계적|mang tính hệ thống
측면|bình diện, mặt
커리큘럼(curriculum)|chương trình giảng dạy
컨설팅(consulting)|sự tư vấn
코디(coordination)|sự phối hợp
크루즈(cruise)|việc đi tàu, thuyền
클리닉(clinic)|sự thực hành
타임머신(time-machine)|máy thời gian
탐색|sự thăm dò, sự thám hiểm
틈새 영역|lĩnh vực mới, lĩnh vực còn bỏ ngỏ
학업부진|việc học yếu, việc không tiến bộ trong học tập
행방|chỗ ở, nơi ở
향수병|bệnh nhớ nhà
현혹|sự choáng ngợp, sự hoa mắt
호평|sự đánh giá tốt
휴먼케어(human care)|chăm sóc con người`),
 gram:[
 {t:'-거든',m:'nếu… thì…',d:'Gắn sau động từ, tính từ và 이다, nghĩa "nếu, nếu như…", dùng để nêu điều kiện hay một sự giả định. Vế sau thường là mệnh lệnh, nhờ cậy, khuyên nhủ, hứa hẹn như -(으)세요, -(으)ㅂ시다, -(으)ㄹ게요, hay phỏng đoán -겠-, -(으)ㄹ 것이다, -(으)려고 하다. Vế sau không dùng thì quá khứ hay hiện tại. Khác -(으)면 ở chỗ -거든 thường chỉ dùng cho khả năng ít xảy ra hoặc việc chưa định.',
  ex:[['필요한 서류가 모두 갖춰지거든 곧바로 신청하세요.','Khi giấy tờ cần thiết đã đủ thì hãy nộp đơn ngay.'],['이따가 교환 학생 지원자들이 오거든 제출 서류들을 잘 받아 두세요.','Lát nữa nếu các bạn đăng ký sinh viên trao đổi đến thì hãy nhận hồ sơ cẩn thận.'],['한국에 가서 김 교수님을 만나거든 저 대신 안부 좀 전해 주세요.','Nếu sang Hàn gặp giáo sư Kim thì thay tôi gửi lời hỏi thăm nhé.']]},
 {t:'-아/어 내다',m:'làm được, vượt qua được',d:'Gắn sau động từ, nghĩa "làm được", thể hiện sự hoàn thành hay cuối cùng cũng kết thúc, đạt được một điều gì đó. Về mặt ý nghĩa thì không dùng thể bị động, chỉ kết hợp với những động từ thể hiện sự khắc phục khó khăn hay thể hiện một ý chí mạnh mẽ.',
  ex:[['유학 생활을 하다 보면 힘든 일도 많겠지만 제 꿈을 위해 반드시 이겨 내겠습니다.','Sống du học chắc nhiều khó khăn nhưng vì ước mơ tôi nhất định sẽ vượt qua.'],['한국전자는 십 수 년의 노력과 연구 끝에 또 한 번의 기적을 이루어 냈습니다.','Sau hơn chục năm nỗ lực nghiên cứu, công ty Hankuk Electronics lại tạo nên một kỳ tích.'],['그 사람의 행방을 찾고자 여기 저기 수소문해 봤지만 결국은 알아 내지 못했어요.','Tôi hỏi thăm khắp nơi tìm tung tích người đó nhưng cuối cùng không tìm ra.']]},
 {t:'(이)라든가',m:'hay là, chẳng hạn như',d:'Gắn sau danh từ, nghĩa "hay, hay là", dùng khi chọn một trong nhiều việc hoặc chọn thứ gì cũng không liên quan. Nếu trước đó là động từ dùng -ㄴ/는다든가, tính từ dùng -다든가. Có thể thay bằng (이)라든지, -ㄴ/는다든지, -다든지.',
  ex:[['전공 선택이라든가 유학이라든가 하는 일들은 신중하게 결정해야 해요.','Những việc như chọn chuyên ngành hay đi du học phải quyết định cẩn trọng.'],['한국 사람들은 보통 세제라든가 휴지라든가 하는 실용적인 선물을 가지고 가요.','Người Hàn thường mang những quà thiết thực như bột giặt hay giấy vệ sinh.'],['어려운 일이 있다든가 의논할 사람이 필요하다든가 하면 망설이지 말고 언제든지 찾아오세요.','Nếu có khó khăn hay cần người trao đổi thì đừng ngại, cứ đến bất cứ lúc nào.']]}]}
];
const nghe={
1:{"a":[["글로벌 라운지에서 친구를 만났어요.",["👥 gặp bạn ở khu giao lưu quốc tế","🏫 đi học","🛒 mua sắm"],0],["문화 교류 행사에 참가했어요.",["🏊 đi bơi","🛌 ngủ","🎪 tham gia sự kiện giao lưu văn hóa"],2],["고마운 선생님께 편지를 썼어요.",["🧹 dọn nhà","💌 viết thư cho thầy cô đáng cảm ơn","🎬 xem phim"],1],["포럼에서 발표를 했어요.",["🎤 phát biểu ở diễn đàn","🍽️ ăn tối","🚌 đi xe"],0],["인터뷰를 하고 있어요.",["🧘 đang ngồi thiền","🏃 đang chạy","🎙️ đang phỏng vấn"],2]],"b":{"l":["A: 선생님 덕분에 한국에서 공부를 계속할 수 있게 되었어요.","B: 저도 학생 시절에 은사님을 만난 인연이 아직도 생각나요.","A: 그분을 더 자주 찾아뵐걸 그랬어요.","B: 지금이라도 연락 드려 보세요.","A: 네, 오늘 저녁에 전화해 볼게요."],"s":[["A는 선생님 덕분에 계속 공부할 수 있었습니다.","Nhờ thầy mà A tiếp tục học được.",true],["A는 선생님을 자주 찾아뵀습니다.","A thường xuyên đến thăm thầy.",false],["B는 지금이라도 연락하라고 합니다.","B bảo giờ cũng nên liên lạc.",true],["A는 연락하지 않을 것입니다.","A sẽ không liên lạc.",false]]},"c":{"l":["A: 이번 문화 교류 캠프에는 어떤 사람들이 참가하나요?","B: 한국 학생과 외국인 유학생들이 함께 참가해서 서로의 문화를 소개해요.","A: 프로그램은 뭐가 있어요?","B: 음식 만들기와 전통 놀이, 그리고 마지막 날에는 포럼이 있어요.","A: 참가해 보고 싶네요."],"q":[["Ai tham gia trại giao lưu?",["chỉ người Hàn","sinh viên Hàn và du học sinh","chỉ trẻ em"],1],["Có hoạt động nào?",["xem phim","mua sắm","nấu ăn, trò chơi truyền thống, diễn đàn"],2],["A cảm thấy thế nào?",["muốn tham gia","không quan tâm","sợ"],0]]},"d":{"r":"Khi patchim ㅌ, ㅊ đứng cuối âm tiết và sau đó là nguyên âm thì nối âm nguyên dạng: 같이 [가치], 끝이 [끄치], 밭이 [바치]. Còn ㅌ gặp 이 trong hậu tố thì âm vòm hóa thành [ㅊ].","w":["같이","끝이","밭이","해돋이","굳이"],"s":["같이 가요.","끝이 보여요."]}},
2:{"a":[["한강에서 자전거를 탔어요.",["🏊 bơi biển","🚲 đạp xe ở sông Hàn","🛒 mua sắm"],1],["경복궁을 구경했어요.",["🏯 tham quan cung Gyeongbok","🏖️ đi biển","🏔️ leo núi"],0],["명동에서 쇼핑을 했어요.",["🍜 nấu mì","⚽ đá bóng","🛍️ mua sắm ở Myeongdong"],2],["남산타워에 올라갔어요.",["🚇 đi tàu điện","🗼 lên tháp Namsan","🎤 hát"],1],["북촌 한옥마을을 걸었어요.",["🏘️ đi dạo làng hanok","🚗 lái xe","🏊 bơi"],0]],"b":{"l":["A: 서울에는 가 본 적이 있어요?","B: 아니요, TV 드라마에서만 봤을 뿐이에요.","A: 서울은 한국의 수도로서 볼거리가 정말 많아요.","B: 어디를 가 보면 좋을까요?","A: 역사가 깊은 만큼 궁궐을 먼저 가 보세요."],"s":[["B는 서울에 가 본 적이 없습니다.","B chưa từng đến Seoul.",true],["A는 서울이 볼거리가 적다고 합니다.","A nói Seoul ít nơi để xem.",false],["A는 궁궐을 먼저 추천합니다.","A đề xuất đi cung điện trước.",true],["B는 서울을 여러 번 갔습니다.","B đã đến Seoul nhiều lần.",false]]},"c":{"l":["A: 서울은 조선 시대부터 한국의 수도였어요.","B: 그전에는 어디였어요?","A: 고려 시대에는 개성이 수도였어요.","B: 지금의 서울은 인구가 아주 많죠?","A: 네, 인구가 밀집한 만큼 교통과 주택 문제가 큰 과제예요."],"q":[["Seoul là thủ đô từ thời nào?",["Joseon","Goryeo","Silla"],0],["Thời Goryeo thủ đô là đâu?",["Seoul","Gaeseong","Busan"],1],["Vấn đề lớn hiện nay của Seoul?",["thời tiết","nông nghiệp","giao thông và nhà ở"],2]]},"d":{"r":"Từ tên riêng địa danh Hàn Quốc cũng chịu quy tắc biến âm: 종로 [종노], 신라 [실라], 독립문 [동님문], 압구정 [압꾸정]. Hãy luyện đọc tên địa danh quen thuộc.","w":["종로","신라","독립문","압구정","남산"],"s":["종로에 갔어요.","신라 시대 이야기예요."]}},
3:{"a":[["아침마다 조깅을 해요.",["🛌 ngủ nướng","🍔 ăn nhanh","🏃 chạy bộ mỗi sáng"],2],["비타민을 챙겨 먹어요.",["🍺 uống bia","💊 uống vitamin đều đặn","🍬 ăn kẹo"],1],["카페인을 줄이려고 커피를 끊었어요.",["☕ bỏ cà phê để giảm caffeine","🍵 pha trà","🍷 uống rượu"],0],["수면 시간이 부족해서 피곤해요.",["🏋️ tập gym","🍲 ăn lẩu","😴 thiếu ngủ nên mệt"],2],["정기 건강 검진을 받았어요.",["🛍️ đi mua sắm","🩺 đi khám sức khỏe định kỳ","🏊 đi bơi"],1]],"b":{"l":["A: 요즘 피곤해서 아침에 일어나기가 힘들어요.","B: 수면 시간은 충분해요?","A: 매일 밤늦게까지 스마트폰을 보다가 자요.","B: 그러면 피곤할 수밖에 없지요. 자기 전에는 스마트폰을 보지 마세요.","A: 알겠어요. 오늘부터 일찍 자 볼게요."],"s":[["A는 요즘 피곤합니다.","A dạo này mệt.",true],["A는 일찍 잡니다.","A ngủ sớm.",false],["B는 자기 전에 스마트폰을 보지 말라고 합니다.","B bảo đừng xem điện thoại trước khi ngủ.",true],["A는 B의 충고를 무시합니다.","A bỏ ngoài tai lời khuyên.",false]]},"c":{"l":["A: 건강을 위해 어떤 음식을 먹는 게 좋을까요?","B: 제철 음식을 골고루 먹되 기름진 음식은 삼가세요.","A: 커피는 어때요?","B: 카페인이 많은 만큼 하루에 한두 잔 이하로 줄이세요.","A: 알겠습니다."],"q":[["Nên ăn đồ như thế nào?",["nhiều dầu mỡ","chỉ ăn thịt","theo mùa, đa dạng, tránh béo"],2],["Đồ nào nên giảm?",["cà phê","rau","trái cây"],0],["Mỗi ngày uống bao nhiêu cà phê?",["năm ly","một hai ly","không giới hạn"],1]]},"d":{"r":"Khi patchim ㅂ gặp ㅅ thì sau đó căng âm: 없다 [업따], 값 [갑], 없어요 [업써요]. Ngoài ra ㄺ đọc [ㄱ]: 읽고 [일꼬], 닭 [닥].","w":["없다","값","읽고","닭","삶"],"s":["시간이 없어요.","책을 읽고 있어요."]}},
4:{"a":[["자원봉사자가 도시락을 나눠 줘요.",["🍱 tình nguyện viên phát cơm hộp","🛒 bán hàng","🎤 hát"],0],["보육원 아이들에게 책을 읽어 줬어요.",["🏊 dạy bơi","🍳 nấu ăn","📖 đọc sách cho trẻ ở cô nhi viện"],2],["양로원에서 어르신들을 도와드렸어요.",["🏟️ đá bóng","👵 giúp người già ở viện dưỡng lão","🏫 đi học"],1],["불우 이웃을 위해 기부했어요.",["🎁 quyên góp cho người khó khăn","💼 đi làm","🛍️ mua sắm"],0],["봉사 활동 신청서를 냈어요.",["🚗 lái xe","🍜 ăn mì","📝 nộp đơn hoạt động tình nguyện"],2]],"b":{"l":["A: 봉사 활동은 어떻게 시작하게 되었어요?","B: 친구와 같이 양로원에 갔더니 어르신들이 정말 반가워하셨어요.","A: 그 뒤로 계속 가고 있어요?","B: 네, 한 달에 두 번씩 가요. 봉사하자면 시간을 내야 하니까 쉽지 않지만 보람 있어요.","A: 저도 한번 가 보고 싶어요."],"s":[["B는 친구와 양로원에 갔습니다.","B đến viện dưỡng lão cùng bạn.",true],["어르신들은 반가워하지 않았습니다.","Người già không vui.",false],["B는 한 달에 두 번 봉사합니다.","B tình nguyện hai lần một tháng.",true],["A는 봉사에 관심이 없습니다.","A không quan tâm tình nguyện.",false]]},"c":{"l":["A: 이번 겨울에 연탄 나눔 봉사를 하려고 해요.","B: 연탄 나눔이 뭐예요?","A: 어려운 이웃 집에 연탄을 직접 배달해 드리는 활동이에요.","B: 추운 날씨에 힘들겠지만 의미 있는 일이네요.","A: 같이 참여하실래요?"],"q":[["Hoạt động nào được nhắc đến?",["dạy tiếng Anh","giao than tổ ong cho hộ nghèo","trồng cây"],1],["Thời tiết thế nào?",["nóng","mưa","lạnh"],2],["B có ý kiến gì?",["hoạt động có ý nghĩa","vô nghĩa","quá dễ"],0]]},"d":{"r":"Khi patchim ㄱ, ㄷ, ㅂ gặp ㅇ đầu âm tiết sau thì liên âm, nhưng ㅎ đứng trước nguyên âm thì không đọc: 좋아요 [조아요], 많아요 [마나요], 싫어요 [시러요]. Ngoài ra 십 [십] và 일 [일] đọc rõ.","w":["좋아요","많아요","싫어요","놓아요","않아요"],"s":["봉사가 좋아요.","시간이 많아요."]}},
5:{"a":[["아침마다 신문을 읽어요.",["🍳 nấu ăn","📰 mỗi sáng đọc báo","🏃 chạy bộ"],1],["뉴스 속보가 나왔어요.",["📺 có tin nóng trên bản tin","🎬 chiếu phim","🎶 phát nhạc"],0],["기자가 인터뷰를 하고 있어요.",["🍜 đầu bếp đang nấu","👷 thợ xây đang làm","🎤 phóng viên đang phỏng vấn"],2],["인터넷으로 기사를 검색했어요.",["🚗 lái xe","💻 tìm bài báo trên mạng","🏊 bơi"],1],["악성 댓글이 문제가 되고 있어요.",["💬 bình luận ác ý đang thành vấn đề","🍎 trái cây rẻ","🌧️ trời mưa"],0]],"b":{"l":["A: 요즘 종이 신문 보는 사람이 많이 줄었다지요?","B: 네, 대부분 스마트폰으로 뉴스를 봐요.","A: 하지만 신문은 정제된 기사를 볼 수 있는 장점이 있어요.","B: 맞아요. 인터넷 기사는 검증되지 않은 정보도 많으니까요.","A: 그래서 저는 주말에는 꼭 신문을 읽고 말아요."],"s":[["종이 신문 독자가 줄었습니다.","Độc giả báo giấy giảm.",true],["B는 인터넷 기사에 거짓 정보가 없다고 합니다.","B nói tin trên mạng không có thông tin sai.",false],["A는 주말에 신문을 읽습니다.","A đọc báo vào cuối tuần.",true],["A는 신문을 아예 안 봅니다.","A hoàn toàn không đọc báo.",false]]},"c":{"l":["A: 인터넷 뉴스를 유료로 보게 하는 것에 대해 어떻게 생각하세요?","B: 저는 반대해요. 정보는 누구나 쉽게 볼 수 있어야 한다고 생각해요.","A: 하지만 기사를 만드는 데도 비용이 들잖아요.","B: 그건 맞지만 무료 뉴스가 줄어들면 정보 격차가 생길 거예요.","A: 양쪽 의견 모두 일리가 있네요."],"q":[["Chủ đề thảo luận?",["trả phí xem tin trên mạng","du lịch","thời tiết"],0],["B ủng hộ hay phản đối?",["ủng hộ","phản đối","không ý kiến"],1],["Lý do A đưa ra?",["tin giả nhiều","không ai đọc","làm tin tốn chi phí"],2]]},"d":{"r":"Khi patchim ㅅ gặp ㅅ trong cụm hoặc ㅂ gặp ㅅ thì căng âm: 가능한 한 [가능한한], 있다지요 [읻따지요], 없다지요 [업따지요], 합니다지요 [합니다지요]. Chú ý nhịp ngắt khi nói trong tin tức.","w":["있다지요","없다지요","속보","악플","합의점"],"s":["소문이 있다지요.","합의점을 찾았어요."]}},
6:{"a":[["세종대왕이 한글을 만들었어요.",["🎤 ca sĩ hát","⚽ cầu thủ đá bóng","👑 vua Sejong tạo ra Hangeul"],2],["이순신 장군이 거북선을 만들었어요.",["🚗 chế tạo ô tô","🐢 tướng Yi Sun-sin tạo thuyền rùa","✈️ lái máy bay"],1],["박물관에서 역사 인물 전시를 봤어요.",["🏛️ xem triển lãm nhân vật lịch sử","🍽️ ăn tối","🏖️ ra biển"],0],["위인전을 읽었어요.",["🎮 chơi game","🛌 ngủ","📚 đọc truyện danh nhân"],2],["동상 앞에서 사진을 찍었어요.",["🍜 nấu mì","🗿 chụp ảnh trước bức tượng","🚲 đạp xe"],1]],"b":{"l":["A: 한국 사람들이 가장 존경하는 인물은 누구예요?","B: 아시다시피 세종대왕이에요. 한글을 창제하신 분이니까요.","A: 이순신 장군도 있지요?","B: 네, 이순신 장군은 나라를 지킨 영웅이며 훌륭한 장군이에요.","A: 두 분 다 한국 화폐에 나오는 것 같아요."],"s":[["세종대왕은 한글을 창제했습니다.","Vua Sejong sáng tạo Hangeul.",true],["이순신 장군은 학자입니다.","Tướng Yi Sun-sin là học giả.",false],["두 인물 모두 존경받습니다.","Cả hai nhân vật đều được kính trọng.",true],["B는 이순신 장군을 모릅니다.","B không biết tướng Yi.",false]]},"c":{"l":["A: 호찌민 주석은 베트남에서 어떤 분이에요?","B: 베트남의 독립을 이끈 지도자이며 사상가예요.","A: 지금도 많은 사람들이 존경하지요?","B: 그럼요. 그분이 없었더라면 현재의 베트남은 달랐을 거예요.","A: 한국에서도 위인전으로 읽을 수 있대요."],"q":[["Nhân vật được nhắc đến?",["Vua Sejong","Gandhi","Chủ tịch Hồ Chí Minh"],2],["Ông là ai ở Việt Nam?",["nhà lãnh đạo độc lập và nhà tư tưởng","ca sĩ","vận động viên"],0],["Ở Hàn có thể đọc về ông qua gì?",["phim hoạt hình","truyện danh nhân","nhạc"],1]]},"d":{"r":"Khi patchim ㄱ, ㅂ, ㄷ gặp ㅅ ở từ Hán Hàn thì căng âm: 식민 [싱민], 국가 [국까], 법사 [법싸]. Cần ghi nhớ từng từ như 독립 [동닙], 침략 [침냑], 항일 [항일].","w":["독립","침략","항일","식민","국가"],"s":["독립운동을 했어요.","침략을 막았어요."]}},
7:{"a":[["시작이 반이라고 해요.",["🚦 bắt đầu là đã xong một nửa","🛑 dừng lại","🏁 về đích"],0],["돌다리도 두들겨 보고 건너라고 했어요.",["🏊 bơi qua sông","🚗 lái xe qua cầu","🌉 cầu đá cũng gõ thử rồi qua"],2],["누워서 떡 먹기처럼 쉬운 일이에요.",["🏋️ rất nặng","🍡 dễ như nằm ăn bánh","🧗 khó leo"],1],["발 없는 말이 천 리 가요.",["📢 tin đồn lan nhanh","🚶 đi chậm","🐎 cưỡi ngựa"],0],["말 한마디로 천 냥 빚을 갚는다고 해요.",["🎁 tặng quà","🔒 khóa cửa","💰 một lời nói trả được nợ lớn"],2]],"b":{"l":["A: 한국어 공부를 시작하고 싶은데 어려울까 봐 걱정이에요.","B: 천 리 길도 한 걸음부터라고 일단 시작해 보세요.","A: 그래도 처음에는 어렵겠지요?","B: 고생 끝에 낙이 온다고 열심히 하면 반드시 실력이 늘 거예요.","A: 감사합니다. 오늘부터 시작할게요."],"s":[["B는 일단 시작하라고 합니다.","B bảo hãy bắt đầu đã.",true],["A는 공부를 이미 마쳤습니다.","A đã học xong.",false],["B는 열심히 하면 실력이 늘 거라고 합니다.","B nói chăm chỉ thì sẽ tiến bộ.",true],["A는 시작하지 않겠다고 합니다.","A nói sẽ không bắt đầu.",false]]},"c":{"l":["A: 한국에는 동물이 나오는 속담이 많은 것 같아요.","B: 맞아요. 호랑이나 소, 개구리와 관련된 속담도 있어요.","A: 예를 들면 어떤 속담이 있어요?","B: 우물 안 개구리는 넓은 세상을 모르는 사람을 말해요.","A: 베트남에도 비슷한 말이 있어요."],"q":[["Chủ đề cuộc trò chuyện?",["thời tiết","tục ngữ có động vật","món ăn"],1],["\"Ếch ngồi đáy giếng\" chỉ ai?",["người cao to","người chăm chỉ","người không biết thế giới rộng lớn"],2],["Việt Nam có gì tương tự?",["câu tương tự","không có","chỉ có thơ"],0]]},"d":{"r":"Trong tục ngữ, nhịp đọc và nối âm rất quan trọng: 발 없는 말이 천 리 가요 đọc là [발 엄는 마리 철 리 가요]; 누워서 떡 먹기 đọc là [누워서 떵먹끼]. Chú ý liên âm và biến âm.","w":["없는","말이","떡 먹기","천 리","옷깃"],"s":["시작이 반이에요.","천 리 길도 한 걸음부터예요."]}},
8:{"a":[["텔레비전 광고를 봤어요.",["📖 đọc sách","📺 xem quảng cáo trên TV","🍳 nấu ăn"],1],["지하철역에 광고 포스터가 붙어 있어요.",["🚇 áp phích quảng cáo ở ga tàu điện","🚗 xe tải","🏠 nhà"],0],["할인 쿠폰을 받았어요.",["🎂 ăn bánh","⚽ đá bóng","🎟️ nhận phiếu giảm giá"],2],["과장 광고에 속았어요.",["😄 trúng thưởng","😠 bị quảng cáo phóng đại lừa","😴 ngủ"],1],["인터넷에서 충동구매를 했어요.",["🛒 mua hàng ngẫu hứng trên mạng","🚶 đi dạo","📞 gọi điện"],0]],"b":{"l":["A: 이 화장품 광고 봤어요? 모델이 정말 예뻐요.","B: 네, 그런데 광고를 너무 믿으면 안 돼요.","A: 왜요?","B: 광고에는 과장된 내용이 있는가 하면 사실과 다른 내용도 있으니까요.","A: 그렇군요. 후기를 먼저 읽어 볼게요."],"s":[["A는 화장품 광고를 봤습니다.","A đã xem quảng cáo mỹ phẩm.",true],["B는 광고를 전부 믿으라고 합니다.","B bảo tin hết quảng cáo.",false],["광고에는 과장된 내용이 있을 수 있습니다.","Quảng cáo có thể có nội dung phóng đại.",true],["A는 후기를 읽지 않겠다고 합니다.","A nói sẽ không đọc đánh giá.",false]]},"c":{"l":["A: 광고에 거짓 내용이 있으면 처벌해야 한다고 생각해요.","B: 저도 찬성해요. 소비자가 피해를 보니까요.","A: 하지만 어디까지가 거짓인지 구분하기 어렵지 않아요?","B: 그래서 기준을 분명하게 정해야 해요.","A: 맞아요."],"q":[["A có ý kiến gì?",["nên phạt quảng cáo sai sự thật","nên bỏ quảng cáo","nên tăng quảng cáo"],0],["Lý do B tán thành?",["giá rẻ","người tiêu dùng bị thiệt hại","đẹp mắt"],1],["Khó khăn A nêu ra?",["khó mua hàng","khó xem TV","khó phân biệt thật giả"],2]]},"d":{"r":"Cuối câu hỏi lại, ngữ điệu đi lên: -단 말이에요? [단 마리에요], -란 말이야? [란 마리야]. Khi đọc tên số như 1588 nhớ đọc tách: 천오백팔십팔.","w":["말이에요","말이야","테니까","광고","소비자"],"s":["정말이란 말이에요?","내가 갈 테니까 기다려요."]}},
9:{"a":[["한옥 마당에서 쉬었어요.",["🏢 ở chung cư","🚇 đi tàu điện","🏯 nghỉ ở sân nhà hanok"],2],["아파트로 이사했어요.",["⛺ cắm trại","🏢 chuyển đến chung cư","🚢 đi tàu"],1],["월세를 내야 해요.",["💵 phải trả tiền thuê hàng tháng","🍕 mua pizza","🎬 xem phim"],0],["부동산에서 집을 알아봤어요.",["🏊 bơi","🍜 ăn mì","🔎 tìm nhà ở văn phòng bất động sản"],2],["온돌 바닥이 따뜻해요.",["❄️ lạnh","🔥 sàn ondol ấm","🌧️ mưa"],1]],"b":{"l":["A: 이사할 집은 구하셨어요?","B: 아직이요. 전셋값이 오르는 통에 집 구하기가 어려워요.","A: 월세라도 알아보는 게 어때요?","B: 월세는 부담이 커서 고민이에요.","A: 그래도 지금 알아봐야 좋은 집을 구할 수 있어요."],"s":[["B는 아직 집을 구하지 못했습니다.","B chưa tìm được nhà.",true],["전셋값이 내리고 있습니다.","Giá jeonse đang giảm.",false],["A는 월세도 알아보라고 합니다.","A bảo thử tìm nhà thuê tháng.",true],["B는 월세가 부담이 안 된다고 합니다.","B nói thuê tháng không là gánh nặng.",false]]},"c":{"l":["A: 한옥에 살아 보니 어때요?","B: 겨울에 온돌이 따뜻해서 좋은데 여름에는 좀 불편해요.","A: 어떤 점이 불편해요?","B: 현대식 주방이 아니어서 요리하기에는 좀 불편해요.","A: 그래도 마당이 있어서 좋겠어요."],"q":[["Người nói sống ở đâu?",["chung cư cao tầng","khách sạn","nhà hanok"],2],["Ưu điểm mùa đông?",["ondol ấm","mát","thoáng"],0],["Bất tiện?",["quá ồn","bếp kiểu cũ khó nấu","quá xa"],1]]},"d":{"r":"Patchim ㅈ, ㅊ, ㅌ đọc là [ㄷ] khi cuối âm tiết: 낮 [낟], 꽃 [꼳], 밭 [받]. Khi gặp nguyên âm thì nối âm: 꽃이 [꼬치], 밭이 [바치].","w":["낮","꽃","밭","마당","대문"],"s":["마당에 꽃이 있어요.","밭에서 일해요."]}},
10:{"a":[["콘서트에서 팬들이 응원봉을 흔들어요.",["🎤 fan vẫy gậy cổ vũ ở concert","🏊 bơi","🛒 mua đồ"],0],["드라마 시청률이 높아요.",["🎂 sinh nhật","🚗 kẹt xe","📺 tỉ lệ xem phim cao"],2],["아이돌 그룹이 새 앨범을 냈어요.",["🏠 chuyển nhà","💿 nhóm idol ra album mới","🍲 nấu canh"],1],["한류 스타를 보려고 줄을 섰어요.",["🙋 xếp hàng xem ngôi sao Hallyu","🚌 đi xe buýt","🛌 ngủ"],0],["영화관에서 영화를 봤어요.",["📚 đọc sách","🏃 chạy","🎬 xem phim ở rạp"],2]],"b":{"l":["A: 어제 콘서트 갔다 왔다면서요?","B: 네, 티켓이 비싸지만 사 버렸어요.","A: 어땠어요?","B: 처음에는 사람이 너무 많더니 공연이 시작되니까 정말 신났어요.","A: 부럽네요. 저도 다음에 같이 가고 싶어요."],"s":[["B는 콘서트에 갔습니다.","B đã đi concert.",true],["티켓이 쌌습니다.","Vé rẻ.",false],["B는 공연이 즐거웠습니다.","B thấy buổi diễn vui.",true],["A는 가고 싶지 않아 합니다.","A không muốn đi.",false]]},"c":{"l":["A: 한류가 해외에서 인기를 끄는 이유가 뭘까요?","B: 아마 음악과 드라마가 감성적이어서 그럴걸요.","A: SNS 덕분에 더 빨리 퍼진 것 같아요.","B: 맞아요. 이제는 어느 나라에서든 쉽게 볼 수 있으니까요.","A: 팬클럽 문화도 한몫하는 것 같아요."],"q":[["Chủ đề?",["thể thao","làn sóng Hàn Quốc","nấu ăn"],1],["Điều gì giúp lan nhanh?",["xe buýt","thư tay","mạng xã hội"],2],["Yếu tố khác được nhắc?",["văn hóa fan club","trường học","bóng đá"],0]]},"d":{"r":"Đuôi -더니 đọc [더니]; -(으)ㄹ걸요 đọc [(으)ㄹ껄료] (căng âm ㄱ). Ví dụ 없을걸요 [업쓸껄료], 있을걸요 [이쓸껄료].","w":["없을걸요","있을걸요","먹더니","하더니","버렸다"],"s":["곧 올걸요.","잘 하더니 상을 받았어요."]}},
11:{"a":[["제주도로 여행을 갈 거예요.",["🏫 đi học","🌴 sẽ đi du lịch đảo Jeju","🏥 đi khám"],1],["관광 가이드가 설명해 줬어요.",["🗣️ hướng dẫn viên giải thích","🍜 đầu bếp nấu","🚌 tài xế lái"],0],["올레길을 걸었어요.",["🏊 bơi","🚗 lái xe","🥾 đi bộ trên đường Olle"],2],["기념품을 샀어요.",["📚 mua sách","🎁 mua quà lưu niệm","🍎 mua trái cây"],1],["사찰에서 템플스테이를 했어요.",["🛕 ở chùa trải nghiệm templestay","🏨 ở khách sạn","⛺ cắm trại"],0]],"b":{"l":["A: 이번 휴가에 제주도에 가려고 하는데 어디가 좋아요?","B: 올레길 걷기를 추천해요. 풍경이 여간 아름답지 않아요.","A: 며칠 정도 가면 좋을까요?","B: 사흘 정도면 주요 코스는 다 보는 셈이에요.","A: 좋아요. 비행기 표부터 알아봐야겠어요."],"s":[["B는 올레길을 추천했습니다.","B giới thiệu đường Olle.",true],["올레길은 풍경이 안 좋습니다.","Đường Olle cảnh không đẹp.",false],["사흘이면 주요 코스를 볼 수 있습니다.","Ba ngày xem được cung chính.",true],["A는 비행기 표를 이미 샀습니다.","A đã mua vé máy bay.",false]]},"c":{"l":["A: 관광 가이드가 되려면 무엇이 필요해요?","B: 먼저 국가 자격증을 따야 해요.","A: 외국어도 잘해야 하지요?","B: 네, 공인 어학 시험 점수도 필요하고 역사 지식도 많아야 해요.","A: 생각보다 준비할 게 많네요."],"q":[["Điều đầu tiên cần có?",["chứng chỉ quốc gia","xe riêng","ô"],0],["Cần thêm gì?",["chỉ cần thể lực","ngoại ngữ và kiến thức lịch sử","chỉ cần tiền"],1],["A nhận xét?",["dễ","không cần","cần chuẩn bị nhiều"],2]]},"d":{"r":"Patchim ㄴ + ㄹ đọc thành [ㄹㄹ]: 관광 [관광], 올레 [올레], 설날 [설랄]. Nhưng ㄴ + ㄹ trong từ Hán Hàn như 관련 [괄련], 신라 [실라].","w":["관련","신라","설날","올레","관광"],"s":["관련이 있어요.","신라 시대 유적이에요."]}},
12:{"a":[["공장에서 자동차를 만들어요.",["🍲 nấu canh","📚 học bài","🏭 làm ô tô ở nhà máy"],2],["수출이 늘었어요.",["🌧️ trời mưa","🚢 xuất khẩu tăng","🏠 chuyển nhà"],1],["금리가 올랐어요.",["📈 lãi suất tăng","📉 giá giảm","🎤 hát"],0],["반도체 산업이 발전했어요.",["🌾 gặt lúa","🐟 đánh cá","💻 ngành bán dẫn phát triển"],2],["월급이 올라서 기뻐요.",["😢 buồn","😊 vui vì lương tăng","😴 buồn ngủ"],1]],"b":{"l":["A: 한국 경제는 언제부터 빠르게 성장했어요?","B: 1960년대 이후부터예요. 50년 전만 해도 매우 가난했어요.","A: 어떤 산업이 중심이었어요?","B: 처음에는 경공업이었고 점점 중공업과 IT 산업으로 발전했어요.","A: 정말 대단하네요."],"s":[["한국은 1960년대 이후 빠르게 성장했습니다.","Hàn Quốc tăng trưởng nhanh từ thập niên 1960.",true],["처음부터 IT 산업이 중심이었습니다.","Từ đầu CNTT là trung tâm.",false],["처음에는 경공업이 중심이었습니다.","Ban đầu là công nghiệp nhẹ.",true],["B는 한국 경제가 약하다고 합니다.","B nói kinh tế Hàn yếu.",false]]},"c":{"l":["A: 요즘 물가가 올라서 걱정이에요.","B: 맞아요. 월급은 그대로인데 물건 값은 올랐어요.","A: 금리도 올라서 대출 이자가 부담이에요.","B: 소비가 줄어들면 기업에도 영향이 있을 거예요.","A: 빨리 경기가 회복되면 좋겠어요."],"q":[["Vấn đề nhắc đến?",["thời tiết","thể thao","vật giá tăng"],2],["Lãi suất tăng ảnh hưởng gì?",["lãi vay là gánh nặng","được tiền","nghỉ lễ"],0],["Mong muốn?",["mưa nhiều","kinh tế sớm hồi phục","đi du lịch"],1]]},"d":{"r":"Chữ ㅎ giữa hai nguyên âm yếu đi: 경제 [경제], 산업 [사넙], 경공업 [경공업]. Chú ý nối âm ㄴ+ㅇ: 산업 [사넙], 은행 [은행].","w":["산업","경제","공업","수출","금리"],"s":["산업이 발전했어요.","금리가 올랐어요."]}},
13:{"a":[["어른께 두 손으로 물건을 드려요.",["🙇 đưa đồ cho người lớn bằng hai tay","🏃 chạy nhanh","🍚 nấu cơm"],0],["처음 만나면 나이를 물어봐요.",["🎁 tặng hoa","📞 gọi điện","❓ gặp lần đầu hỏi tuổi"],2],["한국 사람들은 정이 많아요.",["🥶 lạnh lùng","❤️ người Hàn giàu tình cảm","😴 hay ngủ"],1],["명절에 가족이 모여요.",["👨‍👩‍👧 gia đình quây quần dịp lễ","🏖️ đi biển","💼 đi làm"],0],["부모님께 효도해요.",["🎮 chơi game","🛒 mua sắm","🙏 hiếu thảo với cha mẹ"],2]],"b":{"l":["A: 한국에서는 처음 만나자마자 나이를 물어보는 것 같아요.","B: 맞아요. 나이에 따라 말투가 달라지기 때문이에요.","A: 외국 사람들은 무례하다고 생각할 수도 있겠어요.","B: 그래서 한국 사람들도 외국인에게는 조심하려고 해요.","A: 문화 차이를 알면 오해가 줄어들겠네요."],"s":[["한국 사람들은 나이를 자주 물어봅니다.","Người Hàn hay hỏi tuổi.",true],["나이는 말투와 상관없습니다.","Tuổi không liên quan cách nói.",false],["문화 차이를 알면 오해가 줄어듭니다.","Hiểu khác biệt văn hóa thì ít hiểu lầm.",true],["B는 외국인에게 조심하지 않는다고 합니다.","B nói không cẩn trọng với người nước ngoài.",false]]},"c":{"l":["A: 한국 사람들은 왜 \"우리\"라는 말을 자주 써요?","B: 공동체 의식이 강해서 그런지 \"우리 집\", \"우리 회사\"라고 말해요.","A: 베트남에서도 비슷한 표현이 있어요.","B: 그렇군요. 어느 나라나 정이 중요한 것 같아요.","A: 맞아요."],"q":[["Từ nào hay dùng?",["\"저\" (tôi)","\"우리\" (chúng ta)","\"그\" (anh ấy)"],1],["Lý do?",["ghét nói","mệt","ý thức cộng đồng mạnh"],2],["Kết luận?",["nước nào cũng coi trọng tình","chỉ Hàn có","không ai nói"],0]]},"d":{"r":"Khi nói tắt thân mật, âm cuối thường được nối trơn: 무섭게 [무섭께], 그런지 [그런지]. Câu hỏi kiểm tra: 그래요? lên giọng ở cuối.","w":["무섭게","그런지","우리","정이","나이"],"s":["정이 많아서 그런지 친절해요.","만나기가 무섭게 인사했어요."]}},
14:{"a":[["결혼식에 하객이 많이 왔어요.",["🏃 chạy","💒 nhiều khách mời đến đám cưới","🍲 nấu"],1],["아기의 돌잔치를 했어요.",["👶 tổ chức tiệc thôi nôi","🎓 tốt nghiệp","🏠 chuyển nhà"],0],["명절에 성묘를 갔어요.",["🏖️ ra biển","🛍️ mua sắm","🪦 đi tảo mộ dịp lễ"],2],["환갑 잔치를 열었어요.",["🎮 chơi game","🎂 mở tiệc mừng thọ sáu mươi","🍜 ăn mì"],1],["제사상에 음식을 차렸어요.",["🍱 bày đồ ăn lên bàn cúng","📺 xem TV","🚗 lái xe"],0]],"b":{"l":["A: 수빈 씨가 이번 가을에 결혼한다면서요?","B: 네, 결혼 준비로 요즘 정신이 없대요.","A: 한국에서는 결혼식 비용이 많이 든다지요?","B: 그래서 요즘은 작은 결혼식을 하는 사람도 늘고 있어요.","A: 합리적인 생각 같아요."],"s":[["수빈 씨는 가을에 결혼합니다.","Subin kết hôn mùa thu.",true],["결혼식 비용은 적게 듭니다.","Chi phí đám cưới ít.",false],["작은 결혼식이 늘고 있습니다.","Đám cưới nhỏ đang tăng.",true],["A는 작은 결혼식을 반대합니다.","A phản đối đám cưới nhỏ.",false]]},"c":{"l":["A: 한국에서는 아기가 태어나서 한 살이 되면 돌잔치를 한다면서요?","B: 네, 돌잡이를 해서 아이의 미래를 점쳐 봐요.","A: 돌잡이가 뭐예요?","B: 아기 앞에 여러 물건을 놓고 아기가 무엇을 잡는지 보는 거예요.","A: 재미있는 풍습이네요."],"q":[["Tiệc gì được nhắc?",["tiệc thôi nôi","tiệc cưới","tiệc tân gia"],0],["Trò gì được chơi?",["đua xe","bé chọn đồ vật","nấu ăn"],1],["A nhận xét?",["buồn chán","phiền phức","phong tục thú vị"],2]]},"d":{"r":"Cấu trúc hỏi lại -(ㄴ/는)다면서요? đọc nối: 한다면서요 [한다면서요], 있다면서요 [읻따면서요]. Ngữ điệu cuối câu đi lên để xác nhận.","w":["한다면서요","있다면서요","결혼식","돌잔치","성묘"],"s":["결혼한다면서요?","돌잔치에 갔다면서요?"]}},
15:{"a":[["유학 수속에 필요한 서류를 준비했어요.",["🏖️ đi nghỉ mát","🍜 nấu mì","📑 chuẩn bị hồ sơ thủ tục du học"],2],["도서관에서 보고서를 쓰고 있어요.",["🏊 bơi","📝 viết báo cáo ở thư viện","🎮 chơi game"],1],["수강 신청을 마쳤어요.",["🎓 đăng ký xong môn học","🛒 mua hàng","💊 mua thuốc"],0],["향수병 때문에 고향이 그리워요.",["🎉 vui vẻ tiệc tùng","🏃 chạy bộ","🌧️ nhớ nhà do bệnh nhớ quê"],2],["교수님께 면담을 신청했어요.",["🏨 đặt phòng","👨‍🏫 xin gặp giáo sư","🚕 gọi taxi"],1]],"b":{"l":["A: 유학 생활은 어떠세요?","B: 처음에는 향수병 때문에 힘들었는데 이제는 많이 적응했어요.","A: 어려운 점이 있거든 언제든지 이야기하세요.","B: 감사합니다. 수강 신청이 제일 어려웠어요.","A: 교양과목이라든가 전공 선택 같은 건 상담을 받아 보세요."],"s":[["B는 지금 유학 생활에 적응했습니다.","B nay đã thích nghi với du học.",true],["B는 아직도 향수병이 매우 심합니다.","B vẫn còn nhớ nhà rất nặng.",false],["B는 수강 신청이 어려웠습니다.","B thấy đăng ký môn học khó.",true],["A는 상담을 받지 말라고 합니다.","A bảo đừng tư vấn.",false]]},"c":{"l":["A: 교수님, 졸업 후 진로 때문에 고민이 많아요.","B: 자신이 어떤 일에 소질이 있는지 먼저 생각해 보세요.","A: 전공을 살려서 일하고 싶은데 기회가 많지 않아요.","B: 학교 취업 지원 센터에서 컨설팅을 받아 보세요.","A: 네, 상담 예약을 해 놓겠습니다."],"q":[["Học sinh lo lắng điều gì?",["tiền học","bạn bè","hướng đi sau tốt nghiệp"],2],["Giáo sư khuyên điều gì?",["suy nghĩ về sở trường của mình","bỏ học","về nước"],0],["Học sinh sẽ làm gì?",["đi du lịch","đặt lịch tư vấn","nghỉ học"],1]]},"d":{"r":"Từ vay mượn tiếng Anh dùng trong giáo dục được phát âm theo kiểu Hàn: 커리큘럼 [커리큘럼], 컨설팅 [컨설팅], 클리닉 [클리닉]. Chú ý âm tiết cuối và patchim ㄹ, ㅁ, ㅇ đọc rõ.","w":["커리큘럼","컨설팅","클리닉","인플레이션","디플레이션"],"s":["컨설팅을 받았어요.","커리큘럼이 좋아요."]}}
};
window.KO_LV=window.KO_LV||{};
window.KO_LV[5]={lessons,nghe};
})();
