import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "国土交通省の公式資料";

const MLIT_SPEC = "https://www.mlit.go.jp/gobuild/content/001967513.pdf";
const MLIT_DESIGN = "https://www.mlit.go.jp/gobuild/content/002049379.pdf";
const MLIT_ABOUT = "https://www.mlit.go.jp/gobuild/content/001992225.pdf";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/hvac-duct/" },
  title: "ダクトとは｜空調ダクトの種類（長方形・スパイラル・フレキシブル）と圧力の区分・材料",
  description: "ダクトは、空気調和設備や換気設備で空気を送る管路です。国土交通省の公共建築工事標準仕様書（機械設備工事編）による低圧・高圧1・高圧2ダクトの区分、長方形ダクト・スパイラルダクト・フレキシブルダクトの違い、建築設備設計基準のダクト設計の考え方を公式資料（2026年12月15日確認）で整理しました。",
};

const faqs = [
  {
    q: "空調ダクトの材質は何ですか？",
    a: "国土交通省の公共建築工事標準仕様書（機械設備工事編）では、空気調和設備及び換気設備に使用するダクト（空調ダクト及び換気ダクト）は亜鉛鉄板製としています。排煙ダクトは、亜鉛鉄板製又は1.5mm以上の鋼板製で、特記がなければ亜鉛鉄板製です。",
  },
  {
    q: "低圧ダクトと高圧ダクトはどう分けられますか？",
    a: "通常の運転時におけるダクト内圧（常用圧力）で区分します。標準仕様書では、正圧＋500Pa以下・負圧−500Pa以内が低圧ダクト、＋500Paを超え＋1,000Pa以下・−500Paを超え−1,000Pa以内が高圧1ダクト、＋1,000Paを超え＋2,500Pa以下・−1,000Paを超え−2,000Pa以内が高圧2ダクトです。",
  },
  {
    q: "フレキシブルダクトはどこに使いますか？",
    a: "標準仕様書では、吹出口及び吸込口ボックスの接続用として使用するものとし、不燃材料で、可とう性、耐圧強度及び耐食性を有し、有効断面が損なわれないものとしています。保温を施すダクトに使用する場合は、断熱材付きのものとします。",
  },
  {
    q: "業務用エアコンでダクトを使うのはどの機種ですか？",
    a: "天井裏に室内機を隠し、ダクトを通して吹出口・吸込口から送風する天井埋込ダクト形・ビルトイン形などです。機種の特長は当サイトの「天井埋込ダクト形・ビルトイン形の業務用エアコン」でご説明しています。",
  },
];

const sources = [
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）第3編第1章第14節", url: MLIT_SPEC },
  { label: "国土交通省「建築設備設計基準 令和9年版」（PDF）第4編第3章 ダクト設備", url: MLIT_DESIGN },
  { label: "国土交通省「公共建築工事標準仕様書について」（PDF）", url: MLIT_ABOUT },
];

