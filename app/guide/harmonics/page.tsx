import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "東京電力パワーグリッド・国土交通省の公式資料";

const TEPCO = "https://www.tepco.co.jp/pg/consignment/workshop/procedure/high-pressure/harmonic/index-j.html";
const TEPCO_ZIP = "https://www.tepco.co.jp/pg/consignment/workshop/procedure/high-pressure/harmonic/pdf/20250529_harmonic.zip";
const MLIT_DESIGN = "https://www.mlit.go.jp/gobuild/content/002049379.pdf";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/harmonics/" },
  title: "高調波対策とは｜業務用エアコン（インバーター機）の高調波と高圧受電の流出電流計算書・リアクトル",
  description: "高調波は、エアコン等のインバーター機器から発生し、電圧がひずんで電気機器に悪影響を及ぼす現象です。高圧受電の建物で空調機を新設・更新するときの高調波流出電流計算書、1kWあたりの上限値、リアクトル付きの発生率を東京電力パワーグリッドの公式資料（2026年12月15日確認）で整理しました。",
};

const faqs = [
  {
    q: "業務用エアコンを入れ替えるときに高調波の手続きは必要ですか？",
    a: "東京電力パワーグリッドは、高圧又は特別高圧で受電するお客さまが高調波発生機器を新設・増設または更新する場合、「高圧又は特別高圧で受電する需要家の高調波抑制対策ガイドライン」に基づいて協議するとして、高調波流出電流計算書の提出を求めています。カタログや仕様書に「ガイドラインの対象」と記載されている機器は漏れなく記入し、内容が不明な場合はメーカー等に確認するよう案内しています。",
  },
  {
    q: "計算した流出電流が上限値を超えたらどうなりますか？",
    a: "受電設備から流出する高調波電流値がガイドラインの上限値を超える場合、東京電力パワーグリッドはお客さまに高調波電流流出防止対策をお願いするとしています。",
  },
  {
    q: "リアクトルを付けると高調波はどのくらい減りますか？",
    a: "東京電力パワーグリッドの計算資料では、冷凍空調機などの三相ブリッジ（コンデンサ平滑）回路の第5次高調波電流発生率は、リアクトルなし65.0％、ACL付38.0％、DCL付30.0％、ACL＋DCL付28.0％です。実際の値は機器ごとにメーカーへ確認します。",
  },
  {
    q: "進相コンデンサはなぜ問題になるのですか？",
    a: "東京電力パワーグリッドの説明では、エアコン等のインバーター機器から発生した高調波は、直列リアクトル無しの進相コンデンサの作用で増幅されて系統へ流出します。このため、直列リアクトル無し進相コンデンサの開放をお願いする場合があり、設備更新の際は直列リアクトルを付けた進相コンデンサの設置を求めています。",
  },
];

const sources = [
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF・2027年1月1日確認）", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
  { label: "東京電力パワーグリッド「高調波流出電流計算書の提出」", url: TEPCO },
  { label: "東京電力パワーグリッド「高調波流出電流計算書」（ZIP：「高調波流出電流計算書」に基づく協議のお願い・高調波発生機器からの高調波流出電流計算資料ほか）", url: TEPCO_ZIP },
  { label: "国土交通省「建築設備設計基準 令和9年版」（PDF）第2編 受変電設備", url: MLIT_DESIGN },
];

