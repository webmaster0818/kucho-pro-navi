import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources } from "@/components/MakerParts";

const CHECKED = "2026-12-14";
const SRC_LABEL = "三菱電機・ダイキン工業の公式ページ、日本冷凍空調工業会の講習会資料（東京都掲載）";
const ENV_CHECKED = "2026-12-29";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/r32/" },
  title: "R32冷媒とは｜GWP675・微燃性（A2L）とR410Aとの違い、業務用エアコンの切り替え時期",
  description: "R32は、地球温暖化係数（GWP）675、オゾン層を破壊しない単一成分のHFC冷媒です。R410A（GWP2090）との違い、微燃性（A2L）のための安全対策、店舗・オフィス用やビル用マルチがR32に切り替わる目標年度を、三菱電機・ダイキン・日本冷凍空調工業会の資料（2026年12月14日確認）で整理しました。",
};

const faqs = [
  {
    q: "HFC32 と R32 は違うものですか？",
    a: "同じ物質を指します。HFC-32 は化学物質としての名前（ジフルオロメタン）、R32 は冷媒としての番号です。R410A は HFC-32 と HFC-125 を1対1で混ぜた冷媒で、R32 は HFC-32 だけを使う冷媒です（環境省）。",
  },
  {
    q: "R32 の GWP は675と677のどちらが正しいですか？",
    a: "どちらも環境省の資料にある値です。677は、2024年度以降に冷媒の漏えい量を算定・報告するときに使う値です。675はその変更前の値で、製品の低GWP化の目標を示す表では現在も使われています。",
  },
  {
    q: "R32 と R410A は何が違いますか？",
    a: "地球温暖化係数（GWP）が違います。R32 は675、R410A は2090で、R32 は約1/3です。どちらもオゾン層を破壊しない HFC 冷媒で、圧力は同等です。R32 は微燃性（A2L）のため、取り扱いを定めたガイドラインに沿った設計・施工が必要です（三菱電機・日本冷凍空調工業会）。",
  },
  {
    q: "R410A の業務用エアコンは、もう使えないのですか？",
    a: "使い続けることはできます。フロン排出抑制法の指定製品の制度は、メーカーが出荷する新しい製品の冷媒を対象にしたものです。三菱電機は、2025年4月以降に出荷できなくなるのは R410A を封入した新設用の冷暖切換機種（ビル用マルチ）で、更新用機種は除くと案内しています。",
  },
  {
    q: "R32 は燃えるのですか？",
    a: "燃えにくいものの、燃焼性がある「微燃性（A2L）」に分類されます。日本冷凍空調工業会の資料では、R32 の燃焼下限濃度（LFL）は0.307kg/㎥です。漏れたときの室内の濃度が LFL の1/4を超える場合は、部屋ごとに検知警報装置と、換気装置または遮断弁の設置が必要です。",
  },
  {
    q: "R32 の業務用エアコンも、フロン排出抑制法の点検は必要ですか？",
    a: "必要です。R32 は HFC（代替フロン）で、フロン排出抑制法の対象のフロン類です。環境省は、HFC のみの冷媒は HFC として扱うよう案内しています。すべての機器で簡易点検が必要で、圧縮機の電動機の定格出力が7.5kW以上の機器は定期点検の対象です。エアコンの定期点検は、7.5kW以上50kW未満が3年に1回以上、50kW以上が1年に1回以上です（環境省）。",
  },
  {
    q: "R32 は冷媒を追加で充填できますか？",
    a: "三菱電機は R32 の特徴に「単一冷媒で追加充填が可能」を挙げています。追加の充填は、第一種フロン類充塡回収業者に委託します。同業者は充填の前に点検記録簿を確認するなどして、漏えいの状況を確認することとされています（環境省）。",
  },
];

