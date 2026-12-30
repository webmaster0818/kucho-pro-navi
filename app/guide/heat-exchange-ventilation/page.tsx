import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-30";
const SRC_LABEL = "国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/heat-exchange-ventilation/" },
  title: "全熱交換器とは｜仕組み・換気扇との違い・業務用の種類（回転形・天井隠ぺい形）と効率・点検",
  description: "全熱交換器は、換気で捨てる室内の熱と湿気を、取り入れる外気に移しながら給気と排気を同時に行う換気機器です。換気扇との違い、回転形・天井隠ぺい形・床置形の種類と交換効率、熱交換素子の仕様、必要換気量の計算、点検の周期を公式資料で整理しました。",
};

const faqs = [
  {
    "q": "業務用エアコンがあれば換気は不要ですか？",
    "a": "不要にはなりません。ダイキン工業は「室内の空気は冷暖房だけでは換気できません」としています。一般的な業務用エアコンは室内の空気を吸い込んで冷暖房し、室内に戻す機器のため、換気設備か窓の開放が別に必要です。"
  },
  {
    "q": "全熱交換器とロスナイの違いは何ですか？",
    "a": "ロスナイは、三菱電機の熱交換形換気機器の製品名です。ダイキンの製品名はベンティエールで、どちらも熱と湿気を回収しながら換気する機器です。"
  },
  {
    "q": "全熱交換器がない場合、換気はどうすればよいですか？",
    "a": "厚生労働省は、窓の開放による方法として、換気回数を毎時2回以上（30分に1回以上、数分間程度、窓を全開にする）とし、窓が複数ある場合は二方向の壁の窓を開けるよう示しています。機械換気の場合は、1人あたり毎時30㎥の換気量を確保できているかを確認します。"
  },
  {
    "q": "二酸化炭素の濃度はどのくらいに抑えればよいですか？",
    "a": "ビル管理法の空気環境の基準は1,000ppm以下です。延べ床面積3,000㎡以上の店舗などの特定建築物は、この基準に従った維持管理が義務で、それ以外の建物も従うよう努めることとされています（厚生労働省）。学校の教室は別の基準です。"
  }
];

const sources = [
  {
    "label": "三菱電機「ロスナイとは」※2026年12月13日確認",
    "url": "https://www.mitsubishielectric.co.jp/ldm/ventilationfan/about/lossnay.html"
  },
  {
    "label": "ダイキン工業「業務用換気機器（全熱交換器）」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/va"
  },
  {
    "label": "ダイキン工業「全熱交換器ユニット ベンティエール」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/va/kinou1"
  },
  {
    "label": "ダイキン工業「ベンティエール ラインアップ／機能・特長一覧」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/va/kinou1/lineup"
  },
  {
    "label": "ダイキン工業「ベンティエール 省エネ換気（エアコン連動）」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/va/kinou1/shouene"
  },
  {
    "label": "ダイキン工業「ベンティエール 気流制御」（換気の3方式）※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/va/kinou1/kiryu"
  },
  {
    "label": "ダイキン工業「ベンティエール 天井吊形」※2026年12月13日確認",
    "url": "https://www.ac.daikin.co.jp/va/school"
  },
  {
    "label": "厚生労働省「『換気の悪い密閉空間』を改善するための換気の方法」（PDF）※2026年12月13日確認",
    "url": "https://www.mhlw.go.jp/content/10900000/000618969.pdf"
  },
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
  { label: "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001888832.pdf" },
  { label: "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001707660.pdf" },
];

