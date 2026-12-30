import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-30";
const SRC_LABEL = "国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/air-handling-unit/" },
  title: "エアハンドリングユニット（エアハン・AHU）とは｜仕組み・ユニット形とコンパクト形の違い・外調機との違い",
  description: "エアハンドリングユニット（エアハン・AHU）は、コイル・加湿器・送風機などを一つに納め、処理した空気をダクトで各室へ送る空調機です。構成機器の仕組み、ユニット形とコンパクト形空気調和機の違い、機種の風量、点検の時期を公式資料で整理しました。",
};

const faqs = [
  { q: "ユニット形空気調和機とエアハンドリングユニットは同じものですか？", a: "国土交通省の標準仕様書は、コイル・加湿器・送風機などを備える空調機を「ユニット形空気調和機」「コンパクト形空気調和機」と呼び、能力や風量の試験はJIS B 8632「エアハンドリングユニット」によるとしています。図面の記号は、ユニット形がACU、コンパクト形がACCです。" },
  {
    q: "エアハンドリングユニットとパッケージエアコンの違いは何ですか？",
    a: "エアハンドリングユニットは、別の場所に置いた熱源機器から冷水や温水を受け取り、空気を処理してダクトで送ります。パッケージエアコンは、室外機と室内機を冷媒配管でつなぐ個別空調です。冷媒を使う直膨式のエアハンドリングユニットもあります。",
  },
  {
    q: "エアハンドリングユニットとファンコイルユニットの違いは何ですか？",
    a: "エアハンドリングユニットは、機械室などに置いてダクトで複数の室へ空気を送ります。ファンコイルユニットは、室内や天井裏に置く小型の機器で、機械室やダクトのスペースが不要な一方、湿度の制御や空気の清浄度はダクト方式に比べて弱いとされています（ダイキン工業の用語集）。",
  },
  {
    q: "機械室がない建物にも設置できますか？",
    a: "天井内に組み込む天井ビルトイン形があります。ダイキン工業の製品は、処理風量1,200〜6,000㎥/hで、専用の機械室が不要と案内されています。",
  },
  {
    q: "エアハンドリングユニットで加湿はできますか？",
    a: "加湿器を組み込めます。国土交通省の標準仕様書は、加湿方式を水気化式又は蒸気噴霧式としています。",
  },
];

const sources = [
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
  { label: "ダイキン工業「エアハンドリングユニット一覧」※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/handling" },
  { label: "ダイキン工業「コンパクトエアハンドリングユニット」※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/handling/handling_comp" },
  { label: "ダイキン工業「ターミナルタイプ／天井ビルトイン形」（エアハンドリングユニット）※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/handling/handling_ceil" },
  { label: "ダイキン工業 セントラル空調・産業用プロセス冷却「用語集」※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/feature/dictionary" },
  { label: "ダイキン工業「直膨式外気処理エアハン」※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/handling/direct_expansion" },
  { label: "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001888832.pdf" },
  { label: "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001707660.pdf" },
];

