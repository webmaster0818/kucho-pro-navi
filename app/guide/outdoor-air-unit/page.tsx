import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "ダイキン工業・国土交通省・厚生労働省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/outdoor-air-unit/" },
  title: "外調機とは｜外気を処理して送る空調機の種類とエアハン・全熱交換器との違い",
  description: "外調機（外気処理空調機）は、換気のために取り入れる外気の温度や湿度を整えてから室内へ送る空調機です。エアハンドリングユニットや全熱交換器との違い、水を使う方式・冷媒を使う方式の種類を公式資料で整理しました。",
};

const faqs = [
  {
    q: "外調機とエアハンの違いは何ですか？",
    a: "外調機は外気の処理を目的とした空調機を指し、エアハンドリングユニット（エアハン）は機器の形を指す名称です。外気だけを処理する全外気形のエアハンドリングユニットは、外調機として使われます。",
  },
  {
    q: "外調機があれば室内機は不要ですか？",
    a: "外調機の役割は外気の温度や湿度を整えることです。室内で発生する熱は、ファンコイルユニットやビル用マルチエアコンなどで処理します。必要な機器は、熱負荷計算の結果で決まります。",
  },
  {
    q: "全熱交換器と外調機はどちらを選びますか？",
    a: "全熱交換器は、排気の熱と湿気を外気に移して換気の損失を減らす機器で、冷やす・温める機能はありません。外気の温度や湿度を目標の値まで整える必要がある場合に、外調機を検討します。両方を組み合わせた機種もあります。",
  },
  {
    q: "水の配管なしで加湿できる外調機はありますか？",
    a: "ダイキン工業のDESICAは、吸着剤を塗布した熱交換器で空気中の水分を吸着・放出する方式で、給水と排水の配管が不要と案内されています。室外の空気が特に乾燥している場合などは、湿度の基準値を満足できないことがあるとされています。",
  },
];

const sources = [
  { label: "ダイキン工業「エアハンドリングユニット一覧」", url: "https://www.ac.daikin.co.jp/central/handling" },
  { label: "ダイキン工業「コンパクトエアハンドリングユニット」", url: "https://www.ac.daikin.co.jp/central/handling/handling_comp" },
  { label: "ダイキン工業「直膨式外気処理エアハン」", url: "https://www.ac.daikin.co.jp/central/handling/direct_expansion" },
  { label: "ダイキン工業「DESICA（仕組み・特長）」", url: "https://www.ac.daikin.co.jp/desica/features" },
  { label: "ダイキン工業「VRV 7シリーズ 室内ユニット」", url: "https://www.ac.daikin.co.jp/vrv/vrv_7/roomunit" },
  { label: "ダイキン工業 セントラル空調・産業用プロセス冷却「用語集」", url: "https://www.ac.daikin.co.jp/central/feature/dictionary" },
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
  { label: "国土交通省「建築設備設計基準」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/002049379.pdf" },
  { label: "厚生労働省「建築物環境衛生管理基準について」", url: "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/" },
  { label: "環境省「環境物品等の調達の推進に関する基本方針」令和8年2月（PDF）", url: "https://www.env.go.jp/content/000387322.pdf" },
];

