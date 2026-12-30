import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-30";
const SRC_LABEL = "国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/expansion-tank/" },
  title: "膨張タンクとは｜役割と開放式（開放形）・密閉式（密閉形）の違い、膨張量の計算・点検",
  description: "膨張タンクは、冷温水の温度変化で増減する水の体積を吸収する装置です。開放式（開放形）と密閉式（密閉形隔膜式）の違い、膨張管の役割、水量1,000L当たりの膨張量、標準図の容量と寸法、点検項目を国土交通省の資料などで整理しました。",
};

const faqs = [
  { q: "膨張管と膨張タンクの違いは何ですか？", a: "膨張タンクは、水の体積が増えた分を受け入れる容器です。膨張管は、冷温水の配管と膨張タンクをつなぐ管を指します。国土交通省の標準図では、開放形膨張タンクに膨張管のほか、通気管・給水管・オーバーフロー管・排水管をつなぎます。" },
  {
    "q": "業務用エアコン（パッケージエアコン）にも膨張タンクはありますか？",
    "a": "室内機と室外機の間に冷媒を流す方式では、冷温水の配管がないため、この用途の膨張タンクは使いません。チラーや吸収冷温水機などで作った冷温水を、ファンコイルユニットや空調機へ循環させる設備に設けます。"
  },
  {
    "q": "膨張タンクがあれば、逃し弁は不要ですか？",
    "a": "不要にはなりません。国土交通省の標準図は、密閉形隔膜式膨張タンクの配管について、熱源機器又は回路に逃し弁を取り付けるとしています。"
  },
  {
    "q": "密閉形はどこを点検すればよいですか？",
    "a": "本体の腐食や漏れ、圧力計の指示、逃し弁の漏れなどです。空気室の圧力が下がると膨張分を吸収できる量が減るため、圧力の管理も大切です。点検と圧力の調整は、設備の保守業者にご依頼ください。"
  },
  {
    "q": "冷水だけの配管にも必要ですか？",
    "a": "冷水でも、停止中に室温まで温まれば体積が増えます。国土交通省の建築設備設計基準は、冷温水管に膨張タンクや膨張管などを設けるとしています。"
  }
];

const sources = [
  {
    "label": "ダイキン工業 セントラル空調・産業用プロセス冷却「用語集」※2026年12月16日確認",
    "url": "https://www.ac.daikin.co.jp/central/feature/dictionary"
  },
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001888832.pdf"
  },
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  },
  {
    "label": "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001707660.pdf"
  }
];

