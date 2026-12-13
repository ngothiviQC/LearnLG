/* ===================== ベトナム語ロードマップ（route #lo-trinh-vi） =====================
   日本語話者向け「ゼロから始めるベトナム語」。Lộ trình N5 / N4 (roadmap.js) と同じ見た目と流れ:
   ステージ0 発音（文字・声調・母音子音）→ ステージ1〜3 全16課の「駅」（各駅=3日、5・10・16課の後にボス）→ 日本語話者のコツ。
   教材: 「123ベトナム語 – Tiếng Việt dành cho người Nhật」（16課＋復習3回）の目次順。1〜2課の語彙・会話は教材から、他は目次の文法項目に沿って作成。
   保存先（ブラウザ）: hvn.vr = { start, sel, stab, t: { 完了コード: true } }。学習日の記録 hvn.days は N5/N4 と共通（連続日数に加算）。
   roadmap.js の関数（ymd, parseYmd, addDays, dayDiff, fmtD, rmLoad, rmMarkDay, rmStreak, rmBest）を使うので roadmap.js の後・script.js の前に読み込む。 */

let vr = Object.assign({ start: ymd(new Date()), sel: 1, stab: '0', t: {} }, rmLoad('hvn.vr', {}));
const vrSave = () => { try { localStorage.setItem('hvn.vr', JSON.stringify(vr)); } catch (e) { } };
const vrOpen = { 'goal': true, 'alpha': true };   // 開いている <details>（再描画しても保持）

/* ----- 内容 ----- */
// ステージ0: 発音の3項目（それぞれ「学習済み」チェック）
const VR_P = [['p-abc', 'アルファベットと文字'], ['p-tone', '6つの声調'], ['p-sound', '母音・子音・語末音のコツ']];

// アルファベット29文字: [大文字, 小文字, 例の語, 意味]
const VR_ALPHA = [
    ['A', 'a', 'áo', '服'], ['Ă', 'ă', 'cặp', 'かばん'], ['Â', 'â', 'cây', '木'], ['B', 'b', 'bò', '牛'], ['C', 'c', 'cá', '魚'], ['D', 'd', 'dê', 'ヤギ'],
    ['Đ', 'đ', 'đu đủ', 'パパイヤ'], ['E', 'e', 'kem', 'アイスクリーム'], ['Ê', 'ê', 'ếch', 'カエル'], ['G', 'g', 'gà', 'にわとり'], ['H', 'h', 'hoa', '花'], ['I', 'i', 'in', '印刷する'],
    ['K', 'k', 'kéo', 'はさみ'], ['L', 'l', 'lá', '葉'], ['M', 'm', 'mèo', '猫'], ['N', 'n', 'nem', '春巻き'], ['O', 'o', 'ong', '蜂'], ['Ô', 'ô', 'ô tô', '自動車'],
    ['Ơ', 'ơ', 'bơ', 'アボカド'], ['P', 'p', 'phở', 'フォー'], ['Q', 'q', 'quần', 'ズボン'], ['R', 'r', 'rắn', '蛇'], ['S', 's', 'sóc', 'リス'], ['T', 't', 'tàu', '電車・船'],
    ['U', 'u', 'ngủ', '寝る'], ['Ư', 'ư', 'dưa', 'スイカ・瓜'], ['V', 'v', 'vở', 'ノート'], ['X', 'x', 'xôi', 'おこわ'], ['Y', 'y', 'y tá', '看護師'],
];
// 声調: [名前, 記号, 例, 意味, 日本語話者向けの説明]
const VR_TONES = [
    ['ngang（平声）', '（無し）', 'ma', '幽霊', '高さを変えず、中くらいの高さで平らに伸ばす。'],
    ['huyền（下声）', '`', 'mà', 'しかし', '低めから、すっと下がる。ささやくように力を抜く。'],
    ['sắc（鋭声）', '´', 'má', '頬・母（南部）', '中くらいから、はっきり上がる。「え？」と聞き返す感じ。'],
    ['hỏi（問声）', '̉', 'mả', 'お墓', '下がってから、少し上がる。日本語の「ええ？（疑い）」に近い。'],
    ['ngã（跳声）', '˜', 'mã', '馬', '途中で喉を一瞬つまらせ、勢いよく上げる（北部）。'],
    ['nặng（重声）', '.', 'mạ', '苗', '低く短く、喉を詰めてストンと落とす。'],
];
const VR_SOUND = [
    ['語末の p・t・c(ch)', '息を出さずに止める。日本語の「っ」（がっこう）に近い。例: học（学ぶ）, một（1）, tập（練習）。「ホク」と母音を足さない。'],
    ['語末の m・n・ng・nh', '日本語の「ん」の仲間。ng は「ぎんこう」の ん、nh は口を横に引いた ん。例: Anh, Việt Nam。'],
    ['ư と u', 'ư は唇を丸めずに「う」（日本語の う に近い）。u は唇を丸めて突き出す。ư と u を言い分ける練習をする。'],
    ['ơ・â・ô・o', 'ô は唇を丸めた「オ」、o は口を大きく開けた「オ」。ơ は唇を丸めずに口を軽く開ける曖昧な「オ」寄りの音。â は短い「ア」寄りの音。'],
    ['a と ă', 'a は長めの「ア」、ă は短く詰まる「ア」。後ろに子音が付くとき ă になる。'],
    ['r と l', 'l は日本語のラ行より舌先を上の歯茎にしっかり付ける。r（北部）は舌を震わせず、軽く巻く音。ラ行で代用すると l と r が同じ音になるので注意。'],
    ['d・gi・đ', 'đ が日本語の「ダ行」に近い有声音。d・gi は北部では「ザ」に近く、南部では「ヤ」に近い。'],
    ['kh・ng・nh・tr', 'kh は喉の奥で「ハ」と「カ」の間、ng は「ガ」の鼻音（語頭）、nh は「ニャ」に近い。tr は「チ」に近い（北部）。'],
];

