import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-25";
const SRC_LABEL = "国土交通省の公式資料";

const MLIT_SPEC = "https://www.mlit.go.jp/gobuild/content/001967513.pdf";
const MLIT_STD = "https://www.mlit.go.jp/gobuild/content/001888832.pdf";
const MLIT_DESIGN = "https://www.mlit.go.jp/gobuild/content/002049379.pdf";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/diffuser/" },
  title: "制気口（せいきこう）とは｜吹出口・吸込口の種類と図面の記号（C2・E2・BL・VHS・GVS）",
  description: "制気口は、ダクトの末端で室内に空気を吹き出す吹出口、室内の空気を吸い込む吸込口、外気取入れ・排気のガラリなどの総称です。図面に書かれるC2・E2・BL・VHS・GVSなどの記号の意味、シーリングディフューザーの形番と寸法、種類ごとの構造を、国土交通省の標準図と標準仕様書をもとに整理しました。",
};

const faqs = [
  {
    q: "図面の「VHS」「GVS」は何の記号ですか？",
    a: "国土交通省の公共建築設備工事標準図（機械設備工事編）では、VHSはユニバーサル形吹出口の記号で、Vは垂直可動羽根、Hは水平可動羽根、Sはシャッター付きを表します。GVSはスリット形吸込口の記号で、GVは垂直固定羽根、Sはシャッター付きです。どちらも、記号の後に幅×高さ（mm）を書きます。",
  },
  {
    q: "「C2-20」はどのような制気口ですか？",
    a: "同じ標準図では、C2は手動式コーン上下機構付きの丸形シーリングディフューザーで、20は形番です。形番20のネック内径は200mm、丸形の外形寸法は参考値で450mmです。",
  },
  {
    q: "制気口にはどのようなものが含まれますか？",
    a: "国土交通省の公共建築工事標準仕様書（機械設備工事編）では、「制気口及びダンパー」の節で、外気取入れガラリ及び排気ガラリ、吹出口、吸込口、排煙口と、風量調節ダンパー・防火ダンパーなどのダンパーを定めています。",
  },
  {
    q: "ユニバーサル形吹出口とはどのようなものですか？",
    a: "標準仕様書では、シャッターによる風量調節と、可動羽根による気流方向の調節ができる構造の吹出口としています。シャッターは対向形で、軸方向は短辺です。額縁及び可動羽根は、厚さ1.0mm以上の鋼板又はアルミニウム材です。",
  },
  {
    q: "吹出口の形式はどのように選びますか？",
    a: "国土交通省の建築設備設計基準では、吹出口及び吸込口は各室の用途、天井高さ、気流分布及び温度分布並びに照明器具等の配置を考慮して配置し、形式は風量、拡散半径、到達距離等の気流の特性を考慮して選定するとしています。",
  },
  {
    q: "ガラリの開口はどのくらい必要ですか？",
    a: "標準仕様書では、外気取入れガラリ及び排気ガラリの有効開口面積は正面面積の約30％とし、雨水の浸入を防止でき、浸入した場合は屋外に水が抜ける構造としています。材質は厚さ1.0mm以上の鋼板又はアルミニウム材で、補強を施したものです。",
  },
];

const sources = [
  { label: "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）吹出口・吸込口", url: MLIT_STD },
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）第3編第1章第15節 制気口及びダンパー", url: MLIT_SPEC },
  { label: "国土交通省「建築設備設計基準 令和9年版」（PDF）第4編第3章第4節 吹出口及び吸込口", url: MLIT_DESIGN },
];