export default function OutdoorAirUnitPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "外調機" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">外調機とは｜外気処理の役割と種類、全熱交換器との違い</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">外調機は、換気のために取り入れる外気を、室内へ送る前に冷やす・温める・湿度を整える空調機です。外気処理空調機、外気処理ユニットとも呼ばれます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">室内の冷暖房は、ファンコイルユニットやビル用マルチエアコンなど別の機器が受け持つ組み合わせがあります。外調機には、冷温水を使うエアハンドリングユニット（全外気形）と、室外機につないで冷媒を使う直膨式などがあります。</p>
        </div>

        <DataTable
          caption="外調機の種類（ダイキン工業の製品の例）"
          head={["種類", "熱を運ぶもの", "特徴"]}
          rows={[
            ["エアハンドリングユニット（全外気形）", "冷水・温水", "取り入れた外気をすべて給気として送る。コンパクト形の処理風量は2,400〜18,000㎥/h"],
            ["直膨式外気処理エアハン", "冷媒", "室外機と1対1で接続する。定格風量は3,600〜6,000㎥/h。高性能フィルターと加湿器を標準装備"],
            ["ビル用マルチの外気処理エアコン", "冷媒", "ビル用マルチエアコンの室内ユニットの一つ。天井埋込ダクト形（加湿有タイプ）などがある"],
            ["調湿外気処理機（DESICA）", "冷媒（機器内で完結）", "吸着剤を塗布した熱交換器で湿度を調整する。冷媒配管と給排水の配管が不要"],
          ]}
          note="ダイキン工業の各製品ページをもとに当サイトが整理しました。「天井埋込ダクト形」は VRV 7シリーズの室内ユニットのページの記載です。2026年12月15日確認。"
        />

        <DataTable
          caption="外調機・エアハンドリングユニット・全熱交換器の違い"
          head={["比較項目", "外調機", "エアハンドリングユニット（外気混合形）", "全熱交換器"]}
          rows={[
            ["処理する空気", "外気", "室内からの還気と外気を混ぜた空気", "外気と排気（熱と湿気を交換する）"],
            ["冷やす・温める機能", "ある", "ある", "ない（排気の熱を移す）"],
            ["主な役割", "外気の温度・湿度を整える", "室内の冷暖房と換気をまとめて行う", "換気による熱の損失を減らす"],
          ]}
          note="ダイキン工業のコンパクトエアハンドリングユニットのページと、国土交通省の標準仕様書をもとに当サイトが整理しました。全熱交換器を組み込んだエアハンドリングユニットもあります。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">外気の処理が必要な理由</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の建築設備設計基準は、冷房負荷と暖房負荷の両方に、取り入れる外気による負荷（外気負荷）を含めています。外気負荷は温度（顕熱）と湿度（潜熱）の両方にかかわり、夏は冷却と除湿、冬は加熱と加湿が必要になります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">空気調和設備を設けた特定建築物では、温度18〜28℃、相対湿度40〜70%、二酸化炭素1,000ppm以下などの基準があります（厚生労働省）。換気量を確保しながら湿度も保つ方法の一つが、外調機による外気の処理です。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">外調機を検討するときの確認事項</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ビル用マルチエアコンなどの個別空調に外調機を加える場合は、次の点を設計者や施工業者にご確認ください。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>必要な外気の量と、建物内の人数・用途</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>加湿の方法と、給水・排水の配管を引けるか。加湿装置は、特定建築物では使用開始時と使用期間中1か月以内ごとに1回の点検の対象です（厚生労働省）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>室外機の接続条件。ダイキンの直膨式外気処理エアハンはペア接続のみで、1台の室外機に複数台を接続したり、他の室内機を混在させたりすることはできません。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>空調を止める時刻。環境省の庁舎管理の対策例では、空調の終了前に外調機などの関連補機を停止することが省エネルギー対策に挙げられています。</span></li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連する設備のガイド</h2>
          <p className="text-sm text-gray-600 leading-relaxed">本体の構成機器は<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>、室内側の空調機は<Link href="/guide/fan-coil-unit/" className="text-[#1E40AF] underline">ファンコイルユニットとは</Link>・<Link href="/guide/building-multi/" className="text-[#1E40AF] underline">ビル用マルチエアコンとは</Link>、排気の熱を利用する換気は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>、外気負荷を含む計算は<Link href="/guide/heat-load/" className="text-[#1E40AF] underline">熱負荷計算とは</Link>、冬の湿度の保ち方は<Link href="/guide/dry-air/" className="text-[#1E40AF] underline">エアコン暖房の乾燥対策</Link>でご説明しています。OAやSAなどの記号は<Link href="/guide/air-symbols/" className="text-[#1E40AF] underline">空調図面の記号の意味</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
