import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "厚生労働省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/iaq/" },
  title: "IAQとは｜室内空気質の7つの基準値と空調・換気設備での改善",
  description: "IAQは Indoor Air Quality の略で、室内の空気の質を指します。建築物衛生法の管理基準にある二酸化炭素1000ppm以下、温度18〜28℃など7項目の値と測定の頻度、数値が外れたときに見直す空調・換気設備を整理しました。",
};

const faqs = [
  {
    "q": "IAQとIEQは何が違いますか？",
    "a": "IAQは空気の質を指します。IEQは Indoor Environmental Quality の略で、空気のほかに、音、光、温熱の快適さなどを含む室内環境全体を指す言葉として使われます。"
  },
  {
    "q": "二酸化炭素が1000ppmを超えたら、すぐに違反になりますか？",
    "a": "厚生労働省は、基準に適合していないという理由だけで、直ちに行政措置や罰則の対象になるわけではないと説明しています。ただし、健康を損なうおそれが具体的に見込まれる場合などは、改善命令等の対象になり得ます。数値が続けて高い場合は、換気設備の点検をご依頼ください。"
  },
  {
    "q": "空気清浄機を置けば、換気は不要ですか？",
    "a": "不要にはなりません。粉じんを減らす機能があっても、人の呼吸で増える二酸化炭素は外気との入れ替えで下げる必要があります。換気と組み合わせてお使いください。"
  },
  {
    "q": "窓を開ける換気でもよいですか？",
    "a": "厚生労働省の商業施設等向けの資料は、窓の開放による方法として、毎時2回以上（30分に1回以上、数分間程度、窓を全開）を示しています。冷暖房の効率は下がるため、機械換気がある建物では設備の運転もあわせて確認します。"
  }
];

const sources = [
  {
    "label": "厚生労働省「建築物環境衛生管理基準について」",
    "url": "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/"
  },
  {
    "label": "厚生労働省「空気調和設備等の維持管理及び清掃等に係る技術上の基準」",
    "url": "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/01.html"
  },
  {
    "label": "厚生労働省「『換気の悪い密閉空間』を改善するための換気の方法」（PDF）",
    "url": "https://www.mhlw.go.jp/content/10900000/000618969.pdf"
  }
];

export default function IaqPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "IAQ（室内空気質）" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">IAQ（室内空気質）とは｜7つの基準値と空調設備での改善</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">IAQは「Indoor Air Quality」の略で、室内空気質、つまり部屋の空気の状態を表す言葉です。温度と湿度に加えて、二酸化炭素、粉じん、化学物質、空気の流れなどをまとめて見ます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">国内では、建築物衛生法の建築物環境衛生管理基準が数値の目安になります。空気調和設備がある居室では、二酸化炭素は1000ppm以下、温度は18℃以上28℃以下、相対湿度は40%以上70%以下など、7項目が定められています。</p>
        </div>

        <DataTable
          caption="室内空気の7項目の基準と、外れたときに見直す設備"
          head={["項目", "基準", "見直す設備・運転"]}
          rows={[
            ["浮遊粉じん", "0.15mg/㎥以下", "エアフィルターの汚れ、外気の取入れ量、清掃の方法"],
            ["一酸化炭素", "6ppm以下", "燃焼器具の使用、排気の経路、外気取入口の位置"],
            ["二酸化炭素", "1000ppm以下", "外気の取入れ量、在室人数、換気設備の運転時間"],
            ["温度", "18℃以上28℃以下", "設定温度、室内機の能力と配置。冷房時は外気との差を著しくしない"],
            ["相対湿度", "40%以上70%以下", "加湿器、除湿運転、外気の量"],
            ["気流", "0.5m/秒以下", "吹出口の向きと風量、席の配置"],
            ["ホルムアルデヒド", "0.1mg/㎥以下（0.08ppm以下）", "外気の取入れ量を増やす、内装や家具の確認"],
          ]}
          note="基準は厚生労働省「建築物環境衛生管理基準について」による。右の列は、ホルムアルデヒドの外気量の増加と冷房時の温度差を除き、当サイトの整理です。一酸化炭素の6ppm以下と温度の18℃以上は、2022年4月1日からの値です。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">基準が適用される建物と、小規模な店舗の扱い</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">この基準に従って維持管理する義務があるのは、特定建築物です。厚生労働省の資料では、興行場、百貨店、集会場、遊技場、店舗などの用途に使う延床面積3,000㎡以上の建築物で、多数の人が使うものと説明されています。対象に当たるかどうかの詳細は、管轄の保健所で確認できます。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">それより小さい店舗や事務所でも、多数の人が使う建物には、基準に従って維持管理するよう努める義務があります。法律上の測定が求められない規模でも、二酸化炭素濃度計や温湿度計で日常の値を記録しておくと、換気の不足に早く気づけます。</p>
        </section>
        <DataTable
          caption="特定建築物での測定の方法と頻度"
          head={["項目", "測定の頻度", "測定の場所・時間"]}
          rows={[
            ["浮遊粉じん・一酸化炭素・二酸化炭素", "2か月以内ごとに1回", "使用時間中に各階ごと、居室の中央部、床上75cm以上150cm以下。1日の平均値で判断"],
            ["温度・相対湿度・気流", "2か月以内ごとに1回", "使用時間中に各階ごと、居室の中央部、床上75cm以上150cm以下"],
            ["ホルムアルデヒド", "新築・増築・大規模の修繕や模様替えの後、使用開始から直近の6月1日〜9月30日に1回", "同じ位置。基準を超えた場合は、翌年の測定期間中に再度測定"],
          ]}
          note="厚生労働省「建築物環境衛生管理基準について」をもとに当サイトが要約しました。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">エアコンを動かしていても、換気にはならない場合</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">IAQで見落としやすいのが、冷暖房と換気の違いです。厚生労働省は、外気を取り入れる機能がない家庭用ルームエアコンは、法令上の空気調和設備にも機械換気設備にも当たらないと説明しています。業務用でも、外気の取入れがない室内機だけの部屋では、室内の空気を循環させて温度を調節しているにすぎません。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">温度が快適でも二酸化炭素の値が高い部屋は、換気設備の運転、フィルターの詰まり、在室人数を確認します。厚生労働省の資料は、必要換気量の目安を1人当たり毎時30㎥とし、換気量が足りないときは在室人数を減らして1人分を確保する方法も挙げています。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">空気の質を保つための設備の点検</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">厚生労働省の告示は、空気調和設備の維持管理として次の内容を定めています。点検の契約を結ぶときに、作業の範囲と照らし合わせてお使いください。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>空気清浄装置：ろ材の汚れと前後の気圧差を定期に点検し、必要に応じて取り替えます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷却・加熱のコイル：運転期間の開始時と期間中に表面の汚れを点検し、必要に応じて洗浄します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>加湿・減湿の装置：コイルやエリミネーターの汚れと、スプレーノズルの詰まりを点検します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダクト：吹出口と吸込口の周辺を定期に清掃します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>送風機・排風機：送風量又は排風量の測定と、作動状況の点検を定期に行います。</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">換気の方式と必要な量は<Link href="/guide/mechanical-ventilation/" className="text-[#1E40AF] underline">機械換気とは</Link>、熱を逃がしにくい換気は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器の解説</Link>、外気を処理する機器は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>、フィルターの手入れは<Link href="/guide/filter-cleaning/" className="text-[#1E40AF] underline">フィルター清掃の解説</Link>、冬の湿度は<Link href="/guide/dry-air/" className="text-[#1E40AF] underline">エアコン暖房の乾燥対策</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