export default function AirHandlingUnitPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "エアハンドリングユニット" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">エアハンドリングユニット（エアハン・AHU）とは｜構成機器と種類</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">エアハンドリングユニット（エアハン・AHU）は、コイル・加湿器・送風機・エアフィルターなどを一つのケーシングに納めた空調機です。冷凍機やボイラーなどから送られる冷温水で空気の温度と湿度を整え、ダクトで各室へ送ります。</p>
          <p className="text-gray-800 leading-relaxed mt-3">国土交通省の標準仕様書では「ユニット形空気調和機」「コンパクト形空気調和機」として仕様が定められています。大規模なビルのセントラル空調で使われます。</p>
        </div>

        <DataTable
          caption="エアハンドリングユニットの構成機器と役割"
          head={["機器", "役割", "公共建築工事の仕様の例"]}
          rows={[
            ["コイル", "冷水・温水・蒸気を通し、空気を冷やす・温める", "水用コイルの通過面風速は2.5m/s以下"],
            ["加湿器", "空気に湿り気を加える", "水気化式又は蒸気噴霧式"],
            ["ドレンパン", "コイルで生じた凝縮水を受けて排水する", "厚さ1.5mm以上のステンレス鋼板。呼び径32以上の排水管接続口"],
            ["送風機", "処理した空気を送り出す", "吐出口風速は、設計風量10,000㎥/h以下で15m/s以下"],
            ["ケーシング", "機器を納め、外部との熱の出入りを抑える", "断熱材を挟んだサンドイッチ構造。幅300mm以上・高さ500mm以上の点検口"],
            ["全熱交換器（組み込む場合）", "排気の熱を外気に移す", "回転形。停止時のバイパス運転ができる構造"],
          ]}
          note="仕様は国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」の「ユニット形空気調和機」による。役割は当サイトの整理です。民間の製品では仕様が異なる場合があります。2026年12月15日確認。"
        />

        <DataTable
          caption="ユニット形空気調和機とコンパクト形空気調和機の違い"
          head={["項目", "ユニット形空気調和機", "コンパクト形空気調和機"]}
          rows={[
            ["図面の記号", "ACU", "ACC"],
            ["対象の範囲", "騒音の表は設計風量30,000㎥/hまで。超える場合は工事ごとの仕様書による", "設計風量9,000㎥/h以下の床置形。給気用送風機の機外静圧は400Pa以下"],
            ["水用コイルの通過面風速", "2.5m/s以下", "3.0m/s以下"],
            ["送風機の吐出口風速", "15〜17m/s以下（設計風量により異なる）", "20m/s以下"],
            ["ドレンパン", "厚さ1.5mm以上、排水管は呼び径32以上", "厚さ0.8mm以上、排水管は呼び径25以上"],
            ["許容振動値", "全振幅15μm以下（垂直方向）", "全振幅10μm以下（垂直方向）"],
            ["能力・風量などの試験", "JIS B 8632「エアハンドリングユニット」", "JIS B 8632「エアハンドリングユニット」"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.7.1・1.7.2・1.7.8と、国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」の記号の表から当サイトが抜粋しました。2026年12月30日確認。"
        />

        <DataTable
          caption="エアハンドリングユニットの種類（ダイキン工業の例）"
          head={["種類", "処理風量", "機種タイプ・特徴"]}
          rows={[
            ["コンパクトエアハンドリングユニット", "2,400〜18,000㎥/h", "外気混合形、全外気形、環気ファン組込形、全熱交換器組込形"],
            ["大風量モジュールコンパクトエアハン", "24,000〜54,000㎥/h", "外気混合形、全外気形、環気ファン組込形"],
            ["超コンパクトエアハンドリングユニット", "1,200〜12,000㎥/h", "外気混合形、全外気形。更新の需要にも対応"],
            ["天井ビルトイン形", "1,200〜6,000㎥/h", "外気混合形、全外気形。天井内に組み込むため専用の機械室が不要"],
            ["標準形（ユニットタイプ）", "2,460〜84,000㎥/h", "垂直型、水平型"],
            ["直膨式外気処理エアハン", "3,600〜6,000㎥/h", "室外機とペアで接続する外気処理用"],
          ]}
          note="ダイキン工業「エアハンドリングユニット一覧」の掲載値による。2026年12月15日確認。"
        />

        <DataTable
          caption="許容騒音レベル（ユニット形空気調和機・全静圧300Pa以下）"
          head={["設計風量", "許容騒音レベル"]}
          rows={[
            ["6,000㎥/h以下", "60dB(A)"],
            ["6,000㎥/hを超え12,000㎥/h以下", "70dB(A)"],
            ["12,000㎥/hを超え18,000㎥/h以下", "70dB(A)"],
          ]}
          note="国土交通省の標準仕様書 表3.1.7から、全静圧300Pa以下の値を抜粋しました。機械室の位置を検討するときの参考になります。2026年12月15日確認。"
        />

        <DataTable
          caption="エアハンドリングユニットの点検の内容と時期（国の庁舎の例）"
          head={["点検する部分", "運転期間中に毎月", "冷房前と暖房前に加える項目"]}
          rows={[
            ["送風機", "ベルトの緩み・摩耗、軸受の異常音と給油、電動機の表面温度と電流", "羽根車の汚れ・腐食・回転バランス、電動機の絶縁抵抗"],
            ["コイル（熱交換器）", "―", "冷温水コイル・蒸気コイルの汚損、腐食、損傷"],
            ["加湿器", "作動の良否、汚れ・損傷。詰まりは必要に応じて清掃", "詰まりの点検と清掃"],
            ["ドレンパン・排水", "汚れ・さび・腐食（冷房の期間中）", "汚れ・さび・腐食（冷房の前）、排水の詰まり"],
            ["プレフィルター", "ろ材の詰まり・損傷、枠の変形・腐食", "―"],
            ["本体・固定部", "―", "亀裂・沈下、固定ボルトの緩み、外気取り入れ口の取付け"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」の4.4.4と表4.4.4を当サイトが要約しました。2026年12月30日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">導入・更新のときの確認事項</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">エアハンドリングユニットは、本体だけでなく、機械室・ダクト・冷温水配管・熱源機器を含めて計画します。次の点を設計者や施工業者にご確認ください（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>搬入経路と機械室の広さ。分割して搬入できる機種かどうか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>空調する範囲ごとの風量と、部屋ごとに風量を変える制御（VAV）の有無</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>外気をどの機器で処理するか。エアハンドリングユニットで外気を混合する方法と、外気専用の機器を置く方法があります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>納期。ダイキンのコンパクトタイプのイージーオーダー仕様は最短45日・最短90日で、改装内容により異なります。</span></li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連する設備のガイド</h2>
          <p className="text-sm text-gray-600 leading-relaxed">熱源を含む全体の仕組みは<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、室内に置く小型の空調機は<Link href="/guide/fan-coil-unit/" className="text-[#1E40AF] underline">ファンコイルユニットとは</Link>、外気専用の機器は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>、空気を送る経路は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、必要な能力の求め方は<Link href="/guide/heat-load/" className="text-[#1E40AF] underline">熱負荷計算とは</Link>、排気の熱を利用する換気は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>でご説明しています。内部の送風機に使われる多翼形の羽根は<Link href="/guide/sirocco-fan/" className="text-[#1E40AF] underline">シロッコファンとは</Link>をご参照ください。部屋ごとに風量を変える方式は<Link href="/guide/vav-cav/" className="text-[#1E40AF] underline">CAV・VAVとは</Link>をご覧ください。図面にある空気の記号は<Link href="/guide/air-symbols/" className="text-[#1E40AF] underline">SA・RA・OA・EAの意味</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
