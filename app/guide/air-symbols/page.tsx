import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "国土交通省・厚生労働省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/air-symbols/" },
  title: "SA・RA・OA・EAとは｜空調図面の記号の意味と風量の関係",
  description: "空調図面のSAは給気、RAは還気、OAは外気、EAは排気を表します。国土交通省の標準図にあるダクトの記号（SOA・KEA・SMを含む）、空気の流れと風量の計算例、運転の場面ごとのダンパーの動きを表に整理しました。",
};

const faqs = [
  {
    "q": "SAとOAは何が違うのですか？",
    "a": "SAは空調機から部屋へ送る空気、OAは屋外から取り入れる空気です。外気を処理してから部屋へ送る空気は、標準図ではSOA（外気処理送気）として区別しています。"
  },
  {
    "q": "全熱交換器の図にある4つの口はどう読みますか？",
    "a": "一般に、OAが外気の入口、SAが部屋への出口、RAが部屋からの入口、EAが屋外への出口です。OAとEAが屋外側、SAとRAが室内側になります。"
  },
  {
    "q": "家庭用や壁掛形のエアコンにもOAはありますか？",
    "a": "多くの機種は、部屋の空気を吸い込んで同じ部屋へ戻すだけで、外気は取り入れません。この場合、図面でいうSAとRAだけが動いており、換気は別の設備で行います。"
  },
  {
    "q": "会社によって記号が違うことはありますか？",
    "a": "あります。このページの記号は国土交通省の標準図によるものです。民間の図面では別の記号や色分けを使うことがあるため、図面の凡例を先に確認してください。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001888832.pdf"
  },
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "厚生労働省掲載 国立保健医療科学院「建築物衛生の動向と課題」（PDF）",
    "url": "https://www.mhlw.go.jp/file/06-Seisakujouhou-10900000-Kenkoukyoku/0000113187.pdf"
  }
];

export default function AirSymbolsPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "SA・RA・OA・EAの意味" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">SA・RA・OA・EAとは｜空調図面の記号の意味</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">空調図面のSAは空調機から部屋へ送る空気（給気・送気）、RAは部屋から空調機へ戻る空気（還気）、OAは屋外から取り入れる空気（外気）、EAは屋外へ出す空気（排気）です。国土交通省の標準図でも、ダクトの記号としてこの4つを使っています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">空気は、OAとRAが混ざって空調機を通り、SAとして部屋へ送られます。部屋の空気の多くはRAとして戻り、残りがEAとして外へ出ます。このため、空調機に外気を混ぜる方式では「SAの風量＝RAの風量＋OAの風量」になります。</p>
        </div>

        <DataTable
          caption="空調ダクトの記号と意味"
          head={["記号", "標準図の種別", "空気の流れ"]}
          rows={[
            ["SA", "空調送気", "空調機 → 部屋"],
            ["RA", "空調還気", "部屋 → 空調機"],
            ["OA", "外気", "屋外 → 空調機・部屋"],
            ["EA", "排気又は厨房排気", "部屋 → 屋外"],
            ["SOA", "外気処理送気", "温度などを調整した外気を送る"],
            ["KEA", "厨房排気", "厨房 → 屋外"],
            ["SM", "排煙", "火災時の煙 → 屋外"],
          ]}
          note="記号と種別は国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」による。空気の流れは当サイトが補足しました。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">風量の関係を計算例で確認する</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">在室者30人の事務所で、1人あたり毎時30㎥の外気を取り入れ、空調機から毎時6,000㎥を送る場合を考えます（当サイトの計算例）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>OA（外気）：30人×30㎥＝毎時900㎥</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>SA（給気）：毎時6,000㎥</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>RA（空調機に戻して使う分）：6,000−900＝毎時5,100㎥</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>EA（排気）：部屋の圧力を変えない場合は、取り入れた外気と同じ毎時900㎥</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">実際には、トイレや給湯室の換気扇から出る空気もあるため、空調系統のEAはOAより少なく設計されることがあります。排気が外気を大きく上回ると、出入口や隙間から外の空気が入り込みます。</p>
        </section>
        <DataTable
          caption="運転の場面ごとのOA・RA・EAの扱い"
          head={["場面", "空気の扱い", "目的"]}
          rows={[
            ["外気冷房", "外気と室内（還気）の熱量を比べ、外気が有効なときにOAを増やす", "冷房に使うエネルギーを減らす"],
            ["CO₂制御", "RAのCO₂濃度が設定値を超えない範囲で、OAを抑える", "外気を冷やす・暖める負荷を減らす"],
            ["立ち上がり運転", "起動から一定時間はOAを止める。外気が冷却に有効な場合は取り入れる", "設定温度になるまでの時間を短くする"],
            ["空調機の停止時", "OAとEAのダンパーを全閉、RAのダンパーを全開にする（制御の例）", "停止中に外の空気が入るのを防ぐ"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版」の空調機用DDC（制御装置）の機能の表をもとに当サイトが要約しました。停止時の目的は当サイトの補足です。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">図面でSAやOAが止まると困る理由</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">厚生労働省に掲載されている研修資料では、換気量が足りなくなる例として、外気を扱う機器だけを中央で管理している建物を取り上げています。この方式では、利用者が室内ユニットを止めると外気の供給が減り、部屋の空気が汚れることがあります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">自分の部屋でも同じことが起きるかは、OAの矢印がどこにつながっているかで確かめられます。OAが室内ユニットにつながる図面なら、室内ユニットを止めたときに外気が入るかどうかを管理者や設計者に確認します。OAが独立した換気装置につながる図面なら、その換気装置の運転時間を確認します。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">見積書や図面を確認するときのポイント</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>SAの吹出口とRAの吸込口、EAの出口とOAの取入口が近すぎないか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>風量の数字が、SA・RA・OA・EAのどれを指しているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>厨房の排気（KEA）と、事務所や客席の排気が分かれているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>機器の図で、RAの戻り口の前に物を置く計画になっていないか</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">機器の中身は<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>、外気だけを処理する機器は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>、空気の通り道は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、OAとRAの量を変える装置は<Link href="/guide/motor-damper/" className="text-[#1E40AF] underline">モーターダンパーとは</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
