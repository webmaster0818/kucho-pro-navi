import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "環境省・e-Gov法令検索の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/refrigerant-types/" },
  title: "冷媒ガスの種類一覧｜R32・R410A・R22などのGWPと特定フロン・代替フロンの違い",
  description: "エアコンや冷凍機の冷媒ガスを、CFC・HCFC・HFC・HFO・自然冷媒に分けて整理しました。R22・R410A・R407C・R32・R134a・R404Aの地球温暖化係数（GWP）は、環境省の2024年度以降の算定用の値と、指定製品の表の値を並べて掲載しています。",
};

const faqs = [
  {
    "q": "冷媒ガスとフロンガスは同じ意味ですか？",
    "a": "同じではありません。冷媒は熱を運ぶ物質の総称で、フロン類のほか、二酸化炭素やアンモニアなども含みます。フロン排出抑制法でフロン類と呼ぶのは、CFC・HCFC・HFCです。"
  },
  {
    "q": "R410Aの業務用エアコンは使えなくなりますか？",
    "a": "指定製品の制度は、製造・輸入業者が出荷する製品に低GWP化の目標を定めるものです。現在使っている機器の使用を禁止する制度ではありません。将来の修理部品や冷媒の供給は、メーカーと施工業者にご確認ください。"
  },
  {
    "q": "GWPが低い冷媒に変えると、電気代も下がりますか？",
    "a": "GWPは漏れたときの温室効果の大きさを示す値で、消費電力の少なさを示すものではありません。環境省の資料も、低GWP冷媒の中には従前の冷媒より性能が低下するものがあるとしています。電気代はAPFなどの効率の値で比べます。"
  },
  {
    "q": "冷媒が減ったら補充だけすればよいですか？",
    "a": "漏えいや故障を確認した場合、修理を行うまではフロン類の充塡が原則として禁止されています。漏れた箇所の特定と修理を先に行います。"
  }
];

const sources = [
  {
    "label": "環境省「フロン類算定漏えい量の報告に用いるフロン類の種類及び地球温暖化係数（GWP）並びに事業分類について」（令和6年4月・PDF）",
    "url": "https://www.env.go.jp/earth/furon/files/gwp_notice.pdf"
  },
  {
    "label": "環境省 フロン排出抑制法パンフレット（2025年3月版・PDF）",
    "url": "https://www.env.go.jp/earth/furon/files/int_01-16_202503.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「低GWP冷媒を利用した熱源装置の導入」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_107.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「機器等からの冷媒等の漏えい防止のための点検・整備」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_150.pdf"
  },
  {
    "label": "e-Gov法令検索「冷凍保安規則」（第2条）",
    "url": "https://laws.e-gov.go.jp/law/341M50000400051"
  }
];

