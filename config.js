// ============================================================
// 耶誕閱讀樹：活動設定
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
  // 推薦書單（books.html）：讀者按「就推薦這本」會打開表單並自動填好書名與電子書連結
  formBookEntry: 'entry.346833105',      // 表單「書名」題
  formBookLinkEntry: 'entry.1814871012', // 表單「若由推薦書單選書者…」題
  // 每本書：t 書名、a 作者、url 電子書平台網址（只接受 allowedDomains 內的網址）、c 書封圖片（放在 images/books/）、note 一句推薦語（可省略）
  // 清空成 booklist: [] 就會隱藏推薦書單的入口
  booklist: [
    { t: '晴空小侍郎', a: '哲也', url: 'https://ebook.nlpi.edu.tw/book/18466', c: 'images/books/18466.jpg', note: '' },
    { t: '不丟東西的整理術：放不掉的記憶與情感，再也無須斷捨離！', a: '米田瑪麗娜', url: 'https://ebook.nlpi.edu.tw/book/47144', c: 'images/books/47144.jpg', note: '' },
    { t: '翻轉首爾：叛民城市議題漫遊', a: '', url: 'https://ebook.nlpi.edu.tw/book/48618', c: 'images/books/48618.jpg', note: '' },
    { t: '到烏龜國去', a: '劉旭恭', url: 'https://ebook.nlpi.edu.tw/book/37306', c: 'images/books/37306.jpg', note: '' },
    { t: '蜜蜂與遠雷', a: '恩田陸', url: 'https://ebook.nlpi.edu.tw/book/38624', c: 'images/books/38624.jpg', note: '' },
    { t: '如果生物課都這麼ㄎㄧㄤ！', a: '10秒鐘教室', url: 'https://ebook.nlpi.edu.tw/book/44254', c: 'images/books/44254.jpg', note: '' },
    { t: '妳離開之後', a: '', url: 'https://ebook.nlpi.edu.tw/book/45416', c: 'images/books/45416.jpg', note: '' },
    { t: '給媽媽的深夜日記', a: '薇拉．希蘭達妮', url: 'https://ebook.nlpi.edu.tw/book/45654', c: 'images/books/45654.jpg', note: '' },
    { t: '當過動媽遇到亞斯兒，有時還有亞斯爸', a: '卓惠珠（花媽）', url: 'https://ebook.nlpi.edu.tw/book/48726', c: 'images/books/48726.jpg', note: '' },
    { t: '又破又舊的麵包車', a: '', url: 'https://ebook.nlpi.edu.tw/book/50060', c: 'images/books/50060.jpg', note: '' },
    { t: '四維街一號', a: '楊双子', url: 'https://ebook.nlpi.edu.tw/book/54579', c: 'images/books/54579.jpg', note: '' },
    { t: '取材．執筆．推敲：《被討厭的勇氣》作者直授，最全面的寫作指南', a: '古賀史健', url: 'https://ebook.nlpi.edu.tw/book/50881', c: 'images/books/50881.jpg', note: '' },
    { t: '請把燈關了', a: '', url: 'https://ebook.nlpi.edu.tw/book/50207', c: 'images/books/50207.jpg', note: '' }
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
  allowedDomains: ['ebook.nlpi.edu.tw'],
  platformName: '國資圖電子書服務平台',

  // 線上版（GitHub Pages）的網址，結尾要有 /；填了之後觸控機的借書 QR code 會經過 go.html 統計
  siteUrl: 'https://nlpireader-ux.github.io/xmas/',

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
  // 開場信箱動畫：false＝不顯示，直接看到耶誕樹
  // 隨著分享＋回應累積，一位位來到耶誕樹旁的朋友；圖放 images/creature-N.png（透明背景），還沒給圖的會顯示「?」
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
  // 背景偶爾飛過流星或耶誕老人雪橇（平均間隔秒數、雪橇出現機率）；圖可換成 images/ 裡的其他圖
  skyShow: true, skyEvery: 9, santaChance: 0.25, santaImage: 'images/santa.svg',
  bgImage: 'images/bg-4.jpg',
  // 飄落的雪花圖有幾張：images/snow-1.png ~ snow-N.png
  snowImages: 8,
  decor: { baubles: false, garland: false, sparkles: true, snowflakes: true },

  // 拆禮物的特效：彩帶數量（0 = 不要彩帶）、彩帶圖片有幾種（images/confetti-1.png ~ confetti-N.png）
  effects: { confettiCount: 40, confettiImages: 5 },

  // 樹頂星星的位置：從耶誕樹圖片頂端往下算，佔樹高的百分比（預設 8，對準樹尖）
  starTop: 1,
  starLeft: 50,

  // 畫面上的文字
  text: {
    // 標題改用設計好的圖片（透明背景 PNG）；留空 '' 就改顯示下面的 title 文字
    titleImage: 'images/title-2.png',
    title: '耶誕快樂！',
    subtitle: '今年耶誕節，分享你的閱讀故事，一起來裝飾這棵耶誕樹！',
    // {gift} 和 {orn} 會換成小小的禮物圖和裝飾圖
    hint: '點禮物{gift}或吊飾{orn}，看看其他人留的閱讀故事。',
    counter: '份禮物等著被打開',
    another: '換一份看看',
    open: '拆開禮物',
    borrowWeb: '去借這本書',
    borrowKiosk: '用手機掃描，馬上借這本書',
    relay: '我想回應這個閱讀故事',
    // {thing} 會換成「禮物」或「吊飾」
    relayNote: '你的回應會讓這個{thing}有不同的變化喔！',
    relayKiosk: '掃描：我想回應這個閱讀故事',
    relayKioskSub: '留一句謝謝，再掛一個裝飾到樹上',
    backNote: '借閱頁會開在新分頁；借完書關掉那個分頁，就會回到這裡。',
    relaySoon: '回應表單即將開放',
    booklistLink: '沒想法？看看館員推薦的電子書',
    booklistShort: '推薦書單',   // 手機下方浮動按鈕上的短字
    giveWeb: '我想裝飾耶誕樹',
    giveKiosk: '用手機掃描：我想裝飾耶誕樹',
    giveNote: '送出後，耶誕工廠需要一些工作天包裝禮物、掛上裝飾。記得把這個頁面加入書籤，之後回來樹下找找你的禮物！',
    giveNoteKiosk: '送出後，耶誕工廠需要一些工作天包裝禮物、掛上裝飾，之後再回來樹下找找你的禮物！',
    giveSoon: '送禮表單即將開放',
    // 以下是回禮與裝飾相關文字；{ } 裡的字會自動換成數字或名稱，請保留
    gotThanks: '已有 {n} 位讀者回應',
    bubble: '送給{to}的你',
    thanksLine: '{from} 掛上這個{style}，回應了「送給{gto}的你」這個閱讀故事：',
    goGift: '去看看這份禮物',
    shiny: '閃亮版',
    secret: '隱藏版',
    community: '共 {p} 位讀者裝飾了耶誕樹',
    communitySecret: '・{s} 位讀者解鎖了隱藏版',
    mileNext: '再 {n} 次分享或回應，下一位朋友就會來到耶誕樹！',
    mileDone: '所有耶誕朋友都來到耶誕樹了！',
    mileHello: '{name} 來到耶誕樹了！',
    respTitle: '讀者的回應（{n}）',
    findMine: '找我的禮物和裝飾',
    findTitle: '輸入你填表單時用的 Email',
    findHint: '例如：name@gmail.com',
    findWait: '查詢中…',
    findFail: '現在查不到，請稍後再試一次。',
    findBadMail: '請輸入正確的 Email',
    findNone: '還沒有找到這個 Email 的禮物或回應；新的回覆要等耶誕工廠包裝好才會出現。',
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
    secretNames: ['向日葵倉鼠', '耶誕帽倉鼠', '松果倉鼠', '圍巾垂耳兔', '胡蘿蔔兔',
      '三花貓', '暹羅貓', '橘貓', '虎斑貓', '俄羅斯藍貓', '英國短毛貓', '子彈列車', '紅白特快車', '阿里山小火車', '捷運列車', '輕軌列車', '綠白區間車', '柴犬', '貴賓狗', '邊境牧羊犬', '柯基', '哈士奇', '黃金獵犬', '國資圖徽章']
  }
};
