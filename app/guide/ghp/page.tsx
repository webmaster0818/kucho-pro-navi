import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-30";
const SRC_LABEL = "国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/ghp/" },
  title: "GHP（ガスヒートポンプエアコン）とは｜EHPとの違い・室外機の仕組み・点検・停電時の運転",
  description: "GHPは、室外機の圧縮機をガスエンジンで動かすガスヒートポンプエアコンです。電気モーターで動かすEHPとの違いを、電力使用量・初期費用・停電時の運転などで比べ、室外機の構成と点検の時期を国土交通省・文部科学省・メーカーの公式資料で整理しました。",
};

const faqs = [
  {
    "q": "GHP と EHP はどちらが安いですか？",
    "a": "建物の条件によって変わります。文部科学省の資料では、機器費・工事費は EHP のほうが抑えられますが、受電設備の改修が必要な場合が多いとされています。運転費はガスと電気の契約、運転時間で変わり、GHP には定期点検の費用も加わります。両方式で、受変電設備の工事と保守契約を含めた見積もりを取ると比較できます。"
  },
  {
    "q": "GHP の定期点検は何年ごとですか？",
    "a": "ダイキンの保守契約では、エグゼアⅢは設置後6年と12年、または積算運転時間10,000時間と20,000時間の早いほうで行います。小型シリーズ・エグゼアⅡ・ハイパワープラス・冷暖フリーは、設置後5年と10年、または同じ運転時間の早いほうです。"
  },
  {
    "q": "GHP は停電しても使えますか？",
    "a": "文部科学省の資料は、停電時に対応した自立運転機能を持つ機器もあるとしています。停電時に使えるのは、「GHPハイパワープラス」のように自立運転機能を備えた機種です。接続できる室内機の台数や使える電力には上限があります。"
  },
  {
    "q": "LPガスでも GHP は使えますか？",
    "a": "使える機種があります。ダイキンのエグゼアⅣは都市ガス13A・12Aのほか、い号プロパンに対応し、プロパンの場合は現地で設定の切り換えを行います。文部科学省の資料は、LPガスを活用した場合は比較的災害に強いとしています。"
  }
];

const sources = [
  {
    "label": "ダイキン工業「GHPとは？」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/ghp/ghp"
  },
  {
    "label": "ダイキン工業「GHPエグゼアⅣ」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/ghp/xair4"
  },
  {
    "label": "ダイキン工業「GHP 小型シリーズ」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/ghp/small"
  },
  {
    "label": "ダイキン工業「GHPハイパワープラス」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/ghp/highpower_plus"
  },
  {
    "label": "ダイキン工業「GHP保守契約について」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/ghp/hosyu"
  },
  {
    "label": "ダイキン工業「ハイブリッド空調システム スマートマルチ」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/ghp/smartmulti"
  },
  {
    "label": "パナソニック「電源自立型空調GHP ハイパワープラス」※2026年12月13日確認",
    "url": "https://panasonic.co.jp/hvac-cc/biz/products/ghp/hipower-plus"
  },
  {
    "label": "パナソニック「一体型ハイブリッド空調 スマートマルチ」※2026年12月13日確認",
    "url": "https://panasonic.co.jp/hvac-cc/biz/products/ghp/smart-multi-combine"
  },
  {
    "label": "文部科学省「学校体育館への空調整備の早期実施に向けて」（PDF）※2026年12月13日確認",
    "url": "https://www.mext.go.jp/content/20260925-mxt_sisetujo-000010164_1.pdf"
  },
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
  { label: "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001888832.pdf" },
  { label: "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001707660.pdf" },
];