// 16課。[番号, ベトナム語タイトル, 日本語タイトル, ゴール, 語彙[[vi,ja]], 文法[[型,説明,例vi,例ja]], フレーズ[[vi,ja]]]
const VR_L = [
    [1, 'Tên tôi là Peter', '私の名前はピーターです', 'あいさつをして、名前と国籍を言う・たずねることができる。',
        [['chào', 'こんにちは'], ['xin lỗi', 'すみません'], ['tên', '名前'], ['người', '人'], ['nước', '国'], ['nào', 'どの'], ['là', '～です'], ['rất', 'とても'], ['vui', 'うれしい'], ['gặp', '会う'], ['rất vui được gặp', 'お会いできてうれしいです']],
        [['(Xin) chào + 人称代名詞 + (ạ)', '相手の呼び方を付けてあいさつする。丁寧にしたいときは文末に ạ を付ける。', 'Chào anh. / Chào cô ạ!', 'こんにちは（男性に）／こんにちは（目上の女性に）'],
         ['人称代名詞（単数）', '一人称は tôi。二人称は相手の年齢・性別で anh / chị / em / ông / bà / cô / chú / bác / bạn を使い分ける。', 'Chào em.', 'こんにちは（年下に）'],
         ['Tên + (là) + 名前', '名前を言う・たずねる。', 'Tôi tên là Mai. Chị tên là gì?', '私の名前はマイです。お名前は何ですか。'],
         ['国籍をたずねる', 'Anh là người nước nào?', 'Tôi là người Nhật.', '私は日本人です。']],
        [['Xin chào!', 'こんにちは。'], ['Chào chị ạ.', 'こんにちは（女性に・丁寧）'], ['Tôi tên là Yuki.', '私の名前はユキです。'], ['Anh tên là gì?', 'お名前は何ですか。'], ['Rất vui được gặp anh.', 'お会いできてうれしいです。'], ['Tôi là người Nhật.', '私は日本人です。']]],
    [2, 'Tôi là giáo viên', '私は教師です', '職業をたずね、「A は B です」「～ですよね？」で話せる。',
        [['giáo viên', '先生'], ['dạy', '教える'], ['Hàn Quốc', '韓国'], ['bệnh viện', '病院'], ['vâng', 'はい'], ['bác sĩ', '医者'], ['làm việc', '働く'], ['trung tâm', 'センター'], ['ca sĩ', '歌手'], ['lái xe', '運転手']],
        [['Chủ ngữ + làm nghề gì?', '職業をたずねる。答えは「Chủ ngữ + là + 職業」。', 'Chị làm nghề gì? — Tôi là ca sĩ.', 'お仕事は何ですか。— 歌手です。'],
         ['動詞 là', 'A là B（A は B です）。ベトナム語に「は／が／を」の助詞はなく、語順だけで意味が決まる。', 'Anh ấy là bác sĩ.', '彼は医者です。'],
         ['……phải không?', '文末に付けて「～ですよね？」。答えは Vâng / Không phải.', 'Anh là người Hàn Quốc phải không?', 'あなたは韓国人ですよね。'],
         ['人称代名詞（複数）', 'chúng tôi（私たち・聞き手を含まない）/ chúng ta（私たち・聞き手を含む）/ các anh（あなたたち）/ họ（彼ら）。', 'Chúng ta là bạn.', '私たちは友だちです。']],
        [['Chị làm nghề gì?', 'お仕事は何ですか。'], ['Tôi là giáo viên. Còn anh?', '私は教師です。あなたは？'], ['Anh là người Hàn Quốc phải không?', '韓国の方ですよね？'], ['Vâng, tôi là người Hàn Quốc.', 'はい、韓国人です。'], ['Chị làm việc ở đâu?', 'どこで働いていますか。'], ['Tôi làm việc ở bệnh viện.', '病院で働いています。']]],
    [3, 'Anh bao nhiêu tuổi?', '何歳ですか', '年齢をたずね、「～ですか（có…không?）」で質問できる。',
        [['tuổi', '歳'], ['bao nhiêu', 'いくつ'], ['khỏe', '元気な'], ['cảm ơn', 'ありがとう'], ['gia đình', '家族'], ['con', '子ども'], ['bố / mẹ', '父／母'], ['hôm nay', '今日'], ['năm', '年']],
        [['Bao nhiêu tuổi?', '年齢をたずねる。子どもには mấy tuổi を使う。', 'Anh bao nhiêu tuổi? — Tôi 30 tuổi.', '何歳ですか。— 30歳です。'],
         ['có…không?', 'はい・いいえで答える疑問文。答えは Có（はい）/ Không（いいえ）。', 'Chị có khỏe không?', 'お元気ですか。'],
         ['時を表す語', 'hôm nay（今日）/ hôm qua（昨日）/ ngày mai（明日）/ bây giờ（今）/ năm nay（今年）', 'Hôm nay tôi rất vui.', '今日はとてもうれしいです。'],
         ['còn と và', 'và は「と」（並べる）。còn は「～は？」と話を相手に振る。', 'Tôi khỏe. Còn chị?', '私は元気です。あなたは？']],
        [['Anh bao nhiêu tuổi?', '何歳ですか。'], ['Tôi hai mươi lăm tuổi.', '25歳です。'], ['Chị có khỏe không?', 'お元気ですか。'], ['Tôi khỏe, cảm ơn. Còn anh?', '元気です、ありがとう。あなたは？'], ['Anh có con không?', 'お子さんはいますか。'], ['Tôi có hai con.', '子どもが2人います。']]],
    [4, 'Nhà của anh rất đẹp!', 'あなたの家はとてもきれいですね', '「これ・それ」「～の」を使い、物を紹介・描写できる。',
        [['nhà', '家'], ['đẹp', 'きれい'], ['cái', '（物の類別詞）'], ['con', '（動物の類別詞）'], ['quyển', '（本の類別詞）'], ['này', 'この'], ['đó', 'その'], ['kia', 'あの'], ['của', '～の'], ['sách', '本'], ['mèo', '猫'], ['mới / cũ', '新しい／古い']],
        [['指示代名詞', 'đây（これ）/ đó（それ）/ kia（あれ）。', 'Đây là nhà của tôi.', 'これは私の家です。'],
         ['指示形容詞', 'này（この）/ đó（その）/ kia（あの）は名詞の後ろに置く。', 'Quyển sách này', 'この本'],
         ['類別詞', '名詞の前に cái / con / quyển / chiếc などを置く。日本語の助数詞に似るが、数えないときも使う。', 'Con mèo này rất dễ thương.', 'この猫はとてもかわいい。'],
         ['所有 của と語順', '「A của B」＝ B の A。形容詞は名詞の後ろ（日本語と逆）: nhà đẹp ＝ きれいな家。', 'Nhà của anh rất đẹp.', 'あなたの家はとてもきれいです。']],
        [['Đây là nhà của tôi.', 'これは私の家です。'], ['Nhà của anh rất đẹp!', 'あなたの家はとてもきれいですね！'], ['Cái này là cái gì?', 'これは何ですか。'], ['Con mèo này rất dễ thương.', 'この猫はとてもかわいい。'], ['Quyển sách kia là của chị Lan.', 'あの本はランさんのです。']]],
    [5, 'Cái này bao nhiêu tiền?', 'これはいくらですか', '値段をたずね、「～をください」「試してみる」で買い物ができる。',
        [['tiền', 'お金'], ['đồng', 'ドン（通貨）'], ['nghìn', '千'], ['đắt', '高い'], ['rẻ', '安い'], ['mua', '買う'], ['bán', '売る'], ['màu', '色'], ['đỏ', '赤'], ['xanh', '青・緑'], ['trắng', '白'], ['đen', '黒']],
        [['…bao nhiêu tiền?', '値段をたずねる。数字: một, hai, ba … mười, trăm（百）, nghìn（千）。', 'Cái này bao nhiêu tiền? — Hai mươi nghìn đồng.', 'これはいくらですか。— 2万ドンです。'],
         ['Cho tôi + 名詞／動詞', '「～をください／～させてください」。', 'Cho tôi cái này.', 'これをください。'],
         ['動詞 + thử / Thử + 動詞', '「～してみる」。', 'Cho tôi thử cái áo này.', 'この服を試着させてください。'],
         ['色をたずねる', 'màu gì? ＝ 何色？', 'Cái áo này màu gì? — Màu đỏ.', 'この服は何色ですか。— 赤です。']],
        [['Cái này bao nhiêu tiền?', 'これはいくらですか。'], ['Hai mươi nghìn đồng.', '2万ドンです。'], ['Đắt quá!', '高すぎます！'], ['Cho tôi cái này.', 'これをください。'], ['Cho tôi thử cái áo này.', 'この服を試着させてください。'], ['Cái áo này màu gì?', 'この服は何色ですか。']]],
    [6, 'Bây giờ là mấy giờ?', '今何時ですか', '時刻と行動の時間を言い、頻度を表せる。',
        [['giờ', '～時'], ['phút', '～分'], ['rưỡi', '半'], ['lúc', '～に（時刻）'], ['thức dậy', '起きる'], ['ngủ', '寝る'], ['ăn', '食べる'], ['uống', '飲む'], ['thường', 'よく'], ['luôn luôn', 'いつも'], ['thỉnh thoảng', '時々'], ['không bao giờ', '決して～ない']],
        [['時刻をたずねる・言う', 'Bây giờ là mấy giờ? — (Bây giờ là) 7 giờ 30 / 7 giờ rưỡi.', 'Bây giờ là tám giờ rưỡi.', '今は8時半です。'],
         ['行動の時刻', '「lúc + 時刻」で「～時に」。', 'Anh thức dậy lúc mấy giờ?', '何時に起きますか。'],
         ['頻度の副詞', 'luôn luôn > thường > thỉnh thoảng > ít khi > không bao giờ', 'Tôi thường ăn sáng lúc bảy giờ.', '私はたいてい7時に朝食を食べます。'],
         ['hay と hoặc', '疑問文の「それとも」は hay、平叙文の「または」は hoặc。', 'Anh uống cà phê hay trà?', 'コーヒーにしますか、それともお茶にしますか。']],
        [['Bây giờ là mấy giờ?', '今何時ですか。'], ['Bây giờ là tám giờ rưỡi.', '今は8時半です。'], ['Anh thức dậy lúc mấy giờ?', '何時に起きますか。'], ['Tôi thường ăn sáng lúc bảy giờ.', 'たいてい7時に朝食を食べます。'], ['Anh uống cà phê hay trà?', 'コーヒーとお茶、どちらにしますか。']]],
    [7, 'Hôm nay là ngày bao nhiêu?', '今日は何日ですか', '日付・曜日を言い、未来や「いつ」を表せる。',
        [['ngày', '日'], ['tháng', '月'], ['năm', '年'], ['thứ', '曜日'], ['sinh nhật', '誕生日'], ['tuần', '週'], ['sắp', 'もうすぐ'], ['sẽ', '～するだろう'], ['khi nào', 'いつ'], ['đi', '行く'], ['về', '帰る']],
        [['日付', '「ngày + 日 + tháng + 月 + năm + 年」の順。', 'Hôm nay là ngày 2 tháng 12 năm 2026.', '今日は2026年12月2日です。'],
         ['曜日', 'thứ hai（月）… thứ bảy（土）、chủ nhật（日）。', 'Hôm nay là thứ tư.', '今日は水曜日です。'],
         ['sắp と sẽ', 'sắp＝もうすぐ（近い未来）、sẽ＝予定・意思の未来。', 'Tôi sắp về nhà. / Ngày mai tôi sẽ đi Hà Nội.', 'もうすぐ家に帰ります。／明日ハノイへ行きます。'],
         ['bao giờ / khi nào / lúc nào', '「いつ」。時間を表す語は文頭か文末に置く。', 'Khi nào anh đi Hà Nội?', 'いつハノイへ行きますか。']],
        [['Hôm nay là thứ mấy?', '今日は何曜日ですか。'], ['Hôm nay là thứ tư.', '今日は水曜日です。'], ['Hôm nay là ngày bao nhiêu?', '今日は何日ですか。'], ['Sinh nhật anh là ngày bao nhiêu?', '誕生日は何日ですか。'], ['Ngày mai tôi sẽ đi Hà Nội.', '明日ハノイへ行きます。']]],
    [8, 'Anh đã có nhà riêng chưa?', '自分の家はもう持っていますか', '「もう～しましたか」「まだ」「も／みな」を使える。',
        [['đã', '（過去・完了）'], ['chưa', 'まだ～ない'], ['rồi', 'もう'], ['riêng', '自分の・専用の'], ['vẫn', '相変わらず'], ['cũng', '～も'], ['đều', 'みな・どちらも'], ['ở đâu', 'どこに'], ['đi đâu', 'どこへ行く']],
        [['đã…chưa?', '「もう～しましたか」。答えは Rồi, … đã … / Chưa, … chưa …。', 'Anh đã có nhà riêng chưa? — Chưa.', '自分の家はもう持っていますか。— まだです。'],
         ['vẫn / cũng / đều', 'vẫn＝相変わらず、cũng＝～も、đều＝みな・どちらも。動詞・形容詞の前に置く。', 'Tôi cũng là giáo viên.', '私も教師です。'],
         ['đâu と ở đâu', 'ở đâu＝どこに（場所）、đi đâu＝どこへ（方向）。', 'Chị ở đâu? / Chị đi đâu?', 'どこに住んでいますか。／どこへ行きますか。']],
        [['Anh đã có nhà riêng chưa?', '自分の家はもう持っていますか。'], ['Rồi, tôi đã có nhà riêng.', 'はい、持っています。'], ['Chưa, tôi chưa có.', 'いいえ、まだです。'], ['Tôi cũng là giáo viên.', '私も教師です。'], ['Chị ở đâu?', 'どこに住んでいますか。']]],
    [9, 'Khi rỗi chị thường làm gì?', '暇なときはたいてい何をしますか', '習慣・経験・期間を話し、理由を述べる。',
        [['rỗi', '暇な'], ['thường', 'よく'], ['đọc', '読む'], ['nghe', '聞く'], ['nhạc', '音楽'], ['xem', '見る'], ['phim', '映画'], ['ngon', 'おいしい'], ['nhưng', 'しかし'], ['nên', 'だから'], ['lâu', '長い']],
        [['nhưng / nên / cho nên', 'nhưng＝しかし、nên・cho nên＝だから。', 'Tôi bận nên không đi.', '忙しいので行きません。'],
         ['đã…bao giờ chưa?', '経験をたずねる「～したことがありますか」。', 'Anh đã ăn phở bao giờ chưa?', 'フォーを食べたことがありますか。'],
         ['bao lâu / bao lâu rồi / bao lâu nữa', 'どのくらい／どのくらい前から／あとどのくらい。', 'Chị học tiếng Việt bao lâu rồi?', 'ベトナム語を習ってどのくらいですか。'],
         ['rất / quá / lắm', 'rất は形容詞の前、quá と lắm は後ろ（とても）。', 'Món này ngon quá!', 'この料理はとてもおいしい！'],
         ['chỉ / thôi', '「～だけ」。chỉ … thôi と文を挟んで強調できる。', 'Tôi chỉ có một anh trai thôi.', '兄が1人いるだけです。']],
        [['Khi rỗi chị thường làm gì?', '暇なときはたいてい何をしますか。'], ['Tôi thường đọc sách và nghe nhạc.', 'たいてい本を読んで音楽を聞きます。'], ['Anh đã ăn phở bao giờ chưa?', 'フォーを食べたことがありますか。'], ['Chị học tiếng Việt bao lâu rồi?', 'ベトナム語を習ってどのくらいですか。'], ['Món này ngon quá!', 'この料理はとてもおいしい！']]],
    [10, 'Anh đi thẳng đường này', 'この道をまっすぐ行ってください', '道案内・距離・手段・所要時間をたずね、答えられる。',
        [['đường', '道'], ['thẳng', 'まっすぐ'], ['rẽ', '曲がる'], ['trái', '左'], ['phải', '右'], ['xa', '遠い'], ['gần', '近い'], ['xe máy', 'バイク'], ['xe buýt', 'バス'], ['máy bay', '飛行機'], ['mất', '（時間が）かかる'], ['khoảng', '約']],
        [['từ…đến', '「～から～まで」。', 'Từ đây đến sân bay', 'ここから空港まで'],
         ['A cách B bao xa?', 'A は B からどのくらい離れていますか。', 'Sân bay cách đây bao xa?', '空港はここからどのくらいですか。'],
         ['…bằng gì?', '「何で」（手段）。', 'Anh đi bằng gì? — Tôi đi bằng xe máy.', '何で行きますか。— バイクで行きます。'],
         ['…mất bao lâu?', '所要時間をたずねる。', 'Từ nhà đến công ty mất bao lâu?', '家から会社までどのくらいかかりますか。']],
        [['Xin lỗi, bưu điện ở đâu ạ?', 'すみません、郵便局はどこですか。'], ['Anh đi thẳng đường này rồi rẽ phải.', 'この道をまっすぐ行って右に曲がってください。'], ['Sân bay cách đây bao xa?', '空港はここからどのくらいですか。'], ['Anh đi bằng gì?', '何で行きますか。'], ['Từ nhà đến công ty mất bao lâu?', '家から会社までどのくらいかかりますか。'], ['Mất khoảng ba mươi phút.', '約30分かかります。']]],
    [11, 'Anh có thể nói tiếng Việt được không?', 'ベトナム語を話せますか', '「できる」「～のために」「～しながら」を使える。',
        [['nói', '話す'], ['một chút', '少し'], ['hiểu', '分かる'], ['biết', '知っている'], ['học', '学ぶ'], ['nấu ăn', '料理する'], ['để', '～のために'], ['tự', '自分で'], ['vừa…vừa…', '～しながら～する']],
        [['có thể / được', '可能・許可。「Anh có thể … được không?」で「～できますか／～してもいいですか」。', 'Anh có thể nói tiếng Việt được không?', 'ベトナム語を話せますか。'],
         ['tự + 動詞', '「自分で～する」。', 'Tôi tự nấu ăn.', '私は自炊します。'],
         ['…để làm gì?', '目的をたずねる「何のために」。', 'Chị học tiếng Việt để làm gì?', '何のためにベトナム語を勉強しますか。'],
         ['vừa A vừa B', '「Aしながら B する」。', 'Anh ấy vừa đi vừa nghe nhạc.', '彼は歩きながら音楽を聞きます。']],
        [['Anh có thể nói tiếng Việt được không?', 'ベトナム語を話せますか。'], ['Tôi nói được một chút.', '少し話せます。'], ['Chị học tiếng Việt để làm gì?', '何のためにベトナム語を勉強しますか。'], ['Tôi học để làm việc ở Việt Nam.', 'ベトナムで働くために勉強しています。'], ['Tôi tự nấu ăn.', '私は自炊します。']]],
    [12, 'Quyển sách ở trên bàn', '本は机の上にあります', '物の位置を言い、禁止や「～しないで」を表せる。',
        [['bàn', '机'], ['ghế', '椅子'], ['trên', '上'], ['dưới', '下'], ['trong', '中'], ['ngoài', '外'], ['bên cạnh', '隣'], ['nhà vệ sinh', 'トイレ'], ['lo', '心配する'], ['hút thuốc', 'たばこを吸う'], ['cấm', '禁止']],
        [['場所を表す前置詞', 'trên（上）/ dưới（下）/ trong（中）/ ngoài（外）/ trước（前）/ sau（後ろ）/ bên cạnh（隣）/ giữa（間）。語順は「物 + ở + 前置詞 + 場所」。', 'Quyển sách ở trên bàn.', '本は机の上にあります。'],
         ['có…nào không?', '「～はありますか」と存在をたずねる。', 'Ở đây có nhà vệ sinh nào không?', 'ここにトイレはありますか。'],
         ['không được / đừng / cấm', 'không được＝してはいけない、đừng＝しないで、cấm＝禁止。', 'Anh đừng lo!', '心配しないで！']],
        [['Quyển sách ở trên bàn.', '本は机の上にあります。'], ['Con mèo ở dưới ghế.', '猫は椅子の下にいます。'], ['Ở đây có nhà vệ sinh nào không?', 'ここにトイレはありますか。'], ['Không được hút thuốc ở đây.', 'ここでたばこを吸ってはいけません。'], ['Anh đừng lo!', '心配しないでください！']]],
    [13, 'Cho chúng tôi xem thực đơn', 'メニューを見せてください', 'レストランで注文し、追加や「何でも」を言える。',
        [['thực đơn', 'メニュー'], ['gọi món', '注文する'], ['phở bò', '牛肉のフォー'], ['nước', '水'], ['cốc', 'コップ'], ['bát', 'どんぶり・茶碗'], ['cay', '辛い'], ['ngọt', '甘い'], ['tính tiền', '会計する'], ['đồ uống', '飲み物']],
        [['注文の言い方', 'Cho tôi + 料理 / Cho chúng tôi xem + 物。', 'Cho tôi một bát phở bò.', '牛肉のフォーを1杯ください。'],
         ['…thêm / …nữa / thêm…nữa', '追加の「もう少し・もう1つ」。', 'Cho tôi thêm một cốc nước.', '水をもう1杯ください。'],
         ['疑問詞 + cũng', 'gì cũng / ai cũng / nào cũng / đâu cũng / nơi nào cũng＝何でも・誰でも・どれでも・どこでも。', 'Chị muốn ăn gì? — Gì cũng được.', '何が食べたいですか。— 何でもいいです。']],
        [['Cho chúng tôi xem thực đơn.', 'メニューを見せてください。'], ['Cho tôi một bát phở bò.', '牛肉のフォーを1杯ください。'], ['Cho tôi thêm một cốc nước.', '水をもう1杯ください。'], ['Món này có cay không?', 'この料理は辛いですか。'], ['Tính tiền giúp tôi.', '会計をお願いします。']]],
    [14, 'Hôm nay trời nắng và nóng', '今日は晴れて暑い', '天気を話し、「～も～も」と比較を使える。',
        [['trời', '空・天気'], ['nắng', '晴れ'], ['mưa', '雨'], ['nóng', '暑い'], ['lạnh', '寒い'], ['mát', '涼しい'], ['mùa', '季節'], ['hơn', '～より'], ['nhất', '一番'], ['thời tiết', '天気']],
        [['天気をたずねる', 'Hôm nay trời thế nào?', 'Hôm nay trời nắng và nóng.', '今日は晴れて暑いです。'],
         ['cả A lẫn/và B', '「AもBも」。', 'Cả anh lẫn tôi đều là giáo viên.', 'あなたも私も教師です。'],
         ['比較', '比較は hơn（より）、最上級は nhất（一番）。「A + 形容詞 + hơn + B」。', 'Hà Nội lạnh hơn Thành phố Hồ Chí Minh.', 'ハノイはホーチミン市より寒いです。']],
        [['Hôm nay trời thế nào?', '今日は天気はどうですか。'], ['Hôm nay trời nắng và nóng.', '今日は晴れて暑いです。'], ['Hà Nội lạnh hơn Thành phố Hồ Chí Minh.', 'ハノイはホーチミン市より寒いです。'], ['Mùa nào đẹp nhất?', 'どの季節が一番きれいですか。']]],
    [15, 'Cho tôi một phòng đơn', 'シングルルームをお願いします', 'ホテルの予約・チェックインができ、「～だけれど」「ますます」を使える。',
        [['phòng', '部屋'], ['phòng đơn', 'シングルルーム'], ['phòng đôi', 'ダブルルーム'], ['đêm', '泊・夜'], ['đặt', '予約する'], ['nhỏ', '小さい'], ['to', '大きい'], ['sạch', '清潔な'], ['khách sạn', 'ホテル'], ['chìa khóa', '鍵'], ['trả phòng', 'チェックアウトする']],
        [['thế nào…cũng', '「どうしても・きっと～する」。', 'Thế nào tôi cũng đến.', '必ず行きます。'],
         ['dù / tuy / mặc dù … nhưng', '「～だけれど」。tuy … nhưng … と対にして使う。', 'Tuy phòng nhỏ nhưng rất sạch.', '部屋は狭いですが、とても清潔です。'],
         ['ngày càng / càng ngày càng', '「だんだん・ますます」。', 'Thời tiết ngày càng nóng.', '天気がだんだん暑くなります。']],
        [['Cho tôi một phòng đơn.', 'シングルルームをお願いします。'], ['Phòng này một đêm bao nhiêu tiền?', 'この部屋は1泊いくらですか。'], ['Tôi muốn đặt phòng cho hai người.', '2人の部屋を予約したいです。'], ['Tuy phòng nhỏ nhưng rất sạch.', '部屋は狭いですが、とても清潔です。']]],
    [16, 'Hôm nay trông anh có vẻ mệt', '今日は疲れているように見えます', '体調を伝え、「被害・恩恵の受身」と前後関係を表せる。',
        [['mệt', '疲れた'], ['đau', '痛い'], ['đầu', '頭'], ['sốt', '熱'], ['cảm', '風邪'], ['thuốc', '薬'], ['khen', '褒める'], ['ví', '財布'], ['mất', 'なくす'], ['bị', '（悪いことを）される'], ['được', '（良いことを）される']],
        [['bị / được', '受身。bị＝被害・不利、được＝恩恵・有利な出来事。', 'Tôi bị mất ví. / Tôi được thầy khen.', '財布をなくしてしまいました。／先生に褒められました。'],
         ['病気をたずねる', 'Anh bị làm sao? ＝どうしましたか。', 'Tôi bị đau đầu và sốt.', '頭が痛くて熱があります。'],
         ['hình như / có lẽ', '「～のようだ／たぶん」。trông … có vẻ ＝「～に見える」。', 'Hình như chị bị cảm.', '風邪をひいたようですね。'],
         ['sau / trước', 'sau（後）/ sau khi（～した後）/ sau đó（その後）/ trước（前）/ trước khi（～する前）。', 'Sau khi ăn, anh uống thuốc nhé.', '食後に薬を飲んでください。']],
        [['Hôm nay trông anh có vẻ mệt.', '今日は疲れているように見えますね。'], ['Anh bị làm sao?', 'どうしましたか。'], ['Tôi bị đau đầu và sốt.', '頭が痛くて熱があります。'], ['Hình như chị bị cảm.', '風邪をひいたようですね。'], ['Sau khi ăn, anh uống thuốc nhé.', '食後に薬を飲んでください。'], ['Trước khi ngủ, tôi đánh răng.', '寝る前に歯を磨きます。']]],
];
// ボス（復習）: 駅 → [課題, ごほうび]
const VR_BOSS = {
    5: ['復習1: 自己紹介を1分で話す（名前・国・職業・年齢・家）と、買い物のロールプレイ', 'ベトナムコーヒー（cà phê sữa đá）'],
    10: ['復習2: 1日の予定を話し、道案内を聞いて答える', 'フォー（phở）の食事'],
    16: ['復習3: ホテル予約・レストラン・病院の3場面でロールプレイ（録音）', '好きなベトナム料理を食べに行く'],
};
const VR_BOSS_N = { 5: '復習 1', 10: '復習 2', 16: '復習 3' };
// 各駅の予定週（開始日からの週。ステージ0は1–2週）
const VR_WEEK = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 15, 11: 16, 12: 17, 13: 18, 14: 20, 15: 21, 16: 24 };
const VR_TASKS = [
    ['v', '1日目 · 語彙', '語彙リストを🔊で聞いて声に出して覚える。ノートに声調記号も正しく書き写す。'],
    ['g', '2日目 · 文法と練習', '文法の型ごとに、自分のことで3文ずつ作る。'],
    ['c', '3日目 · 会話・シャドーイング', 'フレーズを聞いてすぐ後ろから真似て言い、録音して聞き返す。'],
];
const VR_STAGES = [['1', 'ステージ1', '第1–5課 + 復習1', 1, 5], ['2', 'ステージ2', '第6–10課 + 復習2', 6, 10], ['3', 'ステージ3', '第11–16課 + 復習3', 11, 16]];
const VR_TABS = [['0', '準備・発音'], ['1', 'ステージ1 · 第1–5課'], ['2', 'ステージ2 · 第6–10課'], ['3', 'ステージ3 · 第11–16課'], ['tips', '日本語話者のコツ']];
// 日本語話者がつまずく点
const VR_TIPS = [
    ['声調が6つある', '日本語のピッチアクセントは語の意味を細かく分けないが、ベトナム語は ma / má / mà / mả / mã / mạ がすべて別の語。', '最初の週から声調を練習。ペアで聞き分け、録音して比べる。'],
    ['母音が多い', 'ơ・â・ư・ê・e など、日本語の5母音にない音。カタカナで書くと区別が消える。', 'カタカナ表記に頼らず、口の形を覚える（唇を丸める／丸めない、口の開き）。'],
    ['語末の子音', '日本語は基本的に母音で終わるため、học を「ホク」と言いがち。', '息を止めて音を切る。促音「っ」の感覚で終える。'],
    ['人称代名詞が関係で変わる', '日本語は名前＋さんが多いが、ベトナム語は年齢・性別・立場で anh / chị / em / cô / chú … が変わる。', '第1課の表を覚え、相手の年齢を想像して使う練習をする。'],
    ['語順と助詞がない', '日本語は SOV＋助詞。ベトナム語は SVO で助詞なし。形容詞は名詞の後ろ。', '「主語 + 動詞 + 目的語」の型ごと覚える。日本語から直訳しない。'],
    ['類別詞', 'cái / con / quyển / chiếc は数えないときも名詞の前に付く。', '名詞は類別詞とセットで覚える（con mèo, quyển sách …）。'],
    ['活用がなく、時制は副詞', '動詞は変化しない。đã（過去）/ đang（進行）/ sẽ（未来）/ rồi / chưa で時を表す。', '日本語の「た・ている・だろう」と対比する表を作る。'],
    ['漢越語（日本語と共通の語源）', 'giáo viên＝教員、bệnh viện＝病院、Hàn Quốc＝韓国 など、漢字語が多い。発音は違うが覚えやすい。', '新しい語を見たら、対応する漢字語を探すと記憶に残る。'],
];

