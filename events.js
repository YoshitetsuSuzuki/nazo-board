/* =========================================================
   謎解き公演ナビ — 掲載データ
   調査日: 2026-12-18（各団体の公式サイトより）
   ・start / end は "YYYY-MM-DD"。終了日未定（ロングラン）は end: null
   ・type: "公演" | "ルーム" | "周遊" | "大型" | "オンライン" | "持ち帰り"
   ・image: 公式ページの代表画像URL（なければ省略。読めない場合は自動で代替表示）
   ・area: 都道府県名（"東京" "大阪" など）または "オンライン"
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
    image: "https://www.scrapmagazine.com/wp-content/uploads/2026/07/66d015754f46bc0b1dfa5e5250444671-239x338.jpg",
  },
  {
    title: "暴走列車の危機からの脱出",
    org: "SCRAP", venue: "リアル脱出ゲーム吉祥寺店", area: ["東京"], type: "公演",
    start: "2026-12-17", end: null,
    note: "爆弾を積んで走る暴走列車を止める新作。今後全国で開催予定。",
    url: "https://realdgame.jp/event/runawaytrain",
    image: "https://realdgame.jp/article_objects/2026/10/15/08afaa00eef9_s.jpg.webp",
  },
  {
    title: "疾風の追走（ハイウェイ）からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス", area: ["東京"], type: "公演", collab: "名探偵コナン",
    start: "2026-10-27", end: "2026-12-20",
    note: "毎年恒例のコナンコラボ。まもなく終了。",
    url: "https://realdgame.jp/event/conan2026",
    image: "https://realdgame.jp/article_objects/2026/06/12/36adcc14690f_s.png.webp",
  },
  {
    title: "魔族潜む村からの脱出",
    org: "SCRAP", venue: "横浜店 / 名古屋店 / 大阪心斎橋店", area: ["神奈川", "愛知", "大阪"], type: "公演", collab: "葬送のフリーレン",
    start: null, end: null,
    note: "札幌・岡山での追加開催も決定（チケットは12/26 12:00発売）。",
    url: "https://realdgame.jp/event/frieren2",
    image: "https://realdgame.jp/article_objects/2026/08/06/175e27fe23af_s.png.webp",
  },
  {
    title: "混沌這い寄る教団からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス / 大阪心斎橋店", area: ["東京", "大阪"], type: "公演", collab: "クトゥルフ神話",
    start: null, end: null,
    note: "クトゥルフ神話の世界観で挑むホラー系公演。",
    url: "https://realdgame.jp/event/cthulhu2",
    image: "https://realdgame.jp/article_objects/2026/09/02/c56aaec46b2b_s.jpg.webp",
  },
  {
    title: "傀儡師（くぐつし）わらう人形館からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス", area: ["東京"], type: "ルーム",
    start: null, end: null,
    note: "初めての方にもおすすめの人気作。",
    url: "https://realdgame.jp/event/dollmansion",
    image: "https://realdgame.jp/article_objects/2026/09/25/597844b35785_s.png.webp",
  },
  {
    title: "きさらぎ駅からの脱出",
    org: "SCRAP", venue: "リアル脱出ゲーム渋谷店", area: ["東京"], type: "ルーム",
    start: null, end: null,
    note: "都市伝説「きさらぎ駅」がテーマ。デートにも人気。",
    url: "https://realdgame.jp/event/kisaragi",
    image: "https://realdgame.jp/article_objects/2026/06/11/e6ee98a0660a_s.png.webp",
  },
  {
    title: "からくりの罠潜む忍者屋敷からの脱出",
    org: "SCRAP", venue: "CROSSING 浅草店 / 名古屋店", area: ["東京", "愛知"], type: "ルーム",
    start: null, end: null,
    note: "からくり仕掛けの忍者屋敷が舞台。",
    url: "https://realdgame.jp/event/ninjayashiki",
    image: "https://realdgame.jp/article_objects/2026/07/31/5c3c8f231e65_s.png.webp",
  },
  {
    title: "止まらない豪華列車からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス", area: ["東京"], type: "ルーム",
    start: null, end: null,
    note: "ロングラン公演。",
    url: "https://realdgame.jp/event/9train",
    image: "https://realdgame.jp/article_objects/2024/04/01/6932b06a4336_s.jpg.webp",
  },
  {
    title: "埋もれゆく部屋からの脱出",
    org: "SCRAP", venue: "東京ミステリーサーカス", area: ["東京"], type: "ルーム",
    start: "2026-10-09", end: null,
    note: "1〜2名・約25分の短時間作。1部屋4,600円〜。",
    url: "https://realdgame.jp/event/umore",
    image: "https://realdgame.jp/article_objects/2026/09/11/14a7307d207e_s.png.webp",
  },
  {
    title: "謎にまみれたドン・キホーテからの脱出",
    org: "SCRAP", venue: "都内のドン・キホーテ店舗", area: ["東京"], type: "周遊",
    start: null, end: null,
    note: "お店を巡りながら解く周遊型。",
    url: "https://realdgame.jp/event/rohtoanddonkiescape",
    image: "https://realdgame.jp/article_objects/2026/12/11/b5651c68c839_s.png.webp",
  },
  {
    title: "渋谷謎解き街歩き",
    org: "SCRAP", venue: "リアル脱出ゲーム渋谷店ほか", area: ["東京"], type: "周遊",
    start: null, end: null,
    note: "渋谷の街を歩いて解くナゾトキ街歩きゲーム。",
    url: "https://realdgame.jp/event/shibuyanazo",
    image: "https://realdgame.jp/article_objects/2025/08/27/944efffbca22_s.png.webp",
  },
  {
    title: "AIによる世界支配からの脱出",
    org: "SCRAP", venue: "オンライン", area: ["オンライン"], type: "オンライン",
    start: null, end: null,
    note: "自宅で遊べるオンライン謎。",
    url: "https://realdgame.jp/event/summerwars",
    image: "https://realdgame.jp/article_objects/2024/04/03/158aff45e735_s.png.webp",
  },
  {
    title: "HOTELブルーローズの99の部屋",
    org: "SCRAP", venue: "オンライン", area: ["オンライン"], type: "オンライン",
    start: null, end: null,
    note: "自宅で遊べるオンライン謎。",
    url: "https://realdgame.jp/event/bluerose",
    image: "https://realdgame.jp/article_objects/2024/04/03/dadba25981a2_s.jpg.webp",
  },

  // ---------- 東京ミステリーサーカス ----------
  {
    title: "東京ミステリーサーカス 9th Anniversary",
    org: "東京ミステリーサーカス", venue: "東京ミステリーサーカス（新宿・歌舞伎町）", area: ["東京"], type: "大型",
    start: "2026-12-18", end: "2026-12-20",
    note: "9周年記念イベント。12/18夜はオールナイト営業（22:00〜翌5:30）。",
    url: "https://mysterycircus.jp/tokyo/",
    image: "https://mysterycircus.jp/tokyo/wp-content/uploads/2026/12/ab73cad82d228fd2fca5de1029528d8f-280x396.jpg",
  },
  {
    title: "アルティメットビンゴ〜終わらないビンゴパーティー〜",
    org: "SCRAP", venue: "東京ミステリーサーカス（新宿・歌舞伎町）", area: ["東京"], type: "公演",
    start: "2026-12-23", end: "2027-01-17",
    note: "年末年始の期間限定企画。",
    url: "https://www.scrapmagazine.com/s/ultimate-bingo/",
    image: "https://mysterycircus.jp/tokyo/wp-content/uploads/2026/11/660_934-280x396.png",
  },

  // ---------- よだかのレコード ----------
  {
    title: "絶対絶命のカケラからの脱出",
    org: "よだかのレコード", venue: "よだかのレコード 北新宿店舗", area: ["東京"], type: "公演", collab: "ひぐらしのなく頃に",
    start: "2026-12-12", end: "2026-12-20",
    note: "120分・1〜4人。ドラマチック謎解きゲーム。",
    url: "https://www.yodaka.info/event/higurashi4",
    image: "https://www.yodaka.info/fw/public/images/event/2611higurashi4/kv/pc.png",
  },
  {
    title: "止まらない列車オリレント急行からの脱出",
    org: "よだかのレコード", venue: "よだかのレコード 北新宿店舗", area: ["東京"], type: "公演",
    start: "2026-12-26", end: "2027-01-11",
    note: "120分・1〜4人。前売り券発売中。",
    url: "https://www.yodaka.info/event/orirent",
    image: "https://www.yodaka.info/fw/public/images/event/2612orirent/pc/parts/kv.png",
  },
  {
    title: "奇跡の魔女作りし猫箱からの脱出",
    org: "よだかのレコード", venue: "よだかのレコード 北新宿店舗", area: ["東京"], type: "公演", collab: "うみねこのなく頃に",
    start: "2026-10-24", end: "2027-01-27",
    note: "120分・1〜4人。",
    url: "https://www.yodaka.info/event/umineko2",
    image: "https://www.yodaka.info/fw/public/images/event/2610umineko2/pc/kv.png",
  },
  {
    title: "嘘つき（ライアー）潜む謎解きゲームからの脱出",
    org: "よだかのレコード", venue: "よだかのレコード 北新宿店舗", area: ["東京"], type: "公演", collab: "LIAR GAME",
    start: "2027-01-16", end: "2027-03-14",
    note: "120分。前売り券発売中。",
    url: "https://www.yodaka.info/event/liargame",
    image: "https://www.yodaka.info/fw/public/images/event/2701liargame/kv/pc.png",
  },
  {
    title: "MYSTERY in KANAZAWA 忘れられたタイムカプセル",
    org: "よだかのレコード", venue: "金沢（JTBとの旅行企画）", area: ["石川"], type: "周遊",
    start: "2026-10-01", end: "2027-03-31",
    note: "JRで行く金沢謎解きの旅。6時間〜2日。",
    url: "https://www.yodaka.info/",
    image: "https://www.yodaka.info/cms/wp-content/uploads/2026/11/S__53616649-920x1300.jpg",
  },
  {
    title: "夕日の丘商店街事件簿",
    org: "よだかのレコード", venue: "西武園ゆうえんち", area: ["埼玉"], type: "周遊",
    start: "2025-04-19", end: "2027-03-31",
    note: "60〜90分。遊園地を巡る周遊型。",
    url: "https://www.seibuen-amusement-park.jp/nazotoki/index.html",
    image: "https://www.yodaka.info/cms/wp-content/uploads/2025/07/SEY_25_ShinNAZO_banner__660-930.jpg",
  },

  // ---------- Tumbleweed ----------
  { title: "刷新", org: "Tumbleweed", venue: "ナゾベース下北沢", area: ["東京"], type: "公演", start: "2026-12-25", end: "2027-02-28", note: "10周年記念の新作。テーブルごとにチームで挑むホール型。", url: "https://tumbleweed.jp/event/sasshin/", image: "https://images.microcms-assets.io/assets/1035a640a8044fd09940f419a92280cc/144e9ae6fb0e413ca353ab281ef3d05b/yoko.jpg?fit=crop&w=1200&h=630&fm=jpg" },
  { title: "メリー・パニック・クリスマス！", org: "Tumbleweed", venue: "スイッチ下北沢", area: ["東京"], type: "公演", start: "2026-12-04", end: "2027-01-17", note: "毎年恒例のクリスマス公演。2人1組で挑む。", url: "https://tumbleweed.jp/event/xmas26/", image: "https://images.microcms-assets.io/assets/1035a640a8044fd09940f419a92280cc/8154617b1049456d8da2e36e3bea8a06/26Xmas_KVyoko.jpg?fit=crop&w=1200&h=630&fm=jpg" },
  { title: "謎まみれX", org: "Tumbleweed", venue: "ヒラメカ下北沢", area: ["東京"], type: "ルーム", start: "2026-09-04", end: "2027-04-04", note: "60分で何問解けるかを競うスコアアタック型シリーズ最新作。", url: "https://tumbleweed.jp/event/nazomamirex/", image: "https://images.microcms-assets.io/assets/1035a640a8044fd09940f419a92280cc/22a6feca937b4359beeda52ce849f6de/%E8%AC%8E%E3%81%BE%E3%81%BF%E3%82%8CX_KV_H.png?fit=crop&w=1200&h=630&fm=jpg" },
  { title: "トンデモマンションと奇想天外ルームツアー", org: "Tumbleweed", venue: "ヒラメカ下北沢", area: ["東京"], type: "ルーム", start: "2026-09-11", end: "2027-02-28", note: "仕掛けだらけの小部屋をチームで巡る共同制作作品。", url: "https://tumbleweed.jp/event/tondemo-mansion/", image: "https://images.microcms-assets.io/assets/1035a640a8044fd09940f419a92280cc/c0d73b79ff114d269ced2420a8b418a5/%E3%83%88%E3%83%B3%E3%83%87%E3%83%A2KV_%E6%A8%AA.jpg?fit=crop&w=1200&h=630&fm=jpg" },
  { title: "ゾンビプリズンからの生還", org: "Tumbleweed", venue: "スイッチ下北沢", area: ["東京"], type: "公演", start: "2027-02-19", end: "2027-05-16", note: "ゾンビシリーズ新作。チケットは12/20発売。", url: "https://tumbleweed.jp/event/zombie-prison/", image: "https://images.microcms-assets.io/assets/1035a640a8044fd09940f419a92280cc/f4e15083f1354136b1e6c184a8579578/%E3%82%BE%E3%83%B3%E3%83%93%E3%83%97%E3%83%AA%E3%82%BA%E3%83%B3_KV_1208_H.png?fit=crop&w=1200&h=630&fm=jpg" },

  // ---------- NAZO×NAZO劇団（ハレガケ） ----------
  { title: "君に会えない待ち合わせ", org: "NAZO×NAZO劇団", venue: "なんば〜天王寺・あべのエリア", area: ["大阪"], type: "周遊", start: "2026-12-14", end: "2027-03-31", note: "音声を聴きながら街を歩くサウンドウォーク型。1人から。", url: "https://nazoxnazo.com/event/machiawase/", image: "https://nazoxnazo.com/wp-content/uploads/2026/11/machiawase_KV-scaled.png" },
  { title: "謎の城 in 大阪城「豊臣秀吉と黄金の城」", org: "NAZO×NAZO劇団", venue: "大阪城", area: ["大阪"], type: "周遊", start: "2026-10-02", end: "2027-06-30", note: "大阪城を歩きながら秀吉ゆかりの謎を解く城めぐりシリーズ。", url: "https://nazoxnazo.com/event/osakajo_hideyoshi2/", image: "https://nazoxnazo.com/wp-content/uploads/2026/09/osakajo_hideyoshi2_KV-scaled.jpg" },
  { title: "黒魔女さんが通る!! リアル謎解きゲーム", org: "NAZO×NAZO劇団", venue: "東京ドームシティ ラクーア", area: ["東京"], type: "周遊", collab: "黒魔女さんが通る!!", start: "2026-08-01", end: "2027-01-31", note: "館内を約1時間巡る、初心者・子ども向けの周遊型。", url: "https://nazoxnazo.com/event/kuromajyosan/", image: "https://nazoxnazo.com/wp-content/uploads/2026/07/kuromajyosan_KV-scaled.png" },
  { title: "マスコットオールスター前夜祭ミッション！", org: "NAZO×NAZO劇団", venue: "名古屋駅周辺／栄・久屋大通／名城公園", area: ["愛知"], type: "周遊", collab: "B.LEAGUE ALL-STAR GAME 2027", start: "2026-12-02", end: "2027-01-17", note: "Bリーグのオールスター戦に合わせた名古屋の街歩き謎。", url: "https://nazoxnazo.com/event/b-league/", image: "https://nazoxnazo.com/wp-content/uploads/2026/11/B%E3%83%AA%E3%83%BC%E3%82%B004-scaled.jpg" },
  { title: "最初からクライマックス謎解き -comic-", org: "NAZO×NAZO劇団", venue: "自宅で遊べる謎解きキット", area: ["オンライン"], type: "持ち帰り", start: null, end: null, note: "漫画の絶体絶命シーンを描いた4本のシナリオを収録。", url: "https://nazoxnazo.com/event/climax_nazo3/", image: "https://nazoxnazo.com/wp-content/uploads/2026/10/climax_nazo3_KV-scaled.png" },

  // ---------- タカラッシュ ----------
  { title: "おもかげ郵便局 あなたが解く、想いのモノガタリ", org: "タカラッシュ", venue: "KITTE丸の内", area: ["東京"], type: "周遊", start: "2026-12-11", end: null, note: "東京駅直結の館内を巡り、手紙に込められた想いを解く物語型。", url: "https://huntersvillage.jp/promo/kittemarunouchi", image: "https://huntersvillage.jp/promo/kittemarunouchi/img/ogp.jpg" },
  { title: "ひとつだけ願いが叶うなら", org: "タカラッシュ", venue: "グランドニッコー東京 台場", area: ["東京"], type: "ルーム", start: "2026-12-01", end: "2027-05-31", note: "ホテルに泊まりながら楽しむ宿泊プラン付きの没入型謎解き。", url: "https://huntersvillage.jp/promo/grandnikko/" },
  { title: "メガマウっさんと謎解き大冒険", org: "タカラッシュ", venue: "東京臨海副都心（台場・青海・有明）", area: ["東京"], type: "周遊", start: "2026-10-10", end: "2026-12-27", note: "参加無料の宝探し。冊子がなくなり次第終了。", url: "https://huntersvillage.jp/quest/tokyorinkai2026" },
  { title: "魔法鉄道祭と53枚目のトランプ", org: "タカラッシュ", venue: "名古屋市内", area: ["愛知"], type: "周遊", start: "2026-11-06", end: "2027-05-16", note: "一日乗車券付きで電車に乗って巡る宝探し。", url: "https://huntersvillage.jp/quest/train-festival" },

  // ---------- AnotherVision ----------
  { title: "💡結論から言うね。👉これ、実は**２つとも遊べる**。", org: "AnotherVision", venue: "ビジョンセンター市ヶ谷", area: ["東京"], type: "公演", start: "2026-12-12", end: "2026-12-20", note: "東大発の謎解き制作集団によるホール公演。12/19・20のみ残り。", url: "https://escape.id/AnotherVision-org/e-ketsuron/", image: "https://static.escape.id/i/o/AnotherVision/E5CQLGQP97ccJZ27kYAFm9Irng6YlZRL.png" },

  // ---------- クロネコキューブ ----------
  { title: "落第忍者なぞとき街巡り", org: "クロネコキューブ", venue: "尼崎市内", area: ["兵庫"], type: "周遊", collab: "落第忍者乱太郎", start: "2026-12-03", end: "2027-06-30", note: "原作者の地元・尼崎を巡るコラボ謎解き。", url: "https://www.blackcats-cube.com/event/amagasaki-rantaro/", image: "https://image.jimcdn.com/app/cms/image/transf/dimension=1940x10000:format=png/path/s186e59215f7cc695/image/i116ad5aa3f928fda/version/1796697509/image.png" },
  { title: "光の勇者とシマディアの剣", org: "クロネコキューブ", venue: "志摩グリーンアドベンチャー", area: ["三重"], type: "周遊", start: "2026-04-24", end: null, note: "自然公園を巡って5つのオーブの謎を解く家族向け周遊型。", url: "https://www.blackcats-cube.com/event/shima-gad-nazo/", image: "https://image.jimcdn.com/app/cms/image/transf/none/path/s186e59215f7cc695/image/i419901cf082af34b/version/1777725853/image.png" },

  // ---------- Far&Near（ファーニャー） ----------
  { title: "役立たずのいる無人島からの脱出", org: "Far&Near（ファーニャー）", venue: "ファーニャー南新宿店（代々木）", area: ["東京"], type: "公演", start: "2026-10-09", end: "2026-12-27", note: "100〜120分・1〜4人のホール型。残席わずか。", url: "https://escape.id/farnear-org/e-Wk4mZp/", image: "https://static.escape.id/i/o/farnear/dR94Wq9DnQ4YqvZlyJM79yz3GHNGqQWW.png" },
  { title: "てまり唄殺人事件からの脱出｜見立て犯サイド", org: "Far&Near（ファーニャー）", venue: "ファーニャー南新宿店（代々木）", area: ["東京"], type: "公演", start: "2027-01-08", end: "2027-01-31", note: "犯人側の視点で挑む「ヴィランサイド」シリーズ。チケット発売中。", url: "https://escape.id/farnear-org/e-LYuF3R/", image: "https://static.escape.id/i/o/farnear/M6jCqUcjyt3Eqq5igGFrSD9JJbt15UEH.png" },

  // ---------- XEOXY（ゼオクシー） ----------
  { title: "TABOO 6", org: "XEOXY（ゼオクシー）", venue: "XEOXY 3F（西新宿）", area: ["東京"], type: "公演", start: "2026-12-11", end: "2026-12-20", note: "約120分・1〜6人のホール型。完売。", url: "https://escape.id/xeoxy-org/e-taboo6_1/", image: "https://static.escape.id/i/o/xeoxy/RI46v3zJpMRGbZDlCQ7IxvEcVCmnPMc8.png" },
  { title: "TABOO 7", org: "XEOXY（ゼオクシー）", venue: "XEOXY 3F（西新宿）", area: ["東京"], type: "公演", start: "2026-12-25", end: "2026-12-27", note: "約130分・1〜6人のホール型。3日間限定で完売。", url: "https://escape.id/xeoxy-org/e-taboo7_1/", image: "https://static.escape.id/i/o/xeoxy/gByQ1Nas3UYkAOHcnyRZdIB3BnEa6B9Y.png" },
  { title: "TABOO 8", org: "XEOXY（ゼオクシー）", venue: "XEOXY 3F（西新宿）", area: ["東京"], type: "公演", start: "2026-12-28", end: "2027-01-11", note: "TABOOシリーズ最新作。約120分・1〜6人のホール型。", url: "https://escape.id/xeoxy-org/e-taboo8_1/", image: "https://static.escape.id/i/o/xeoxy/8AvZYchV1iAmzBbpBpk4u00nMCQCWEj3.png" },
  { title: "RE:BOOT", org: "XEOXY（ゼオクシー）", venue: "XEOXY 2F（西新宿）", area: ["東京"], type: "ルーム", start: "2026-10-22", end: "2027-01-11", note: "1チーム貸切のルーム型。約90分・1〜6人。残席わずか。", url: "https://escape.id/xeoxy-org/e-re-boot/", image: "https://static.escape.id/i/o/xeoxy/HSONurkPi3Q0RGTRhiSfIM4nyhf0DTyD.png" },
  { title: "わいわい動物園からの脱出", org: "XEOXY（ゼオクシー）", venue: "XEOXY 3F（西新宿）", area: ["東京"], type: "公演", start: "2027-01-15", end: "2027-02-28", note: "約120分・1〜4人のホール型。チケット発売中。", url: "https://escape.id/xeoxy-org/e-zoo/", image: "https://static.escape.id/i/o/xeoxy/pSvjoRsU7dcLjAA3LdOcdmJXjlS0RBcw.png" },

  // ---------- SCRAP ナゾトキ街歩きゲーム（常設・終了日未定） ----------
  { title: "浅草謎解き街歩き", org: "SCRAP", venue: "浅草（CROSSING 浅草店）", area: ["東京"], type: "周遊", start: null, end: null, note: "浅草の街を歩いて解くナゾトキ街歩きゲーム。", url: "https://realdgame.jp/event/asaksuanazo", image: "https://realdgame.jp/article_objects/2024/03/01/5a92098ab6fe_s.jpg.webp" },
  { title: "池袋謎解き街歩き", org: "SCRAP", venue: "池袋（アニメイト池袋本店ほか）", area: ["東京"], type: "周遊", start: null, end: null, note: "池袋エリアを巡る街歩き謎。", url: "https://realdgame.jp/event/ikebukuronazo", image: "https://realdgame.jp/article_objects/2024/05/08/54c0fff0861b_s.png.webp" },
  { title: "新宿謎解き街歩き くまっキーとナゾトキバーゲン大作戦", org: "SCRAP", venue: "新宿（東京ミステリーサーカス発）", area: ["東京"], type: "周遊", start: null, end: null, note: "新宿の街でバーゲンをテーマに謎を解く街歩き。", url: "https://realdgame.jp/event/shinjukunazo", image: "https://realdgame.jp/article_objects/2025/07/23/d0c0fa9c7628_s.png.webp" },
  { title: "東京謎解きトラベル", org: "SCRAP", venue: "都内各所（東京ミステリーサーカス発）", area: ["東京"], type: "周遊", start: null, end: null, note: "電車で都内を巡る謎解き旅。開催期間延長が決定。", url: "https://realdgame.jp/event/toeinazo", image: "https://realdgame.jp/article_objects/2026/03/27/80e9c05c790a_s.png.webp" },
  { title: "吉祥寺謎解き街歩き", org: "SCRAP", venue: "吉祥寺（リアル脱出ゲーム吉祥寺店）", area: ["東京"], type: "周遊", start: null, end: null, note: "吉祥寺の街並みを歩いて解く街歩き謎。", url: "https://realdgame.jp/event/kichijoji_machiaruki", image: "https://realdgame.jp/article_objects/2024/04/05/90e17a72d70f_s.jpg.webp" },
  { title: "下北沢謎解き街歩き", org: "SCRAP", venue: "下北沢の街周辺", area: ["東京"], type: "周遊", start: null, end: null, note: "古着とカルチャーの街・下北沢を巡る謎。", url: "https://realdgame.jp/event/shimokita_machiaruki", image: "https://realdgame.jp/article_objects/2024/04/05/19e91eeedfdb_s.jpg.webp" },
  { title: "横浜謎解き街歩き", org: "SCRAP", venue: "横浜（リアル脱出ゲーム横浜店）", area: ["神奈川"], type: "周遊", start: null, end: null, note: "港町・横浜を歩いて巡る街歩き謎。", url: "https://realdgame.jp/event/yokohama_machiaruki", image: "https://realdgame.jp/article_objects/2024/04/04/879e0b21f65a_s.jpg.webp" },
  { title: "横浜謎解き街歩き（コラボ版）", org: "SCRAP", venue: "横浜（リアル脱出ゲーム横浜店）", area: ["神奈川"], type: "周遊", start: null, end: null, note: "人気作品とのコラボで楽しむ横浜の街歩き謎。", url: "https://realdgame.jp/event/kusuriyanohitorigoto", image: "https://realdgame.jp/article_objects/2024/10/17/42ecd9833c8f_s.jpg.webp" },
  { title: "小田原謎解き街歩き", org: "SCRAP", venue: "小田原（HaRuNe小田原 街かど案内所）", area: ["神奈川"], type: "周遊", start: null, end: null, note: "城下町・小田原を巡る街歩き謎。", url: "https://realdgame.jp/event/odawaranazo", image: "https://realdgame.jp/article_objects/2024/03/15/8443d7ca2166_s.png.webp" },
  { title: "なごや大須 謎解き食べ歩き", org: "SCRAP", venue: "名古屋・大須（リアル脱出ゲーム名古屋店）", area: ["愛知"], type: "周遊", start: null, end: null, note: "大須商店街で食べ歩きしながら謎を解く。", url: "https://realdgame.jp/event/nagoyaoosu_machiaruki", image: "https://realdgame.jp/article_objects/2026/01/11/347f47e2970d_s.png.webp" },
  { title: "京都謎解き街歩き", org: "SCRAP", venue: "京都市中京区周辺", area: ["京都"], type: "周遊", start: null, end: null, note: "京都の中心街を歩いて解く街歩き謎。", url: "https://realdgame.jp/event/kyotonazo", image: "https://realdgame.jp/article_objects/2025/02/20/2cefe4e68003_s.jpg.webp" },
  { title: "謎旅への招待状 in 甲府", org: "SCRAP", venue: "甲府（甲府市観光案内所ほか）", area: ["山梨"], type: "周遊", start: null, end: null, note: "甲府を旅しながら解く「謎旅」シリーズ。", url: "https://realdgame.jp/event/nazotabi-kofu", image: "https://realdgame.jp/article_objects/2026/02/27/3616dec35ccd_s.png.webp" },
  { title: "謎旅への招待状 in 岡山", org: "SCRAP", venue: "岡山（リアル脱出ゲーム岡山店）", area: ["岡山"], type: "周遊", start: null, end: null, note: "岡山を旅しながら解く「謎旅」シリーズ。", url: "https://realdgame.jp/event/nazotabi-okayama", image: "https://realdgame.jp/article_objects/2026/02/18/f322895694f7_s.jpg.webp" },
  { title: "福岡謎解き街歩き in 天神", org: "SCRAP", venue: "福岡・天神エリア", area: ["福岡"], type: "周遊", start: null, end: null, note: "天神エリアを巡る福岡版の街歩き謎。", url: "https://realdgame.jp/event/fukuokanazo", image: "https://realdgame.jp/article_objects/2026/03/03/ad4aee519bbf_s.png.webp" },

  // ---------- 周遊謎（街ハック！・ヰ空間・フラップゼロアルファほか）／Far&Near・XEOXY追加分 ----------
  {title: "再集電車（さいしゅうでんしゃ）", org: "ヰ空間（街ハック！）", venue: "JR山手線の駅と街", area: ["東京"], type: "周遊", start: "2026-10-09", end: "2027-03-31", note: "JR東日本とのコラボ。山手線の駅を渡り歩き、散らばった手がかりを集め直す没入型の鉄道周遊謎。", url: "https://i-ku-kan.com/saishu-densha", image: "https://storage.googleapis.com/production-os-assets/assets/855da162-ce89-4522-a819-7c812a80bb6b"},
  {title: "ウワサアリ", org: "ヰ空間（街ハック！）", venue: "東京駅周辺", area: ["東京"], type: "周遊", start: "2026-10-30", end: "2027-03-31", note: "出版社の新入社員として、東京駅周辺で社内のウワサを調べる没入型の体験。", url: "https://i-ku-kan.com/uwasa", image: "https://storage.googleapis.com/production-os-assets/assets/e179895f-2fbd-4d48-baa5-698a25620084"},
  {title: "過去干渉課", org: "ヰ空間（街ハック！）", venue: "東京ドームシティ", area: ["東京"], type: "周遊", start: "2026-10-02", end: "2027-01-17", note: "東京ドームシティを歩き回り、過去の後悔を書き換えていく周遊型の没入体験。", url: "https://i-ku-kan.com/kakokansyouka", image: "https://storage.googleapis.com/production-os-assets/assets/e6369042-7f0b-43e3-be18-25097a26f709"},
  {title: "導かれてしまいます", org: "ヰ空間（街ハック！）", venue: "秋葉原・神田万世橋周辺", area: ["東京"], type: "周遊", start: "2025-12-05", end: "2027-01-01", note: "万世橋周辺に重なる“もう一つの現実”を巡る、ヰ空間レーベル第2弾。", url: "https://i-ku-kan.com/michibikareru", image: "https://storage.googleapis.com/production-os-assets/assets/dd183295-919e-454a-aabc-a6409147ee0e"},
  {title: "ないしょのものいれ", org: "ヰ空間（街ハック！）", venue: "日本橋兜町", area: ["東京"], type: "周遊", start: "2026-04-17", end: "2027-04-18", note: "一つの巾着から始まる物語。兜町の街並みに隠された真相を追う。", url: "https://i-ku-kan.com/naisho", image: "https://storage.googleapis.com/production-os-assets/assets/a796c343-00a6-4a6f-829e-ecdd2f216b85"},
  {title: "姿を消した先輩を追え 〜神戸から始まる物語〜", org: "街ハック！", venue: "神戸の街", area: ["兵庫"], type: "周遊", start: "2026-09-18", end: "2027-05-31", note: "託された封筒を手がかりに、神戸で失踪した先輩の足取りを追う。", url: "https://machihack.com/jrwest-hitosagashi", image: "https://storage.googleapis.com/production-os-assets/assets/c589c232-ec9c-44b2-8a47-1a7e78a93dd6"},
  {title: "裏浅草謎ツアー", org: "街ハック！", venue: "浅草（浅草寺周辺の裏路地）", area: ["東京"], type: "周遊", start: "2026-10-30", end: "2028-12-31", note: "定番の観光ルートから外れた、裏浅草の路地や神社を巡る周遊謎。", url: "https://machihack.com/uraasakusa", image: "https://storage.googleapis.com/production-os-assets/assets/d45c8b5a-3f59-42a4-995c-3860db6d36e7"},
  {title: "新麒楼（SHINKIRO）", org: "街ハック！", venue: "日本橋＋持ち帰りキット", area: ["東京"], type: "周遊", start: "2026-01-30", end: "2028-03-31", note: "日本橋の周遊キットと持ち帰りキットを組み合わせて真相に迫る。", url: "https://machihack.com/shinkirou-4dJ9Effw4kh", image: "https://storage.googleapis.com/production-os-assets/assets/5f4d9557-37f6-4681-aa98-0399558a9ad5"},
  {title: "兜町謎解き街巡り2026", org: "街ハック！", venue: "日本橋兜町", area: ["東京"], type: "周遊", start: "2026-04-17", end: "2027-04-18", note: "兜町のお店を巡りながら冊子の仕掛けを解く、参加無料の周遊謎。", url: "https://machihack.com/kabutocho-machimeguri2026", image: "https://storage.googleapis.com/production-os-assets/assets/d1344bd5-4fb4-405f-986b-3f5d078c908d"},
  {title: "お嬢様はエスパー探偵 銀座編", org: "街ハック！", venue: "銀座", area: ["東京"], type: "周遊", start: "2026-02-28", end: "2027-06-30", note: "人気シリーズの最新作。銀座を歩いて事件を解決する。", url: "https://machihack.com/ojoginza", image: "https://storage.googleapis.com/production-os-assets/assets/83bfef2e-2f11-42e9-b1ae-607d314aecdf"},
  {title: "新宿御苑植物巡り", org: "街ハック！", venue: "新宿御苑", area: ["東京"], type: "周遊", start: "2026-03-13", end: "2029-06-30", note: "植物図鑑を手に新宿御苑を探検する、朝焼け編と夕焼け編の二部構成。", url: "https://machihack.com/shokubutsumeguri", image: "https://storage.googleapis.com/production-os-assets/assets/874e932d-6256-4fc8-9be9-455c352c66b8"},
  {title: "横浜マリンタワー 周遊謎解きミッション『Lookup Lookdown』", org: "街ハック！", venue: "横浜マリンタワー周辺", area: ["神奈川"], type: "周遊", start: "2023-08-11", end: "2027-01-01", note: "息子と父、二つの視点で進む家族の物語をマリンタワー周辺で体験。", url: "https://marinetower.machihack.com/", image: "https://storage.googleapis.com/production-os-assets/assets/e22e19c9-d952-4260-b2a6-f06157d3ee59"},
  {title: "京阪電車ナゾ巡り2026-2027 〜東海道五十七次編〜", org: "フラップゼロアルファ", venue: "京阪線沿線（淀屋橋〜三条ほか）", area: ["大阪","京都"], type: "周遊", start: "2026-10-01", end: "2027-06-30", note: "京阪電車とのコラボ。1日乗車券付きキットで東海道の宿場町をたどる。", url: "https://nazotoki-zepets.com/event/keihan-nazo2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/09/keihan-nazo2026_eyecatch-800x800.png"},
  {title: "京阪電車ナゾ巡り大津線編 ー六社寺に眠る謎ー", org: "フラップゼロアルファ", venue: "京阪大津線沿線", area: ["滋賀"], type: "周遊", start: "2026-06-27", end: "2027-03-31", note: "大津線沿いの六つの社寺を巡る、オリジナル1日乗車券付きの謎解き。", url: "https://nazotoki-zepets.com/event/keihan-otsu-nazo2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/06/keihan-otsu-nazo2026_eventtop-800x800.png"},
  {title: "ナゾときっぷ2026", org: "フラップゼロアルファ", venue: "阪急・阪神・北急沿線", area: ["大阪","兵庫","京都"], type: "周遊", start: "2026-03-14", end: "2027-01-31", note: "阪急・阪神・北急の3社コラボ。各沿線編は12/25まで、完結編は1月末まで。", url: "https://nazotoki-zepets.com/event/nazotokippu2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/02/nazotokippu2026_eventtop-800x800.png"},
  {title: "近鉄電車ナゾだらけの列車旅 -橿原線+α編-", org: "フラップゼロアルファ", venue: "近鉄橿原線ほか沿線", area: ["奈良"], type: "周遊", start: "2026-09-18", end: "2027-05-31", note: "近鉄とのコラボ。橿原線沿いを列車で移動しながら謎を解く旅。", url: "https://nazotoki-zepets.com/event/kintetsu-nazo-kashihara-2026-2027/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/09/kintetsu-nazo-kashihara-2026-2027_eventtop-800x800.png"},
  {title: "南海旅なぞTRAIN2026", org: "フラップゼロアルファ", venue: "南海電鉄沿線", area: ["大阪","和歌山"], type: "周遊", start: "2026-07-17", end: "2027-03-20", note: "南海電鉄とのコラボ。デジタル1日乗車券付きキットで沿線を巡る（売切次第終了）。", url: "https://nazotoki-zepets.com/event/nankai-nazo2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/07/nankai-nazo2026_event_top-800x800.png"},
  {title: "山陽電車 なぞときさんぽ旅", org: "フラップゼロアルファ", venue: "山陽電車沿線", area: ["兵庫"], type: "周遊", start: "2026-08-28", end: "2027-05-31", note: "山陽電車全線の1日乗車券で、沿線を散歩しながら謎を解く。", url: "https://nazotoki-zepets.com/event/sanyo-nazo2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/08/sanyo-nazo2026_eventtop-800x800.png"},
  {title: "なぞ乗せ電鉄", org: "フラップゼロアルファ", venue: "能勢電鉄沿線", area: ["兵庫","大阪"], type: "周遊", start: "2026-09-26", end: "2027-06-27", note: "能勢電鉄とのコラボ。デジタル乗車券付きキットで沿線を巡る。", url: "https://nazotoki-zepets.com/event/nazonosedentetsu-2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/09/nazonosedentetsu-2026_eventtop-800x800.png"},
  {title: "アマナゾ", org: "フラップゼロアルファ", venue: "阪神尼崎駅周辺", area: ["兵庫"], type: "周遊", start: "2026-09-18", end: "2027-03-31", note: "尼崎の街を歩いて回る、デジタル乗車券付きの周遊謎。", url: "https://nazotoki-zepets.com/event/amanazo-2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/09/amanazo-2026_eventtop-800x800.png"},
  {title: "今日も京都でなぞ旅日記", org: "フラップゼロアルファ", venue: "京都市内（地下鉄・市バス）", area: ["京都"], type: "周遊", start: "2026-09-11", end: "2027-05-31", note: "京都市交通局とのコラボ。地下鉄・バス1日券付きで伝統産業に触れながら巡る。", url: "https://nazotoki-zepets.com/event/nazo-tabi-nikki2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/08/nazo-tabi-nikki2026_eventtop-800x800.png"},
  {title: "大阪ナゾ周遊 -オンデマンドバス キタ・福島エリア編-", org: "フラップゼロアルファ", venue: "大阪キタ・福島エリア", area: ["大阪"], type: "周遊", start: "2026-07-08", end: "2027-01-11", note: "Osaka Metroとのコラボ。オンデマンドバスの乗車証付きで梅田・福島周辺を巡る。", url: "https://nazotoki-zepets.com/event/odb-nazo/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/06/odb-nazo_eventtop-800x800.png"},
  {title: "くま川鉄道 ナゾ解くままに", org: "フラップゼロアルファ", venue: "くま川鉄道沿線（人吉・球磨）", area: ["熊本"], type: "周遊", start: "2026-11-16", end: "2027-01-31", note: "1日乗車券付きキットで、くま川鉄道に乗って球磨の沿線を巡る。", url: "https://nazotoki-zepets.com/event/kumagawa_nazo2026/", image: "https://nazotoki-zepets.com/nazo/wp-content/uploads/2026/11/kumagawa_nazo2026_eventtop-800x800.png"},
  {title: "0番ホームの掲示板 ―異常調査にご協力ください―", org: "ESCAPE×東急電鉄", venue: "東急線沿線の3駅周辺", area: ["東京"], type: "周遊", collab: "0番ホームの掲示板", start: "2026-10-02", end: "2027-03-31", note: "小説が原作。東急線の駅周辺で起きる“異常”を調べて回る周遊謎。", url: "https://escape.id/platform0", image: "https://escape.id/platform0/images/ogp_pf0.jpg"},
  {title: "猫猫・壬氏 万葉への謎旅（冬の旅路）", org: "近畿日本鉄道", venue: "近鉄主要駅＋奈良県内スポット", area: ["奈良","大阪","京都","愛知"], type: "周遊", collab: "劇場版 薬屋のひとりごと", start: "2026-12-01", end: "2027-01-24", note: "奈良のスポットを巡りクイズに答えてデジタルスタンプを集める無料の謎旅ラリー。", url: "https://www.kintetsu.co.jp/senden/manyoheno_nazotabi/", image: "https://www.kintetsu.co.jp/senden/manyoheno_nazotabi/img/ogp.jpg"},
  {title: "リトルパラレルワールド第二弾", org: "NoEscape", venue: "野外民族博物館リトルワールド（犬山）", area: ["愛知"], type: "周遊", start: "2026-09-05", end: "2027-01-31", note: "世界の建物が並ぶ園内を歩き、景色の“違和感”から答えを探す周遊謎。", url: "https://noescape.co.jp/nazomemo/lp_world2/", image: "https://noescape.co.jp/nazomemo/wp-content/uploads/2026/08/lpw2_1_top.png"},
  {title: "三つの密室の作り方", org: "Far&Near（ファーニャー）", venue: "BOOTH通販（12/25までに発送）", area: ["オンライン"], type: "持ち帰り", start: null, end: null, note: "「ヴィランサイド」シリーズ初の持ち帰り謎。1人・180分〜。現在は在庫切れ（入荷通知あり）。", url: "https://far-near.booth.pm/items/9181641", image: "https://booth.pximg.net/c/620x620/b6f4e671-0c70-497a-89f9-ec931a3cdd19/i/9181641/45d00d87-c0a8-41d5-9817-f1d6bf143c61_base_resized.jpg"},
  {title: "リズーム 新感覚ひらめきリズムゲーム", org: "Far&Near（ファーニャー）", venue: "Webブラウザ", area: ["オンライン"], type: "オンライン", start: null, end: null, note: "全100問収録、Webでいつでも遊べるひらめきリズムゲーム。", url: "https://farnear.jp/game/2511_rhyzoom/"},
  {title: "ふじまるからの挑戦状", org: "XEOXY（ゼオクシー）", venue: "富士花鳥園（売店でキット販売）", area: ["静岡"], type: "周遊", start: null, end: null, note: "富士花鳥園の園内を巡る謎解き。キット500円・60〜120分・1人から。", url: "https://www.xeoxy.com/fujimaru", image: "https://static.wixstatic.com/media/6c22bb_d3800ef340fc4d83994953267924818d~mv2.png/v1/fill/w_837,h_392,al_c/6c22bb_d3800ef340fc4d83994953267924818d~mv2.png"},
  {title: "迷路の塔", org: "XEOXY（ゼオクシー）", venue: "XEOXY公式通販・店舗", area: ["オンライン"], type: "持ち帰り", start: "2026-11-13", end: null, note: "11月発売の新作持ち帰り謎。そびえ立つ迷路の塔を攻略する。3,000円。", url: "https://xeoxy.shop/items/6ab3c34025a74157ab508624", image: "https://imagedelivery.net/QondspN4HIUvB_R16-ddAQ/production/5e96c15955fa0371b7dba1da/32688b28-e025-41a2-b42f-d941c92930b4/fit=scale-down,w=1200"},
  {title: "COUNT", org: "XEOXY（ゼオクシー）", venue: "XEOXY公式通販・店舗", area: ["オンライン"], type: "持ち帰り", start: "2026-11-13", end: null, note: "11月発売の新作持ち帰り謎。2,500円。", url: "https://xeoxy.shop/items/6ab8139f97f4602e71363704", image: "https://imagedelivery.net/QondspN4HIUvB_R16-ddAQ/production/5e96c15955fa0371b7dba1da/b06e135a-141e-4c62-b927-48800dae05e7/fit=scale-down,w=1200"},
  {title: "→［２］→", org: "XEOXY（ゼオクシー）", venue: "XEOXY公式通販・店舗", area: ["オンライン"], type: "持ち帰り", start: "2026-11-13", end: null, note: "辿って飛んで解く、11月発売の新作持ち帰り謎。2,500円。", url: "https://xeoxy.shop/items/6acd418d760ca81904aa4797", image: "https://imagedelivery.net/QondspN4HIUvB_R16-ddAQ/production/5e96c15955fa0371b7dba1da/ea65d8e8-83a3-47a2-96e2-dbe65097ab34/fit=scale-down,w=1200"},
];