export default function RefrigerantTypesPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "冷媒ガスの種類" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">冷媒ガスの種類｜R番号ごとのGWPとフロンの分類</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">空調や冷凍に使う冷媒ガスは、特定フロン（CFC・HCFC）、代替フロン（HFC）、低GWPのHFO、二酸化炭素やアンモニアなどの自然冷媒に分けられます。業務用エアコンで見かけるR22はHCFC、R410A・R407C・R32はHFCです。</p>
          <p className="text-gray-800 leading-relaxed mt-3">地球温暖化係数（GWP）は、環境省の2024年度以降の算定用の表で、R22が1,760、R410Aが1,920、R407Cが1,620、R32が677です。製品の低GWP化の目標を示す表など、R410Aを2,090、R32を675とする資料もあり、どちらの表の数字かを確かめて使う必要があります。</p>
        </div>

        <DataTable
          caption="冷媒ガスの大きな分類"
          head={["分類", "代表的な冷媒", "オゾン層への影響", "温室効果", "位置づけ"]}
          rows={[
            ["CFC（特定フロン）", "R11・R12", "破壊する", "大きい", "生産・消費が規制されている"],
            ["HCFC（特定フロン）", "R22・R123", "破壊する", "大きい", "生産・消費が規制されている"],
            ["HFC（代替フロン）", "R32・R410A・R407C・R134a・R404A", "破壊しない", "大きい（冷媒により差がある）", "モントリオール議定書のキガリ改正で規制の対象に追加"],
            ["HFO", "R1234yf・R1233zd（E）", "—", "小さい（GWP 1〜4）", "低GWP冷媒。他の冷媒との混合にも使われる"],
            ["自然冷媒", "二酸化炭素・アンモニア・プロパン", "破壊しない", "小さい（GWP 0〜3程度）", "ノンフロンの機器に使われる"],
          ]}
          note="環境省のフロン排出抑制法パンフレット（2025年3月版）と、温室効果ガス排出削減等指針の対策資料をもとに当サイトが整理しました。「—」は確認した資料に記載がない項目です。2026年12月16日確認。"
        />
        <DataTable
          caption="主な冷媒のGWP（2つの表の値の比較）"
          head={["冷媒", "算定漏えい量の報告に用いるGWP（2024年度以降）", "指定製品の表に記載のGWP", "主な用途の例"]}
          rows={[
            ["R22", "1,760", "—", "古い業務用エアコン"],
            ["R32", "677", "675", "家庭用・業務用エアコン"],
            ["R410A", "1,920", "2,090", "業務用エアコン、ビル用マルチ"],
            ["R407C", "1,620", "1,770", "定置式の冷凍冷蔵ユニットなど"],
            ["R134a", "1,300", "1,430", "ターボ冷凍機、業務用冷凍冷蔵庫など"],
            ["R404A", "3,940", "3,920", "業務用冷凍冷蔵庫、冷凍冷蔵ユニットなど"],
            ["R454C", "146", "—", "低GWPの混合冷媒"],
          ]}
          note="左の値は環境省「フロン類算定漏えい量の報告に用いるフロン類の種類及び地球温暖化係数（GWP）並びに事業分類について」（令和6年4月）、中央の値は環境省パンフレット（2025年3月版）の指定製品の表による。用途は同パンフレットの製品区分などからの例示です。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">2種類のGWPを使い分ける場面</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">GWPの数字が2通りあるのは、使う制度が違うためです。機器を使う事業者が冷媒の漏えい量を計算するときは、2023年4月に施行された告示の値（R410Aなら1,920）を使います。メーカーが出荷する製品の目標値（店舗・オフィス用エアコンなら750）を説明する表では、R410Aが2,090、R32が675と記載されています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">計算式は、整備時の充塡量から回収量を引いた重さにGWPを掛け、1,000で割るものです。例えばR410Aを10kg補充し、回収がなかった場合は、10×1,920÷1,000＝19.2t-CO₂になります。R32なら10×677÷1,000＝約6.8t-CO₂です（当サイトの計算）。事業者全体で1,000t-CO₂以上の漏えいがある場合は、国への報告の対象です。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">燃える性質による区分</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷凍保安規則第2条は、冷媒になるガスを可燃性ガス、毒性ガス、不活性ガスに分けています。プロパンとアンモニアは可燃性ガス、アンモニアは毒性ガスにも当たります。二酸化炭素と、可燃性ガスに当たらないフルオロカーボンは不活性ガスです。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">不活性ガスのうち、温度60℃・圧力0パスカルで着火したときに火炎が広がるフルオロカーボンは、特定不活性ガスとして区別されます。低GWPの冷媒には微燃性のものがあるため、機器の入れ替えでは冷媒の名前だけでなく、据付場所の換気や漏えい検知の条件も確認します。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">使っている機器の冷媒を確かめる方法</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷媒の種類と充塡量は、室外機の銘板で確認します。確認した後の判断は、次のように分かれます（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>R22と書かれている場合：オゾン層を破壊するHCFCのため、修理と更新の考え方を<Link href="/guide/r22/" className="text-[#1E40AF] underline">R22冷媒の業務用エアコン</Link>でご確認ください</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>R410Aの場合：使い続けることはできます。3か月に1回以上の簡易点検の対象です（<Link href="/guide/fron-law/" className="text-[#1E40AF] underline">フロン排出抑制法と業務用エアコン</Link>）</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>R32の場合：R410AよりGWPが低い冷媒です。特徴と安全対策は<Link href="/guide/r32/" className="text-[#1E40AF] underline">R32冷媒とは</Link>に掲載しています</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">機器は指定された冷媒に合わせて設計されています。別の種類の冷媒を自己判断で入れることは避け、充塡は登録を受けた業者にご依頼ください。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷媒が熱を運ぶ流れは<Link href="/guide/refrigeration-cycle/" className="text-[#1E40AF] underline">冷凍サイクルとは</Link>、漏れたときの対応は<Link href="/guide/gas-leak/" className="text-[#1E40AF] underline">業務用エアコンのガス漏れ</Link>、冷媒の切り替えに伴う配管の再利用は<Link href="/guide/renewal-model/" className="text-[#1E40AF] underline">業務用エアコンの更新専用機種</Link>でご確認いただけます。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
