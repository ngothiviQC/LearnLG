/* Tình huống luyện nói (tab "Luyện nói AI"). Tiếng Nhật ghi dạng 漢字（かんじ） như các file khác.
   NOI_SCENES[i] = { id, ico, vi, ja, ai: tên vai AI, you: vai của bạn, intro, turns: [ { ai: lời AI, aiVi: dịch, ans: [các cách trả lời chấp nhận], vi: nghĩa tiếng Việt của đáp án mẫu, hint: gợi ý } ] }
   free: true = câu trả lời tuỳ mỗi người (tên, tuổi, sở thích…) nên chấm dễ tính hơn và coi đáp án chỉ là câu mẫu. */
const NOI_SCENES = [
    {
        id: 'gioi-thieu', ico: '👋', vi: 'Tự giới thiệu', ja: '自己紹介', ai: 'さくら', you: 'Bạn', intro: 'Lần đầu gặp một người bạn mới ở lớp tiếng Nhật.',
        turns: [
            { ai: 'はじめまして。さくらです。どうぞよろしくお願（ねが）いします。', aiVi: 'Rất hân hạnh được gặp bạn. Mình là Sakura. Mong được giúp đỡ.', ans: ['はじめまして。わたしはナムです。どうぞよろしくお願（ねが）いします。', 'はじめまして。ナムです。よろしくお願（ねが）いします。'], vi: 'Rất hân hạnh. Tôi là ○○. Mong được giúp đỡ.', hint: 'Nói tên của bạn: はじめまして。わたしは ○○ です。', free: true },
            { ai: 'こちらこそ、よろしくお願（ねが）いします。どこから来（き）ましたか。', aiVi: 'Mình cũng mong được giúp đỡ. Bạn đến từ đâu?', ans: ['ベトナムから来（き）ました。', 'わたしはベトナム人（じん）です。', 'ベトナムから来（き）ました。ホーチミンに住（す）んでいます。'], vi: 'Tôi đến từ Việt Nam.', hint: 'ベトナムから来ました。' },
            { ai: 'そうですか。お仕事（しごと）は何（なん）ですか。', aiVi: 'Vậy à. Công việc của bạn là gì?', ans: ['わたしは会社員（かいしゃいん）です。', '会社員（かいしゃいん）です。', 'わたしは学生（がくせい）です。', '学生（がくせい）です。'], vi: 'Tôi là nhân viên công ty / sinh viên.', hint: '会社員 / 学生 です。' },
            { ai: '何歳（なんさい）ですか。', aiVi: 'Bạn bao nhiêu tuổi?', ans: ['二十五歳（にじゅうごさい）です。', '二十歳（はたち）です。', '三十歳（さんじゅっさい）です。'], vi: 'Tôi 25 / 20 / 30 tuổi.', hint: '○○歳です。(25 = にじゅうご)', free: true },
            { ai: '日本語（にほんご）は難（むずか）しいですか。', aiVi: 'Tiếng Nhật có khó không?', ans: ['はい、ちょっと難（むずか）しいです。でも、おもしろいです。', 'いいえ、難（むずか）しくないです。', 'はい、難（むずか）しいです。'], vi: 'Vâng, hơi khó. Nhưng thú vị.', hint: 'はい、難しいです。/ いいえ、難しくないです。' },
        ],
    },
    {
        id: 'nha-hang', ico: '🍜', vi: 'Gọi món ở nhà hàng', ja: 'レストランで', ai: '店員（てんいん）', you: 'Khách', intro: 'Bạn vào một quán ăn Nhật và gọi món.',
        turns: [
            { ai: 'いらっしゃいませ。何名様（なんめいさま）ですか。', aiVi: 'Xin chào quý khách. Mấy người ạ?', ans: ['二人（ふたり）です。', '一人（ひとり）です。', '三人（さんにん）です。'], vi: 'Hai người ạ.', hint: '二人です。(ふたり)' },
            { ai: 'こちらへどうぞ。ご注文（ちゅうもん）は？', aiVi: 'Mời đi lối này. Quý khách gọi món gì ạ?', ans: ['ラーメンをお願（ねが）いします。', 'ラーメンをください。', 'ラーメンの大盛（おおも）りをお願（ねが）いします。'], vi: 'Cho tôi mì ramen.', hint: 'ラーメンをお願いします。' },
            { ai: 'ラーメンですね。お飲（の）み物（もの）は？', aiVi: 'Mì ramen nhé. Còn đồ uống ạ?', ans: ['お水（みず）をください。', 'お茶（ちゃ）をお願（ねが）いします。', 'コーヒーをください。'], vi: 'Cho tôi nước lọc / trà / cà phê.', hint: 'お水をください。' },
            { ai: 'かしこまりました。ほかにありますか。', aiVi: 'Vâng ạ. Còn gì nữa không ạ?', ans: ['いいえ、以上（いじょう）です。', '以上（いじょう）です。', 'いいえ、けっこうです。', 'ぎょうざもください。'], vi: 'Không, vậy là đủ rồi.', hint: 'いいえ、以上です。' },
            { ai: 'ありがとうございました。お会計（かいけい）は千円（せんえん）です。', aiVi: 'Cảm ơn quý khách. Tổng cộng 1000 yên.', ans: ['ごちそうさまでした。', 'はい、お願（ねが）いします。ごちそうさまでした。', 'カードで払（はら）います。'], vi: 'Cảm ơn bữa ăn.', hint: 'ごちそうさまでした。' },
        ],
    },
    {
        id: 'mua-sam', ico: '🛍️', vi: 'Mua sắm', ja: '買い物', ai: '店員（てんいん）', you: 'Khách', intro: 'Bạn muốn mua một chiếc áo ở cửa hàng.',
        turns: [
            { ai: 'いらっしゃいませ。何（なに）かお探（さが）しですか。', aiVi: 'Xin chào. Quý khách đang tìm gì ạ?', ans: ['シャツを探（さが）しています。', 'シャツがほしいです。', 'Tシャツを探（さが）しています。'], vi: 'Tôi đang tìm áo sơ mi.', hint: 'シャツを探しています。' },
            { ai: 'こちらはいかがですか。', aiVi: 'Cái này thì sao ạ?', ans: ['それはいくらですか。', 'これはいくらですか。', 'いくらですか。'], vi: 'Cái đó giá bao nhiêu?', hint: 'いくらですか。' },
            { ai: '三千円（さんぜんえん）です。', aiVi: 'Giá 3000 yên.', ans: ['ちょっと高（たか）いです。もっと安（やす）いのはありませんか。', '高（たか）いですね。もう少（すこ）し安（やす）いのはありますか。', '安（やす）いのはありますか。'], vi: 'Hơi đắt. Có cái nào rẻ hơn không?', hint: 'ちょっと高いです。安いのはありますか。' },
            { ai: 'こちらは二千円（にせんえん）です。色（いろ）は白（しろ）と青（あお）があります。', aiVi: 'Cái này 2000 yên. Có màu trắng và xanh.', ans: ['青（あお）いのをください。', '白（しろ）いのをください。', '青（あお）いのをお願（ねが）いします。'], vi: 'Cho tôi cái màu xanh.', hint: '青いのをください。' },
            { ai: 'ありがとうございます。お会計（かいけい）は二千円（にせんえん）です。', aiVi: 'Cảm ơn quý khách. Tổng cộng 2000 yên.', ans: ['はい、お願（ねが）いします。', 'カードは使（つか）えますか。', '現金（げんきん）で払（はら）います。'], vi: 'Vâng. / Có dùng thẻ được không? / Tôi trả tiền mặt.', hint: 'カードは使えますか。' },
        ],
    },
    {
        id: 'hoi-duong', ico: '🗺️', vi: 'Hỏi đường', ja: '道を聞く', ai: '通行人（つうこうにん）', you: 'Bạn', intro: 'Bạn bị lạc và muốn tìm ga tàu.',
        turns: [
            { ai: 'はい、何（なに）かお困（こま）りですか。', aiVi: 'Vâng, bạn cần giúp gì không?', ans: ['すみません、駅（えき）はどこですか。', 'すみません。駅（えき）はどこですか。'], vi: 'Xin lỗi, ga ở đâu ạ?', hint: 'すみません、駅はどこですか。' },
            { ai: '駅（えき）ですか。この道（みち）をまっすぐ行（い）ってください。', aiVi: 'Ga à? Hãy đi thẳng con đường này.', ans: ['まっすぐですね。わかりました。', 'まっすぐですか。どのくらいかかりますか。', 'ここからどのくらいかかりますか。'], vi: 'Đi thẳng ạ. Tôi hiểu rồi. / Mất khoảng bao lâu?', hint: 'どのくらいかかりますか。' },
            { ai: '歩（ある）いて五分（ごふん）ぐらいです。', aiVi: 'Đi bộ khoảng 5 phút.', ans: ['そうですか。ありがとうございます。', '五分（ごふん）ですね。ありがとうございます。'], vi: 'Vậy à, cảm ơn bạn.', hint: 'ありがとうございます。' },
            { ai: '銀行（ぎんこう）の角（かど）を右（みぎ）に曲（ま）がってください。', aiVi: 'Hãy rẽ phải ở góc ngân hàng.', ans: ['銀行（ぎんこう）の角（かど）を右（みぎ）ですね。わかりました。', '右（みぎ）ですね。ありがとうございます。', 'もう一度（いちど）お願（ねが）いします。'], vi: 'Rẽ phải ở góc ngân hàng ạ. / Làm ơn nói lại lần nữa.', hint: '右ですね。/ もう一度お願いします。' },
            { ai: 'そうです。すぐ見（み）えますよ。', aiVi: 'Đúng rồi. Sẽ thấy ngay thôi.', ans: ['どうもありがとうございました。', 'ありがとうございました。助（たす）かりました。'], vi: 'Cảm ơn rất nhiều ạ.', hint: 'どうもありがとうございました。' },
        ],
    },
    {
        id: 'so-thich', ico: '🎵', vi: 'Nói về sở thích', ja: '趣味（しゅみ）', ai: 'たかし', you: 'Bạn', intro: 'Bạn trò chuyện với một người bạn Nhật về sở thích.',
        turns: [
            { ai: '趣味（しゅみ）は何（なん）ですか。', aiVi: 'Sở thích của bạn là gì?', ans: ['趣味（しゅみ）は音楽（おんがく）です。', '趣味（しゅみ）は料理（りょうり）です。', '趣味（しゅみ）は映画（えいが）を見（み）ることです。', '趣味（しゅみ）は読書（どくしょ）です。'], vi: 'Sở thích của tôi là âm nhạc / nấu ăn / xem phim / đọc sách.', hint: '趣味は ○○ です。', free: true },
            { ai: 'いいですね。よくしますか。', aiVi: 'Hay nhỉ. Bạn có hay làm không?', ans: ['はい、毎日（まいにち）します。', 'はい、よくします。', 'いいえ、あまりしません。', '時々（ときどき）します。'], vi: 'Vâng, tôi làm mỗi ngày. / Không, ít khi làm.', hint: 'はい、毎日します。', free: true },
            { ai: '休（やす）みの日（ひ）は何（なに）をしますか。', aiVi: 'Ngày nghỉ bạn làm gì?', ans: ['友達（ともだち）と買（か）い物（もの）に行（い）きます。', '家（いえ）で休（やす）みます。', '友達（ともだち）に会（あ）います。', '映画（えいが）を見（み）ます。'], vi: 'Tôi đi mua sắm với bạn. / Tôi nghỉ ở nhà.', hint: '家で休みます。', free: true },
            { ai: '日本（にほん）の食（た）べ物（もの）は好（す）きですか。', aiVi: 'Bạn có thích đồ ăn Nhật không?', ans: ['はい、大好（だいす）きです。', 'はい、好（す）きです。とくにすしが好（す）きです。', 'はい、すしが好（す）きです。'], vi: 'Vâng, tôi rất thích. Đặc biệt là sushi.', hint: 'はい、大好きです。' },
            { ai: '今度（こんど）、いっしょに食（た）べに行（い）きましょう。', aiVi: 'Lần tới cùng đi ăn nhé.', ans: ['はい、ぜひ行（い）きましょう。', 'いいですね。行（い）きましょう。', 'はい、楽（たの）しみにしています。'], vi: 'Vâng, nhất định đi nhé!', hint: 'はい、ぜひ行きましょう。' },
        ],
    },
    {
        id: 'hen-ban', ico: '📅', vi: 'Hẹn bạn đi chơi', ja: '約束（やくそく）', ai: 'ゆうき', you: 'Bạn', intro: 'Bạn bè rủ bạn đi chơi cuối tuần.',
        turns: [
            { ai: '今度（こんど）の土曜日（どようび）、何（なに）かありますか。', aiVi: 'Thứ Bảy này bạn có việc gì không?', ans: ['いいえ、何（なに）もありません。', 'いいえ、ひまです。', 'いいえ、特（とく）に何（なに）もありません。'], vi: 'Không, tôi rảnh. / Không có gì đặc biệt.', hint: 'いいえ、ひまです。', free: true },
            { ai: 'じゃあ、いっしょに映画（えいが）を見（み）に行（い）きませんか。', aiVi: 'Vậy cùng đi xem phim không?', ans: ['いいですね。行（い）きましょう。', 'はい、行（い）きます。', 'はい、ぜひ行（い）きたいです。'], vi: 'Hay đấy. Đi thôi!', hint: 'いいですね。行きましょう。' },
            { ai: '何時（なんじ）に会（あ）いましょうか。', aiVi: 'Mình gặp nhau lúc mấy giờ nhỉ?', ans: ['二時（にじ）はどうですか。', '一時（いちじ）に会（あ）いましょう。', '三時（さんじ）はどうですか。'], vi: '2 giờ thì sao?', hint: '○時はどうですか。(2 giờ = にじ)', free: true },
            { ai: 'どこで会（あ）いましょうか。', aiVi: 'Mình gặp ở đâu?', ans: ['駅（えき）の前（まえ）で会（あ）いましょう。', '駅（えき）の前（まえ）はどうですか。', '映画館（えいがかん）の前（まえ）で会（あ）いましょう。'], vi: 'Gặp trước ga nhé.', hint: '駅の前で会いましょう。' },
            { ai: 'わかりました。じゃあ、土曜日（どようび）に。', aiVi: 'Hiểu rồi. Vậy hẹn thứ Bảy nhé.', ans: ['はい、楽（たの）しみにしています。', 'はい、じゃあ、また。', 'はい、土曜日（どようび）に。楽（たの）しみです。'], vi: 'Vâng, mình rất mong chờ.', hint: '楽しみにしています。' },
        ],
    },
];
