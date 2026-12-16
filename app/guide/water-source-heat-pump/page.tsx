import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "国土交通省・環境省・建築研究所の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/water-source-heat-pump/" },
  title: "水熱源ヒートポンプとは｜空気熱源との違いと熱源水の種類・導入前の確認",
  description: "水熱源ヒートポンプは、外気の代わりに水と熱をやり取りして冷暖房を行うヒートポンプです。空気熱源との違い、冷却塔・地下水・地中熱・下水熱といった熱源水の種類、環境省の資料にある消費電力の比較と設置費用の目安を整理しました。",
};

const faqs = [
  {
    "q": "水冷式のエアコンと水熱源ヒートポンプは同じですか？",
    "a": "重なる部分がありますが、同じとは限りません。水冷式は冷房時の熱を水に捨てる方式を広く指し、冷房専用の機種も含みます。水熱源ヒートポンプは、水から熱を取り込む暖房運転もできるものを指すのが一般的です。"
  },
  {
    "q": "ファンコイルユニットとは何が違いますか？",
    "a": "ファンコイルユニットは、別の熱源機で作った冷水や温水を通して室内の空気を冷やしたり暖めたりする機器で、圧縮機を持ちません。水熱源ヒートポンプは機器の中に圧縮機と冷媒の回路があり、水は熱を捨てたり取ったりする相手として使います。"
  },
  {
    "q": "地中熱ヒートポンプも水熱源に入りますか？",
    "a": "地中の管に水や不凍液を循環させる方式では、ヒートポンプ側から見ると水や不凍液が熱源になります。省エネルギー基準の計算でも、地中熱交換器から戻る熱源水の温度を使って機器の性能を求めます。"
  },
  {
    "q": "店舗の小さなエアコンでも選べますか？",
    "a": "選択肢は空気熱源の機種が中心です。水熱源は、熱源水の配管や井戸、地中熱交換器などの設備が前提になるため、建物の設備を確かめてから検討してください。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "建築研究所「平成28年省エネルギー基準 一次エネルギー消費量算定方法の解説（非住宅建築物）」第2章 空気調和設備",
    "url": "https://webpro-nr.github.io/BESJP_EngineeringReference/EngineeringReference_chapter02.html"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「地中熱利用等の熱を有効利用する熱源装置の導入」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_60.pdf"
  },
  {
    "label": "環境省 地中熱ヒートポンプシステムのパンフレット（PDF）",
    "url": "https://www.env.go.jp/water/jiban/heatpump-sys_pamph.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「下水の温度差エネルギーの利用」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/02_gesui_023.pdf"
  }
];

export default function WaterSourceHeatPumpPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "水熱源ヒートポンプ" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">水熱源ヒートポンプとは｜空気熱源との違いと熱源水の種類</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">水熱源ヒートポンプは、水を相手に熱を捨てたり取り込んだりして、冷房と暖房を行うヒートポンプです。一般的なエアコンは室外機で外の空気と熱をやり取りする空気熱源で、ここが大きな違いになります。</p>
          <p className="text-gray-800 leading-relaxed mt-3">熱源にする水には、冷却塔などで温度を保つ循環水、地下水、地中に埋めた管を通る水や不凍液、下水などがあります。外気より夏は低く冬は高い温度の水を使えると、少ない電力で運転できます。</p>
        </div>

        <DataTable
          caption="空気熱源と水熱源の違い"
          head={["比べる点", "空気熱源", "水熱源"]}
          rows={[
            ["熱をやり取りする相手", "外の空気", "冷却塔などの循環水、地下水、地中の管を通る水など"],
            ["屋外側の設備", "室外機（空気と熱交換するファンと熱交換器）", "冷却塔、井戸、地中の熱交換器、ポンプと水配管など"],
            ["効率に影響する温度", "外気温度", "機器に入る熱源水・冷却水の温度"],
            ["能力を示す条件の例（冷房）", "外気の乾球温度35℃（空気熱源ヒートポンプユニット）", "冷却水の入口温度30℃（水冷チリングユニット）"],
            ["暖房時の霜", "外気の温度と湿度により室外機に付く場合がある", "外気と直接熱交換しないため、室外機の霜の問題はない"],
            ["主な管理の対象", "室外機の周囲の空間、熱交換器の汚れ", "水質、流量、ポンプ、凍結の防止"],
          ]}
          note="能力の条件は国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編の該当項目、温度の扱いは建築研究所の解説による。ほかの行は当サイトの整理です。水冷チリングユニットの冷房の条件は、水で排熱する機器の例として載せています。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">冷房と暖房で水がどう働くか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷房では、室内から集めた熱を熱源水に捨てます。暖房では逆に、熱源水から熱をくみ上げて室内へ送ります。環境省の資料は、冷房時は熱を捨てる先の温度が低いほど、暖房時は熱を取る先の温度が高いほど効率が良いと説明しています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">建物の中で冷房と暖房が同時に必要な場合、共通の熱源水の管に複数の水熱源機をつなぐと、冷房で出た熱を暖房側で使える構成もあります。ただし、熱源水の温度が使用範囲を外れないように、冷却塔や加熱用の機器で調整する必要があります（当サイトの整理）。</p>
        </section>
        <DataTable
          caption="熱源水の種類と確認事項"
          head={["種類", "仕組み", "導入前の確認"]}
          rows={[
            ["冷却塔などの循環水", "建物内を循環する水の温度を、冷却塔や加熱用の機器で保つ", "冷却塔の設置場所、水質の管理と清掃"],
            ["地中熱（クローズドループ）", "深さ20〜100m程度の地中熱交換器に不凍液などを循環させる", "掘削の場所と費用。環境省の資料では設置場所を問わない方式と説明"],
            ["地下水（オープンループ）", "井戸からくみ上げた地下水をヒートポンプで熱交換する", "水質が良く、地下水障害のおそれがないこと。地下水の採取の規制"],
            ["下水熱", "季節による変動が小さい下水の熱を回収する", "必要な熱量を採れるかの事前調査、予備の熱源"],
          ]}
          note="地中熱・地下水は環境省のパンフレット、下水熱は環境省「温室効果ガス排出削減等指針」の対策資料による。循環水の行と、規制の確認は当サイトの整理です。2026年12月17日確認。"
        />
        <DataTable
          caption="消費電力の比較例（環境省の資料）"
          head={["対象", "置き換え前", "置き換え後", "削減率"]}
          rows={[
            ["東京都内の小規模オフィスの事例をもとにした試算（地中熱）", "19,180kWh/年", "9,782kWh/年", "49%"],
            ["処理能力1日45万㎥の下水処理場の空調（下水熱）", "420千kWh/年", "336千kWh/年", "20%"],
          ]}
          note="環境省「温室効果ガス排出削減等指針」の対策資料の試算。地中熱は空冷ヒートポンプ式からの更新、下水熱は従来の空調との比較です。想定条件での計算であり、建物ごとの効果を示すものではありません。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">設置費用の目安と、向いている建物</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">環境省の地中熱のパンフレットは、事業者への聞き取りによる設置費用として、クローズドループ方式で出力1kW当たり25〜60万円程度、オープンループ方式で10〜30万円程度を挙げています。2011年末までの設置件数を載せた当時の資料のため、現在の金額は見積もりでの確認が必要です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">検討しやすいのは、室外機の置き場所や排熱の行き先に制約がある建物、年間を通じて空調の時間が長い建物、既に冷却塔や熱源水の配管がある建物です。既存の水熱源機を更新する場合は、次の点を業者にお伝えください（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>熱源水の温度と流量、配管の材質と使用年数</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷却塔・ポンプ・加熱用の機器を、ビル側と入居者側のどちらが管理しているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>熱源水を使える時間帯と、時間外の費用の扱い</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>空気熱源の機種に替える場合の、室外機の置き場所と電気容量</span></li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">水を冷やす装置は<Link href="/guide/cooling-tower/" className="text-[#1E40AF] underline">冷却塔とは</Link>、建物全体の方式は<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、冷媒が熱を運ぶ仕組みは<Link href="/guide/refrigeration-cycle/" className="text-[#1E40AF] underline">冷凍サイクルとは</Link>、空気熱源で起きる霜取りは<Link href="/guide/defrost/" className="text-[#1E40AF] underline">霜取り運転の解説</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