export default function HeatExchangeVentilationPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "全熱交換器" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">全熱交換器とは｜仕組み・換気扇との違いと業務用の形</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">全熱交換器は、室内の汚れた空気を排出し、外の新鮮な空気を取り入れるときに、両方の空気の間で熱と湿気を交換する換気機器です。冷暖房した室内の温度を保ちながら換気できるため、換気による空調の負荷を抑えられます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">三菱電機は「ロスナイ」、ダイキンは「ベンティエール」の製品名で販売しています。三菱電機によると、ロスナイが回収する熱エネルギーは約5〜8割です。エアコンは室内の空気を循環させる機器で、冷暖房だけでは換気できないため、業務用エアコンとあわせて検討します。</p>
        </div>

        <DataTable
          caption="全熱交換器・換気扇・窓開けの違い"
          head={["比較項目", "全熱交換器", "天井換気扇（排気のみ）", "窓の開放"]}
          rows={[
  [
    "給気と排気",
    "1台で給気と排気を同時に行う",
    "排気を機械で行い、給気は自然換気（第3種換気）",
    "自然の風による"
  ],
  [
    "熱の回収",
    "あり（温度と湿度）",
    "なし",
    "なし"
  ],
  [
    "外気の汚れ",
    "フィルターを通して取り入れる",
    "給気口の仕様による",
    "花粉やホコリがそのまま入る"
  ],
  [
    "工事",
    "本体と給排気のダクト・開口が必要。露出形など工事を抑えた形もある",
    "本体と排気ダクトが必要",
    "不要"
  ]
]}
          note="三菱電機「ロスナイとは」、ダイキン工業の業務用換気機器のページをもとに当サイトが整理しました。フィルターで取り除けない小さな粒子は通過します。2026年12月13日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">熱と湿気を回収する仕組み</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">三菱電機のロスナイは、特殊加工紙の仕切板でできた熱交換器（ロスナイエレメント）に、排出する空気と取り入れる外気を通します。紙が熱と湿気を通す性質を利用し、温度（顕熱）と湿度（潜熱）を移します。取り入れる外気と排出する空気は仕切板で分けられています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冬は、捨てる空気の暖かさと湿り気を冷たく乾いた外気に移します。夏は、室内の涼しさを使って外気の暑さと湿気を和らげます。</p>
        </section>

        <DataTable
          caption="全熱交換器の種類と効率・騒音（公共建築工事の仕様）"
          head={["種類", "対象の風量", "全熱の交換効率", "許容騒音レベル"]}
          rows={[
            ["回転形全熱交換器", "2,000㎥/h以上", "75％以上（面風速2.5m/s）", "―"],
            ["天井隠ぺい形ユニット", "1,000㎥/h未満", "冷房60.0％以上、暖房65.0％以上", "40dB(A)"],
            ["床置形ユニット（回転形）", "500㎥/h以上6,000㎥/h以下", "77.4％以上（風速2.5m/s）", "45〜70dB(A)"],
            ["床置形ユニット（静止形）", "500㎥/h以上6,000㎥/h以下", "冷房58.0％以上、暖房60.0％以上", "45〜70dB(A)"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編第1章第9節から当サイトが抜粋しました。効率は、工事ごとの仕様書に定めがない場合の値で、給気と排気の量が同じ条件です。床置形の騒音は風量により異なります。「ユニット」は全熱交換ユニット、床置形のかっこ内は熱交換エレメントの形です。天井隠ぺい形はカセット形を除きます。2026年12月30日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">熱交換素子（エレメント）と図面の記号</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">熱を移す部分は、熱交換エレメント（素子）と呼びます。標準仕様書は、難燃性又はこれと同等以上の性能を持ち、衛生上支障がなく、交換できるものとしています。回転形のエレメントには駆動装置が付きます。全熱交換ユニットは、エレメントと送風機をケーシングに納めた機器で、換気の方法を自動で切り換える機能を備えるものとしています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の標準図では、HEARが全熱交換器、HEUが全熱交換ユニットを表します。（国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.9.2・1.9.3、国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」による。2026年12月30日確認。）</p>
        </section>

        <DataTable
          caption="必要な換気量の計算例（1人あたり毎時30㎥）"
          head={["在室人数", "必要換気量"]}
          rows={[
  [
    "10人",
    "300㎥/h"
  ],
  [
    "20人",
    "600㎥/h"
  ],
  [
    "30人",
    "900㎥/h"
  ],
  [
    "50人",
    "1,500㎥/h"
  ],
  [
    "100人",
    "3,000㎥/h"
  ]
]}
          note="厚生労働省が商業施設等向けの資料で示した、ビル管理法の考え方に基づく必要換気量（1人あたり毎時30㎥）に、人数を掛けて当サイトが計算しました。厨房の排気や部屋の用途ごとに定められた換気は含みません。2026年12月13日確認。"
        />

        <DataTable
          caption="業務用の形（ダイキン ベンティエールの例）"
          head={["形", "設置の特徴"]}
          rows={[
  [
    "天井埋込ダクト形",
    "天井裏に本体を納め、ダクトで給気・排気する。加湿付きや外気処理タイプもある"
  ],
  [
    "天井埋込カセット形",
    "天井に埋め込む形。小型タイプもある"
  ],
  [
    "天井吊形（露出設置形）",
    "室内に吊り下げる。天井裏のスペースがない教室や後付けに対応し、室内側のダクトが不要"
  ],
  [
    "屋外設置形",
    "室内のスペースを使わず屋外に設置する"
  ],
  [
    "壁掛形",
    "小型の全熱交換器"
  ],
  [
    "床置形",
    "大風量の設備用"
  ]
]}
          note="ダイキン工業「全熱交換器ユニット ベンティエール ラインアップ」「天井吊形」による。受注生産の形を含みます。2026年12月13日確認。"
        />

        <DataTable
          caption="天井隠ぺい形全熱交換ユニットの点検の周期（国の庁舎の例）"
          head={["点検する部分", "点検の内容", "周期"]}
          rows={[
            ["フィルター", "詰まり、損傷", "6か月ごと"],
            ["熱交換エレメント", "詰まり、損傷", "6か月ごと"],
            ["固定金具・固定ボルト", "劣化、緩み", "6か月ごと"],
            ["本体・点検口、保温材", "さび・腐食・変形・破損", "1年ごと"],
            ["送風機", "異常音、異常振動", "1年ごと"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」の表4.4.10(B)から、回転形だけの項目を除いて当サイトが要約しました。風量1,000㎥/h未満で、カセット形を除く機器の表です。周期は、特に定めがない場合に使う「周期Ⅰ」です。2026年12月30日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">業務用エアコンと組み合わせるときの確認事項</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>在室人数から必要換気量を計算し、機種の風量と比べる</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>エアコンとの連動に対応しているか。ダイキンの機種では、エアコンの立ち上げ時に換気の開始を遅らせる運転や、人がいないときに換気も止める運転ができます。連動には通信線の接続と設定が必要です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>春や秋など、熱を交換せずに外気を取り入れたほうがよい時期に、換気モードを自動で切り換えられるか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>フィルターや熱交換器の手入れができる位置に設置できるか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>厨房やトイレなど、においや湿気の強い排気は別の系統にするか</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">教室の換気の基準は<Link href="/industry/school/" className="text-[#1E40AF] underline">学校用の業務用エアコン</Link>、室内の温度と湿度の基準は<Link href="/guide/set-temperature/" className="text-[#1E40AF] underline">業務用エアコンの設定温度</Link>、事務所の空調の選び方は<Link href="/industry/office/" className="text-[#1E40AF] underline">オフィス向け業務用エアコン</Link>、冬の湿度不足と加湿は<Link href="/guide/dry-air/" className="text-[#1E40AF] underline">エアコン暖房の乾燥対策</Link>に掲載しています。換気量を部屋の容積で割る計算は<Link href="/guide/air-change-rate/" className="text-[#1E40AF] underline">換気回数とは</Link>で取り上げています。加湿の方式の違いは<Link href="/guide/humidifier/" className="text-[#1E40AF] underline">空調用の加湿器の種類</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
