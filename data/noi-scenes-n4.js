/* Tình huống luyện nói cấp N4 (tab "🎤 Luyện nói AI" của Lộ trình N4). Cùng định dạng với data/noi-scenes.js; tiếng Nhật ghi dạng 漢字（かんじ）.
   Không có file thu sẵn: câu của AI và đáp án mẫu được đọc bằng giọng tiếng Nhật của máy. Mỗi tình huống gắn với mẫu ngữ pháp của Minna bài 26–50 (trường gram). */
const NOI_SCENES_N4 = [
    {
        id: 'n4-ly-do', lvl: 4, gram: 'Bài 26 · ～んです', ico: '⏰', vi: 'Đến muộn và giải thích', ja: '理由（りゆう）を話（はな）す', ai: '田中先生（たなかせんせい）', you: 'Bạn', intro: 'Bạn đến lớp muộn và giải thích với cô giáo bằng ～んです.',
        turns: [
            { ai: 'どうしたんですか。遅（おく）れましたね。', aiVi: 'Có chuyện gì vậy? Em đến muộn nhỉ.', ans: ['すみません。電車（でんしゃ）が止（と）まったんです。', 'すみません。バスが遅（おく）れたんです。', 'すみません。寝坊（ねぼう）したんです。'], vi: 'Xin lỗi cô. Tàu điện bị dừng ạ.', hint: '～んです để giải thích lý do.' },
            { ai: 'そうですか。連絡（れんらく）しましたか。', aiVi: 'Vậy à. Em đã liên lạc chưa?', ans: ['いいえ、携帯（けいたい）の電池（でんち）が切（き）れていたんです。', 'すみません、連絡（れんらく）しませんでした。', 'いいえ、電話（でんわ）を忘（わす）れたんです。'], vi: 'Chưa ạ, điện thoại của em hết pin.', hint: '切れていた = đã hết (pin).' },
            { ai: 'これからは、遅（おく）れる時（とき）は電話（でんわ）してください。', aiVi: 'Từ giờ nếu muộn thì hãy gọi điện nhé.', ans: ['はい、わかりました。これから気（き）をつけます。', 'はい、必（かなら）ず連絡（れんらく）します。'], vi: 'Vâng ạ, em hiểu rồi. Từ giờ em sẽ chú ý.', hint: '気をつけます = tôi sẽ chú ý.' },
            { ai: 'ところで、宿題（しゅくだい）はやってきましたか。', aiVi: 'À mà, em làm bài tập chưa?', ans: ['はい、やってきました。', 'すみません、まだなんです。明日（あした）出（だ）してもいいですか。'], vi: 'Rồi ạ. / Xin lỗi, em chưa làm. Mai em nộp được không ạ?', hint: 'まだなんです = vẫn chưa ạ.' },
        ],
    },
    {
        id: 'n4-onegai', lvl: 4, gram: 'Bài 26–28 · ～ていただけませんか', ico: '🙏', vi: 'Nhờ đồng nghiệp giúp', ja: '頼（たの）む', ai: '山田（やまだ）さん', you: 'Bạn', intro: 'Bạn nhờ đồng nghiệp xem giúp một tài liệu bằng cách nói lịch sự.',
        turns: [
            { ai: 'どうしましたか。困（こま）っているようですね。', aiVi: 'Có chuyện gì vậy? Trông bạn có vẻ đang gặp khó khăn.', ans: ['すみません、この書類（しょるい）を日本語（にほんご）で書（か）いたんですが、見（み）ていただけませんか。', 'ちょっとお願（ねが）いがあるんですが、手伝（てつだ）っていただけませんか。'], vi: 'Xin lỗi, tôi viết tài liệu này bằng tiếng Nhật, anh xem giúp tôi được không?', hint: 'V て＋いただけませんか = nhờ rất lịch sự.' },
            { ai: 'いいですよ。いつまでに必要（ひつよう）ですか。', aiVi: 'Được chứ. Bạn cần trước khi nào?', ans: ['明日（あした）の朝（あさ）までにお願（ねが）いしたいんですが。', '今日（きょう）の午後（ごご）までにお願（ねが）いできますか。'], vi: 'Tôi muốn nhờ anh trước sáng mai.', hint: '～までに = trước (hạn chót).' },
            { ai: 'わかりました。ほかにありますか。', aiVi: 'Tôi hiểu rồi. Còn gì nữa không?', ans: ['はい、コピーのやり方（かた）を教（おし）えていただけませんか。', 'いいえ、それだけです。ありがとうございます。'], vi: 'Có, anh chỉ tôi cách photo được không? / Không, chỉ vậy thôi. Cảm ơn anh.', hint: 'やり方 = cách làm.' },
            { ai: 'じゃあ、コピー機（き）のところへ行（い）きましょう。', aiVi: 'Vậy ta đến chỗ máy photo nhé.', ans: ['ありがとうございます。助（たす）かります。', 'お願（ねが）いします。本当（ほんとう）にありがとうございます。'], vi: 'Cảm ơn anh. Giúp tôi nhiều lắm ạ.', hint: '助かります = giúp tôi được nhiều.' },
        ],
    },
    {
        id: 'n4-kusuri', lvl: 4, gram: 'Bài 32–34 · ～たらいいですか / ～たほうがいい', ico: '💊', vi: 'Hỏi lời khuyên ở hiệu thuốc', ja: '薬局（やっきょく）で', ai: '薬剤師（やくざいし）', you: 'Khách', intro: 'Bạn bị cảm và hỏi dược sĩ nên uống thuốc thế nào.',
        turns: [
            { ai: 'いらっしゃいませ。どうなさいましたか。', aiVi: 'Xin chào. Quý khách bị sao ạ?', ans: ['かぜをひいたようです。熱（ねつ）があって、のどが痛（いた）いんです。', '頭（あたま）が痛（いた）くて、熱（ねつ）があるんです。'], vi: 'Hình như tôi bị cảm. Tôi bị sốt và đau họng.', hint: 'かぜをひく = bị cảm.' },
            { ai: 'それはいけませんね。いつからですか。', aiVi: 'Thế thì không ổn. Từ bao giờ ạ?', ans: ['きのうからです。', 'おとといの夜（よる）からです。'], vi: 'Từ hôm qua ạ.', hint: '～からです = từ…', free: true },
            { ai: 'この薬（くすり）を飲（の）んで、ゆっくり休（やす）んだほうがいいですよ。', aiVi: 'Anh nên uống thuốc này rồi nghỉ ngơi thong thả.', ans: ['一日（いちにち）に何回（なんかい）飲（の）んだらいいですか。', 'いつ飲（の）んだらいいですか。'], vi: 'Một ngày tôi nên uống mấy lần?', hint: '～たらいいですか = nên làm thế nào?' },
            { ai: '一日（いちにち）三回（さんかい）、食事（しょくじ）のあとに飲（の）んでください。', aiVi: 'Một ngày ba lần, uống sau bữa ăn.', ans: ['わかりました。お風呂（ふろ）に入（はい）ってもいいですか。', 'わかりました。ありがとうございました。'], vi: 'Tôi hiểu rồi. Tôi tắm được không ạ?', hint: '～てもいいですか = làm… được không?' },
        ],
    },
    {
        id: 'n4-yotei', lvl: 4, gram: 'Bài 31 · つもり / ことにする / ～ようと思う', ico: '🗓️', vi: 'Kế hoạch kỳ nghỉ', ja: '予定（よてい）を話（はな）す', ai: 'さくら', you: 'Bạn', intro: 'Bạn kể cho bạn bè nghe dự định cho kỳ nghỉ sắp tới.',
        turns: [
            { ai: '来月（らいげつ）の休（やす）み、何（なに）をするつもりですか。', aiVi: 'Kỳ nghỉ tháng sau bạn định làm gì?', ans: ['京都（きょうと）へ旅行（りょこう）するつもりです。', '国（くに）へ帰（かえ）るつもりです。', '家（いえ）でゆっくり休（やす）むつもりです。'], vi: 'Tôi định đi du lịch Kyoto.', hint: 'V（từ điển）＋つもりです = định làm.', free: true },
            { ai: 'いいですね。だれと行（い）くんですか。', aiVi: 'Hay quá. Bạn đi với ai?', ans: ['友達（ともだち）と二人（ふたり）で行（い）くことにしました。', '一人（ひとり）で行（い）くつもりです。'], vi: 'Tôi đã quyết định đi hai người với bạn.', hint: '～ことにしました = đã quyết định.', free: true },
            { ai: 'どうやって行（い）きますか。', aiVi: 'Bạn đi bằng cách nào?', ans: ['新幹線（しんかんせん）で行（い）こうと思（おも）っています。', 'バスのほうが安（やす）いので、バスで行（い）くことにしました。'], vi: 'Tôi đang định đi bằng tàu Shinkansen.', hint: '～ようと思っています = đang định.' },
            { ai: '何（なに）か準備（じゅんび）しましたか。', aiVi: 'Bạn đã chuẩn bị gì chưa?', ans: ['ホテルをもう予約（よやく）しました。', 'まだですが、来週（らいしゅう）予約（よやく）するつもりです。'], vi: 'Tôi đã đặt khách sạn rồi.', hint: 'もう～ました = đã… rồi.', free: true },
        ],
    },
    {
        id: 'n4-denwa', lvl: 4, gram: 'Bài 49–50 · Kính ngữ, khiêm nhường ngữ', ico: '📞', vi: 'Nhận điện thoại công ty', ja: '会社（かいしゃ）の電話（でんわ）', ai: 'お客様（きゃくさま）', you: 'Nhân viên', intro: 'Bạn là nhân viên, nghe điện thoại của khách tìm trưởng phòng đang vắng mặt.',
        turns: [
            { ai: 'もしもし、ABC商事（しょうじ）の田中（たなか）と申（もう）します。山田（やまだ）部長（ぶちょう）はいらっしゃいますか。', aiVi: 'A lô, tôi là Tanaka của công ty ABC. Trưởng phòng Yamada có ở đó không ạ?', ans: ['いつもお世話（せわ）になっております。申（もう）し訳（わけ）ありません。山田（やまだ）は今（いま）席（せき）を外（はず）しております。', 'いつもお世話（せわ）になっております。山田（やまだ）は今（いま）おりません。'], vi: 'Luôn được quý vị giúp đỡ. Xin lỗi, trưởng phòng Yamada hiện không có ở chỗ.', hint: 'Nói về người trong công ty thì dùng おります.' },
            { ai: 'そうですか。何時（なんじ）ごろ戻（もど）られますか。', aiVi: 'Vậy à. Khoảng mấy giờ ông ấy quay lại ạ?', ans: ['三時（さんじ）ごろ戻（もど）る予定（よてい）でございます。', '三時（さんじ）には戻（もど）ると思（おも）います。'], vi: 'Dự kiến khoảng 3 giờ ông ấy sẽ quay lại ạ.', hint: 'でございます = です (rất lịch sự).' },
            { ai: 'では、伝言（でんごん）をお願（ねが）いできますか。', aiVi: 'Vậy tôi nhờ nhắn lại được không ạ?', ans: ['はい、かしこまりました。お伺（うかが）いします。', 'はい、もちろんです。どうぞ。'], vi: 'Vâng, tôi hiểu rồi. Xin cứ nói ạ.', hint: 'かしこまりました = vâng, tôi hiểu.' },
            { ai: '明日（あした）の会議（かいぎ）は十時（じゅうじ）からだとお伝（つた）えください。', aiVi: 'Xin nhắn là cuộc họp ngày mai bắt đầu từ 10 giờ.', ans: ['かしこまりました。明日（あした）の会議（かいぎ）は十時（じゅうじ）からですね。山田（やまだ）に伝（つた）えます。', '承知（しょうち）いたしました。伝（つた）えておきます。'], vi: 'Tôi hiểu rồi. Cuộc họp ngày mai từ 10 giờ phải không ạ. Tôi sẽ chuyển lời.', hint: '承知いたしました = tôi xin nhận lời.' },
        ],
    },
    {
        id: 'n4-ukemi', lvl: 4, gram: 'Bài 37 · Thể bị động', ico: '😵', vi: 'Một ngày xui xẻo', ja: 'ついていない一日（いちにち）', ai: 'ゆうこ', you: 'Bạn', intro: 'Hôm nay bạn gặp nhiều chuyện không may, kể cho bạn nghe bằng thể bị động.',
        turns: [
            { ai: '元気（げんき）がないですね。どうしたんですか。', aiVi: 'Trông bạn không khỏe nhỉ. Có chuyện gì thế?', ans: ['朝（あさ）、電車（でんしゃ）で足（あし）をふまれたんです。', '雨（あめ）に降（ふ）られて、びしょぬれになったんです。'], vi: 'Sáng nay tôi bị giẫm chân trên tàu.', hint: '足をふまれる = bị giẫm chân.' },
            { ai: 'それは大変（たいへん）でしたね。ほかにもありましたか。', aiVi: 'Vất vả quá nhỉ. Còn chuyện gì nữa không?', ans: ['はい、部長（ぶちょう）に仕事（しごと）が遅（おそ）いと言（い）われました。', 'はい、友達（ともだち）に約束（やくそく）を忘（わす）れられました。'], vi: 'Có, tôi bị trưởng phòng nói là làm việc chậm.', hint: '言われました = bị nói.' },
            { ai: 'ひどい一日（いちにち）でしたね。', aiVi: 'Một ngày tệ thật.', ans: ['ええ。でも、夜（よる）は先生（せんせい）に日本語（にほんご）をほめられたので、うれしかったです。', 'ええ、本当（ほんとう）に。早（はや）く帰（かえ）って寝（ね）たいです。'], vi: 'Ừ. Nhưng buổi tối tôi được thầy khen tiếng Nhật nên vui.', hint: 'ほめられる = được khen.' },
            { ai: '今日（きょう）は早（はや）く休（やす）んでください。', aiVi: 'Hôm nay hãy nghỉ sớm nhé.', ans: ['はい、ありがとうございます。そうします。', 'ありがとうございます。ゆっくり休（やす）みます。'], vi: 'Vâng, cảm ơn bạn. Tôi sẽ làm vậy.', hint: 'そうします = tôi sẽ làm vậy.' },
        ],
    },
    {
        id: 'n4-kikai', lvl: 4, gram: 'Bài 27–29 · Thể khả năng, ～と / ～ば', ico: '🎫', vi: 'Hỏi cách mua vé bằng máy', ja: '切符（きっぷ）の買（か）い方（かた）', ai: '駅員（えきいん）', you: 'Bạn', intro: 'Ở ga tàu, bạn không biết dùng máy bán vé nên hỏi nhân viên.',
        turns: [
            { ai: 'どうしましたか。', aiVi: 'Có chuyện gì vậy ạ?', ans: ['すみません、切符（きっぷ）の買（か）い方（かた）がわからないんです。', 'この機械（きかい）の使（つか）い方（かた）を教（おし）えていただけませんか。'], vi: 'Xin lỗi, tôi không biết cách mua vé.', hint: '～方 = cách làm…' },
            { ai: 'まず、行（い）く駅（えき）のボタンを押（お）してください。', aiVi: 'Trước hết hãy bấm nút của ga bạn muốn đến.', ans: ['駅（えき）のボタンを押（お）すと、どうなりますか。', 'それから、どうすればいいですか。'], vi: 'Bấm nút ga thì sẽ thế nào ạ?', hint: '～と = hễ… thì…' },
            { ai: '料金（りょうきん）が出（で）ますから、お金（かね）を入（い）れてください。千円札（せんえんさつ）も使（つか）えますよ。', aiVi: 'Giá vé sẽ hiện ra, hãy bỏ tiền vào. Tờ 1000 yên cũng dùng được.', ans: ['お金（かね）を入（い）れれば、切符（きっぷ）が出（で）るんですね。', 'カードも使（つか）えますか。'], vi: 'Bỏ tiền vào thì vé sẽ ra, đúng không ạ?', hint: '～ば = nếu…' },
            { ai: 'はい、そうです。わからなければ、またいつでも聞（き）いてください。', aiVi: 'Vâng đúng vậy. Nếu không hiểu thì cứ hỏi lại bất cứ lúc nào.', ans: ['ありがとうございます。よくわかりました。', '助（たす）かりました。ありがとうございます。'], vi: 'Cảm ơn anh. Tôi hiểu rõ rồi.', hint: 'わかりました = đã hiểu.' },
        ],
    },
    {
        id: 'n4-uwasa', lvl: 4, gram: 'Bài 43–47 · ～そうです / ～ようです / ～らしい', ico: '🌦️', vi: 'Thời tiết và tin đồn', ja: '天気（てんき）とうわさ', ai: '友達（ともだち）', you: 'Bạn', intro: 'Bạn trò chuyện với bạn về dự báo thời tiết và một quán ăn mới nghe nói.',
        turns: [
            { ai: '天気予報（てんきよほう）によると、あしたは雨（あめ）らしいですよ。', aiVi: 'Theo dự báo thời tiết, nghe nói mai sẽ mưa đấy.', ans: ['そうですか。ピクニックは中止（ちゅうし）になりそうですね。', 'えっ、本当（ほんとう）ですか。空（そら）も曇（くも）ってきましたね。'], vi: 'Vậy à. Buổi dã ngoại có vẻ sẽ bị hủy nhỉ.', hint: '～そうです = có vẻ.' },
            { ai: 'そうですね。ところで、新（あたら）しいレストランができたそうですよ。', aiVi: 'Đúng vậy. À, nghe nói có nhà hàng mới mở đấy.', ans: ['へえ、おいしいそうですね。行（い）ってみたいです。', 'どこにできたんですか。'], vi: 'Ồ, trông ngon nhỉ. Tôi muốn thử đi.', hint: 'V て形＋みたい = muốn thử.' },
            { ai: '駅（えき）の近（ちか）くです。いつも人（ひと）がたくさん並（なら）んでいるようです。', aiVi: 'Ở gần ga. Hình như lúc nào cũng có nhiều người xếp hàng.', ans: ['人気（にんき）があるんですね。いつか一緒（いっしょ）に行（い）きませんか。', 'そんなに人気（にんき）なら、予約（よやく）したほうがいいですね。'], vi: 'Nổi tiếng nhỉ. Khi nào đó cùng đi nhé?', hint: '～ませんか = rủ rê.' },
            { ai: 'いいですね。来週（らいしゅう）の土曜日（どようび）はどうですか。', aiVi: 'Được đó. Thứ bảy tuần sau thì sao?', ans: ['土曜日（どようび）ならだいじょうぶです。楽（たの）しみにしています。', 'すみません、その日（ひ）は用事（ようじ）があるので、日曜日（にちようび）はどうですか。'], vi: 'Thứ bảy thì ổn ạ. Tôi rất mong chờ.', hint: '楽しみにしています = rất mong chờ.', free: true },
        ],
    },
];
