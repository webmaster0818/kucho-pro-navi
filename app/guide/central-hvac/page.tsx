import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-13";
const SRC_LABEL = "ダイキン工業・厚生労働省の公式ページ・資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/central-hvac/" },
  title: "セントラル空調とは｜個別空調との違い・熱源機器の種類と向く建物",
  description: "セントラル空調は、冷凍機やボイラーなどの熱源機器を1か所に集め、冷水や温水を各所の空調機へ送って建物全体を冷暖房する方式です。部屋ごとに空調機を置く個別空調との違い、チラー・ターボ冷凍機などの熱源の種類、向く建物の規模をダイキン・厚生労働省の公式情報（2026年12月13日確認）で整理しました。",
};

const faqs = [
  {
    "q": "セントラル空調と個別空調は併用できますか？",
    "a": "併用できます。ダイキン工業は、チラーと空調機による外気処理のシステムと、ビル用マルチエアコン（VRV）を自動で協調制御する「VRVセントラル協調制御システム」を掲載しています。"
  },
  {
    "q": "チラーとは何ですか？",
    "a": "水などを冷やして冷水をつくる機器で、チリングユニットとも呼びます。空調のほか、食品や化学などの製造工程の冷却にも使われます。空冷式には、ヒートポンプで温水をつくれる機種もあります。"
  },
  {
    "q": "小さな店舗や事務所でもセントラル空調を使いますか？",
    "a": "一般的には個別空調を使います。ダイキン工業の用語集は、セントラル空調が使われる目安を1フロア300坪前後以上の大規模ビルとしています。店舗や小規模な事務所では、パッケージエアコンや店舗・オフィス用のマルチエアコンが候補です。"
  },
  {
    "q": "セントラル空調の建物に空気の基準はありますか？",
    "a": "延べ床面積3,000㎡以上の店舗や事務所などの特定建築物で空気調和設備を設けている場合、温度18〜28℃、相対湿度40〜70%、二酸化炭素1,000ppm以下などの基準に従った維持管理が求められます（厚生労働省）。"
  }
];

const sources = [
  {
    "label": "ダイキン工業「セントラル空調とは？」",
    "url": "https://www.ac.daikin.co.jp/central/feature/about"
  },
  {
    "label": "ダイキン工業 セントラル空調・産業用プロセス冷却「用語集」",
    "url": "https://www.ac.daikin.co.jp/central/feature/dictionary"
  },
  {
    "label": "ダイキン工業「熱源機器製品一覧（チラー）」",
    "url": "https://www.ac.daikin.co.jp/central/chiller"
  },
  {
    "label": "厚生労働省「建築物環境衛生管理基準について」",
    "url": "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/"
  }
];