/* ----- 進み具合 ----- */
const vrDone = id => !!vr.t[id];
const vrTaskDone = (n, k) => vrDone('s' + n + k);
const vrStationDone = n => VR_TASKS.every(([k]) => vrTaskDone(n, k)) && (!VR_BOSS[n] || vrDone('b' + n));
const vrDoneCount = () => { let c = 0; for (let i = 1; i <= 16; i++) if (vrStationDone(i)) c++; return c; };
const vrCurrent = () => { for (let i = 1; i <= 16; i++) if (!vrStationDone(i)) return i; return 16; };
const vrDue = n => addDays(parseYmd(vr.start), VR_WEEK[n] * 7 - 1);
function vrExpected() { const today = new Date(); let n = 0; for (let i = 1; i <= 16; i++) if (dayDiff(vrDue(i), today) >= 0) n = i; return n; }
const vrPDone = () => VR_P.filter(([id]) => vrDone(id)).length;
const vrEnd = () => vrDue(16);

/* 「コース」ページのカード */
function vrCourseCard() {
    const done = vrDoneCount(), st = rmStreak(), left = dayDiff(new Date(), vrEnd());
    return '<div class="sec-h"><h2>ベトナム語ロードマップ</h2><span class="hint">ゼロから始める16駅の地図。</span></div>' +
        '<a class="topic rm-card" href="#lo-trinh-vi"><span class="tp-mark" lang="vi" aria-hidden="true">Việt</span>' +
        '<span class="tp-n">' + done + '/16駅 · 🔥 ' + st + '日連続' + (left >= 0 ? ' · 修了予定まであと' + left + '日' : '') + '</span>' +
        '<b>ゼロから始めるベトナム語</b><span class="tp-d">発音と声調 → 全16課（基本の会話）→ 復習3回。「123ベトナム語」の目次順。</span>' +
        '<span class="tp-foot"><span class="num">' + Math.round(done / 16 * 100) + '% 完了</span><span class="tp-go">→</span></span>' +
        '<span class="bar"><i style="width:' + (done / 16 * 100) + '%"></i></span></a>';
}

