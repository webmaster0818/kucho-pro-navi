import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-29";
const SRC_LABEL = "環境省の公式資料";
const LAW_CHECKED = "2026-12-16";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/refrigerant-types/" },
  title: "冷媒ガスの種類一覧｜R32・R410A・R22などのGWPと特定フロン・代替フロンの違い",
  description: "エアコンや冷凍機の冷媒ガスを、CFC・HCFC・HFC・HFO・自然冷媒に分けて整理しました。R22・R410A・R407C・R32・R134a・R404Aの地球温暖化係数（GWP）は、2024年度以降の漏えい量の報告に用いる値と、変更前の値の両方を環境省の資料から掲載しています。",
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
    "q": "R407CとR410Aの違いは何ですか？",
    "a": "どちらもHFCを混ぜた冷媒で、成分が違います。環境省の資料では、R407CはHFC-32・HFC-125・HFC-134aを23対25対52、R410AはHFC-32とHFC-125を1対1で混ぜたものです。漏えい量の報告に用いるGWPは、R407Cが1,620、R410Aが1,920です。"
  },
  {
    "q": "二酸化炭素（R744）やプロパン（R290）の機器も、漏えい量の報告に含めますか？",
    "a": "二酸化炭素（R744）、アンモニア、プロパン（R290）はフロン排出抑制法の対象外で、単体で冷媒に使っている機器の漏えい量は報告に含めません。HFCなどと混ぜた冷媒に含まれる場合は、混合冷媒として報告の対象になります（環境省）。"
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
    "label": "環境省「フロン類算定漏えい量の算定・報告に用いる冷媒種類別GWP一覧」（変更前の値・PDF）",
    "url": "https://www.env.go.jp/earth/furon/files/gwp_list.pdf"
  },
  {
    "label": "環境省・経済産業省「現在実施している主な対策」（令和8年3月27日・PDF）",
    "url": "https://www.env.go.jp/content/000388551.pdf"
  },
  {
    "label": "環境省「フロン類対策の現状について」（平成30年9月・PDF）",
    "url": "https://www.env.go.jp/press/03%20shiryo.pdf"
  },
  {
    "label": "環境省 フロン排出抑制法ポータルサイト「よくあるご質問」（Q99）",
    "url": "https://www.env.go.jp/earth/furon/faq/index.html"
  }
];

const lawSources = [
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
          <p className="text-gray-800 leading-relaxed mt-3">地球温暖化係数（GWP）は、環境省の2024年度以降の算定用の表で、R22が1,760、R410Aが1,920、R407Cが1,620、R32が677です。R22を1,810、R410Aを2,090、R407Cを1,770、R32を675とする資料は、変更前の値を使ったものです。どちらの数字かを確かめて使う必要があります。</p>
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
          note="環境省のフロン排出抑制法パンフレット（2025年3月版）と、温室効果ガス排出削減等指針の対策資料をもとに当サイトが整理しました。「—」は確認した資料に記載がない項目です。2026年12月29日確認。"
        />
        <DataTable
          caption="主な冷媒のGWP一覧（新しい値と変更前の値）"
          head={["冷媒", "2024年度以降の報告に用いるGWP", "変更前の一覧のGWP", "主な用途の例"]}
          rows={[
            ["R12", "10,200", "10,900", "—"],
            ["R22", "1,760", "1,810", "古い業務用エアコン"],
            ["R32", "677", "675", "家庭用・業務用エアコン"],
            ["R410A", "1,920", "2,090", "業務用エアコン、ビル用マルチ"],
            ["R407A", "1,920", "2,110", "—"],
            ["R407C", "1,620", "1,770", "定置式の冷凍冷蔵ユニットなど"],
            ["R134a", "1,300", "1,430", "ターボ冷凍機、業務用冷凍冷蔵庫など"],
            ["R404A", "3,940", "3,920", "業務用冷凍冷蔵庫、冷凍冷蔵ユニットなど"],
            ["R448A", "1,270", "—", "スクリュー式の中央方式冷凍冷蔵機器"],
            ["R449A", "1,280", "—", "—"],
            ["R454C", "146", "—", "低GWPの混合冷媒"],
            ["R502", "4,790", "4,660", "—"],
            ["R507A", "3,990", "3,990", "—"],
          ]}
          note="左の値は環境省「フロン類算定漏えい量の報告に用いるフロン類の種類及び地球温暖化係数（GWP）並びに事業分類について」（令和6年4月）、変更前の値は環境省「フロン類算定漏えい量の算定・報告に用いる冷媒種類別GWP一覧」による。用途は環境省パンフレット（2025年3月版）と令和8年3月の資料の製品区分などからの例示です。「—」は確認した資料に記載がない項目です。2026年12月29日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">2種類のGWPを使い分ける場面</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">GWPの数字が2通りあるのは、2023年4月に施行された告示で値が変わったためです。機器を使う事業者が冷媒の漏えい量を計算するときは、新しい値（R410Aなら1,920）を使います。一方、メーカーが出荷する製品の目標値（店舗・オフィス用エアコンなら750）を説明する環境省の表では、令和8年3月の資料でもR410Aが2,090、R32が675と記載されています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">計算式は、整備時の充塡量から回収量を引いた重さにGWPを掛け、1,000で割るものです。例えばR410Aを10kg補充し、回収がなかった場合は、10×1,920÷1,000＝19.2t-CO₂になります。R32なら10×677÷1,000＝約6.8t-CO₂です（当サイトの計算）。事業者全体で1,000t-CO₂以上の漏えいがある場合は、国への報告の対象です。</p>
        </section>
        <DataTable
          caption="混合冷媒の成分（R407C・R410A・R404A）"
          head={["冷媒", "混ぜている成分", "割合"]}
          rows={[
            ["R407C", "HFC-32・HFC-125・HFC-134a", "23：25：52"],
            ["R410A", "HFC-32・HFC-125", "1：1"],
            ["R404A", "HFC-125・HFC-143a・HFC-134a", "44：52：4"],
          ]}
          note="環境省「フロン類対策の現状について」（平成30年9月）による。R32は混合冷媒ではなく、HFC-32（ジフルオロメタン）だけの冷媒です。2026年12月29日確認。"
        />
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
        <Sources sources={lawSources} checked={LAW_CHECKED} label="e-Gov法令検索" />
      </main>
      <SiteFooter />
    </>
  );
}
