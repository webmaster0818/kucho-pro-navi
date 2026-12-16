import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "国土交通省の公式資料";

const MLIT_DESIGN = "https://www.mlit.go.jp/gobuild/content/002049379.pdf";
const MLIT_INDEX = "https://www.mlit.go.jp/gobuild/gobuild_tk2_000017.html";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/heat-load/" },
  title: "熱負荷計算とは｜冷房負荷8項目・暖房負荷5項目と業務用エアコンの能力の決め方",
  description: "熱負荷計算は、各室に求められる温湿度条件と屋外気象条件から必要な熱量を算定し、熱源機器や空気調和機の能力を決めるための計算です。国土交通省の建築設備設計基準（令和9年版）による冷房負荷・暖房負荷の項目を公式資料（2026年12月15日確認）で整理しました。",
};

const faqs = [
  {
    q: "熱負荷計算は何のために行いますか？",
    a: "国土交通省の建築設備設計基準では、熱源機器及び空気調和機の能力を決めるために空調熱負荷を算定するとしています。熱負荷は、各室に求められる熱環境を確保するために、指定された温湿度条件や屋外気象条件に基づき、必要な熱量を算定します。",
  },
  {
    q: "冷房負荷と暖房負荷で計算する項目は違いますか？",
    a: "違います。建築設備設計基準では、冷房負荷は構造体・ガラス面・照明・人体・その他の室内負荷・すきま風・外気・ダクト及び配管表面からの負荷等の8項目、暖房負荷は構造体・ガラス面・すきま風・外気・ダクト及び配管表面からの負荷等の5項目を対象とします。照明負荷・人体負荷・その他の室内負荷は暖房負荷の項目に含まれていません。",
  },
  {
    q: "床面積だけで業務用エアコンの馬力を決めてもよいですか？",
    a: "メーカーは床面積と用途から馬力の目安を示していますが、実際の負荷は建物の構造、窓、人数、照明、外気の取り入れなどで変わります。床面積からの目安は当サイトの「業務用エアコンの馬力・kW換算早見表」でご説明しています。最終的な能力は、施工業者の現地調査と熱負荷の計算で確認してください。",
  },
  {
    q: "室内の温湿度条件はどのように決めますか？",
    a: "建築設備設計基準では、室内温湿度条件は対象となる各室の用途に応じて設定するとしています。",
  },
];

const sources = [
  { label: "国土交通省「建築設備設計基準 令和9年版」（PDF）第4編第1章第2節 空調熱負荷計算", url: MLIT_DESIGN },
  { label: "国土交通省「官庁営繕の技術基準」", url: MLIT_INDEX },
];

export default function HeatLoadPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "熱負荷計算とは" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">熱負荷計算とは｜冷房負荷・暖房負荷の項目と空調能力の決め方</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">熱負荷計算は、各室に求められる熱環境を確保するために、指定された温湿度条件や屋外気象条件に基づいて必要な熱量を算定する計算です。国土交通省の建築設備設計基準では、熱源機器及び空気調和機の能力を決めるために空調熱負荷を算定するとしています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">冷房負荷は構造体・ガラス面・照明・人体などの8項目、暖房負荷は構造体・ガラス面・すきま風・外気などの5項目を対象とします。</p>
        </div>

        <DataTable
          caption="冷房負荷と暖房負荷の算定対象（建築設備設計基準）"
          head={["負荷の項目", "冷房負荷", "暖房負荷"]}
          rows={[
            ["構造体負荷", "対象（顕熱）", "対象（顕熱）"],
            ["ガラス面負荷", "対象（顕熱）", "対象（顕熱）"],
            ["照明負荷", "対象（顕熱）", "—"],
            ["人体負荷", "対象（潜熱及び顕熱）", "—"],
            ["その他の室内負荷", "対象（潜熱及び顕熱）", "—"],
            ["すきま風負荷", "対象（潜熱及び顕熱）", "対象（潜熱及び顕熱）"],
            ["外気負荷", "対象（潜熱及び顕熱）", "対象（潜熱及び顕熱）"],
            ["ダクト及び配管表面からの負荷、空気漏洩による負荷、間欠空調による蓄熱負荷", "対象（送風機及びポンプ運転による負荷を含む）", "対象"],
          ]}
          note="国土交通省「建築設備設計基準 令和9年版」（令和8年12月7日 国営設第107号）第4編第1章第2節「空調熱負荷計算」による。官庁施設の建築設備の実施設計に適用される基準です。床暖房負荷は加熱床の構造及び面積、室内温湿度条件等に基づき算定し、木造建築物は屋根の構造及び小屋裏換気等に留意して算定するとしています。2026年12月15日確認。"
        />

        <DataTable
          caption="熱負荷の結果を使って選ぶもの（建築設備設計基準）"
          head={["対象", "選定で考慮する事項"]}
          rows={[
            ["熱源機器", "施設の規模、用途、熱負荷傾向、使用時間帯、省エネルギー性、電気の需要の最適化、自然エネルギーの利用、経済性、安全性、信頼性、耐久性、保守点検の容易性、運転資格者の要否等"],
            ["熱源機器の台数", "施設の規模、用途、熱負荷傾向、使用時間帯、機器効率、保守点検等"],
            ["空気調和機", "施設の規模、用途、空調のゾーニング、空気環境、省エネルギー性、経済性、安全性等"],
          ]}
          note="国土交通省「建築設備設計基準 令和9年版」第4編第1章第1節・第3節による。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">業務用エアコンの見積もりで確認すること</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>見積もりの能力（馬力・kW）が、床面積の目安だけで決められているか、人数・照明・窓・外気の取り入れなどを含めて計算されているかを施工業者に確認します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷房と暖房では算定する負荷の項目が異なります。寒冷地や暖房の使用が多い建物では、暖房能力も確認します。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">床面積と用途から馬力を選ぶ目安は<Link href="/guide/horsepower/" className="text-[#1E40AF] underline">業務用エアコンの馬力・kW換算早見表</Link>、寒冷地での機種選びは<Link href="/guide/cold-region/" className="text-[#1E40AF] underline">寒冷地の業務用エアコン</Link>、外気を取り入れる換気設備は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>、外気を処理してから送る空調機は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>でご説明しています。温度と湿度から空気の熱量を読み取る図は<Link href="/guide/psychrometric-chart/" className="text-[#1E40AF] underline">湿り空気線図の見方</Link>をご覧ください。条件の似た範囲ごとに空調を分ける考え方は<Link href="/guide/zoning/" className="text-[#1E40AF] underline">空調のゾーニングとは</Link>に掲載しています。屋根や窓から入る熱を減らす方法は<Link href="/guide/factory-heat-shield/" className="text-[#1E40AF] underline">工場の遮熱対策</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
