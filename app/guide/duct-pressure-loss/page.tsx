import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "国土交通省・国土技術政策総合研究所・建築研究所の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/duct-pressure-loss/" },
  title: "ダクトの圧力損失とは｜直管と曲がりの計算式・径別の計算例と減らし方",
  description: "ダクトの圧力損失は、空気が流れるときに失う圧力で、直管の摩擦抵抗と曲がり・分岐などの局部抵抗の合計です。計算式と記号の意味、ダクト径100〜200mmの計算例、送風機の選定手順、圧力損失を抑える寸法の規定を整理しました。",
};

const faqs = [
  {
    "q": "ダクトの圧力損失と静圧は同じ意味ですか？",
    "a": "別の量です。圧力損失は空気が流れる間に失う圧力で、静圧は空気がダクトの壁を押す圧力です。送風機やエアコンには、ダクト側の圧力損失に見合う静圧が求められます。"
  },
  {
    "q": "長方形のダクトはどう計算しますか？",
    "a": "円形ダクトの直径に換算した値（相当直径）を使って計算する方法が一般的です。縦横比が大きくなるほど、同じ断面積でも空気が触れる壁の面積が増え、損失が大きくなります。"
  },
  {
    "q": "圧力損失を減らすには、どこから見直せばよいですか？",
    "a": "径を大きくする効果が最も大きく、次に経路を短くする、急な曲がりを減らす順に検討します。既存の建物では天井裏の寸法に制約があるため、風量の見直しや清掃とあわせて施工業者にご相談ください。"
  },
  {
    "q": "曲がりの係数ζは、いくつを使えばよいですか？",
    "a": "形状と寸法で変わるため、部材のメーカーの資料か設計用の便覧の値を使います。当サイトでは根拠を示せる一覧を確認できていないため、代表値は掲載していません。"
  }
];

const sources = [
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  },
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土技術政策総合研究所「自立循環型住宅の設計建設支援システム開発」第10章 設計支援システム（PDF）",
    "url": "https://www.nilim.go.jp/lab/icg/jiritsu/vol2/vol2_05_chapter10.pdf"
  },
  {
    "label": "建築研究所 付録5B「換気設備の設計風量の計算方法」（PDF）",
    "url": "https://www.kenken.go.jp/becc/documents/house/5-B_20140221.pdf"
  }
];