export default function CentralHvacPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "セントラル空調" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">セントラル空調とは｜個別空調との違いと熱源の種類</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">セントラル空調（中央式空調）は、冷凍機やボイラーなどの熱源機器を1か所に集めて設置し、つくった冷水や温水を空調機に送って冷暖房する方式です。ショッピングモールなどの大型施設で使われます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">個別空調は、部屋ごとに空調機を設置する方式で、パッケージエアコンやビル用マルチエアコンが当てはまります。ダイキン工業は、1フロアが300坪前後以上の大規模ビルでは個別空調で対応しきれず、ほとんどがセントラル空調であると説明しています。中小規模の店舗や事務所では、個別空調が主な選択肢です。</p>
        </div>

        <DataTable
          caption="セントラル空調と個別空調の違い"
          head={["比較項目", "セントラル空調", "個別空調"]}
          rows={[
  [
    "仕組み",
    "熱源機器を1か所に集め、冷温水を空調機へ送る",
    "空調が必要な部屋ごとに空調機を設置する"
  ],
  [
    "熱を運ぶもの",
    "主に冷水・温水（空調機からは空気）",
    "主に冷媒"
  ],
  [
    "主な機器",
    "冷凍機・チラー・ボイラーと、エアハンドリングユニット・ファンコイルユニット",
    "ルームエアコン・パッケージエアコン・ビル用マルチエアコン"
  ],
  [
    "規模の目安",
    "1フロア300坪前後以上の大規模ビル、大型施設",
    "フロア単位・部屋単位"
  ]
]}
          note="ダイキン工業「セントラル空調とは？」と同社の用語集をもとに当サイトが整理しました。300坪は約990㎡です。2026年12月13日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">セントラル空調を構成する機器</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダイキン工業は、セントラル空調を熱源システム（一次側）と空調システム（二次側）に分けて説明しています。一次側で冷水や温水をつくり、二次側の空調機で空気と熱を交換します。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>エアハンドリングユニット（エアハン）：空気を冷やす・温めるなどの処理をし、ダクトで送る空調機です。設置には機械室やダクトのスペースを使います。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ファンコイルユニット：熱交換器・小型の送風機・フィルターを納めた機器で、天井裏や室内に設置します。ダクトは使いませんが、湿度の制御や空気の清浄度はダクトを使う方式に比べて弱いとされています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷却塔（クーリングタワー）：水冷式の熱源機器で使い、冷却水の熱を大気に放出します。</span></li>
          </ul>
        </section>

        <DataTable
          caption="熱源機器の種類"
          head={["種類", "冷却方式", "特徴"]}
          rows={[
  [
    "チリングユニット（チラー）",
    "空冷式・水冷式",
    "冷水をつくる。空冷式にはヒートポンプで温水もつくる機種や、冷水と温水を同時に取り出す機種がある"
  ],
  [
    "モジュールチラー",
    "空冷式",
    "複数台を連結する。ダイキンでは最大16台を連動させ、一部が故障しても残りで運転を続けられる"
  ],
  [
    "ターボ冷凍機",
    "水冷式",
    "大容量に適する。ダイキンの掲載機種は75〜850USRT"
  ],
  [
    "スクリュー冷凍機",
    "—",
    "氷蓄熱など高い圧縮比の運転ができ、部品点数が少なくメンテナンス性が比較的良い"
  ]
]}
          note="ダイキン工業「セントラル空調とは？」と熱源機器製品一覧による。USRT は米国冷凍トンで、1USRT は3.516kW です。「—」は、確認したページに区分の記載がないことを示します。2026年12月13日確認。"
        />

        <DataTable
          caption="熱源機器の省エネ性を表す IPLV の内訳"
          head={["負荷率", "出現率（日本基準）"]}
          rows={[
  [
    "100%",
    "0.01"
  ],
  [
    "75%",
    "0.47"
  ],
  [
    "50%",
    "0.37"
  ],
  [
    "25%",
    "0.15"
  ]
]}
          note="IPLV（冷却期間成績係数）は、4つの負荷率での COP に出現率を掛けて平均した値です。ダイキン工業は、実際の運転の大半は部分負荷のため、100%負荷の COP だけでなく部分負荷を考慮した比較が重要としています。同社の用語集による。2026年12月13日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">更新の方式を検討するときの観点</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">熱源機器を入れ替えて同じ方式を続けるか、ビル用マルチエアコンなどの個別空調に変えるかを検討する際は、次の点を設計者や施工業者にご確認ください（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>部屋ごとに使う時間が異なるか。テナントや夜間の利用が分かれる建物では、個別に運転と停止ができることが重要になります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>既存の水配管・ダクト・機械室を使えるか、室外機を置く場所と冷媒配管の経路を取れるか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>換気をどこで行っているか。空調機が外気の取り入れを兼ねている場合は、個別空調に変えたあとの換気の方法も決める必要があります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>工事中に空調を止められる範囲と期間</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">個別空調の代表的な方式は<Link href="/guide/building-multi/" className="text-[#1E40AF] underline">ビル用マルチエアコンとは</Link>、換気設備は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>、建物全体の設備をまとめて管理する仕組みは<Link href="/guide/central-control/" className="text-[#1E40AF] underline">空調管理システムとは</Link>、建築物衛生法での空調設備の定義は<Link href="/guide/hvac-equipment/" className="text-[#1E40AF] underline">空調設備とは</Link>、工事の区分は<Link href="/guide/hvac-construction/" className="text-[#1E40AF] underline">空調設備工事とは</Link>、空気を送るダクトの種類は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、吹出口・吸込口の種類は<Link href="/guide/diffuser/" className="text-[#1E40AF] underline">制気口とは</Link>でご説明しています。</p>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">構成する機器ごとの詳細は、<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>、<Link href="/guide/fan-coil-unit/" className="text-[#1E40AF] underline">ファンコイルユニットとは</Link>、<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>、<Link href="/guide/cooling-tower/" className="text-[#1E40AF] underline">冷却塔とは</Link>、<Link href="/guide/absorption-chiller/" className="text-[#1E40AF] underline">吸収式冷凍機とは</Link>をご覧ください。冷温水の体積の変化を吸収する装置は<Link href="/guide/expansion-tank/" className="text-[#1E40AF] underline">膨張タンクとは</Link>をご覧ください。水と熱をやり取りする機器は<Link href="/guide/water-source-heat-pump/" className="text-[#1E40AF] underline">水熱源ヒートポンプとは</Link>で取り上げています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