/* ----- 描画部品 ----- */
const vrVi = s => '<span class="vr-vi" lang="vi">' + esc(s) + '</span>';
const vrSay = s => '<button type="button" class="rm-say" data-vrsay="' + esc(s) + '" aria-label="聞く">🔊</button>';
const vrCheck = (id, on, title, desc) => '<label class="rm-task' + (on ? ' on' : '') + '"><input type="checkbox" data-vrt="' + id + '"' + (on ? ' checked' : '') + '>' +
    '<span class="rm-box" aria-hidden="true">✓</span><span class="rm-tt"><b>' + title + '</b>' + (desc ? '<span>' + desc + '</span>' : '') + '</span></label>';
const vrSec = (id, title, body, chk) => '<details class="rm-sec' + (chk && vr.t[chk] ? ' done' : '') + '" data-vrsec="' + id + '"' + (vrOpen[id] ? ' open' : '') + '><summary>' +
    (chk ? '<button type="button" class="rm-secchk" data-vrtog="' + chk + '" role="checkbox" aria-checked="' + !!vr.t[chk] + '" aria-label="学習済み"><span class="rm-box" aria-hidden="true">✓</span></button>' : '') +
    '<span class="rm-st-t">' + title + '</span>' + (chk ? '<span class="rm-sec-s">' + (vr.t[chk] ? '学習済み' : '未完了') + '</span>' : '') + '</summary>' + body + '</details>';