const sources = [
  {
    label: "三菱電機「低GWP冷媒R32のご紹介」（ビル用マルチエアコン）",
    url: "https://www.mitsubishielectric.co.jp/ldm/multi/r32/index.html",
  },
  {
    label: "三菱電機「室外ユニット」（ビル用マルチエアコン）",
    url: "https://www.mitsubishielectric.co.jp/ldm/multi/outdoorunit/",
  },
  {
    label: "ダイキン工業「GREENマルチ 環境性能」",
    url: "https://www.ac.daikin.co.jp/green_multi/environment",
  },
  {
    label: "日本冷凍空調工業会「冷凍空調機器 フロン対策の課題と対応」（東京都冷凍空調設備協会 R6年度フロン対策講習会資料・東京都環境局掲載 PDF）",
    url: "https://www.kankyo.metro.tokyo.lg.jp/documents/d/kankyo/3-1",
  },
];

const envSources = [
  {
    label: "環境省「フロン排出抑制法」ポータルサイト FAQ",
    url: "https://www.env.go.jp/earth/furon/faq/index.html",
  },
  {
    label: "環境省「フロン類算定漏えい量の報告に用いるフロン類の種類及び地球温暖化係数（GWP）並びに事業分類について」（令和6年4月・PDF）",
    url: "https://www.env.go.jp/earth/furon/files/gwp_notice.pdf",
  },
  {
    label: "環境省「フロン類算定漏えい量の算定・報告に用いる冷媒種類別GWP一覧」（変更前の値・PDF）",
    url: "https://www.env.go.jp/earth/furon/files/gwp_list.pdf",
  },
  {
    label: "環境省・経済産業省「現在実施している主な対策」（令和8年3月27日・PDF）",
    url: "https://www.env.go.jp/content/000388551.pdf",
  },
  {
    label: "環境省 フロン排出抑制法パンフレット（2025年3月版・PDF）",
    url: "https://www.env.go.jp/earth/furon/files/int_01-16_202503.pdf",
  },
  {
    label: "環境省「フロン類対策の現状について」（平成30年9月・PDF）",
    url: "https://www.env.go.jp/press/03%20shiryo.pdf",
  },
];

