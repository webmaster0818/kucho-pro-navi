/**
 * 馬力クラス別ページのデータ。
 * 値はすべて /guide/horsepower/ の既存表（kwToHp・hpGuide）に掲載済みのもので、
 * 出典はダイキン公式「1馬力≒2.8kW」およびP形＝冷房能力kW×10の型番規則（2026年7月4日確認）。
 * 適用面積（area）はダイキン公式「業務用エアコンの選び方」の表の一般事務所（算出基準冷房負荷105〜230W/㎡）の床面積
 * （2026年11月1日確認）。出典のない坪数は 2026-11-01 に削除した。
 * 1.5馬力（P40形）は 2026-11-01 追加。用途別の床面積も同じ article/28 の表（2026-11-01確認）。
 * daikinHp はダイキン公式の表で馬力の表記が当サイトの換算と異なるクラスのみ（P140形＝4馬力相当）。
 */
export type HpClass = {
  slug: string;
  hp: string;        // 表示用の馬力
  hpNum: number;
  model: string;     // P形の型番
  classKw: string;   // 機種クラスの冷房能力
  calcKw: string;    // 1馬力≒2.8kWで単純換算した値
  sameAsClass: boolean; // 単純換算と機種クラスが一致するか
  area: string;
  usage: string;
  daikinHp?: string; // ダイキン公式の表での馬力表記が異なる場合のみ
  title?: string;    // 検索結果で答えが伝わるよう個別に調整したタイトル（値は上の各項目と同じもののみ）
  answer?: string; // 冒頭の要点に足す1〜2文（検索された問いへの答え。値は上の各項目とその換算のみ）
  description?: string; // 既定の説明文が160字を超える場合のみ個別に指定（値は上の各項目と同じもののみ）
};

export const HP_CLASSES: HpClass[] = [
  { slug: "1-5-bariki", hp: "1.5馬力", hpNum: 1.5, model: "P40形", classKw: "4.0kW", calcKw: "4.2kW", sameAsClass: false,
    area: "一般事務所で17〜38㎡", usage: "小規模な事務所・店舗（ダイキン公式の表では一般商店22〜25㎡・理美容院14〜17㎡・飲食店11〜21㎡）",
    title: "業務用エアコン1.5馬力は4.0kW（P40形）｜一般事務所17〜38㎡・用途別の広さの目安",
    description: "業務用エアコンの1.5馬力は、機種クラスで4.0kW（P40形）です。1馬力≒2.8kWの単純換算では4.2kWです。適用面積は一般事務所で17〜38㎡で、一般商店・理美容院・飲食店の広さの目安と、必要馬力が上振れする条件もご説明します。" },
  { slug: "2-bariki", hp: "2馬力", hpNum: 2, model: "P50形", classKw: "5.0kW", calcKw: "5.6kW", sameAsClass: false,
    area: "一般事務所で22〜48㎡", usage: "個室オフィス・小型店舗・個人クリニックの診察室",
    title: "業務用エアコン2馬力は5.0kW（P50形）｜単純換算5.6kWとの違い・一般事務所22〜48㎡" },
  { slug: "2-5-bariki", hp: "2.5馬力", hpNum: 2.5, model: "P63形", classKw: "6.3kW", calcKw: "7.0kW", sameAsClass: false,
    area: "一般事務所で27〜60㎡", usage: "小規模会議室・小型飲食店・美容室" },
  { slug: "3-bariki", hp: "3馬力", hpNum: 3, model: "P80形", classKw: "8.0kW", calcKw: "8.4kW", sameAsClass: false,
    area: "一般事務所で35〜76㎡", usage: "標準的なオフィス・中型飲食店・ブティック",
    title: "業務用エアコン3馬力は何kW？8.0kW（P80形）｜広さは35〜76㎡・約22〜47畳が目安",
    description: "業務用エアコンの3馬力は、冷房能力8.0kW（P80形）です。1馬力≒2.8kWの単純換算では8.4kWです。広さの目安は一般事務所で35〜76㎡（約22〜47畳）で、消費電力との違いと、3馬力では足りなくなる条件もご説明します。",
    answer: "8.0kWのエアコンは3馬力です。広さの目安は一般事務所で35〜76㎡、1畳を1.62㎡とすると約22〜47畳です。" },
  { slug: "4-bariki", hp: "4馬力", hpNum: 4, model: "P112形", classKw: "11.2kW", calcKw: "11.2kW", sameAsClass: true,
    area: "一般事務所で49〜107㎡", usage: "大会議室・中規模レストラン・中型店舗" },
  { slug: "5-bariki", hp: "5馬力", hpNum: 5, model: "P140形", classKw: "14.0kW", calcKw: "14.0kW", sameAsClass: true, daikinHp: "4馬力相当",
    area: "一般事務所で61〜133㎡", usage: "フロア全体・大型飲食店・ジム",
    title: "業務用エアコン5馬力は何kW？14.0kW（P140形）｜型番140の見方と広さ61〜133㎡の目安",
    description: "業務用エアコンの5馬力は、冷房能力14.0kW（P140形）です。型番の「140」は14.0kWを表し、1馬力≒2.8kWで割ると5馬力です。広さの目安は一般事務所で61〜133㎡です。フロン排出抑制法の定期点検（7.5kW以上）との関係もご説明します。",
    answer: "型番に「140」とある業務用エアコンが、この5馬力のクラスです。広さの目安は一般事務所で61〜133㎡、坪では約18〜40坪です。" },
  { slug: "6-bariki", hp: "6馬力", hpNum: 6, model: "P160形", classKw: "16.0kW", calcKw: "16.8kW", sameAsClass: false,
    area: "一般事務所で70〜152㎡", usage: "大型フロア・工場の作業エリア・大型店舗" },
  { slug: "8-bariki", hp: "8馬力", hpNum: 8, model: "P224形", classKw: "22.4kW", calcKw: "22.4kW", sameAsClass: true,
    area: "一般事務所で97〜213㎡", usage: "工場・倉庫・大型商業施設の一区画" },
  { slug: "10-bariki", hp: "10馬力", hpNum: 10, model: "P280形", classKw: "28.0kW", calcKw: "28.0kW", sameAsClass: true,
    area: "一般事務所で122〜267㎡", usage: "大型工場・倉庫・ホール" },
];

export function getHpClass(slug: string) {
  return HP_CLASSES.find((h) => h.slug === slug);
}
export function neighbors(slug: string) {
  const i = HP_CLASSES.findIndex((h) => h.slug === slug);
  return { prev: i > 0 ? HP_CLASSES[i - 1] : null, next: i < HP_CLASSES.length - 1 ? HP_CLASSES[i + 1] : null };
}