const vrStageHead = (no, when, title, range, d, tot) => '<div class="rm-stage"><span class="rm-sn">' + no + '</span><div><span class="lbl">' + when + ' · ' + range + '</span><h2>' + title + '</h2></div>' +
    '<span class="rm-sp num' + (d >= tot ? ' ok-t' : '') + '">' + d + '/' + tot + (d >= tot ? ' ✓' : '') + '</span></div>';

function vrPhonetics() {
    const alpha = '<p class="hint">ベトナム語は29文字のローマ字（クオック・グー）で書き、書いたとおりに読みます。単語を🔊で聞いて、声に出して言いましょう。</p>' +
        '<div class="vr-alpha">' + VR_ALPHA.map(([u, l, w, m]) => '<button type="button" class="vr-letter" data-vrsay="' + esc(w) + '" aria-label="' + esc(w) + ' を聞く">' +
            '<b class="vr-l">' + u + ' ' + l + '</b><span class="vr-w" lang="vi">' + esc(w) + '</span><span class="vr-m">' + m + '</span></button>').join('') + '</div>';
    const tone = '<p class="hint">同じ「ma」でも声調で6つの別の語になります。🔊で聞き比べ、まねして言ってみましょう。</p>' +
        '<div class="vr-tones">' + VR_TONES.map(([n, mk, w, m, ex]) => '<div class="vr-tone"><div class="vr-th">' + vrSay(w) + '<b class="vr-tw" lang="vi">' + esc(w) + '</b><span class="vr-tm">' + esc(m) + '</span></div>' +
            '<span class="lbl">' + esc(n) + ' · 記号 ' + esc(mk) + '</span><span class="vr-td">' + esc(ex) + '</span></div>').join('') + '</div>' +
        '<p class="hint">発音は地域差が大きく（北部・中部・南部）、声調の数も南部は5つと言われます。本ロードマップは教材に合わせて6声調で練習します。</p>';
    const sound = '<ul class="rm-tips vr-sound">' + VR_SOUND.map(([k, d]) => '<li><b>' + esc(k) + '</b>' + esc(d) + '</li>').join('') + '</ul>';
    const bodies = { 'p-abc': alpha, 'p-tone': tone, 'p-sound': sound };
    return '<section class="card rm-list">' + VR_P.map(([id, title], i) => vrSec(['alpha', 'tone', 'sound'][i], title, bodies[id], id)).join('') + '</section>';
}