export default function R32Page() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "R32冷媒とは" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">R32冷媒とは｜R410Aとの違いと業務用エアコンの切り替え時期</h1>
        <p className="text-xs text-gray-500 mb-6">最終更新：<time dateTime={ENV_CHECKED}>2026年12月29日</time>（環境省の資料は2026年12月29日、{SRC_LABEL}は2026年12月14日に確認）</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">R32（HFC32）は、業務用エアコンで R410A に代わって使われている冷媒です。地球温暖化係数（GWP）は675で、R410A の2090の約1/3です。オゾン層を破壊せず、単一成分の冷媒のため追加の充填ができます。一方で微燃性（A2L）のため、取り扱いのガイドラインに沿った設計・施工が必要です（三菱電機・日本冷凍空調工業会）。</p>
          <p className="text-gray-800 leading-relaxed mt-3">フロン排出抑制法の指定製品の制度により、店舗・オフィス用エアコンは2025年度、ビル用マルチエアコンの新設用は冷暖切替機が2025年度・全機種が2027年度を目標に、GWP750以下の冷媒への切り替えが求められています。現在、この目標を満たす冷媒として商品化されているのが R32 です。</p>
        </div>

        <DataTable
          caption="R32・R410A・R22 の違い"
          head={["項目", "R32", "R410A", "R22"]}
          rows={[
            ["分類", "HFC（代替フロン）", "HFC（代替フロン）", "HCFC（特定フロン）"],
            ["地球温暖化係数（GWP・製品の目標の表などで使う値）", "675", "2090", "1810"],
            ["地球温暖化係数（GWP・2024年度以降の漏えい量の報告に使う値）", "677", "1920", "1760"],
            ["オゾン層の破壊", "しない", "しない", "する（2020年に生産全廃）"],
            ["燃焼性", "微燃性（A2L）", "—", "—"],
            ["成分", "単一冷媒（追加充填が可能）", "—", "—"],
            ["圧力", "R410A と同等（高耐圧仕様の施工が必要）", "—", "—"],
          ]}
          note="GWP は日本冷凍空調工業会の資料（平成26年経済産業省・環境省告示第二号の値）とダイキン工業「GREENマルチ 環境性能」（IPCC 第4次評価報告書の100年値）で一致を確認しました。R22 の1810と、漏えい量の報告に使う値は環境省の資料による（2026年12月29日確認）。R32 の特徴は三菱電機「低GWP冷媒R32のご紹介」、R22 の生産全廃はダイキン工業による。「—」は、確認した資料に対応する記載がないことを示します。ほかの項目は2026年12月14日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">R32 の利点と注意点</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">三菱電機は、R32 の利点と注意点を次のように挙げています。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>利点：オゾン破壊係数がゼロ、R410A より地球温暖化係数が低い、毒性がない、蒸発潜熱が大きく機器を小さくできる、熱伝導率が大きく効率がよい、単一冷媒で追加充填ができる</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>注意点：微燃性のため取り扱いに注意が必要、圧力が高いため高耐圧仕様の施工が必要（R410A と同等の圧力）</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">ダイキン工業は、R32 と新しい熱交換器の採用で、機器に入れる冷媒の量も減らせるとしています。地球温暖化への影響は「GWP×冷媒量」で比べるため、冷媒量が減ると影響も小さくなります。</p>
        </section>

        <DataTable
          caption="業務用の空調機器が低GWP冷媒に切り替わる目標年度"
          head={["指定製品", "従来の冷媒（GWP）", "目標GWP", "目標年度", "商品化済みの低GWP冷媒"]}
          rows={[
            ["店舗・オフィス用エアコン（全機種）", "R410A（2090）", "750", "2025年度", "R32（675・微燃性）"],
            ["ビル用マルチエアコン（新設用・冷暖切替のみ）", "R410A（2090）", "750", "2025年度", "R32（675・微燃性）"],
            ["ビル用マルチエアコン（新設用・全機種）", "R410A（2090）", "750", "2027年度", "R32（675・微燃性）"],
            ["設備用エアコン（新設用・汎用、工場用・農事用）", "R410A（2090）", "750", "2027年度", "—"],
            ["設備用エアコン（新設用・全機種）", "R410A（2090）", "750", "2029年度", "—"],
            ["GHP（新設用・冷暖切替）", "R410A（2090）", "750", "2027年度", "—"],
            ["GHP（新設用・全機種）", "R410A（2090）", "750", "2029年度", "—"],
            ["チラーユニット（空調用）", "R410A等（2090）", "750", "2027年度", "R32（675・微燃性）"],
          ]}
          note="日本冷凍空調工業会「冷凍空調機器 フロン対策の課題と対応」の指定製品の表（2024年10月の省令告示で追加されたものを含む）から、業務用空調の行を当サイトが抜き出しました。更新用の店舗・オフィス用エアコンは、同資料で目標値が設定されていない製品に挙げられています。「—」は、同資料で商品化済みの低GWP冷媒が示されていないことを示します。2026年12月14日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">エアコンはいつから R32 に切り替わるか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国の指定製品の制度では、GWP750以下の目標年度が製品ごとに決められています。家庭用エアコンは2018年度です。店舗・オフィス用エアコン（床置型等を除く）は、法定冷凍能力3トン未満が2020年度、3トン以上が2023年度とされてきました（2023年2月時点の区分）。環境省と経済産業省の令和8年3月の資料では、店舗・事務所用エアコンの目標年度は2025年度で、現在使われている主な冷媒に R410A と R32 の両方が挙げられています。</p>
          <p className="text-sm text-gray-700 leading-relaxed">目標は製造・輸入業者ごとに、出荷する製品の加重平均で達成を求めるものです。目標年度を過ぎても、すべての製品が R32 とは限らないため、機種の冷媒は室外機の銘板や製品の仕様書で確認します。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">微燃性（A2L）のための安全対策</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">業務用エアコンに入れた R32 が漏れたときの安全対策は、日本冷凍空調工業会のガイドライン（JRA GL-20・JRA GL-16）で定められています。同会の資料にある考え方は次のとおりです。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>漏れたときの室内の最大濃度は「総冷媒量 ÷（床面積×漏えい高さ）」で計算します。R32 の燃焼下限濃度（LFL）は0.307kg/㎥です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>最大濃度が LFL の1/4以下なら、追加の安全対策は不要です。超える場合は、部屋ごとに検知器と警報装置を設け、換気装置か遮断弁のどちらかを設置します。最大濃度が LFL を超える場合は、システムの見直しが必要です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>1系統の総冷媒量の上限は、JRA GL-16:2023 で R32 は150kg に変更されています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>安全対策を設けた機器では、5年ごとの冷媒センサーの交換と、1年に1回以上の回路検査が必要です。検査結果は記録して保管します（三菱電機）。</span></li>
          </ul>
        </section>

        <DataTable
          caption="LFL の1/4に収まる冷媒量の計算例（漏えい高さ2.0mと仮定）"
          head={["部屋の床面積", "床面積×漏えい高さ", "LFL の1/4に収まる冷媒量の上限"]}
          rows={[
            ["30㎡", "60㎥", "約4.6kg"],
            ["50㎡", "100㎥", "約7.7kg"],
            ["100㎡", "200㎥", "約15.4kg"],
            ["200㎡", "400㎥", "約30.7kg"],
          ]}
          note="日本冷凍空調工業会の資料にある式（冷媒量 ≦ LFL/4 × 床面積 × 漏えい高さ、R32 の LFL＝0.307kg/㎥）に、当サイトが床面積と漏えい高さ2.0mを当てはめて計算した値です。漏えい高さは室内機の形によって異なり、資料では1.5m未満の場合はかくはんが必要とされています。実際の要否は、施工業者がガイドラインの本文に沿って判断します。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">既存の R410A・R22 の機器を使っている場合</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>指定製品の制度は、メーカーが出荷する新しい製品が対象です。使用中の R410A の機器を交換する義務が生じるものではありません。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>三菱電機は、ビル用マルチの R410A 機で出荷できなくなるのは新設用の冷暖切換機種で、更新用機種は除くと案内しています。同社のビル用マルチの室外ユニットには、R410A の既設配管を使う更新用のモデルが用意されています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>R32 も R410A もフロン排出抑制法の対象です。機器の管理者には、簡易点検と、圧縮機の定格出力が7.5kW以上の機器の定期点検が求められます。簡易点検は3か月に1回以上、エアコンの定期点検は7.5kW以上50kW未満が3年に1回以上、50kW以上が1年に1回以上です（環境省）。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">R22 の機器の扱いは<Link href="/guide/r22/" className="text-[#1E40AF] underline">R22冷媒の業務用エアコン</Link>、既設配管を使う更新用の機種は<Link href="/guide/renewal-model/" className="text-[#1E40AF] underline">業務用エアコンの更新専用機種と既設配管の再利用</Link>、ビル用マルチの安全対策の機器は<Link href="/guide/building-multi/" className="text-[#1E40AF] underline">ビル用マルチエアコンとは</Link>、点検の義務は<Link href="/guide/fron-law/" className="text-[#1E40AF] underline">フロン排出抑制法と業務用エアコン</Link>でご説明しています。冷媒が熱を運ぶ仕組みは<Link href="/guide/refrigeration-cycle/" className="text-[#1E40AF] underline">冷凍サイクルとは</Link>、ほかの冷媒との比較は<Link href="/guide/refrigerant-types/" className="text-[#1E40AF] underline">冷媒ガスの種類</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
        <Sources sources={envSources} checked={ENV_CHECKED} label="環境省" />
      </main>
      <SiteFooter />
    </>
  );
}