export default function ExpansionTankPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "膨張タンク" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">膨張タンクとは｜開放形と密閉形の違いと膨張量の計算</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">膨張タンクは、配管の中の水が温度で膨張・収縮する分を吸収する水槽です。温水暖房や給湯のほか、冷水を循環させる冷房設備にも設けます。水が冷えて縮んだときや、水が減ったときに、配管へ空気が入るのを防ぐ役割もあります（ダイキン工業）。</p>
          <p className="text-gray-800 leading-relaxed mt-3">形は、水面が大気に開放された開放形と、ゴムの膜で水と空気を仕切る密閉形隔膜式の2つに大別できます。配管内の水1,000Lを10℃から60℃に温めると、体積は約17L増えます（当サイトの計算）。この増加分の逃げ場がないと、配管や機器に大きな圧力がかかります。</p>
        </div>

        <DataTable
          caption="開放形と密閉形隔膜式の違い"
          head={["項目", "開放形膨張タンク", "空調用密閉形隔膜式膨張タンク"]}
          rows={[
            ["水と大気の関係", "通気管を通じて大気に開放", "隔膜で空気室と仕切る"],
            ["膨張分の吸収", "タンク内の水位が上がる", "空気室の空気が圧縮される"],
            ["構造", "膨張管・通気管・給水管・オーバーフロー管・排水管の接続口と、液面制御装置の取付座", "ダイヤフラム式又はブラダー式。空気圧調整弁を備える"],
            ["本体の材質", "鋼板（内面はエポキシ樹脂ライニング）又はステンレス鋼板SUS304", "一般構造用圧延鋼材など、JISに定める鋼材"],
            ["使用温度", "標準仕様書の当該項目に記載なし", "最高使用温度100℃未満"],
            ["試験", "据付け後に満水試験", "使用圧力の1.3倍以上の圧力で水圧又は気密試験"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.13.5・1.13.6・1.13.10・2.1.20・2.1.21による。膨張分の吸収の欄は当サイトの説明です。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">膨張管とは｜膨張タンクにつなぐ管</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">膨張管は、冷温水の配管と膨張タンクをつなぐ管です。国土交通省の建築設備設計基準は、冷温水管に膨張タンク、膨張管、エア抜管、エア抜弁などを設けるとしています。標準仕様書の保温の表では、膨張管も温水管や冷温水管に含めて扱います。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">標準仕様書の表記は「開放形」と「密閉形隔膜式」です。このページでは、開放式・開放型を開放形、密閉式を密閉形隔膜式と同じものとして説明しています。</p>
        </section>

        <DataTable
          caption="膨張タンクにつなぐ管と付属する部品"
          head={["形", "標準図にある管・部品", "標準図の注意書き"]}
          rows={[
            ["開放形（開放式）", "膨張管、通気管（防虫網付き）、給水管と手動給水管、オーバーフロー管（防虫網付き）、排水管、液面制御装置の取付座", "給水口とオーバーフロー口の間に吐水口空間を設ける"],
            ["密閉形隔膜式（密閉式）", "システム接続口、空気圧調整弁、圧力計、逃し弁、溶解栓、排水用の弁", "温水温度が100℃を超えるおそれがある場合は溶解栓を2個取り付ける。熱源機器又は回路に逃し弁を取り付ける"],
          ]}
          note="国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」の「膨張タンク廻り配管要領」「密閉形隔膜式膨張タンク廻り配管要領」を当サイトが要約しました。2026年12月30日確認。"
        />

        <DataTable
          caption="水1,000L当たりの膨張量（計算値）"
          head={["水温の変化", "膨張量", "想定する使い方の例"]}
          rows={[
            ["7℃から12℃", "約0.4L", "冷水の往きと還りの温度差"],
            ["5℃から35℃", "約6.0L", "冷水配管が夏に停止して温まる場合"],
            ["10℃から45℃", "約9.6L", "低めの温度の温水暖房"],
            ["10℃から60℃", "約16.8L", "温水暖房"],
            ["10℃から80℃", "約28.7L", "高めの温度の温水暖房"],
          ]}
          note="水の密度の近似式（Kell、1975年）による1気圧での値から、当サイトが計算しました。不凍液を使う配管では膨張量が変わります。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">タンクの容量は配管全体の水量で決まる</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の建築設備設計基準は、給湯用の密閉形隔膜式膨張タンクの容量を、装置内の全水量に対する膨張量に基づいて算定するとしています。機器の能力だけでは決まらず、配管・熱源機・空調機の中の水をすべて合計します。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">密閉形では、膨張量と同じ容量のタンクでは足りません。空気を圧縮して場所を空けるためです。空気室の圧力が絶対圧で0.2MPaから0.4MPaまで上がってよい場合、空気の体積は半分になるので、膨張量16.8Lに対して約33.6Lが目安になります。これは仕組みを示す当サイトの試算で、実際の機種はメーカーの選定方法でお選びください。</p>
        </section>
        <DataTable
          caption="開放形膨張タンクの容量と寸法（国土交通省の標準図）"
          head={["記号", "容量", "内法寸法（A×B×H）", "膨張口", "オーバーフロー"]}
          rows={[
            ["TE-100", "100L", "500×500×700mm", "25", "25"],
            ["TE-200", "200L", "600×600×900mm", "25", "25"],
            ["TE-300", "300L", "700×600×1,000mm", "32", "32"],
            ["TE-500", "500L", "800×800×1,100mm", "32", "32"],
            ["TE-750", "750L", "900×900×1,200mm", "40", "40"],
            ["TE-1000", "1,000L", "1,000×1,000×1,300mm", "40", "40"],
          ]}
          note="国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」の膨張タンクの表から抜粋。膨張口とオーバーフローは接続口の呼び径です。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">点検する項目</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の建築保全業務共通仕様書は、開放形膨張タンクについて、次の点検を1年ごとの周期で示しています。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>基礎・架台・固定金具のさび、損傷、緩み</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>本体の腐食、漏れ、保温材の脱落</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>内部の付着物や堆積物、保護塗装の剥離</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>管と弁の漏れ、弁の作動</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ボールタップなど液面制御装置の作動と水位</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">密閉形隔膜式は別の表で、運転期間の前や運転中に行う点検が定められています。圧力計が正常な値を示しているか、逃し弁に漏れがないか、溶解栓が劣化していないかなどが対象です。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷温水を使う空調の全体像は<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、冷温水を受け取る室内側の機器は<Link href="/guide/fan-coil-unit/" className="text-[#1E40AF] underline">ファンコイルユニットとは</Link>、冷却水側の設備は<Link href="/guide/cooling-tower/" className="text-[#1E40AF] underline">冷却塔とは</Link>、冷水を作る熱源の一つは<Link href="/guide/absorption-chiller/" className="text-[#1E40AF] underline">吸収式冷凍機とは</Link>でご説明しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