function vrStationPanel(n) {
    const L = VR_L[n - 1], [no, tvi, tja, goal, vocab, gram, phrases] = L, late = !vrStationDone(n) && dayDiff(vrDue(n), new Date()) > 0;
    let h = '<div class="rm-panel"><div class="rm-ph"><div><span class="lbl">第' + n + '課 · 目安 ' + fmtD(vrDue(n)) + (late ? ' · <span class="mid-t">期限超過</span>' : '') + '</span>' +
        '<h3><span lang="vi">' + esc(tvi) + '</span> <span class="vr-tja">' + esc(tja) + '</span></h3></div>' +
        '<div class="rm-nav"><button type="button" class="btn sm" data-vrs="' + Math.max(1, n - 1) + '"' + (n <= 1 ? ' disabled' : '') + '>← 前の駅</button>' +
        '<button type="button" class="btn sm" data-vrs="' + Math.min(16, n + 1) + '"' + (n >= 16 ? ' disabled' : '') + '>次の駅 →</button></div></div>';
    h += '<div class="rm-lesson"><div class="rm-goalline"><span class="lbl">この駅のゴール</span><p>' + esc(goal) + '</p></div>';
    h += vrSec('v' + n, '語彙（' + vocab.length + '語）', '<ul class="rm-vocab vr-vocab">' + vocab.map(([vi, ja]) => '<li>' + vrSay(vi) + '<span class="vr-vi" lang="vi">' + esc(vi) + '</span><span class="rm-vi">' + esc(ja) + '</span></li>').join('') + '</ul>');
    h += vrSec('g' + n, '文法（' + gram.length + '項目）', '<ul class="rm-gram vr-gram">' + gram.map(([p, e, ex, exj]) => '<li><b lang="vi">' + esc(p) + '</b><span class="rm-gx">' + esc(e) + '</span>' +
        '<span class="rm-ex">' + vrSay(ex) + '<span class="vr-vi" lang="vi">' + esc(ex) + '</span> — ' + esc(exj) + '</span></li>').join('') + '</ul>');
    h += vrSec('c' + n, '会話フレーズ（' + phrases.length + '文）', '<ol class="rm-lines vr-lines">' + phrases.map(([vi, ja]) => '<li>' + vrSay(vi) + '<div><span class="vr-vi big" lang="vi">' + esc(vi) + '</span><span class="rm-vi">' + esc(ja) + '</span></div></li>').join('') + '</ol>' +
        '<p class="hint">シャドーイング: 🔊を押して、聞こえた直後に同じ速さで真似て言います。ブラウザの音声（ベトナム語）を使います。声調まで同じに言えているか録音して確認しましょう。</p>');
    h += '</div>';
    h += '<span class="lbl rm-sub">この駅でやること</span><div class="rm-list">' + VR_TASKS.map(([k, a, b]) => vrCheck('s' + n + k, vrTaskDone(n, k), a, b)).join('') + '</div>';
    if (VR_BOSS[n]) {
        const [task, prize] = VR_BOSS[n];
        h += '<div class="rm-bossbox"><span class="lbl">👹 ボス · ' + VR_BOSS_N[n] + '</span>' + vrCheck('b' + n, vrDone('b' + n), task, '録音するか書き出して、自分で採点。合格したらごほうび。') +
            '<p class="rm-prize">🎁 ごほうびの例: <b>' + prize + '</b></p></div>';
    }
    if (vrStationDone(n)) h += '<p class="rm-clear ok-t">✓ 第' + n + '課クリア' + (n < 16 ? '。次は第' + (n + 1) + '課へ！' : '。全16課を修了しました！🎉') + '</p>';
    return h + '</div>';
}

