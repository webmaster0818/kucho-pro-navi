import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-28";
const SRC_LABEL = "国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/duct-chamber/" },
  title: "チャンバーボックスとは｜サプライ・レタンチャンバーの違いと制気口ボックスとの見分け方",
  description: "チャンバーボックスは、空調機とダクトの接続部やダクトの分岐に設ける箱形の部材です。レタンチャンバーは部屋から戻る空気、サプライチャンバーは部屋へ送る空気が通ります。制気口ボックスとの違い、寸法と板厚を国土交通省の仕様書をもとにご説明します。",
};

const faqs = [
  {
    "q": "サプライチャンバーとレタンチャンバーの違いは何ですか？",
    "a": "空気の向きが違います。サプライチャンバーは空調機から部屋へ送る空気、レタンチャンバーは部屋から空調機へ戻る空気が通ります。標準仕様書では、空気調和機に用いる両方のチャンバーを、点検口と温度計取付座を持つ構造としています。"
  },
  {
    "q": "消音チャンバーとは何ですか？",
    "a": "内側に吸音する材料を貼り、ダクトを伝わる音を抑えるチャンバーです。標準仕様書の消音内貼りは、保温板をガラスクロスなどで覆う仕様で、チャンバーに施す場合は特記によるとされています。"
  },
  {
    "q": "チャンバーの板厚はどう決まりますか？",
    "a": "標準仕様書では、3辺のうち最大の寸法をダクトの長辺と読み替えて、長方形ダクトの板厚の表から決めます。低圧ダクトの場合、最大寸法が450mm以下なら0.5mm、750mmを超え1,500mm以下なら0.8mmです。"
  },
  {
    "q": "チャンバーの外側に保温は必要ですか？",
    "a": "標準仕様書では、内貼りしたチャンバーの保温を行う場合は、適用・種別・厚さを特記するとしています。一律に決まっているものではないため、通る空気と設置場所に応じて、設計図書や施工業者にご確認ください。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  },
  {
    "label": "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001888832.pdf"
  }
];

export default function DuctChamberPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "チャンバーボックス" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">チャンバーボックスとは｜空調ダクトでの役割と板厚の決め方</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">チャンバーボックス（チャンバー）は、空調機・送風機・外壁ガラリなどとダクトをつなぐ部分や、ダクトを分岐する部分に設ける箱形の部材です。国土交通省の標準仕様書も、チャンバーの用途をこの接続と分岐とし、形状を箱形と定めています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">空調機につなぐチャンバーは、空気の向きで呼び分けます。部屋へ送る空気が通るものがサプライチャンバー（給気側）、部屋から空調機へ戻る空気が通るものがレタンチャンバー（還気側・吸込側）です。</p>
          <p className="text-gray-800 leading-relaxed mt-3">天井の吹出口や吸込口のすぐ上に付く小さな箱も、現場ではチャンバーと呼ばれることがあります。標準仕様書では、こちらを「吹出口及び吸込口ボックス」として区別しています。</p>
        </div>

        <DataTable
          caption="サプライチャンバーとレタンチャンバーの違い"
          head={["比較項目", "サプライチャンバー", "レタンチャンバー"]}
          rows={[
            ["通る空気", "空調機で冷やした、又は暖めた空気", "部屋から戻ってきた空気"],
            ["つなぐ位置", "空調機の吹出側と、部屋へ向かうダクトの間", "部屋から戻るダクトと、空調機の吸込側の間"],
            ["主な役割", "複数のダクトへ空気を分ける", "複数の吸込口からの空気を集める"],
            ["点検口・温度計取付座", "設ける", "設ける"],
            ["保温の考え方", "内貼りしたチャンバーの保温は、適用・種別・厚さを特記", "左に同じ。空調している建物内の還りダクトの保温も特記による"],
          ]}
          note="点検口・温度計取付座と保温は、国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.14.6、第2編3.1.4による。空調機に用いるチャンバーの規定です。2026年12月28日確認。"
        />
        <DataTable
          caption="チャンバーと吹出口・吸込口ボックスの違い"
          head={["比較項目", "チャンバー", "吹出口・吸込口ボックス"]}
          rows={[
            ["つなぐもの", "空調機、送風機、外壁ガラリ等とダクト。ダクトの分岐にも使う", "吹出口又は吸込口とダクト"],
            ["形状", "箱形", "箱形"],
            ["材質", "ダクト用材料による", "亜鉛鉄板製又はグラスウール製（特記がなければ亜鉛鉄板製）"],
            ["つくり方", "アングルフランジ工法ダクトに準じる", "グラスウール製は厚さ0.6mm以上の亜鉛鉄板で補強"],
            ["点検口", "空調機用のサプライ・レタンチャンバーには設ける", "規定の記載なし"],
            ["つなぐダクト", "長方形ダクトなど", "1.5m以下のフレキシブルダクトを使用してもよい"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.14.6・1.14.7・2.2.5による。公共建築の工事に適用される仕様です。2026年12月28日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">制気口ボックスとの見分け方と寸法</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">見分けるときは、箱の先に何が付いているかを確認します。天井の吹出口や吸込口が直接付いていれば制気口ボックス（吹出口・吸込口ボックス）、空調機やダクトだけがつながっていればチャンバーです。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の標準図は、天井に付ける吹出口（シーリングディフューザー）をつなぐボックスの参考寸法を、吹出口の接続部分（ネック）の直径で2つに分けて示しています。</p>
        </section>
        <DataTable
          caption="制気口ボックスの参考寸法（シーリングディフューザー用）"
          head={["ネックの直径", "ボックスの縦・横", "ボックスの高さ"]}
          rows={[
            ["200mm以下", "400mm×400mm", "250mm"],
            ["200mmを超えるもの", "500mm×500mm", "300mm"],
          ]}
          note="国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」の「吹出口及び吸込口ボックスの例」による。2026年12月28日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">チャンバーの種類と役割</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>サプライチャンバー：空調機の吹出側に設け、複数のダクトへ空気を分けます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>レタンチャンバー：部屋から戻る空気を集め、空調機の吸込側につなぎます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>消音チャンバー：内側に消音内貼りを施し、送風機などの音がダクトを伝わるのを抑えます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ガラリチャンバー：外壁の給気・排気用ガラリとダクトをつなぎます。</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">名称は使う場所や目的による呼び分けです。1つの箱が、分岐と消音を兼ねる場合もあります（当サイトの整理）。</p>
        </section>
        <DataTable
          caption="最大寸法別のチャンバーの板厚（低圧ダクトの場合）"
          head={["3辺のうち最大の寸法", "最小板厚", "当サイトの計算例（幅×奥行×高さ）"]}
          rows={[
            ["450mm以下", "0.5mm", "450×400×300mm → 最大450mm"],
            ["450mmを超え750mm以下", "0.6mm", "700×500×350mm → 最大700mm"],
            ["750mmを超え1,500mm以下", "0.8mm", "1,200×600×500mm → 最大1,200mm"],
            ["1,500mmを超え2,200mm以下", "1.0mm", "1,800×900×600mm → 最大1,800mm"],
            ["2,200mmを超えるもの", "1.2mm", "2,400×900×700mm → 最大2,400mm"],
          ]}
          note="標準仕様書1.14.6と表3.1.14による。高圧1・高圧2ダクトでは、450mm以下が0.8mm、450mmを超え1,200mm以下が1.0mm、1,200mmを超えるものが1.2mmです（表3.1.15）。計算例は、読み替えの方法を示すために当サイトが設定した寸法です。2026年12月28日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">消音内貼りの仕様</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">標準仕様書の表では、消音内貼りを次の順に重ねる仕様としています。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>消音チャンバー・消音エルボ：鋲、保温板、ガラスクロスの順。保温材の厚さの区分は25mmです。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>サプライチャンバー：鋲、保温板、ガラスクロスに、銅きっ甲金網又はパンチングメタルを重ねます。保温材の厚さの区分は50mmです。</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の建築設備設計基準は、騒音の発生が予想される設備機器について、低騒音形を採用し、遮音装置又は消音装置を検討するよう求めています。チャンバーだけで音の問題が解決するとは限らないため、機器の選定とあわせて設計者にご相談ください。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">天井裏のチャンバーを改修するときの確認事項</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">業務用エアコンの入れ替えで既存のチャンバーを残す場合は、次の点をご確認ください（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>新しい室内機の吹出口・吸込口の寸法と、既存の接続口が合うか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>内貼りのはがれ、板のさび、継目からの空気の漏れがないか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>点検口を開けられる位置に、天井の点検口があるか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダクトの本数や経路を変えたときに、各部屋の風量を再調整する予定があるか</span></li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連する設備のガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダクトの種類と低圧・高圧の区分は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、ボックスの先に付く吹出口は<Link href="/guide/diffuser/" className="text-[#1E40AF] underline">制気口とは</Link>、ダクトに風を送るファンは<Link href="/guide/sirocco-fan/" className="text-[#1E40AF] underline">シロッコファンとは</Link>、ダクトでつなぐ室内機は<Link href="/guide/type/duct/" className="text-[#1E40AF] underline">天井埋込ダクト形・ビルトイン形</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
