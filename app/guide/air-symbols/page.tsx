import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-28";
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
    "a": "OAは外気の入口、SAは部屋へ送る空気の出口、RAは部屋から戻る空気の入口、EAは屋外へ出す空気の出口です。厚生労働省に掲載されている研修資料の図でも、熱交換器の片側にOAとEA、反対側に部屋とつながるSAとRAが描かれています。"
  },
  {
    "q": "家庭用や壁掛形のエアコンにもOAはありますか？",
    "a": "外気を取り入れる機能のない機種には、OAはありません。厚生労働省は、外気導入機能のない家庭用ルームエアコンは、建築物衛生法の空気調和設備にも機械換気設備にも該当しないとしています。外気を取り入れる機能の有無は機種の仕様書で確認し、機能がない場合は換気を別に確保します。"
  },
  {
    "q": "会社によって記号が違うことはありますか？",
    "a": "このページの記号は、国土交通省の「公共建築設備工事標準図」によるものです。すべての図面がこの標準図の記号で描かれているとは限らないため、図面の凡例を先に確認してください。"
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
  },
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  },
  {
    "label": "厚生労働省「建築物環境衛生管理基準について」",
    "url": "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/"
  },
  {
    "label": "厚生労働省「『換気の悪い密閉空間』を改善するための換気の方法」（PDF）",
    "url": "https://www.mhlw.go.jp/content/10900000/000618969.pdf"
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
          <p className="text-gray-800 leading-relaxed mt-3">外気と部屋から戻る空気を混ぜて使う空調機では、OAとRAが空調機を通り、SAとして部屋へ送られます。この方式では「SAの風量＝空調機に戻して使うRAの風量＋OAの風量」になります。</p>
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
          note="記号と種別は国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」による。空気の流れは当サイトが補足しました。2026年12月28日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">風量の関係を計算例で確認する</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">在室者30人の事務所で、1人あたり毎時30㎥の外気を取り入れ、空調機から毎時6,000㎥を送る場合を考えます（当サイトの計算例）。1人あたり毎時30㎥は、厚生労働省が商業施設等の換気について示している必要換気量です。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>OA（外気）：30人×30㎥＝毎時900㎥</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>SA（給気）：毎時6,000㎥</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>RA（空調機に戻して使う分）：6,000−900＝毎時5,100㎥</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>EA（排気）：部屋の圧力を変えない場合は、取り入れた外気と同じ毎時900㎥</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">この計算例には、便所や湯沸室などの換気を含めていません。国土交通省の建築設備設計基準は、換気設備を、建築物全体の風量バランスを考慮して空気調和設備と調和のとれたものにするとしています。実際の図面では、空調のEAと、便所・湯沸室・厨房の排気を合わせて確認します。</p>
        </section>
        <DataTable
          caption="運転の場面ごとのOA・RA・EAの扱い"
          head={["場面", "空気の扱い", "目的"]}
          rows={[
            ["外気冷房", "外気と室内（還気）の熱量を比べ、外気が有効なときにOAを増やす", "冷房に使うエネルギーを減らす"],
            ["CO₂制御", "RAのCO₂濃度が設定値を超えない範囲で、OAを抑える", "外気を冷やす・暖める負荷を減らす"],
            ["立ち上がり運転", "起動から一定時間はOAを止める。外気が冷却に有効な場合は取り入れる", "設定温度になるまでの時間を短くする"],
            ["空調機の停止時", "OAとEAのダンパーを全閉、RAのダンパーを全開にする（制御の例）", "加湿器・制御弁・ダンパーなどを安全な側の状態にする"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版」の空調機用DDC（制御装置）の機能の表をもとに当サイトが要約しました。2026年12月28日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">図面でSAやOAが止まると困る理由</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">厚生労働省に掲載されている研修資料では、換気量が足りなくなる例として、外気を扱う機器だけを中央で管理している建物を取り上げています。この方式では、利用者が室内ユニットを止めると外気の供給が減り、部屋の空気が汚れることがあります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">資料の図では、外気は熱交換器を通ってから、SAとして室内ユニットを経由して部屋へ送られています。使っている部屋がこの方式に当たるかどうかは、室内ユニットを止めたときも外気が入るかを、管理者や設計者に確認してください。空気調和設備のある特定建築物では、二酸化炭素の含有率を1,000ppm以下とする基準があります（厚生労働省）。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">見積書や図面を確認するときのポイント</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>SAの吹出口とRAの吸込口の位置。国土交通省の建築設備設計基準は、部屋の用途、天井の高さ、気流と温度の分布、照明器具などの配置を考慮して配置するとしています</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>OAの取入口とEAの出口の位置。同じ基準は、給排気口等の位置と構造を、空気環境の確保、延焼の防止、隣接建物への影響等を考慮して決めるとしています</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>風量の数字が、SA・RA・OA・EAのどれを指しているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>全熱交換器につながる排気の種類。同じ基準は、排熱回収には空調の余剰排気を使い、便所、湯沸室、厨房等の排気は使用しないとしています</span></li>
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