function vrStageBox(st) {
    const [id, name, range, lo, hi] = st, cnt = hi - lo + 1;
    let d = 0; for (let i = lo; i <= hi; i++) if (vrStationDone(i)) d++;
    let h = vrStageHead(id, name + ' · ' + range, lo === 1 ? 'あいさつから買い物まで' : lo === 6 ? '時間・習慣・道案内' : '可能・位置・食事・天気・ホテル・体調',
        fmtD(vrDue(lo)) + ' → ' + fmtD(vrDue(hi)), d, cnt);
    h += '<section class="card rm-map-card"><div class="rm-map"><div class="rm-leg"><span class="rm-leg-n">第' + lo + '–' + hi + '課</span><div class="rm-path vr-path" style="--n:' + cnt + '">';
    for (let i = lo; i <= hi; i++) {
        const dn = vrStationDone(i), part = VR_TASKS.filter(([k]) => vrTaskDone(i, k)).length;
        const cls = 'rm-st' + (dn ? ' done' : '') + (i === vrCurrent() && !dn ? ' cur' : '') + (VR_BOSS[i] ? ' boss' : '') + (i === vr.sel ? ' sel' : '');
        h += '<button type="button" class="' + cls + '" data-vrs="' + i + '" aria-pressed="' + (i === vr.sel) + '" aria-label="第' + i + '課' + (dn ? '、完了' : '') + '">' +
            '<span class="rm-dot">' + (dn ? '✓' : VR_BOSS[i] ? '👹' : i) + '</span><span class="rm-cap">第' + i + '課</span>' + (!dn && part ? '<span class="rm-part">' + part + '/3</span>' : '') + '</button>';
    }
    h += '</div></div></div>';
    const open = vr.sel >= lo && vr.sel <= hi;
    h += (open ? vrStationPanel(vr.sel) : '<p class="hint rm-pickhint">駅をタップすると、その課の内容が表示されます。もう一度タップすると閉じます。</p>') + '</section>';
    return h;
}

