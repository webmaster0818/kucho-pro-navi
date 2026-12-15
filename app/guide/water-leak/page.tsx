import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-13";
const SRC_LABEL = "ダイキン工業・三菱電機・厚生労働省の公式ページ・取扱説明書";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/water-leak/" },
  title: "業務用エアコンの水漏れ｜5つの原因・応急処置・業者に伝えること",
  description: "業務用エアコンの水漏れは、原因の大半がドレンホースの詰まりです（ダイキン公式）。電源を切ってからの応急処置、メーカーが挙げる5つの原因、故障ではない室外機の水、A3などのエラーコード、点検の周期を、ダイキン・三菱電機・厚生労働省の公式資料（2026年12月13日確認）で整理しました。",
};

const faqs = [
  {
    "q": "水漏れしたまま使い続けてもよいですか？",
    "a": "使い続けず、電源を切って点検を依頼してください。ダイキン工業は、水が電気系統に及ぶとショートや漏電の危険があり、火災事故のリスクにつながるおそれもあるとしています。建材が湿った状態が続くと、カビが発生しやすくなる点も挙げています。"
  },
  {
    "q": "ドレンホースの詰まりは自分で直せますか？",
    "a": "ダイキン工業は、無理な修理は避けて専門業者に依頼するよう案内しています。利用者ができる予防は、フィルターの定期的な掃除と、極端に低い設定温度を避けることです。"
  },
  {
    "q": "冷房のときだけ水が落ちるのはなぜですか？",
    "a": "冷房では空気中の水分が室内機の内部で結露し、その水を排水しているためです。排水が追いつかない場合のほか、湿度の高い部屋で低い設定温度の運転を続けたときに、吹出口の結露が水滴となって落ちることもあります。"
  },
  {
    "q": "水漏れの修理費用はいくらですか？",
    "a": "費用は原因と機種、作業場所の高さなどで変わるため、当サイトでは金額を掲載していません。三菱電機の取扱説明書では、修理料金は技術料・部品代・出張料などで構成されるとしています。見積もりの際に内訳をご確認ください。"
  }
];

const sources = [
  {
    "label": "ダイキン工業「業務用エアコンの水漏れ原因とは？応急処置から予防法まで解説」",
    "url": "https://www.ac.daikin.co.jp/customercenter/useful/article/55"
  },
  {
    "label": "ダイキン工業 エラーコード検索",
    "url": "https://www.daikincc.com/errorcode/index.php"
  },
  {
    "label": "三菱電機 パッケージエアコン 室内ユニット取扱説明書（PL-ZRP・EA3形ほか・PDF）",
    "url": "https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/PAC_IB/rg79f008h02.pdf"
  },
  {
    "label": "厚生労働省「建築物環境衛生管理基準について」",
    "url": "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/"
  }
];