export default function GhpPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "GHP（ガスヒートポンプエアコン）" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">GHP（ガスヒートポンプエアコン）とは｜EHPとの違い</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">GHP（ガスヒートポンプエアコン）は、室外機の圧縮機をガスエンジンで動かす業務用エアコンです。電気モーターで動かすものは EHP（電気ヒートポンプ）と呼びます。冷媒を循環させて冷暖房する仕組みは同じで、違いは圧縮機の動力です（ダイキン工業）。</p>
          <p className="text-gray-800 leading-relaxed mt-3">GHP は電力の使用量が少なく、パナソニックとダイキンは EHP の約1/10としています。一方で、ガスエンジンの定期的な点検と部品交換が必要です。文部科学省の体育館向け資料は、機器費や工事費は GHP のほうが高くなる一方、受変電設備の改修は不要と整理しています。</p>
        </div>

        <DataTable
          caption="GHP と EHP の違い"
          head={["比較項目", "GHP（ガス）", "EHP（電気）"]}
          rows={[
  [
    "圧縮機の動力",
    "ガスエンジン（都市ガス・LPガス）",
    "電気モーター"
  ],
  [
    "電力使用量",
    "EHP の約1/10（機種により異なる）",
    "GHP より多い"
  ],
  [
    "初期費用",
    "機器費・工事費が高く、比較的高い",
    "機器費・工事費が抑えられ、比較的安い"
  ],
  [
    "受変電設備",
    "改修が不要",
    "改修が必要な場合が多い"
  ],
  [
    "停電時の運転",
    "自立運転機能を持つ機器もある",
    "別途、発電機が必要"
  ],
  [
    "暖房",
    "エンジンの排熱を使うため立ち上がりが速く、除霜運転が極めて少ない",
    "—"
  ],
  [
    "能力の選択肢",
    "ダイキンの例：単独設置8〜30馬力、連結で60馬力まで",
    "能力に応じた室外機の種類が豊富"
  ]
]}
          note="電力使用量はパナソニック・ダイキン工業のスマートマルチのページ、初期費用・受変電設備・停電時・EHP の能力は文部科学省「学校体育館への空調整備の早期実施に向けて」の参考②、暖房と動力はダイキン工業「GHPとは？」による。「—」は、確認した資料に対応する記載がないことを示します。2026年12月13日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">初期費用の説明が資料によって異なる点</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダイキン工業は GHP の利点に、受変電設備が不要なことによる設備費の低減を挙げています。文部科学省の資料は、機器費や工事費が高くなるため初期費用は比較的高いとしています。前者は受変電設備を含めた設備費、後者は空調の機器費と工事費に着目した説明と考えられます。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">そのため、電気の容量に余裕があるか、EHP にすると受変電設備の改修が必要になるかが、方式を選ぶときの分かれ目になります。見積もりは、空調の工事費と受変電設備の工事費を分けて両方式で取ると比較できます。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">電気で動く機種の電気代の目安は<Link href="/guide/electricity-cost/" className="text-[#1E40AF] underline">業務用エアコンの電気代</Link>に掲載しています。</p>
        </section>

        <DataTable
          caption="GHPの室外機にある主な機器"
          head={["機器", "標準仕様書の内容", "電気式の室外機"]}
          rows={[
            ["原動機（ガスエンジン）", "都市ガス又は液化石油ガスを燃料とする水冷4サイクル式の内燃機関。防振装置を備える", "構成になし"],
            ["冷却水と排熱の機器", "原動機冷却水ポンプ、排熱回収用熱交換器（製造者の標準仕様）", "構成になし"],
            ["排気装置", "排ガスと凝縮水を分離し、凝縮水を中和・排水できる構造", "規定なし"],
            ["ガスの遮断", "自動閉止弁を直列に2個設け、原動機の停止時に供給ガスを遮断", "規定なし"],
            ["圧縮機", "ロータリー圧縮機又はスクロール圧縮機（開放形）", "構成にあり"],
            ["そのほかの機器", "冷暖房切換弁（電動式又はガス圧式）、熱交換器、送風機、制御盤", "構成にあり"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.7.7「ガスエンジンヒートポンプ式空気調和機」の屋外機の構成を、1.7.5「パッケージ形空気調和機」の屋外機の構成と当サイトが比べました。1.7.7は冷房能力28kWを超える機器が対象です。図面ではGHPの記号で表します（国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」）。2026年12月30日確認。"
        />

        <DataTable
          caption="文部科学省が示す体育館空調の補助の目安（公立学校）"
          head={["項目", "EHP", "GHP"]}
          rows={[
  [
    "補助単価",
    "6.1万円/㎡程度",
    "8.6万円/㎡程度"
  ],
  [
    "国庫補助の上限額",
    "1.1億円",
    "1.4億円"
  ],
  [
    "算定割合",
    "1/2",
    "1/2"
  ]
]}
          note="学校体育館への空調新設を対象とした国の補助の数値で、店舗や事務所の工事費の相場ではありません。断熱性の確保にかかる費用は、補助単価とは別に補助の対象です。文部科学省「学校体育館への空調整備の早期実施に向けて」による。2026年12月13日確認。"
        />

        <DataTable
          caption="GHPの点検の時期（国の庁舎の例）"
          head={["点検", "時期", "主な内容"]}
          rows={[
            ["冷房の開始前", "年1回", "基礎・固定部、ガス漏れ、送風機、保安装置、絶縁抵抗、運転電流"],
            ["冷房・暖房の期間中", "毎月1回。室外機は3か月に1回", "外観、油のにじみ、熱交換器の汚れ・損傷、室内機のフィルター"],
            ["簡易点検（フロン）", "3か月以内ごと", "目視による外観の確認など。対象と頻度はフロン排出抑制法のガイドに掲載"],
            ["定期点検（フロン）", "フロン排出抑制法の対象になる機器", "工事や保守の仕様書で定める"],
            ["原動機の精密点検", "別に定める", "工事や保守の仕様書で定める"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」の4.3.7と表4.3.6を当サイトが要約しました。定格冷房標準能力85kW以下のGHPが対象の基準です。2026年12月30日確認。"
        />

        <DataTable
          caption="ダイキンの GHP の定期点検と保守契約"
          head={["項目", "内容"]}
          rows={[
  [
    "点検の時期（エグゼアⅢ）",
    "設置後6年・12年、または積算運転時間10,000時間・20,000時間の早いほう"
  ],
  [
    "点検の時期（小型・ハイパワープラスなど）",
    "設置後5年・10年、または積算運転時間10,000時間・20,000時間の早いほう"
  ],
  [
    "交換するもの",
    "オイルフィルター、点火プラグ、ドレンオイルフィルター"
  ],
  [
    "補充するもの",
    "エンジンオイル、ドレンフィルター充填石、冷却水強化材、冷却水"
  ],
  [
    "修理費の無償期間",
    "設置後最長13年間、または運転時間30,000時間の早いほう（保守契約の場合）"
  ],
  [
    "契約の対象外",
    "年間の運転時間が4,000時間を超えるシステム（別途見積もり）"
  ]
]}
          note="ダイキン工業「GHP保守契約について」による。機種により点検項目は異なり、消耗品の交換・フィルター清掃・機器の洗浄費は契約に含まれません。2026年12月13日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">停電に備える機種と、ガス・電気を併用する機種</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>停電対応：パナソニックの「GHPハイパワープラス」は、停電時に発電した電力で空調と照明などを使える機種です。室外機1台の発電出力は、空調を使う場合で最大2.0kVA、空調を使わない場合で最大3.0kVAです（空調を使う場合は、5馬力の4方向天井カセット形を4台接続したときの算出値）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダイキンも停電時に自立発電する「GHPハイパワープラス」（20馬力）を用意しています。自立負荷として接続できる室内ユニットは最大10台です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ガスと電気の併用：「スマートマルチ」は、GHP と EHP の室外機を組み合わせ、電気とガスの使用状況や料金に応じて運転の比率を変えるシステムです。遠隔サーバーからの最適制御には、都市ガス3社（東京ガス・大阪ガス・東邦ガス）が提供するサービスの契約が必要です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>すべての GHP が停電時に動くわけではありません。停電への備えが目的の場合は、自立運転機能の有無を機種ごとに確認します。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">GHP も業務用エアコンとしてフロン排出抑制法の点検が必要です。詳しくは<Link href="/guide/fron-law/" className="text-[#1E40AF] underline">フロン排出抑制法と業務用エアコン</Link>をご覧ください。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">GHP を検討するときに確認すること</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>建物で使えるガスの種類（ダイキンの機種は都市ガス13A・12Aと、い号プロパンに対応）</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>受変電設備の空き容量と、EHP を選んだ場合の改修の要否</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>定期点検の費用と、保守契約の範囲・期間</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>年間の運転時間（長時間の運転では保守契約の対象外になる場合がある）</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>消防への届出の要否（ダイキンは、定格ガス消費量が70kWを超える場合に「火を使用する設備等の設置届出」が必要と案内）</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">学校の体育館に設置する場合の基準と補助は<Link href="/industry/school/" className="text-[#1E40AF] underline">学校用の業務用エアコン</Link>、複数の部屋を個別に空調する方式は<Link href="/guide/building-multi/" className="text-[#1E40AF] underline">ビル用マルチエアコンとは</Link>、ガスの熱で冷水をつくるセントラル空調の熱源は<Link href="/guide/absorption-chiller/" className="text-[#1E40AF] underline">吸収式冷凍機とは</Link>でご説明しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