export default function HvacDuctPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "ダクトとは" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">ダクトとは｜空調ダクトの種類と圧力の区分・材料</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">ダクトは、空気調和設備や換気設備で、空調機から吹出口へ、また吸込口から空調機へ空気を送る管路です。国土交通省の公共建築工事標準仕様書（機械設備工事編）では、空調ダクト及び換気ダクトは亜鉛鉄板製とし、通常の運転時のダクト内圧により低圧ダクト・高圧1ダクト・高圧2ダクトに区分しています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">形状は、長方形ダクト、亜鉛鉄板をらせん状に巻いたスパイラルダクト、吹出口・吸込口ボックスとの接続に使うフレキシブルダクトなどがあります。ダクトは、空気の通風抵抗、漏れ量、騒音及び振動が少なく、内外の差圧で変形しない構造とされています。</p>
        </div>

        <DataTable
          caption="ダクトの区分（常用圧力・単位Pa）"
          head={["ダクト区分", "正圧", "負圧"]}
          rows={[
            ["低圧ダクト", "＋500以下", "−500以内"],
            ["高圧1ダクト", "＋500を超え＋1,000以下", "−500を超え−1,000以内"],
            ["高圧2ダクト", "＋1,000を超え＋2,500以下", "−1,000を超え−2,000以内"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」表3.1.13による。常用圧力とは、通常の運転時におけるダクト内圧をいいます。標準仕様書は主に一般的な事務庁舎の新築・増築に係る公共建築工事に適用されるもので、民間の工事は設計図書の仕様によります。2026年12月15日確認。"
        />

        <DataTable
          caption="ダクトの種類と標準仕様書の主な規定"
          head={["種類", "構造・用途", "主な規定"]}
          rows={[
            ["長方形ダクト", "アングルフランジ工法ダクト又はコーナーボルト工法ダクト", "縦横比は原則として4以下。コーナーボルト工法ダクトは長辺1,500mm以下に適用"],
            ["スパイラルダクト", "亜鉛鉄板をスパイラル状に甲はぜ掛け機械巻きした円形のダクト", "呼称寸法は内径基準で、内径の公差は呼称寸法に対し0〜＋2mm"],
            ["フレキシブルダクト", "吹出口及び吸込口ボックスの接続用", "不燃材料で、可とう性・耐圧強度・耐食性を有するもの。保温するダクトには断熱材付きのもの"],
            ["グラスウール製ダクト（円形）", "風量調節ダンパー等以降で、消音を考慮する低圧ダクトを吹出口ボックスへ単独で接続する場合", "JIS A 4009によるもので、内面の飛散防止処理を施したもの"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編第1章第14節「ダクト及びダクト附属品」による。2026年12月15日確認。"
        />

        <DataTable
          caption="ダクトの曲がり・断面の変形に関する規定"
          head={["項目", "規定"]}
          rows={[
            ["長方形ダクトの湾曲部の内側半径", "半径方向の幅の1/2以上。とれないときは、必要に応じてダクト内部に案内羽根を設ける"],
            ["スパイラルダクトの湾曲部の内側半径", "その半径以上"],
            ["断面を変形させるときの傾斜角度", "拡大部は15°以下、縮小部は30°以下（途中にコイル・フィルター等がある場合は拡大部30°以下、縮小部45°以下）"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」1.14.1「一般事項」による。やむを得ず傾斜角度を超える場合は、ダクト内部に整流板を設けるとしています。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">建築設備設計基準によるダクト設計の考え方</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダクト経路は、最も合理的な経路となるように選定し、適切な系統分けを行って、必要な箇所に風量調節ダンパーを設けます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>各部のダクト風量は、接続する各吹出口風量又は吸込口風量の累計とし、ダクト寸法は定圧法で選定します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダクトの抵抗は、全圧を基準として、直管ダクトの圧力損失と分岐・曲り部等の圧力損失を算定します。</span></li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">国土交通省「建築設備設計基準 令和9年版」第4編第3章「ダクト設備」による。官庁施設の建築設備の実施設計に適用される基準です。2026年12月15日確認。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">ダクトの先に付ける吹出口・吸込口は<Link href="/guide/diffuser/" className="text-[#1E40AF] underline">制気口とは</Link>、ダクトで室内機を隠す業務用エアコンは<Link href="/guide/type/duct/" className="text-[#1E40AF] underline">天井埋込ダクト形・ビルトイン形</Link>、ダクトを使う空調方式は<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、ダクトへ空気を送る大型の空調機は<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>、ダクト工事が含まれる工事の区分は<Link href="/guide/hvac-construction/" className="text-[#1E40AF] underline">空調設備工事とは</Link>でご説明しています。ダクトの接続部に設ける箱は<Link href="/guide/duct-chamber/" className="text-[#1E40AF] underline">チャンバーボックスとは</Link>、火災時にダクトを閉じる装置は<Link href="/guide/fire-damper/" className="text-[#1E40AF] underline">防火ダンパーとは</Link>、ダクトに接続する送風機は<Link href="/guide/sirocco-fan/" className="text-[#1E40AF] underline">シロッコファンとは</Link>をご覧ください。ダクトの抵抗と送風機の圧力は<Link href="/guide/static-pressure/" className="text-[#1E40AF] underline">静圧とは</Link>をご参照ください。直管と曲がりの計算例は<Link href="/guide/duct-pressure-loss/" className="text-[#1E40AF] underline">ダクトの圧力損失とは</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