export default function WaterLeakPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "業務用エアコンの水漏れ" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">業務用エアコンの水漏れ｜原因・応急処置と点検の周期</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">業務用エアコンの室内機から水が漏れているときは、運転を止めて電源を切り、漏れている箇所の下にバケツやタオルを置いて、販売店か修理業者に点検を依頼します。三菱電機の取扱説明書も、室内ユニットから水が漏れる場合は使用を中止し、電源を切って販売店に点検・修理を相談するよう求めています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">原因の大半は、結露水を外へ流すドレンホースの詰まりです（ダイキン工業）。ほかに、ドレンポンプの故障やドレンパンの破損、室内機の傾き、吹出口の結露、冷媒配管の断熱不足があります。一方、室外機から出る水は故障ではない場合があります。</p>
        </div>

        <DataTable
          caption="室内機の水漏れの原因（ダイキンが挙げる5つ）"
          head={["原因", "起こること", "対応の目安"]}
          rows={[
  [
    "ドレンホースの詰まり",
    "ホース内にゴミやホコリがたまって排水できず、水受け皿（ドレンパン）からあふれる",
    "専門業者による点検・清掃"
  ],
  [
    "内部の部品の故障",
    "経年劣化によるドレンポンプの機能不全や、ドレンパンの破損で排水できない",
    "修理（部品の交換）"
  ],
  [
    "室内機の傾き",
    "傾きのためドレンパンが水を受け止めきれない",
    "据付状態の点検"
  ],
  [
    "吹出口の結露",
    "湿度の高い部屋で低い設定温度の冷房を続けると、吹出口についた水滴が落ちる",
    "設定温度の見直し"
  ],
  [
    "冷媒配管の断熱不足",
    "断熱材がつぶれている、または薄いと、配管の表面が結露する。高温多湿の夏に起こりやすい",
    "断熱材の点検・補修"
  ]
]}
          note="「原因」「起こること」はダイキン工業「業務用エアコンの水漏れ原因とは？」の記載を要約したものです。「対応の目安」は、同ページの予防策をもとに当サイトが整理しました。2026年12月13日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">水漏れに気づいたときの手順</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>エアコンの電源を切ります。漏電や感電を防ぐため、可能であればブレーカーも切ります（ダイキン工業）。なお、三菱電機の取扱説明書は、通常の停止では運転停止後5分以上待ってから電源を切るよう求めています。すぐに切ると、水漏れや故障の原因になることがあるためです。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>漏れている箇所の真下にバケツなどの容器を置き、床や家具をタオルやシートで保護します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>販売店または修理業者に連絡します。品名・形名・お買上げ日・故障の状況と、リモコンに表示されたエラーコードを伝えます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>漏れている様子を写真や動画で残し、日時・場所・被害の範囲を記録します。保険の請求や再発防止の確認に使えます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>分解や内部の清掃は行わず、専門業者に任せます。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">依頼先の選び方と修理料金の内訳は、<Link href="/guide/repair/" className="text-[#1E40AF] underline">業務用エアコンの修理業者はどこに頼む？</Link>でご説明しています。</p>
        </section>

        <DataTable
          caption="水が出ていても故障ではない場合と、点検が必要な場合"
          head={["水が出る場所・表示", "考えられること", "対応"]}
          rows={[
  [
    "室外機（冷房時）",
    "冷えた配管や配管の接続部についた水滴が落ちている",
    "故障ではない（三菱電機の取扱説明書）"
  ],
  [
    "室外機（暖房時）",
    "熱交換器についた水が落ちている。霜取りの際は水蒸気が出ることもある",
    "故障ではない（同上）"
  ],
  [
    "室内機",
    "上の表の5つの原因が考えられる",
    "使用を中止し、点検を依頼"
  ],
  [
    "ダイキンの「A3」",
    "ドレンパン内の水位が上がり、フロートスイッチが作動して停止している",
    "点検を依頼。汚れ・ドレンポンプ・排水管の詰まりなどが想定原因"
  ],
  [
    "ダイキンの「AF」",
    "ドレンパン内の水位上昇でフロートスイッチが繰り返し作動している（運転は続く）",
    "運転できても点検を依頼"
  ]
]}
          note="室外機の水は三菱電機 室内ユニット取扱説明書（PL-ZRP・EA3形ほか）「故障かな？と思ったら」、A3・AF はダイキン工業のエラーコード検索（店舗・オフィス用エアコン）による。A3・AF の意味は機種により異なる場合があります。2026年12月13日確認。"
        />

        <DataTable
          caption="水漏れを防ぐ点検・清掃の周期"
          head={["対象", "周期", "出典"]}
          rows={[
  [
    "ドレンポンプ・ドレンパン",
    "年1回程度、専門業者による点検・清掃",
    "ダイキン工業"
  ],
  [
    "フィルター",
    "1か月に1回の掃除を推奨",
    "ダイキン工業"
  ],
  [
    "排水受け（特定建築物）",
    "使用開始時と、使用期間中は1か月以内ごとに1回、汚れと閉塞を点検。必要に応じて清掃",
    "厚生労働省（建築物環境衛生管理基準）"
  ],
  [
    "ドレンパンの保全",
    "8年（交換または修理の目安）",
    "三菱電機"
  ],
  [
    "ドレンポンプ用などのモーター",
    "20,000時間（交換または修理の目安）",
    "三菱電機"
  ],
  [
    "ドレンパン抗菌剤",
    "点検1年・交換3年（標準搭載の機種）",
    "三菱電機"
  ]
]}
          note="三菱電機の周期は、1日10時間・年2,500時間の運転などを前提とした目安で、保証期間ではありません。特定建築物は、店舗・事務所などの用途で延べ床面積3,000㎡以上の建築物などです。2026年12月13日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">長く止めていたエアコンを使い始めるとき</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">三菱電機の取扱説明書は、シーズンの初めなどに再び使うときの点検として、ドレンホースの折れ曲がり、先端の持ち上がり、詰まりがないことの確認を挙げています。止める前には、4〜5時間の送風運転で内部を乾燥させる手順も示されています。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">運転前の確認手順は<Link href="/guide/test-run/" className="text-[#1E40AF] underline">業務用エアコンの試運転</Link>、エラーコードの調べ方は<Link href="/guide/error-code/" className="text-[#1E40AF] underline">業務用エアコンのエラーコード</Link>、においを伴う場合は<Link href="/guide/odor/" className="text-[#1E40AF] underline">業務用エアコンの臭いの原因</Link>、暖房中に室外機から水や湯気が出る霜取り運転は<Link href="/guide/defrost/" className="text-[#1E40AF] underline">業務用エアコンの霜取り運転とは</Link>をご覧ください。ドレンパンや配管の役割と勾配の基準は<Link href="/guide/drain/" className="text-[#1E40AF] underline">ドレンとは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
