// ============================================================
// 閱讀聖誕樹：活動設定
// 建議用 tools/settings.html（文案設定工具）修改後下載；也可以用記事本直接改，存檔時請選 UTF-8
// 只改引號 '...' 裡面的文字，其他符號請不要動
// ============================================================
window.CONFIG = {

  // 活動開始日（上架工具用來計算「第幾週」與回訪率）
  startDate: '2026-12-01',
  endDate:   '2027-01-04',

  // 測試用的「假裝今天是哪一天」；畫面左上會出現紅色「預覽模式」標籤
  // ★ 正式上線前，請改成空白：previewDate: '',
  previewDate: '',

  // 送禮表單網址（Google 表單的「傳送」→ 連結）
  formUrl: 'https://forms.gle/GkMuRpjeB3EMxzxT9',

  // 回禮時自動帶入禮物編號：Google 表單「取得預先填入的連結」裡，禮物編號那一題的 entry 代碼（例如 'entry.1234567890'）；不用就留空
  // 回禮按鈕用完整的表單網址帶入禮物編號（短網址轉址時可能會把編號弄丟）
  formPrefillUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfLcpqQE7YskFkmpmTPp-AAOzRPBgGWyG0FVdgB7vY9Dfnw3Q/viewform',
  formRelayEntry: 'entry.885211824',
  // 選書師推薦書單（books.html）；booklistShow：一開始顯示幾列（其餘按「看全部」展開）
  booklistRows: 2,
  // 推薦書單（books.html）：讀者按「就推薦這本」會打開表單並自動填好書名與電子書連結
  formBookEntry: 'entry.346833105',      // 表單「書名」題
  formBookLinkEntry: '', // 不再使用：書單的電子書網址改由網頁依書名自動比對（表單可刪掉「若由推薦書單選書者…」那一題）
  // 每本書：t 書名、a 作者、by 選書師、note 推薦介紹、url 電子書平台網址（只接受 allowedDomains 內的網址）、c 書封圖片（放在 images/）、note 一句推薦語（可省略）
  // 清空成 booklist: [] 就會隱藏推薦書單的入口
  booklist: [
    {t: "四維街一號", a: "楊双子", by: "Chang", note: "不管是喜歡日常散策、下廚、美食日劇抑或是喜愛觀賞料理ASMR影片的讀者，都歡迎翻開四維街一號，跟著（或看著）角色切切煮煮，感受鍋子熱氣咕嚕咕嚕，來一場悠閒療癒的閱讀時光。", url: "https://ebook.nlpi.edu.tw/book/54579", c: "images/54579.jpg"},
    {t: "神明便利商店", a: "謝東霖", by: "Erica", note: "《神明便利商店》是一本讓你閱讀完後腦洞大開的漫畫書，絕對讓你看完笑哈哈!內容描述媽祖娘娘的嫡傳弟子「神元君」是一位神明實習生，為了練習如何服務眾生而在人間開設一間便利商店，且須達成累積十萬信眾目標才能提升神明職等，進入天界擁有一席地位。", url: "https://ebook.nlpi.edu.tw/book/53981", c: "images/bk17.jpg"},
    {t: "請把燈關了", a: "瑪莎.黛安.阿諾(Marsha Diane Arnold)著 , 蘇珊.瑞根(Susan Reagan)繪 , 蔡祐庭譯", by: "沐目", note: "乍看書名時，原以為這是本鼓勵孩子獨立入睡的晚安書，實際翻開書本帶著孩子共讀時，很驚喜這是本探討「光害（光汙染）」的環境教育繪本。", url: "https://ebook.nlpi.edu.tw/book/50207", c: "images/50207.jpg"},
    {t: "又破又舊的麵包車", a: "李威使作 , 施暖暖插畫", by: "kai", note: "《又破又舊的麵包車》是在敘述一個「做好事不需要有什麼原因！」的老爹，開著麵包車到偏遠漁村賣麵包的溫馨故事。", url: "https://ebook.nlpi.edu.tw/book/50060", c: "images/50060.jpg"},
    {t: "莫斯科紳士", a: "亞莫爾.托歐斯(Amor Towles)著 , 李靜宜譯", by: "Monica", note: "要不是俄烏之戰仍持續著，否則疫情解封還真想飛到莫斯科朝聖一下「大都會飯店」，因為這家飯店是貫穿這本小說的主場景，小說一開場像極了電影形式的序曲開場，主角亞歷山大‧伊里奇‧羅斯托夫伯爵正被審判，第一次世界大戰結束後俄國爆發內戰並終結了俄羅斯帝國，伯爵是帝國時期的貴族因一首詩被認定將策動造反，因此被判終身軟禁在大都會這家豪華飯店裡且不得踏出飯店一步。", url: "https://ebook.nlpi.edu.tw/book/49884", c: "images/bk16.jpg"},
    {t: "只是開玩笑，竟然變被告？中小學生最需要的24堂法律自保課", a: "吉靜如", by: "Tsou", note: "生活中的所有行為都與法律息息相關，親屬關係、買賣交易、文章轉發分享……等，但是法律條文很生硬，本書透過日常生活的例子說明，讓內容平易近人也讓讀者容易理解，並學習相關的法律知識。", url: "https://ebook.nlpi.edu.tw/book/45269", c: "images/bk15.jpg"},
    {t: "只是開玩笑，竟然變被告？ 2中小學生和老師家長都需要的法律自保課", a: "吉靜如", by: "Tsou", note: "生活中的所有行為都與法律息息相關，親屬關係、買賣交易、文章轉發分享……等，但是法律條文很生硬，本書透過日常生活的例子說明，讓內容平易近人也讓讀者容易理解，並學習相關的法律知識。", url: "https://ebook.nlpi.edu.tw/book/48814", c: "images/bk14.jpg"},
    {t: "當過動媽遇到亞斯兒，有時還有亞斯爸", a: "卓惠珠(花媽)著", by: "婕誼", note: "作者花媽同時身為亞斯伴侶與亞斯兒的母親，她內心曾走過種種煎熬，在心靈跌落卡珊德拉谷底後卻勇於爬起，嘗試以不同角度溝通與幫助自己的亞斯兒，繼而希冀將助力延伸至其他的亞斯家庭，她的心路歷程讓家有特殊兒的人們看到一線希望，也許無法具體改善實際碰到的心靈煎熬，但相信書中關於亞斯兒的實例能帶給您勇於繼續前行的動力。", url: "https://ebook.nlpi.edu.tw/book/48726", c: "images/48726.jpg"},
    {t: "給媽媽的深夜日記", a: "薇拉．西蘭達妮 著；鄒嘉容 譯", by: "Peng", note: "本書作者因父親為來自印度的印度教徒、母親為猶太裔美國人，從小便與他人擁有不同的生活經歷與文化背景，也因此能以與眾不同的角度去看許多大事件背後的各種情緒交織。作者藉由故事女主妮夏寫給已故母親的日記，闡述了當代大事件下，不被歌頌的時代百姓悲歌。", url: "https://ebook.nlpi.edu.tw/book/45654", c: "images/45654.jpg"},
    {t: "我離開之後：一個母親給女兒的人生指南，以及那些來不及說的愛與牽掛", a: "蘇西．霍普金斯 (Hopkins, Suzy) 著; 哈莉．貝特曼 (Bateman, Hallie) 繪; 吳愉萱 譯； 泰勒．費德爾(Tyler Feder)著與繪；尤采菲 譯", by: "西西", note: "我的媽媽在兩年多前因意外而離開，突如其來的失去，衝擊了生活，沒有她的人生瞬間失去了平衡，輓歌告別暫時平息了混亂的心情，從此一段漫長沒有止境的思念就此開展。 在心碎淚流和勇敢堅強的情緒來回反覆遊走時期，書是無聲卻有力量的陪伴，透過閱讀逐漸療癒了自己，期間最喜歡的就是「我離開之後」與「妳離開之後」的這兩本書。", url: "https://ebook.nlpi.edu.tw/book/44741", c: "images/bk13.jpg"},
    {t: "如果生物課都這麼ㄎㄧㄤ！", a: "10秒鐘教室", by: "Jhen", note: "作者用它一貫幽默搞笑的風格和活潑生動的畫風，為我們這些對動物界一無所知的人類，能夠以放鬆的心情學習這些生物知識，讓所謂的「生物課」不再死板板，使我們更有興趣對這個地球上的生物多一些了解、也多一些尊重！", url: "https://ebook.nlpi.edu.tw/book/44254", c: "images/44254.jpg"},
    {t: "魅力學：無往不利的自我經營術", a: "奧麗薇雅.福克斯.卡本尼(Olivia Fox Cabane)著 , 胡琦君譯", by: "Lissie", note: "本書對於魅力有具體的架構和案例，適合當成一本工具書時不時回來翻閱，試著來點小練習，也許因為有一點點的改變，認識更多不一樣的自己。", url: "https://ebook.nlpi.edu.tw/book/38659", c: "images/bk12.jpg"},
    {t: "蜜蜂與遠雷", a: "著/ 恩田陸 譯/楊明綺", by: "吉娜", note: "這本書故事是講述了四個不同環境成長的參賽者，對於鋼琴大賽，經過重重關卡的挑戰，如何面對自我，面對才能的故事。作者用文字敘述了古典鋼琴比賽，編織出從初賽到複賽再到總決賽的一本小說。", url: "https://ebook.nlpi.edu.tw/book/38624", c: "images/38624.jpg"},
    {t: "東方快車謀殺案", a: "阿嘉莎.克莉絲蒂(Agatha Christie)著 , 陳堯光譯", by: "邦妮", note: "《東方快車謀殺案》是阿嘉莎˙克莉絲蒂推理小說中經典作品之一！如果是偵探推理小說迷，這是本不容錯過的好書！即使是看過電影版的《東方快車謀殺案》，已知兇手及事件真相，再看原著小說是不會讓人失望，只會讓人讚嘆阿嘉莎 克莉絲蒂的寫作功力。作者在本書中運用的許多小細節（如對話、證據、線索等等），讓人不由自主跟著白羅偵探一步步揭開案件謎團，直到最後才能找出真兇。結局又帶點黑色幽默的結尾，讓人大快人心！", url: "https://ebook.nlpi.edu.tw/book/38486", c: "images/bk11.jpg"},
    {t: "花都的締造：巴黎的關鍵世紀", a: "蔡秉叡", by: "Chu", note: "作者藉由當代的大文豪的文字及畫家們的畫作重現巴黎如何從當時擁擠骯髒的城市搖身一變為現在世界各地旅客蜂擁而至的觀光勝地。", url: "https://ebook.nlpi.edu.tw/book/47461", c: "images/bk10.jpg"},
    {t: "鹿王", a: "上橋菜穗子著 , 詹慕如譯", by: "蔡佳勳", note: "故事透過一場疾病以及兩位主角，反映了在戰爭下民族間的融合及互相理解，書中對於宗教與醫學間的衝突多有著墨，對於推廣民眾醫療認知極有幫助，因此獲得日本醫療小說大賞。書中最令人動容的，便是在艱困的環境下，愛與信賴依舊是世界上最溫暖的光輝，帶給人力量與勇氣。", url: "https://ebook.nlpi.edu.tw/book/50876", c: "images/bk09.jpg"},
    {t: "守住角落的人：他們或縱身自然、或獨行藝術曠野，漫漫前行，閃著微光", a: "蘇惠昭", by: "颬", note: "《守住角落的人》這本書不僅僅是紀錄一群因為生命剎那的觸動，扛起無人理解的責任，捨我其誰的恆毅之士；又或是自認不容於社會體制，兀自選擇人跡罕至之路的勇者。", url: "https://ebook.nlpi.edu.tw/book/52431", c: "images/bk08.jpg"},
    {t: "歡迎光臨忘憂早餐店", a: "古家榕著", by: "蔡家嫻", note: "這本小說一開場就藉由鮮活的人物來點出忘憂早餐店的由來，瞬間就帶你進入這家早餐店裡一樣，而欲罷不能地一頁又一頁一直翻閱讀下去，太有趣的筆觸和描述，仿佛就像你家巷口的早餐店一樣，每個人物都是那麼的鮮活有趣，當然早餐店的人氣品項也是小說裡的靈魂之一，那大杯冰奶、王家阿嬤的招牌手工蛋餅，讓人邊看邊流口水，透過早餐店裡的各種品項牽引出一個又一個故事。", url: "https://ebook.nlpi.edu.tw/book/48693", c: "images/bk07.jpg"},
    {t: "一個都不留", a: "著/阿嘉莎‧克莉絲蒂 譯/王麗麗、劉萬勇", by: "桑葉", note: "十個未曾相識的陌生人，他們年齡、身分背景各異，彼此毫無關係，在他們接受別墅主人邀請，同時踏上前往孤島的汽船的剎那，他們的命運已然牽繫在一起。前腳剛踏上小島，緊隨他們的暴風雨便咆哮襲來，他們無從選擇，只能步步走向別墅主人精心準備的陷阱中。", url: "https://ebook.nlpi.edu.tw/book/38264", c: "images/bk06.jpg"},
    {t: "翻轉首爾：叛民城市議題漫遊", a: "著/ 郭奎煥, 南霄兒, 譯/顏思妤", by: "舒嫻", note: "讀過<<翻轉首爾>>後再去首爾旅行，好像多了一雙眼睛，可以同時看到『看得見』與『看不見』的首爾，旅行體驗更豐富。即使沒有去旅行，這本書也可以讓你在讀韓國小說或看韓劇時，得到更有厚度的理解。", url: "https://ebook.nlpi.edu.tw/book/48618", c: "images/48618.jpg"},
    {t: "我與世界格格不入：成人的亞斯覺醒", a: "陳豐偉著", by: "張婕誼", note: "發現自己的亞斯特質，是一條和解之路，讓生命中錯失的、被傷害的一切，有了解釋，也有機會和解。就算無法改變自己，我也想瞭解自己。」 希望非亞斯特質的人們也能看看這本書，認識社會上另一群獨特的亞斯人，理解、從而幫助他們在適合的領域發光發熱。", url: "https://ebook.nlpi.edu.tw/book/39802", c: "images/39802.jpg"},
    {t: "玩出科學力", a: "曾多聞 ; Tsai, Bianco", by: "小萱", note: "作者曾多聞精選超過90本經典繪本，設計出44個適合全家一起玩實驗活動，從寶寶0歲到中年級都能玩，並且跨領域學習從數學、科學、自然，到兒童工程學、社會科學、藝術等。", url: "https://ebook.nlpi.edu.tw/book/53150", c: "images/bk05.jpg"},
    {t: "也許你該找人聊聊 一個諮商心理師與她的心理師，以及我們的生活", a: "蘿蕊.葛利布(Lori Gottlieb)著 ; 朱怡康譯", by: "颬", note: "這本書非常有趣的地方，在於它是一本心理師找心理師看諮商的書。也許我們會以為，心理師學了這麼多情緒管理的技巧，應該不會有情緒困擾吧？但其實，只要是人，都有情緒低落，需要找人聊聊的時候。我們能做的，就是接納自己當下的情緒、找到情緒的源頭，更加了解自己；而更多時候，當我們剪不斷、理還亂，更要鼓起勇氣，尋求專業醫療資源的協助。", url: "https://ebook.nlpi.edu.tw/book/55111", c: "images/bk04.jpg"},
    {t: "晴空小侍郎", a: "哲也文 , 唐唐圖", by: "Hung", note: "故事描述了一個小男孩為了找回意外去世的妹妹，穿越古今，跨越生死，歷經一場與妖魔鬼怪為伍的流浪旅程。情節發展圍繞愛與人性，讓原本應該很驚悚的鬼故事，讀了只有溫暖感動，沒有恐懼害怕。故事內容結合了奇幻、冒險、人性探討等多種元素，無疑是一本讓人驚豔的療癒型奇幻小說。", url: "https://ebook.nlpi.edu.tw/book/18466", c: "images/18466.jpg"},
    {t: "醫療靈媒‧改變生命的食物", a: "安東尼.威廉(Anthony William)著 , 鄧捷文譯", by: "Lan", note: "《醫療靈媒‧改變生命的食物》作者安東尼．威廉天生擁有與最高的靈對話的能力，並透過高靈深入介紹50種食物的療癒力量，告訴你怎麼吃才能完全發揮該食物的功效，及該食物在情緒、性靈上所帶來的好處。", url: "https://ebook.nlpi.edu.tw/book/35097", c: "images/bk03.jpg"},
    {t: "不丟東西的整理術：放不掉的記憶與情感，再也無須斷捨離！", a: "米田瑪麗娜著；羅淑慧譯", by: "Jou", note: "無法斷捨離，但又不想家裏亂糟糟的，怎麼辦呢？這時候就來看看這本書吧！沒有一定要丟東西，而是從回想與了解自己開始… …", url: "https://ebook.nlpi.edu.tw/book/47144", c: "images/47144.jpg"},
    {t: "沒有媽媽的超市", a: "蜜雪兒.桑娜(Michelle Zauner)著 , 韓絜光譯", by: "楊舒嫻", note: "《沒有媽媽的超市》是嘴上惡毒的媽媽，與不符媽媽期待的叛逆女兒的故事。但這位處處批評女兒的媽媽，會花兩星期幫女兒把新買的牛仔靴穿軟再寄給她；想擺脫媽媽控制的女兒在媽媽過世後，則看著YouTube學了一道又一道媽媽的家鄉菜。看似母女關係的和解，也是女兒與曾和母親互相傷害的那個自我和解。", url: "https://ebook.nlpi.edu.tw/book/51207", c: "images/bk02.jpg"},
    {t: "斷念の練習：斷念，不是單純放棄，而是願你盡力。勉強不來的事學會不在意，生活才得以繼續積極。", a: "名取芳彥 著", by: "暁誼", note: "本書作者被譽為日本最會說故事的和尚，擔任真言宗密藏院住持近40年，他從修讀佛經與聆聽信眾煩惱的過程中體悟了許多生命中的根本道理，運用淺顯易懂的實例解說如何從日常生活中練習斷念，包括冥想與自我覺察等方式。", url: "https://ebook.nlpi.edu.tw/book/51231", c: "images/bk01.jpg"},
    {t: "獵女犯：台灣特別志願兵的回憶", a: "著者：陳千武 ; 桓夫 ; 陳武雄", by: "Xylia", note: "戰爭後、解嚴後才出生的我，一直覺得自己是個沒有什麼時代感的人，但是看了這本書，好像回到了才幾十年前卻感到相當遙遠、台灣還不是中華民國的年代，感受那時候台灣人「明明是被逼的卻要說是光榮的台灣特別志願兵」、參與太平洋戰爭的迷茫、超然，對身分認同的糾結、對生死的希望與恐懼。", url: "https://ebook.nlpi.edu.tw/book/54162", c: "images/54162.jpg"},
    {t: "到烏龜國去", a: "劉旭恭", by: "小人物", note: "看書名完全猜不出來這是一個怎麼樣的故事，翻開才知道，是小兔子要去找好朋友烏龜，那到底烏龜國有什麼特別的事情會發生呢?", url: "https://ebook.nlpi.edu.tw/book/37306", c: "images/37306.jpg"},
    {t: "地緣政治學圖解入門：東大教授解析國家生存策略", a: "山內昌之監修 , 小山鹿梨子漫畫 , 黃郁婷譯", by: "H.C.", note: "本書跳脫講述地緣政治相關研究書籍及教科書等慣用艱澀難懂的專業術語，以淺顯易懂的文字讓讀者能輕鬆閱讀，除了前述開場以漫畫方式破題外，每個篇章在主文後也以圖文漫畫劇情串連的方式，讓讀者更能理解各篇主題焦點。", url: "https://ebook.nlpi.edu.tw/book/55430", c: "images/55430.jpg"}
  ],

  // 後台網址（Google Apps Script 部署後的「網頁應用程式網址」）；留空則線上版也讀 data/gifts.js
  // 觸控機也先讀後台（連得上就即時更新；連不上自動改用 data/gifts.js，10 分鐘後再試）；false＝觸控機只用本機檔案
  kioskLive: true,
  // 「找我的禮物和裝飾」用什麼找：'email'（需要後台）或 'name'（表單填的名稱）
  findBy: 'email',
  apiUrl: 'https://script.google.com/macros/s/AKfycbwOeRNW-LWwoeJDcERSrWRJCUB0EyjPaualLgey47hu7YnTDcNLS2UoZx9dnTGjiMcaLQ/exec',

  // 禮物沒有填借閱連結時，改連到這裡（電子書服務平台首頁）
  // 後台沒貼借閱連結的書：自動用書名搜尋電子書平台（{q} 會換成書名）
  borrowSearchUrl: 'https://ebook.nlpi.edu.tw/search?searchField=FullText&searchInput={q}',
  defaultBorrowUrl: 'https://ebook.nlpi.edu.tw/',

  // 借閱連結只允許這些網域（必須是 https）
  allowedDomains: ['ebook.nlpi.edu.tw', 'ipac.nlpi.edu.tw'],
  platformNames: { 'ebook.nlpi.edu.tw': '國資圖電子書服務平台', 'ipac.nlpi.edu.tw': '國資圖館藏查詢系統' },
  platformName: '國資圖電子書服務平台',

  // 線上版（GitHub Pages）的網址，結尾要有 /；填了之後觸控機的借書 QR code 會經過 go.html 統計
  siteUrl: 'https://xmas.nlpi.edu.tw/',

  // 觸控機：多少秒沒人操作就回到開場畫面
  idleSeconds: 60,

  // 觸控機管理員密碼（連點左上角 logo 5 下叫出）
  adminPin: '1210',

  // 線上版點擊統計（GoatCounter 的代碼，沒有就留空）
  // 觸控機的點擊也傳到 GoatCounter（連不上時仍會存在觸控機本機，可從管理員面板匯出）
  kioskStats: true,
  goatcounter: 'nlpireader',

  // 版面微調（百分比）：建議在活動頁網址後加 ?tune=1 用滑桿調整，再下載新的 config.js
  layout: { treeScale: 100, treeLift: 0, treeSink: 18, pileScale: 118, bannerScale: 100, titleScale: 100, garlandScale: 100, ornTop: 12, ornBottom: 68, ornWidth: 84, ornSize: 11.5 },

  // 開場信箱的對位（換了自己的信箱圖才需要調整，單位是信箱圖寬高的百分比）
  // giftLeft／giftBottom／giftWidth：禮物在信箱開口裡的位置與大小
  // doorHinge：門的轉軸位置（'左右% 上下%'，門往下打開所以是門的下緣）；flagPivot：旗子的轉軸（旗桿底部）
  mailbox: { giftLeft: 34, giftBottom: 53.5, giftWidth: 31 },

  // 畫面裝飾：吊飾球、標題上的松枝、樹旁的星光、兩側的金色雪花；不要的改成 false
  // 背景圖：images/bg.jpg（原本的雪山吊飾）或 images/bg-2.jpg（拱門雲朵）、images/bg-3.jpg（圖書館）或 images/bg-4.jpg（拱門雲朵＋書架）
  // false：禮物數量不另外用緞帶顯示，改接在「樹上已有…回禮裝飾」那行前面
  countBanner: false,
  // 點禮物和拆禮物的音效（瀏覽器自己合成，不需要音效檔）；on:false 關閉；volume 0～1
  // 想換成自己的音效：tap: 'sounds/tap.mp3', open: 'sounds/open.mp3'（觸控機請確認喇叭音量）
  // 背景音樂：為這個網頁原創的輕音樂（鋼琴琶音＋柔和和聲，由瀏覽器即時演奏，不需音樂檔，沒有版權問題）
  // 讀者第一次點畫面時開始播放，左下角 🎵 可開關；kiosk:false＝觸控機不播放；volume 0～1
  music: { on: true, kiosk: false, volume: 0.16 },
  sound: { on: true, volume: 0.45 },
  // 開場信箱動畫：false＝不顯示，直接看到聖誕樹
  // 隨著分享＋回應累積，一位位來到聖誕樹旁的朋友；圖放 images/creature-N.png（透明背景），還沒給圖的會顯示「?」
  // 每隻的位置：x＝離樹中心幾個樹寬（負數在左）；on:'ground'（y＝禮物堆高度的比例）或 'tree'（y＝樹高的比例）
  // size＝寬度（樹寬的比例），或 h＝身高（樹高的比例）；layer:'back' 站在樹後面；flip:true 左右翻轉
  // xPhone／hPhone／layerPhone：只在手機上用的位置、大小、前後（手機上樹幾乎占滿寬度，站樹後會被擋住）
  // move：hop 跳、fly 在畫面上交叉滑翔、tilt 歪頭、nod 低頭、sway 左右搖晃、breathe 呼吸
  creatureAt: [10, 30, 60, 100, 150, 200],
  creatures: [
    { name: '花冠紙兔', img: 'images/creature-1.png', move: 'hop', x: -0.5, y: 0.12, size: 0.26, on: 'ground' },
    { name: '秋葉鼯鼠', img: 'images/creature-2.png', move: 'fly', size: 0.34 },
    { name: '莓果貓頭鷹', img: 'images/creature-3.png', move: 'tilt', x: 0.14, y: 0.82, h: 0.24, on: 'tree' },
    { name: '綠葉小鹿', img: 'images/creature-4.png', move: 'nod', x: 0.72, y: 0, h: 0.7, on: 'ground', layer: 'back', xPhone: 0.55, hPhone: 0.6 },
    { name: '曉書', img: 'images/creature-5.png?v=1130', move: 'breathe', x: 0.46, y: 0, h: 0.85, on: 'ground', layer: 'back', xPhone: 0.62, hPhone: 0.85 },
    { name: '文青墨痕', img: 'images/creature-6.png?v=1130', move: 'breathe', x: -0.47, y: 0, h: 0.85, on: 'ground', layer: 'back', xPhone: -0.72, hPhone: 0.85 }
  ],
  showOpening: false,
  // 回應是否也在樹上掛一個吊飾；false＝回應只出現在被回應的禮物裡
  responsesOnTree: false,
  // 回應數達到這些門檻，禮物／吊飾的特效依序升級：光暈 → 閃光 → 彩虹光環 → 極光彩虹＋愛心
  fxLevels: [1, 3, 5, 8],
  // 禮物冒出「送給＿的你」泡泡的間隔（秒）；false 關閉
  bubbles: true, bubbleEvery: 2.6,
  // 背景偶爾飛過流星或聖誕老人雪橇（平均間隔秒數、雪橇出現機率）；圖可換成 images/ 裡的其他圖
  skyShow: true, skyEvery: 9, santaChance: 0.25, santaImage: 'images/santa.svg',
  bgImage: 'images/bg-4.jpg',
  // 飄落的雪花圖有幾張：images/snow-1.png ~ snow-N.png
  snowImages: 8,
  decor: { baubles: false, garland: false, sparkles: true, snowflakes: true },

  // 拆禮物的特效：彩帶數量（0 = 不要彩帶）、彩帶圖片有幾種（images/confetti-1.png ~ confetti-N.png）
  effects: { confettiCount: 40, confettiImages: 5 },

  // 樹頂星星的位置：從聖誕樹圖片頂端往下算，佔樹高的百分比（預設 8，對準樹尖）
  starTop: 1,
  starLeft: 50,

  // 畫面上的文字
  text: {
    // 標題改用設計好的圖片（透明背景 PNG）；留空 '' 就改顯示下面的 title 文字
    titleImage: 'images/title-3.png',
    title: '聖誕快樂！',
    subtitle: '今年聖誕節，分享你的閱讀故事，一起來裝飾這棵聖誕樹！',
    // {gift} 和 {orn} 會換成小小的禮物圖和裝飾圖
    hint: '點禮物{gift}或吊飾{orn}，看看其他人留的閱讀故事。',
    counter: '份禮物等著被打開',
    another: '換一份看看',
    open: '拆開禮物',
    borrowWeb: '去借這本書',
    borrowKiosk: '用手機掃描，馬上借這本書',
    printWeb: '也有紙本 ›',                      // 試算表「紙本連結」有填時，借書按鈕下方的小連結
    printKiosk: '館內也有紙本，可至館藏查詢系統或服務台詢問',
    relay: '我想回應這個閱讀故事',
    // {thing} 會換成「禮物」或「吊飾」
    relayNote: '你的回應會讓這個{thing}有不同的變化喔！',
    relayKiosk: '掃描：我想回應這個閱讀故事',
    relayKioskSub: '留一句謝謝，再掛一個裝飾到樹上',
    backNote: '借閱頁會開在新分頁；借完書關掉那個分頁，就會回到這裡。',
    relaySoon: '回應表單即將開放',
    booklistLink: '沒想法？看看選書師推薦的電子書',
    booklistShort: '推薦書單',   // 手機下方浮動按鈕上的短字
    giveWeb: '我想裝飾聖誕樹',
    giveKiosk: '用手機掃描：我想裝飾聖誕樹',
    siteKiosk: '用手機掃描：把聖誕樹帶著走',   // 觸控機第二個 QR code，連到線上網站（siteUrl）；清空就不顯示
    giveNote: '送出後，聖誕工廠需要一些工作天包裝禮物、掛上裝飾。記得把這個頁面加入書籤，之後回來樹下找找你的禮物！',
    giveNoteKiosk: '送出後，聖誕工廠需要一些工作天包裝禮物、掛上裝飾，之後再回來樹下找找你的禮物！',
    giveSoon: '送禮表單即將開放',
    // 以下是回禮與裝飾相關文字；{ } 裡的字會自動換成數字或名稱，請保留
    gotThanks: '已有 {n} 位讀者回應',
    bubble: '送給{to}的你',
    thanksLine: '{from} 掛上這個{style}，回應了「送給{gto}的你」這個閱讀故事：',
    goGift: '去看看這份禮物',
    shiny: '閃亮版',
    secret: '隱藏版',
    community: '共 {p} 位讀者裝飾了聖誕樹',
    communitySecret: '・{s} 位讀者解鎖了隱藏版',
    mileNext: '再 {n} 次分享或回應，下一位朋友就會來到聖誕樹！',
    mileDone: '所有聖誕朋友都來到聖誕樹了！',
    mileHello: '{name} 來到聖誕樹了！',
    respTitle: '讀者的回應（{n}）',
    findMine: '找我的禮物和裝飾',
    findTitle: '輸入你填表單時用的 Email',
    findHint: '例如：name@gmail.com',
    findWait: '查詢中…',
    findFail: '現在查不到，請稍後再試一次。',
    findBadMail: '請輸入正確的 Email',
    findNone: '還沒有找到這個 Email 的禮物或回應；新的回覆要等聖誕工廠包裝好才會出現。',
    findSum: '你分享了 {g} 個閱讀故事（共收到 {n} 個回應），也回應了 {o} 個故事。',
    findSumGift: '你分享了 {g} 個閱讀故事（共收到 {n} 個回應）。',
    findSumOrn: '你回應了 {o} 個閱讀故事。',
    findGiftItem: '你分享的故事：送給{gto}的你',
    findOrnItem: '你回應了「送給{gto}的你」'
    // 想拿掉最下方的送禮連結，把 giveWeb 或 giveKiosk 改成空白 '' 即可
  },

  // 開場動畫的三句話
  opening: {
    line1: '有人在樹下，留了一份禮物給你。',
    line2: '他不知道你是誰，但他猜你是——',
    cta: '點一下，打開信箱'
  },

  // 禮物盒有幾種顏色（images/gift-1.png ~ gift-N.png 與 lid-1.png ~ lid-N.png）；每份禮物依編號隨機分到一種，之後固定不變
  // 基本款禮物盒有幾色（images/gift-1 ~ N、open-1 ~ N）；隱藏版禮物盒有幾款（gift-secret-1 ~ N、open-secret-1 ~ N）
  giftColors: 4,
  secretBoxes: 6,

  // 回禮裝飾的名稱；順序對應 images/orn-1 ~ orn-6 與 orn-secret-1 ~ N，須與表單選項一致（隱藏款不在表單裡）。
  // 新增隱藏吊飾：把圖存成 images/orn-secret-6.png、7…，再在 secretNames 後面加上名字即可
  ornaments: {
    names: ['鈴鐺', '星星', '薑餅人', '拐杖糖', '聖誕襪', '雪花'],
    secretNames: ['向日葵倉鼠', '聖誕帽倉鼠', '松果倉鼠', '圍巾垂耳兔', '胡蘿蔔兔',
      '三花貓', '暹羅貓', '橘貓', '虎斑貓', '俄羅斯藍貓', '英國短毛貓', '子彈列車', '紅白特快車', '阿里山小火車', '捷運列車', '輕軌列車', '綠白區間車', '柴犬', '貴賓狗', '邊境牧羊犬', '柯基', '哈士奇', '黃金獵犬', '國資圖徽章']
  }
};
