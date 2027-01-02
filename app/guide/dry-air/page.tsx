import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "厚生労働省の公式ページ・研修資料、気象庁の平年値";

const MHLW_STD = "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/";
const MHLW_H25 = "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/kenkou/seikatsu-eisei/gijutukensyuukai/dl/h25_01.pdf";
const MHLW_NIPH = "https://www.mhlw.go.jp/file/06-Seisakujouhou-10900000-Kenkoukyoku/0000113187.pdf";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/dry-air/" },
  title: "エアコン暖房の乾燥対策（事務所・店舗）｜相対湿度40〜70%の基準と冬に湿度が下がる原因",
  description: "業務用エアコンの暖房を使う冬の事務所・店舗は、湿度が下がりやすくなります。建築物衛生法の基準は相対湿度40%以上70%以下です。厚生労働省の資料にある不適率と原因（換気過多・加湿不足）、対策、加湿装置の点検頻度を2026年12月15日に確認した資料で整理しました。",
};

const faqs = [
  {
    q: "事務所の湿度は何%を目安にすればよいですか？",
    a: "建築物衛生法の建築物環境衛生管理基準では、空気調和設備を設けている場合の居室の相対湿度を40%以上70%以下としています（厚生労働省）。特定建築物以外の建築物でも、多数の者が使用・利用するものは、この基準に従って維持管理をするよう努めなければならないとされています。",
  },
  {
    q: "業務用エアコンの暖房だけで湿度を保てますか？",
    a: "相対湿度を基準の範囲に保つには、加湿装置を設けるのが基本です。厚生労働省に掲載されている研修資料にある保健所の担当者へのアンケートでは、図面審査で加湿装置の設置を指導する理由の一つに「加湿装置なしで、基準値に適合させるのは不可能のため」が挙げられています。換気装置を入れ替える場合は、加湿付きの全熱交換器を選ぶ方法もあります。",
  },
  {
    q: "換気をすると乾燥しやすくなりますか？",
    a: "厚生労働省に掲載されている国立保健医療科学院の資料では、相対湿度の不適の要因は換気過多と加湿不足であると考えられるとしています。一方で、二酸化炭素の基準（1000ppm以下）を守るための換気は必要です。換気量を確保しながら加湿する方法として、加湿付きの全熱交換器などがあります。",
  },
  {
    q: "加湿器の手入れはどのくらいの頻度で必要ですか？",
    a: "建築物衛生法では、空気調和設備の加湿装置について、汚れの状況の点検を使用開始時と使用期間中1ヶ月以内ごとに1回、清掃を1年以内ごとに1回行うこととされています（厚生労働省）。加湿装置に供給する水は、水道法の水質基準に適合させる必要があります。",
  },
];

