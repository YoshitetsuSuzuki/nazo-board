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
  { title: "RE:BOOT", org: "XEOXY（ゼオクシー）", venue: "XEOXY 2F（西新宿）", area: ["東京"], type: "ルーム", start: "2026-11-18", end: "2027-01-11", note: "1チーム貸切のルーム型。約90分・1〜6人。残席わずか。", url: "https://escape.id/xeoxy-org/e-re-boot/", image: "https://static.escape.id/i/o/xeoxy/HSONurkPi3Q0RGTRhiSfIM4nyhf0DTyD.png" },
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
];