function vrTips() {
    return '<div class="rm-stage"><span class="rm-sn">💡</span><div><span class="lbl">日本語話者向け</span><h2>日本語話者がつまずきやすい点と対策</h2></div></div>' +
        '<section class="card rm-list"><div class="rm-kana-wrap"><table class="rm-kana vr-tips"><thead><tr><th>つまずく点</th><th>理由</th><th>対策</th></tr></thead><tbody>' +
        VR_TIPS.map(([a, b, c]) => '<tr><td><b>' + esc(a) + '</b></td><td>' + esc(b) + '</td><td>' + esc(c) + '</td></tr>').join('') + '</tbody></table></div></section>' +
        '<section class="card"><h2 class="card-h">1週間の学習例（1回45〜60分 × 5回）</h2><ol class="rm-tips vr-week"><li>1回目: 会話を聞いて読む</li><li>2回目: 語彙（🔊で聞き、漢越語を探す）</li><li>3回目: 文法の型で自分の文を作る</li><li>4回目: 発音・声調・シャドーイング</li><li>5回目: ロールプレイと録音、復習</li></ol></section>';
}

function renderRoadmapVi() {
    const today = new Date(), done = vrDoneCount(), exp = vrExpected(), st = rmStreak(), best = rmBest(), left = dayDiff(today, vrEnd()), gap = done - exp;
    const tabs = VR_TABS.map(t => t[0]); if (!tabs.includes(vr.stab)) vr.stab = '0';
    const pace = done >= 16 ? '<span class="ok-t">全16課を修了しました 🎉</span>' : dayDiff(today, parseYmd(vr.start)) > 0 ? '学習は ' + fmtD(parseYmd(vr.start)) + ' に始まります。'
        : gap >= 0 ? '<span class="ok-t">順調です' + (gap > 0 ? '（' + gap + '駅 先行）' : '') + '。</span>' : '<span class="mid-t">予定より ' + (-gap) + '駅 遅れています。週末に1駅分まとめて復習しましょう。</span>';
    let h = '';
    if (vr.stab === '0') {
        h += '<section class="card rm-top"><div class="rm-hero"><div class="rm-hero-t"><span class="lbl">ベトナム語ロードマップ</span><h2>ゼロから、基本の会話まで</h2><p class="rm-pace">' + pace + '</p></div>' +
            '<div class="tiles rm-tiles"><div class="tile"><b>' + (left >= 0 ? left : 0) + '</b><span>修了予定まで（' + fmtD(vrEnd()) + '）</span></div>' +
            '<div class="tile"><b>🔥 ' + st + '</b><span>日連続 · 最高 ' + best + '</span></div>' +
            '<div class="tile"><b>' + done + '<small>/16</small></b><span>課クリア</span></div></div></div>' +
            '<div class="rm-plan"><span class="lbl">あなたの計画</span><div class="settings"><label class="set"><span class="lbl">開始日</span><input class="rm-date" type="date" data-vrd="start" value="' + vr.start + '"></label></div>' +
            '<p class="hint">全24週・週5回（1回45〜60分）。ステージ0（発音）に2週間、その後は 1課 ≒ 1週間（復習の週を含む）。教材は「123ベトナム語」（日本語併記）、音声はブラウザの音声合成を使います。' +
            '「<a href="#luyen-cau">文章練習</a>」の1500文は、各課の勉強と並行して使えます。</p></div></section>';
        h += vrStageHead('0', 'ステージ0 · 最初の2週間', '準備: 文字・声調・発音', fmtD(parseYmd(vr.start)) + ' → ' + fmtD(addDays(parseYmd(vr.start), 13)), vrPDone(), VR_P.length) + vrPhonetics();
    } else if (vr.stab === 'tips') h += vrTips();
    else h += '<section class="rm-stagebox">' + vrStageBox(VR_STAGES.find(s => s[0] === vr.stab)) + '</section>';
    $('view').innerHTML = h;
    renderNav();
    vrBind();
}
const vrRe = () => { const y = window.scrollY; renderRoadmapVi(); window.scrollTo(0, y); };
const vrTabsHtml = () => VR_TABS.map(([id, label]) => '<button type="button" class="tab" data-vrtab="' + id + '"' + (id === (VR_TABS.some(t => t[0] === vr.stab) ? vr.stab : '0') ? ' aria-current="page"' : '') + '>' + label + '</button>').join('');

function vrBind() {
    const v = $('view');
    v.querySelectorAll('[data-vrsay]').forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); speak(b.dataset.vrsay, 'vi', null); });
    v.querySelectorAll('details[data-vrsec]').forEach(d => d.addEventListener('toggle', () => { vrOpen[d.dataset.vrsec] = d.open; }));
    v.querySelectorAll('[data-vrtog]').forEach(b => b.onclick = e => {
        e.preventDefault(); e.stopPropagation();
        const id = b.dataset.vrtog; if (vr.t[id]) delete vr.t[id]; else { vr.t[id] = true; rmMarkDay(); } vrSave(); vrRe();
    });
    v.querySelectorAll('[data-vrt]').forEach(c => c.onchange = () => {
        const id = c.dataset.vrt; if (c.checked) { vr.t[id] = true; rmMarkDay(); } else delete vr.t[id]; vrSave(); vrRe();
    });
    v.querySelectorAll('[data-vrs]').forEach(b => b.onclick = () => {
        const n = +b.dataset.vrs; vr.sel = b.closest('.rm-path') && vr.sel === n ? 0 : n;
        const st = VR_STAGES.find(s => n >= s[3] && n <= s[4]); if (st) vr.stab = st[0];   // 前の駅・次の駅で別ステージに移ったときはタブも移る
        vrSave(); vrRe(); syncHash(route);
        const p = v.querySelector('.rm-panel'); if (p && p.getBoundingClientRect().top > innerHeight - 120) p.scrollIntoView({ block: 'nearest' });
    });
    v.querySelectorAll('[data-vrd]').forEach(i => i.onchange = () => { if (i.value) { vr[i.dataset.vrd] = i.value; vrSave(); vrRe(); } });
}
// ステージのタブ（ナビ上のボタン）
document.addEventListener('click', e => {
    const b = e.target.closest('[data-vrtab]'); if (!b) return;
    vr.stab = b.dataset.vrtab; vrSave(); renderRoadmapVi(); syncHash(route);
    const el = document.querySelector('.rm-stagebox, .rm-stage'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