const sources = [
  { label: "気象庁「過去の気象データ検索」平年値（年・月ごとの値）東京（2027年1月2日確認）", url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662" },
  { label: "厚生労働省「令和８年度冬季 急性呼吸器感染症（ARI）総合対策に関するQ&A」（2027年1月2日確認）", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/infulenza/QA2026.html" },
  { label: "厚生労働省「建築物環境衛生管理基準について」", url: MHLW_STD },
  { label: "厚生労働省 平成25年度生活衛生関係技術担当者研修会 資料「建築物衛生の動向と課題」（鍵直樹・PDF）", url: MHLW_H25 },
  { label: "厚生労働省掲載 国立保健医療科学院「建築物衛生の動向と課題」（林基哉・PDF）", url: MHLW_NIPH },
];

export default function DryAirPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "エアコン暖房の乾燥対策" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">エアコン暖房の乾燥対策（事務所・店舗）｜湿度の基準と乾燥する原因</h1>
        <UpdatedNote checked="2027-01-02" label="厚生労働省の公式ページ・気象庁の平年値（研修資料は2026年12月15日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">事務所や店舗の湿度の目安は、建築物衛生法の基準である相対湿度40%以上70%以下です（厚生労働省）。冬は湿度がこの基準を下回りやすく、厚生労働省に掲載されている資料では、特定建築物の立入検査で相対湿度の不適率が平成25年に約50%とされています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">乾燥の主な原因は、換気過多と加湿不足と考えられています。加湿装置を設けて基準の範囲に保つことが対策の中心になります。</p>
        </div>

        <DataTable
          caption="空気調和設備を設けている場合の空気環境の基準（建築物衛生法）"
          head={["項目", "基準"]}
          rows={[
            ["相対湿度", "40%以上70%以下"],
            ["温度", "18℃以上28℃以下（令和4年4月1日以降）。居室の温度を外気より低くする場合は、その差を著しくしない"],
            ["二酸化炭素の含有率", "1000ppm以下"],
            ["気流", "0.5m/秒以下"],
          ]}
          note="厚生労働省「建築物環境衛生管理基準について」の「空気調和設備を設けている場合の空気環境の基準」から、温湿度と換気に関わる項目を抜き出しました。ほかに浮遊粉じん・一酸化炭素・ホルムアルデヒドの基準があります。2026年12月15日確認。"
        />

        <DataTable
          caption="暖房だけを使ったときの相対湿度の計算例（東京の1月の外気）"
          head={["暖めた後の室温", "相対湿度", "40%との差"]}
          rows={[
            ["18℃", "約22%", "約18ポイント不足"],
            ["20℃", "約19%", "約21ポイント不足"],
            ["22℃", "約17%", "約23ポイント不足"],
            ["24℃", "約15%", "約25ポイント不足"],
          ]}
          note="外気は気象庁の平年値（1991〜2020年）の東京の1月で、平均気温5.4℃・平均蒸気圧4.5hPa・平均相対湿度51%です。この外気を加湿せずに暖めた場合を、飽和水蒸気圧の近似式（Tetensの式）で当サイトが計算しました。人の呼吸などによる水分は含めていないため、実際の室内の湿度とは異なります。2027年1月2日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">エアコン暖房で湿度はどれくらい下がるか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">東京の1月の平均的な外気を加湿せずに22℃まで暖めると、相対湿度は約17%になる計算です。空気に含まれる水分の量は変わらず、温度が上がるほど含むことのできる水分の上限が増えるため、相対湿度だけが下がります。同じ空気でも、設定温度を上げるほど湿度の数字は低くなります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">建築物衛生法の基準の下限は40%です。厚生労働省の急性呼吸器感染症のQ&amp;A（令和8年度）では、空気が乾燥すると気道粘膜の防御機能が低下するとして、乾燥しやすい室内では加湿器などで湿度50〜60%を保つことも効果的としています。</p>
        </section>

        <DataTable
          caption="冬に湿度が不足する原因（厚生労働省に掲載されている研修資料より）"
          head={["原因", "内容"]}
          rows={[
            ["換気過多と加湿不足", "相対湿度の不適の要因は、換気過多と加湿不足であると考えられる（国立保健医療科学院の資料）"],
            ["加湿器の容量不足", "設計時の温湿度条件による容量不足"],
            ["加湿方式", "省エネのため気化式が主流になっていること"],
            ["個別方式の加湿器の小型化", "個別空調にあわせて加湿器が小型化していること"],
            ["暖房期の冷房運転", "暖房期においても冷房運転をしていること"],
            ["加湿装置の維持管理", "構造上、加湿装置の維持管理が難しいこと"],
          ]}
          note="厚生労働省 平成25年度生活衛生関係技術担当者研修会の資料「建築物衛生の動向と課題」の「加湿不足の原因」と、国立保健医療科学院の資料の記載による。資料の要旨を当サイトが整理しました。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">事務所・店舗でできる乾燥対策</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>温湿度計で居室の相対湿度を測り、40%を下回っていないかを確認します。建築物衛生法の測定は、居室の中央部の床上75cm以上150cm以下の位置で行います（厚生労働省）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>加湿装置を設けます。空調機の入れ替えにあわせて、加湿付きの換気装置（全熱交換器の加湿付きタイプなど）を選ぶ方法もあります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>二酸化炭素1000ppm以下を保てる範囲で、換気量が過大になっていないかを見直します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>加湿装置は、使用開始時と使用期間中1ヶ月以内ごとに1回汚れの状況を点検し、1年以内ごとに1回清掃します（建築物衛生法の措置）。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">温度・湿度の設定は<Link href="/guide/set-temperature/" className="text-[#1E40AF] underline">業務用エアコンの設定温度</Link>、換気しながら温度を保つ装置は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>、暖房が止まる現象は<Link href="/guide/defrost/" className="text-[#1E40AF] underline">業務用エアコンの霜取り運転</Link>でご説明しています。暖房で相対湿度が下がる様子は<Link href="/guide/psychrometric-chart/" className="text-[#1E40AF] underline">湿り空気線図の見方</Link>で確認できます。空調に組み込む加湿器の方式と必要な加湿量の計算は<Link href="/guide/humidifier/" className="text-[#1E40AF] underline">空調用の加湿器の種類</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
