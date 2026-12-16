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

export const metadata: Metadata = {
  alternates: { canonical: "/guide/diffuser/" },
  title: "制気口とは｜吹出口・吸込口の種類（シーリングディフューザー・ユニバーサル・線状形）とダンパー",
  description: "制気口は、ダクトの末端で室内に空気を吹き出す吹出口、室内の空気を吸い込む吸込口、外気取入れ・排気のガラリなどの総称です。国土交通省の公共建築工事標準仕様書（機械設備工事編）「制気口及びダンパー」による吹出口の種類と構造、建築設備設計基準の選定の考え方を公式資料（2026年12月15日確認）で整理しました。",
};

const faqs = [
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
          <p className="text-gray-800 leading-relaxed">制気口は、ダクトの末端に取り付けて室内に空気を吹き出す吹出口、室内の空気を吸い込む吸込口、外気の取入れや排気に使うガラリ、排煙口などをまとめた呼び方です。国土交通省の公共建築工事標準仕様書（機械設備工事編）では、「制気口及びダンパー」の節でこれらの構造と材質を定めています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">吹出口には、天井に付けるシーリングディフューザー形、風量と気流方向を調節できるユニバーサル形、ノズル形、細長い線状形、フリーアクセスフロアー用の床吹出口があります。</p>
        </div>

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
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」1.15.3「吹出口」による。吹出口及び吸込口の記号・寸法等は標準図によります。標準仕様書は主に公共建築工事に適用されるもので、民間の工事は設計図書の仕様によります。2026年12月15日確認。"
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
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」1.15.2・1.15.4・1.15.6〜1.15.8による。鋼板製又はアルミニウム材製の吹出口・吸込口・排煙口・ガラリの塗装は、メラミン焼付又は粉体塗装です。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">吹出口・吸込口を選ぶときの考え方</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>配置は、各室の用途、天井高さ、気流分布及び温度分布並びに照明器具等の配置を考慮して決めます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>形式は、風量、拡散半径、到達距離等の気流の特性を考慮して選定します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>各部のダクト風量は、接続する各吹出口風量又は吸込口風量の累計で決めます。</span></li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">国土交通省「建築設備設計基準 令和9年版」第4編第3章による。2026年12月15日確認。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">制気口につながるダクトの種類と区分は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、ダクトで室内機を隠す業務用エアコンは<Link href="/guide/type/duct/" className="text-[#1E40AF] underline">天井埋込ダクト形・ビルトイン形</Link>、換気設備は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>でご説明しています。制気口の手前に設ける箱は<Link href="/guide/duct-chamber/" className="text-[#1E40AF] underline">チャンバーボックスとは</Link>、火災時に閉じるダンパーは<Link href="/guide/fire-damper/" className="text-[#1E40AF] underline">防火ダンパーとは</Link>で取り上げています。風量を電動で自動調節する装置は<Link href="/guide/motor-damper/" className="text-[#1E40AF] underline">モーターダンパーとは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