export default function HarmonicsPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "高調波対策" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">高調波対策とは｜業務用エアコンの高調波と流出電流計算書・リアクトル</h1>
        <UpdatedNote checked="2027-01-01" label="国土交通省の公式資料（東京電力パワーグリッドの資料は2026年12月15日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">高調波は、使用する電気（電圧）がひずむことで電気機器に悪影響を及ぼす現象です。東京電力パワーグリッドは、高調波はエアコン等の家電機器、パソコン等のOA機器、産業用機器など、高効率・省エネルギーの観点で普及した半導体応用機器から発生すると説明しています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">高圧又は特別高圧で受電する建物で、インバーター式の業務用エアコンなどの高調波発生機器を新設・増設・更新するときは、「高圧又は特別高圧で受電する需要家の高調波抑制対策ガイドライン」に基づいて高調波流出電流計算書を提出し、電力会社（一般送配電事業者）と協議します。流出する高調波電流値が上限値を超える場合は、流出防止対策を求められます。</p>
        </div>

        <DataTable
          caption="契約電力1kWあたりの高調波流出電流の上限値（mA/kW）"
          head={["受電電圧", "5次", "7次", "11次", "13次", "17次", "19次", "23次", "25次"]}
          rows={[
            ["6.6kV", "3.5", "2.5", "1.6", "1.3", "1.0", "0.9", "0.76", "0.70"],
            ["22kV", "1.8", "1.3", "0.82", "0.69", "0.53", "0.47", "0.39", "0.36"],
            ["33kV", "1.2", "0.86", "0.55", "0.46", "0.35", "0.32", "0.26", "0.24"],
          ]}
          note="東京電力パワーグリッド「高調波発生機器からの高調波流出電流計算資料」の「契約電力1kWあたりの高調波流出電流上限値」による（66kV以上の値は資料をご確認ください）。契約電力が500kW未満の場合は、参考資料「契約電力の算定方法」で算定した値を計算書に記入します。2026年12月15日確認。"
        />

        <DataTable
          caption="冷凍空調機など（汎用インバーター）の高調波電流発生率（％）"
          head={["回路種別", "リアクトル", "換算係数", "5次", "7次", "11次", "13次"]}
          rows={[
            ["三相ブリッジ（コンデンサ平滑）", "なし", "3.4", "65.0", "41.0", "8.5", "7.7"],
            ["三相ブリッジ（コンデンサ平滑）", "ACL付", "1.8", "38.0", "14.5", "7.4", "3.4"],
            ["三相ブリッジ（コンデンサ平滑）", "DCL付", "1.8", "30.0", "13.0", "8.4", "5.0"],
            ["三相ブリッジ（コンデンサ平滑）", "ACL＋DCL付", "1.4", "28.0", "9.1", "7.2", "4.1"],
            ["単相ブリッジ（コンデンサ平滑）", "なし", "2.3", "50.0", "24.0", "5.1", "4.0"],
            ["単相ブリッジ（コンデンサ平滑）", "ACL付", "0.35", "6.0", "3.9", "1.6", "1.2"],
          ]}
          note="東京電力パワーグリッド「高調波発生機器からの高調波流出電流計算資料」の「機器明細・発生量算定計算諸元」による（主な適用例：汎用インバータ・エレベータ・冷凍空調機ほか一般）。ACLは交流リアクトル、DCLは直流リアクトルです。個々の機器の値はメーカーにご確認ください。2026年12月15日確認。"
        />

        <DataTable
          caption="国の仕様書が示すインバーターの高調波対策（いずれかによる）"
          head={["対策", "内容"]}
          rows={[
            ["換算係数を下げた機器", "高調波抑制ガイドラインと技術指針による換算係数Kiを1.8以下にする。交流側リアクトル（ACL）で1.8とする対策は除く"],
            ["JISの限度値を適用した機器", "JIS C 61000-3-2（1相当たりの入力電流が20A以下の機器の高調波電流の限度値）が適用された機器を使う"],
            ["入力力率の高い機器", "基本波力率が1のときの入力力率が0.94以上のインバータ制御装置を使う"],
            ["直流リアクトル等との組合せ", "基本波力率が1のときの入力力率が0.94以上となるように、直流リアクトル（DCL）等と組み合わせる"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第2編1.2.2「機器附属盤」(5)をもとに要約。設計図書に個別の指定（特記）がない場合の定めで、国の建築工事を対象にした仕様書です。2027年1月1日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">空調機の更新で対策を確認する順序</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">上の仕様書は、冷房能力14kW以上のパッケージエアコンの制御盤にも、この規定を使うとしています。機種を選ぶときは、リアクトルが内蔵か別売りか、換算係数がいくつかを仕様書やメーカーの回答で確かめます。リアクトルなしの換算係数は3.4、DCL付は1.8で、ほぼ半分の値です（上の表による）。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同じ仕様書は、高調波とは別に、高周波ノイズの対策として入力側に零相リアクトルなどを設けるとしています。本体に内蔵されている機種は除きます。高調波用のリアクトルとは目的が異なるため、見積書では分けて確認してください。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">計算書を出すときの注意点</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>カタログ・仕様書などに「ガイドラインの対象」である旨が記載されている機器は、漏れなく記入します。内容が不明な場合はメーカー等へ確認します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>主たる使用機器が空調や照明等の建物（事務所、ホテル、店舗、学校、病院等）は、技術指針に記載されている最大稼働率を適用できます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>負荷設備の内容が未定の場合は、後日、計算書を提出します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>受電設備の進相コンデンサには、原則として直列リアクトルを設けます。国土交通省の建築設備設計基準も、コンデンサ突入電流抑制及び高調波電流流出抑制として直列リアクトルを設け、電力系統への高調波の流出による影響を検討して必要な対策を行うとしています。</span></li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">東京電力パワーグリッド「高調波流出電流計算書の提出」「『高調波流出電流計算書』に基づく協議のお願い」、国土交通省「建築設備設計基準 令和9年版」による。東京電力パワーグリッド以外の供給区域の手続きは、各地域の一般送配電事業者にご確認ください。2026年12月15日確認。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">業務用エアコンの電気代の目安は<Link href="/guide/electricity-cost/" className="text-[#1E40AF] underline">業務用エアコンの電気代</Link>、入れ替え工事の区分は<Link href="/guide/hvac-construction/" className="text-[#1E40AF] underline">空調設備工事とは</Link>、ビルの電力を見える化する仕組みは<Link href="/guide/bems/" className="text-[#1E40AF] underline">BEMSとは</Link>でご説明しています。三相と単相の違いや電流の計算は<Link href="/guide/power-supply/" className="text-[#1E40AF] underline">業務用エアコンの電源</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