export default function DuctPressureLossPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "ダクトの圧力損失" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">ダクトの圧力損失とは｜計算式と径別の計算例</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">ダクトの圧力損失は、空気がダクトを通るときに失う圧力のことで、単位はPa（パスカル）です。直管部は「λ×（L÷d）×動圧」、曲がりや分岐は「ζ×動圧」で求め、空気が通る経路に沿って合計します。動圧は「空気の密度×風速の2乗÷2」です。</p>
          <p className="text-gray-800 leading-relaxed mt-3">同じ風量なら、ダクトが細いほど風速が上がり、損失は急に大きくなります。毎時300㎥を10m送る条件で当サイトが計算すると、内径150mmでは約27Pa、内径100mmでは約203Paです（摩擦抵抗係数0.03と仮定）。</p>
        </div>

        <DataTable
          caption="ダクトの圧力損失の計算式と記号"
          head={["対象", "計算式", "記号の意味"]}
          rows={[
            ["直管部（摩擦抵抗）", "ΔPr＝λ×（L÷d）×（ρ×u²÷2）", "λ：摩擦抵抗係数、L：ダクトの長さ（m）、d：ダクトの直径（m）"],
            ["曲がり・拡大・縮小など（局部抵抗）", "ΔPs＝ζ×（ρ×u²÷2）", "ζ：局部抵抗係数。部材の形状ごとに異なる"],
            ["動圧（共通の項）", "ρ×u²÷2", "ρ：空気の密度（常温で約1.2kg/㎥）、u：風速（m/s）"],
            ["経路全体", "直管部の合計＋局部抵抗の合計＋機器や端末の抵抗", "吹出口・吸込口・フィルターなどは製品の資料の値を使う"],
          ]}
          note="直管部と局部抵抗の式は国土技術政策総合研究所の資料（式10.4.14・10.4.15）による。資料では比重量γと重力加速度gで表しており、γ÷gを空気の密度ρに置き換えて記載しています。経路全体の行は当サイトの整理です。2026年12月17日確認。"
        />
        <DataTable
          caption="内径別の計算例（風量300㎥/h・直管10m・λ＝0.03）"
          head={["ダクトの内径", "風速", "動圧", "直管10mの圧力損失"]}
          rows={[
            ["100mm", "約10.6m/s", "約67.5Pa", "約203Pa"],
            ["125mm", "約6.8m/s", "約27.7Pa", "約66Pa"],
            ["150mm", "約4.7m/s", "約13.3Pa", "約27Pa"],
            ["200mm", "約2.7m/s", "約4.2Pa", "約6Pa"],
          ]}
          note="空気の密度を1.2kg/㎥、摩擦抵抗係数を0.03として当サイトが計算した値です。曲がりや吹出口の抵抗は含みません。実際の係数はダクトの種類と風量で変わるため、設計には製品の値をお使いください。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">風量とダクト径を変えたときの変わり方</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">摩擦抵抗係数が一定とみなせる範囲では、直管の圧力損失は風量の2乗に比例し、直径の5乗に反比例します。風量を1.2倍にすると約1.44倍、直径を半分にすると約32倍です。厨房の排気量や換気量を増やす改修で、既存のダクトをそのまま使うと風が出ない場合があるのは、このためです。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">摩擦抵抗係数は、ダクトの内面の状態で変わります。国土技術政策総合研究所の資料では、2004年にメーカーへ照会した呼び径50〜150mmのフレキシブルダクトの値が0.025〜0.055の範囲に分布していました。仮に0.055を使うと、上の表の150mmの例は約27Paから約49Paになります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">設計で使う手順</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の建築設備設計基準は、ダクトの寸法を定圧法で選び、抵抗は全圧を基準に、直管の圧力損失と分岐・曲り部などの圧力損失を算定すると定めています。定圧法は、1m当たりの圧力損失をそろえて各部の寸法を決める方法です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">送風機との組み合わせは、建築研究所が公開している住宅のダクト式換気設備の手順が参考になります。要点を順に並べると、次のとおりです。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>各室の風量の目標値を決め、合計の風量を求めます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>屋外の端末から送風機を通って室内の端末に至る経路のうち、圧力損失が最大になる経路を選び、合計を計算します。候補が複数あれば、すべて計算します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>合計風量と合計圧力損失の点を、送風機の風量と静圧の特性曲線の図に書き込みます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>点が曲線より下にあれば、その風量を設計風量とします。上にある場合は、送風機の設定や機種、又はダクトの設計を見直します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>経路ごとの差は、ダンパーの開度の計算や現場での調整でそろえます。</span></li>
          </ul>
        </section>
        <DataTable
          caption="圧力損失に関係する寸法の規定（公共建築工事標準仕様書）"
          head={["項目", "規定"]}
          rows={[
            ["長方形ダクトの縦横比", "原則として4以下"],
            ["長方形ダクトの曲がりの内側半径", "半径方向の幅の2分の1以上。とれないときは、必要に応じて案内羽根を設ける"],
            ["スパイラルダクトの曲がりの内側半径", "ダクトの半径以上"],
            ["断面を変えるときの傾斜角度", "拡大部は15度以下、縮小部は30度以下（途中にコイルやフィルターなどがある場合は30度以下・45度以下）"],
            ["フレキシブルダクト", "吹出口・吸込口ボックスの接続用として1.5m以下で使用し、有効断面を損なわないように取り付ける"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編による。公共建築工事に適用される仕様で、民間の工事では契約の仕様によります。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">既存のダクトで風量が足りないときの確認</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>フィルターや吹出口の汚れ、閉まりかけたダンパーがないか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>フレキシブルダクトに、つぶれ・たるみ・急な折れがないか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>増設や間仕切りの変更で、経路が設計時より長くなっていないか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>送風機やエアコンの静圧の設定が、ダクトの抵抗に合っているか</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">静圧と動圧の違いやカタログの機外静圧の読み方は<Link href="/guide/static-pressure/" className="text-[#1E40AF] underline">静圧とは</Link>、ダクトの種類は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、送風機は<Link href="/guide/sirocco-fan/" className="text-[#1E40AF] underline">シロッコファンとは</Link>でご説明しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