export default function DiffuserPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "制気口とは" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">制気口とは｜吹出口・吸込口の種類とダンパー</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">制気口（せいきこう）は、ダクトの末端に取り付けて室内に空気を吹き出す吹出口、室内の空気を吸い込む吸込口、外気の取入れや排気に使うガラリ、排煙口などをまとめた呼び方です。国土交通省の公共建築工事標準仕様書（機械設備工事編）では、「制気口及びダンパー」の節でこれらの構造と材質を定めています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">吹出口には、天井に付けるシーリングディフューザー形、風量と気流方向を調節できるユニバーサル形、ノズル形、細長い線状形、フリーアクセスフロアー用の床吹出口があります。図面では、丸形のシーリングディフューザーをC2、角形をE2、線状形をBL、ユニバーサル形をVHS、スリット形の吸込口をGVSのような記号で表します。</p>
        </div>

        <DataTable
          caption="図面で使う制気口の記号"
          head={["名称", "記号", "記号の意味と書き方"]}
          rows={[
            ["シーリングディフューザー（丸形）", "C2・CA・CD", "C2は手動式コーン上下機構付き、CAはオートコーン上下機構付き、CDは低温送風形。記号と形番で表す（例：C2-20）"],
            ["シーリングディフューザー（角形）", "E2・EA・ED", "E2は手動式コーン上下機構付き、EAはオートコーン上下機構付き、EDは低温送風形。記号と形番で表す"],
            ["ノズル形吹出口", "NZ・PK", "NZはノズルで、記号と呼び径で表す。PKはパンカールーバーで、記号と形番で表す"],
            ["線状吹出口", "BL-S・BL-D・BL-T・BL-K・TL・CL", "BLの末尾はSが1列、Dが2列、Tが3列、Kが4列。記号と長さ（mm）で表し、TL・CLは幅も書く"],
            ["ユニバーサル形吹出口", "V・VS・VH・VHS", "Vは垂直可動羽根、Hは水平可動羽根、Sはシャッター付き。記号と幅×高さ（mm）で表す"],
            ["スリット形吸込口", "GV・GVS", "GVは垂直固定羽根、Sはシャッター付き。記号と幅×高さ（mm）で表す"],
            ["床吹出口", "FA・FA-F・FA-MD", "末尾のFは送風機付き、MDはモーターダンパー付き。記号と外形寸法（mm）で表す"],
          ]}
          note="国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」吹出口・吸込口の表をもとに作成。官庁施設の工事の標準で、民間の工事やメーカーのカタログでは別の記号を使う場合があるため、図面の凡例で確認してください。2026年12月25日確認。"
        />

        <DataTable
          caption="シーリングディフューザーの形番と寸法"
          head={["形番", "ネック内径", "丸形の外形寸法（参考）", "角形の外形寸法（参考）"]}
          rows={[
            ["12.5", "125mm", "290mm", "260×260mm"],
            ["15", "150mm", "350mm", "320×320mm"],
            ["20", "200mm", "450mm", "450×450mm"],
            ["25", "250mm", "550mm", "540×540mm"],
            ["30", "300mm", "650mm", "680×680mm"],
          ]}
          note="国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」をもとに作成。ユニバーサル形吹出口とスリット形吸込口の幅・高さの標準寸法は、100〜600mmの50mm刻みです。2026年12月25日確認。"
        />

        <DataTable
          caption="吹出口の種類と標準仕様書の主な規定"
          head={["種類", "構造・機能", "主な材質・条件"]}
          rows={[
            ["シーリングディフューザー形", "十分な誘引性を有し、ダンパーで風量調節、整流器及びコーンで気流を拡散する。内コーンは落下防止機能を備える", "ネックは厚さ0.5mm以上の鋼板又は1.0mm以上のアルミニウム材"],
            ["ユニバーサル形", "シャッターで風量調節、可動羽根で気流方向を調節する。シャッターは対向形で軸方向は短辺", "額縁・可動羽根は厚さ1.0mm以上の鋼板又はアルミニウム材"],
            ["ノズル形（パンカールーバー含む）", "パンカールーバーは風量と気流方向（可動範囲60°以上）を調節できる", "ノズルは厚さ1.0mm以上のアルミニウム材又は0.8mm以上の鋼板"],
            ["線状形（BL形・TL形・CL形）", "BL形・TL形は可動羽根で気流方向を調節する。TL形はシステム天井用で、外枠とチャンバーが一体", "BL形の額縁・可動羽根は厚さ1.0mm以上のアルミニウム材"],
            ["床吹出口", "フリーアクセスフロアーに適用し、風量調整・ゴミ受け機能を有するケーシングからなる", "吹出面の耐荷重は4,000N以上"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」1.15.3「吹出口」による。吹出口及び吸込口の記号・寸法等は標準図によります。標準仕様書は主に公共建築工事に適用されるもので、民間の工事は設計図書の仕様によります。2026年12月25日確認。"
        />

        <DataTable
          caption="吸込口・ガラリ・ダンパーの主な規定"
          head={["名称", "規定"]}
          rows={[
            ["吸込口", "風量の調節ができる構造。額縁及びスリットは厚さ1.2mm以上のアルミニウム材又は鋼板"],
            ["外気取入れガラリ・排気ガラリ", "有効開口面積は正面面積の約30％。雨水の浸入を防止でき、浸入した水が屋外に抜ける構造"],
            ["風量調節ダンパー", "開度表示付き操作ハンドルによる手動式。長方形の場合の可動羽根はダクトの高さ250mm以内につき1枚"],
            ["防火ダンパー", "温度ヒューズと連動して自動的に閉鎖する。排煙ダクトに取り付ける場合の温度ヒューズの作動温度は280℃"],
            ["防煙ダンパー", "煙感知器と連動して自動的に閉鎖し、作動後の復帰は遠隔復帰式（電気式）"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」1.15.2・1.15.4・1.15.6〜1.15.8による。鋼板製又はアルミニウム材製の吹出口・吸込口・排煙口・ガラリの塗装は、メラミン焼付又は粉体塗装です。2026年12月25日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">吹出口・吸込口を選ぶときの考え方</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>配置は、各室の用途、天井高さ、気流分布及び温度分布並びに照明器具等の配置を考慮して決めます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>形式は、風量、拡散半径、到達距離等の気流の特性を考慮して選定します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>各部のダクト風量は、接続する各吹出口風量又は吸込口風量の累計で決めます。</span></li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">国土交通省「建築設備設計基準 令和9年版」第4編第3章による。2026年12月25日確認。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">制気口につながるダクトの種類と区分は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、ダクトで室内機を隠す業務用エアコンは<Link href="/guide/type/duct/" className="text-[#1E40AF] underline">天井埋込ダクト形・ビルトイン形</Link>、換気設備は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>でご説明しています。制気口の手前に設ける箱は<Link href="/guide/duct-chamber/" className="text-[#1E40AF] underline">チャンバーボックスとは</Link>、火災時に閉じるダンパーは<Link href="/guide/fire-damper/" className="text-[#1E40AF] underline">防火ダンパーとは</Link>で取り上げています。風量を電動で自動調節する装置は<Link href="/guide/motor-damper/" className="text-[#1E40AF] underline">モーターダンパーとは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
