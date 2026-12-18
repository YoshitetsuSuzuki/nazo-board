/* =========================================================
   謎解き公演ナビ — 掲載データ
   調査日: 2026-12-18（各団体の公式サイトより）
   ・start / end は "YYYY-MM-DD"。終了日未定（ロングラン）は end: null
   ・type: "公演" | "ルーム" | "周遊" | "大型" | "オンライン"
   ・area: "東京" | "神奈川" | "愛知" | "大阪" | "京都" | "埼玉" | "石川" | "オンライン"
   ・終了日を過ぎた公演は自動で非表示になります
   ========================================================= */
window.NAZO_UPDATED = "2026-12-18";

window.NAZO_EVENTS = [
  // ---------- SCRAP（リアル脱出ゲーム） ----------
  {
    title: "終わらないクリスマスからの脱出",
    org: "SCRAP", venue: "パシフィコ横浜", area: ["神奈川"], type: "大型",
    start: "2026-12-26", end: "2026-12-27",
    note: "最大4,000人が同時に挑む2026年最大規模の公演。2日間限定。",
    url: "https://www.scrapmagazine.com/event/christmas2026/",
  },
  {
    title: "暴走列車の危機からの脱出",
    org: "SCRAP", venue: "リアル脱出ゲーム吉祥寺店", area: ["東京"], type: "公演",
    start: "2026-12-17", end: null,
    note: "爆弾を積んで走る暴走列車を止める新作。今後全国で開催予定。",
    url: "https://realdgame.jp/event/runawaytrain",
  },
  {
    title: "疾風の追走（ハイウェイ）からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス", area: ["東京"], type: "公演", collab: "名探偵コナン",
    start: "2026-10-27", end: "2026-12-20",
    note: "毎年恒例のコナンコラボ。まもなく終了。",
    url: "https://realdgame.jp/event/conan2026",
  },
  {
    title: "魔族潜む村からの脱出",
    org: "SCRAP", venue: "横浜店 / 名古屋店 / 大阪心斎橋店", area: ["神奈川", "愛知", "大阪"], type: "公演", collab: "葬送のフリーレン",
    start: null, end: null,
    note: "札幌・岡山での追加開催も決定（チケットは12/26 12:00発売）。",
    url: "https://realdgame.jp/event/frieren2",
  },
  {
    title: "混沌這い寄る教団からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス / 大阪心斎橋店", area: ["東京", "大阪"], type: "公演", collab: "クトゥルフ神話",
    start: null, end: null,
    note: "クトゥルフ神話の世界観で挑むホラー系公演。",
    url: "https://realdgame.jp/event/cthulhu2",
  },
  {
    title: "傀儡師（くぐつし）わらう人形館からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス", area: ["東京"], type: "ルーム",
    start: null, end: null,
    note: "初めての方にもおすすめの人気作。",
    url: "https://realdgame.jp/event/dollmansion",
  },
  {
    title: "きさらぎ駅からの脱出",
    org: "SCRAP", venue: "リアル脱出ゲーム渋谷店", area: ["東京"], type: "ルーム",
    start: null, end: null,
    note: "都市伝説「きさらぎ駅」がテーマ。デートにも人気。",
    url: "https://realdgame.jp/event/kisaragi",
  },
  {
    title: "からくりの罠潜む忍者屋敷からの脱出",
    org: "SCRAP", venue: "CROSSING 浅草店 / 名古屋店", area: ["東京", "愛知"], type: "ルーム",
    start: null, end: null,
    note: "からくり仕掛けの忍者屋敷が舞台。",
    url: "https://realdgame.jp/event/ninjayashiki",
  },
  {
    title: "止まらない豪華列車からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス", area: ["東京"], type: "ルーム",
    start: null, end: null,
    note: "ロングラン公演。",
    url: "https://realdgame.jp/event/9train",
  },
  {
    title: "埋もれゆく部屋からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス", area: ["東京"], type: "ルーム",
    start: "2026-10-09", end: null,
    note: "1〜2名・約25分の短時間作。1部屋4,600円〜。",
    url: "https://realdgame.jp/event/umore",
  },
  {
    title: "謎にまみれたドン・キホーテからの脱出",
    org: "SCRAP", venue: "都内のドン・キホーテ店舗", area: ["東京"], type: "周遊",
    start: null, end: null,
    note: "お店を巡りながら解く周遊型。",
    url: "https://realdgame.jp/event/rohtoanddonkiescape",
  },
  {
    title: "渋谷謎解き街歩き",
    org: "SCRAP", venue: "リアル脱出ゲーム渋谷店ほか", area: ["東京"], type: "周遊",
    start: null, end: null,
    note: "渋谷の街を歩いて解くナゾトキ街歩きゲーム。",
    url: "https://realdgame.jp/event/shibuyanazo",
  },
  {
    title: "AIによる世界支配からの脱出",
    org: "SCRAP", venue: "オンライン", area: ["オンライン"], type: "オンライン",
    start: null, end: null,
    note: "自宅で遊べるオンライン謎。",
    url: "https://realdgame.jp/event/summerwars",
  },
  {
    title: "HOTELブルーローズの99の部屋",
    org: "SCRAP", venue: "オンライン", area: ["オンライン"], type: "オンライン",
    start: null, end: null,
    note: "自宅で遊べるオンライン謎。",
    url: "https://realdgame.jp/event/bluerose",
  },

  // ---------- 東京ミステリーサーカス ----------
  {
    title: "東京ミステリーサーカス 9th Anniversary",
    org: "東京ミステリーサーカス", venue: "東京ミステリーサーカス（新宿・歌舞伎町）", area: ["東京"], type: "大型",
    start: "2026-12-18", end: "2026-12-20",
    note: "9周年記念イベント。12/18夜はオールナイト営業（22:00〜翌5:30）。",
    url: "https://mysterycircus.jp/tokyo/",
  },
  {
    title: "アルティメットビンゴ〜終わらないビンゴパーティー〜",
    org: "東京ミステリーサーカス", venue: "東京ミステリーサーカス（新宿・歌舞伎町）", area: ["東京"], type: "公演",
    start: "2026-12-23", end: "2027-01-17",
    note: "年末年始の期間限定企画。",
    url: "https://mysterycircus.jp/tokyo/events",
  },

  // ---------- よだかのレコード ----------
  {
    title: "絶対絶命のカケラからの脱出",
    org: "よだかのレコード", venue: "よだかのレコード（新宿）", area: ["東京"], type: "公演", collab: "ひぐらしのなく頃に",
    start: "2026-12-12", end: "2026-12-20",
    note: "120分・1〜4人。ドラマチック謎解きゲーム。",
    url: "https://www.yodaka.info/",
  },
  {
    title: "止まらない列車オリレント急行からの脱出",
    org: "よだかのレコード", venue: "よだかのレコード（新宿）", area: ["東京"], type: "公演",
    start: "2026-12-26", end: "2027-01-11",
    note: "120分・1〜4人。前売り券発売中。",
    url: "https://www.yodaka.info/",
  },
  {
    title: "奇跡の魔女作りし猫箱からの脱出",
    org: "よだかのレコード", venue: "よだかのレコード（新宿）", area: ["東京"], type: "公演", collab: "うみねこのなく頃に",
    start: "2026-10-24", end: "2027-01-27",
    note: "120分・1〜4人。",
    url: "https://www.yodaka.info/",
  },
  {
    title: "嘘つき（ライアー）潜む謎解きゲームからの脱出",
    org: "よだかのレコード", venue: "よだかのレコード（新宿）", area: ["東京"], type: "公演", collab: "LIAR GAME",
    start: "2027-01-16", end: "2027-03-14",
    note: "120分。前売り券発売中。",
    url: "https://www.yodaka.info/",
  },
  {
    title: "MYSTERY in KANAZAWA 忘れられたタイムカプセル",
    org: "よだかのレコード", venue: "金沢（JTBとの旅行企画）", area: ["石川"], type: "周遊",
    start: "2026-10-01", end: "2027-03-31",
    note: "JRで行く金沢謎解きの旅。6時間〜2日。",
    url: "https://www.yodaka.info/",
  },
  {
    title: "夕日の丘商店街事件簿",
    org: "よだかのレコード", venue: "西武園ゆうえんち", area: ["埼玉"], type: "周遊",
    start: "2025-04-19", end: "2027-03-31",
    note: "60〜90分。遊園地を巡る周遊型。",
    url: "https://www.yodaka.info/",
  },
];
