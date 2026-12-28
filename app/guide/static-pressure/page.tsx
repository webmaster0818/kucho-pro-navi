import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "三菱電機・国土交通省・業務用エアコンメーカーの公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/static-pressure/" },
  title: "機外静圧とは｜機内静圧・全静圧との違いと、静圧・動圧・全圧の見方（Pa）",
  description: "機外静圧は、空調機の外側につなぐダクトや吹出口の抵抗に使える静圧です。機内静圧との合計が全静圧です。静圧・動圧・全圧の違い、国土交通省の仕様書にある機内静圧の値、ダクト形業務用エアコンの設定値（Pa）をご説明します。",
};

const faqs = [
  {
    "q": "機外静圧とは何ですか？",
    "a": "機器の外側につなぐダクトや吹出口などの抵抗に使える静圧です。カタログの機外静圧の範囲に、ダクト側の抵抗が収まるように機種と設定を選びます。"
  },
  {
    "q": "機内静圧と機外静圧の違いは何ですか？",
    "a": "抵抗のある場所が違います。機内静圧は空調機の中のコイルやフィルターで使われる分、機外静圧は機器の外のダクトや吹出口で使える分です。2つの合計が全静圧です。"
  },
  {
    "q": "静圧が高いほど性能が良いのですか？",
    "a": "必要な値に合っていることが大切です。抵抗に対して静圧の設定が高すぎると、風量が増えすぎて、騒音や吹出口の風切り音の原因になることがあります。"
  },
  {
    "q": "静圧が足りないと、どのような症状が出ますか？",
    "a": "吹出口の風が弱い、送風機から遠い吹出口だけ冷えないといった形で表れます。フィルターの目詰まりやダンパーの閉まりすぎでも似た症状が出るため、先にこれらを確認します。"
  },
  {
    "q": "1mmAqは何Paですか？",
    "a": "約9.8Paです。mmAqは水柱の高さで圧力を表す単位で、古い図面やカタログに使われていることがあります。100Paは約10.2mmAqに当たります。"
  }
];

const sources = [
  {
    "label": "三菱電機「換気扇・送風機の基礎知識」（送風機の風量と風圧）",
    "url": "https://www.mitsubishielectric.co.jp/ldm/ventilationfan/knowledge/detail_02.html"
  },
  {
    "label": "文部科学省「学校施設の換気設備に関する調査研究報告書」第2章（ファンの性能と種類）",
    "url": "https://www.mext.go.jp/a_menu/shisetu/shuppan/04062201/013.htm"
  },
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  },
  {
    "label": "日立 店舗・オフィス用エアコン「てんうめ」",
    "url": "https://www.hitachi-gls.co.jp/products/office/lineup/tenume.html"
  },
  {
    "label": "三菱重工サーマルシステムズ「高静圧ダクト形 FDU」",
    "url": "https://www.mhi-mth.co.jp/business/air-conditioner-for-business/air-conditioner-for-office/fdu/"
  },
  {
    "label": "三菱重工サーマルシステムズ「天埋カセテリア FDR」",
    "url": "https://www.mhi-mth.co.jp/business/air-conditioner-for-business/air-conditioner-for-office/fdr/"
  }
];

export default function StaticPressurePage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "静圧" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">静圧とは｜動圧・全圧との違いと機外静圧の見方</h1>
        <UpdatedNote checked="2026-12-28" label="国土交通省の資料は2026年12月28日、そのほかは2026年12月16日に三菱電機・業務用エアコンメーカーなどの公式資料" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed mb-3">機外静圧は、空調機の外側につなぐダクトや吹出口の抵抗に使える静圧です。機器の内部で使われる機内静圧と合わせたものが全静圧です。式にすると「全静圧＝機内静圧＋機外静圧」となります。</p>
          <p className="text-gray-800 leading-relaxed">静圧は、空気が静止した状態で周囲を押す力のことです。膨らんだ風船が内側から押される力に当たります。換気扇や送風機で「風圧」というときは、一般にこの静圧を指し、単位はPa（パスカル）で表します（三菱電機）。</p>
          <p className="text-gray-800 leading-relaxed mt-3">空調では、ダクトやフィルター、吹出口の抵抗に逆らって空気を送る力の目安になります。必要な静圧に対して送風機の静圧が足りないと、風量が落ち、吹出口まで十分に空気が届きません。</p>
        </div>

        <DataTable
          caption="機外静圧・機内静圧・全静圧の違い"
          head={["種類", "何に使う静圧か", "主に使う場面"]}
          rows={[
            ["機外静圧", "機器の外にあるダクト・ダンパー・吹出口・吸込口の抵抗", "ダクト形エアコンの機種選びと、静圧の設定"],
            ["機内静圧", "機器の中にあるコイルやフィルターの抵抗", "全静圧を求めるときの内訳"],
            ["全静圧", "機内静圧と機外静圧の合計", "送風機の能力や騒音を確かめるとき"],
          ]}
          note="同じ機種でも、機外静圧で示した値は全静圧より小さくなります。"
        />
        <DataTable
          caption="静圧・動圧・全圧の違い"
          head={["種類", "意味", "身近な例"]}
          rows={[
            ["静圧（Ps）", "静止した空気が周囲を押す圧力", "タイヤやゴム風船の内側の圧力"],
            ["動圧（Pv）", "空気の流速によって流れの方向に生じる圧力。速度圧とも呼ぶ", "台風の風が建物を押す力"],
            ["全圧（PT）", "静圧と動圧の合計", "風が持つすべての圧力"],
          ]}
          note="三菱電機「送風機の風量と風圧」による。2026年12月16日確認。"
        />
        <DataTable
          caption="風速ごとの動圧（計算値）"
          head={["風速", "動圧"]}
          rows={[
            ["2m/s", "2.4Pa"],
            ["4m/s", "9.6Pa"],
            ["6m/s", "21.6Pa"],
            ["8m/s", "38.4Pa"],
            ["10m/s", "60.0Pa"],
          ]}
          note="動圧＝空気の密度×風速の2乗÷2の式に、密度1.2kg/㎥を当てはめて当サイトが計算しました。風速が2倍になると、動圧は4倍になります。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">機外静圧と全静圧の違い</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">空調機の中にも、コイルやフィルターの抵抗があります。送風機が出す静圧のうち、機器の内部で使われる分が機内静圧、外のダクト側で使える分が機外静圧です。両方を合わせて全静圧と呼びます。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の標準仕様書は、ユニット形空気調和機の騒音の表で全静圧を求めるときの機内静圧を、コイル2列で100Pa、4列で130Pa、6列で150Pa、8列で200Paとしています。4列のコイルで機外静圧が200Paなら、全静圧は330Paとなる計算です。実際の機内静圧がこの値より小さい空気調和機は、実際の値を使います。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">カタログを比べるときは、記載が機外静圧か全静圧かをそろえてください。業務用エアコンのダクト形では、機外静圧の表示が一般的です。</p>
        </section>
        <DataTable
          caption="ダクト形の業務用エアコンで設定できる静圧の例"
          head={["機種", "静圧の設定", "切替え方法"]}
          rows={[
            ["日立 てんうめ（高静圧型 45〜160型）", "50（出荷時）・100・200Pa", "リモコンで3段階"],
            ["日立 てんうめ（高静圧型 224・280型）", "50（出荷時）・100・230Pa", "リモコンで3段階"],
            ["日立 てんうめ（中静圧型 22〜160型）", "50（出荷時）・100・150Pa", "リモコンで3段階"],
            ["三菱重工 高静圧ダクト形 FDU", "10〜200Pa", "リモコンで20段階"],
            ["三菱重工 天埋カセテリア FDR", "10〜100Pa", "リモコンで10段階"],
          ]}
          note="日立グローバルライフソリューションズ、三菱重工サーマルシステムズの公式ページによる。設定の変更は施工業者にご依頼ください。2026年12月16日確認。"
        />
        <DataTable
          caption="静圧が高いとどうなるか（機外静圧と許容騒音レベル）"
          head={["機外静圧", "風量3,000㎥/h以下", "3,000㎥/hを超え9,000㎥/h以下"]}
          rows={[
            ["100Pa以下", "54dB(A)", "57dB(A)"],
            ["100Paを超え200Pa以下", "55dB(A)", "58dB(A)"],
            ["200Paを超え400Pa以下", "56dB(A)", "59dB(A)"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」表3.1.9のうち、コンパクト形空気調和機（給気用送風機のみ）の値。機外静圧が大きい区分ほど、許容される騒音の値も大きくなっています。2026年12月28日確認。"
        />
        <section className="mb-8">
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同じ仕様書では、機外静圧の範囲も機器ごとに示しています。コンパクト形空気調和機は給気用送風機のみの場合に400Pa以下、全熱交換ユニットの許容騒音の表は天井隠ぺい形で200Pa以下、床置形で300Pa以下が前提です。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">静圧・風量特性の曲線の読み方</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">送風機の性能は、横軸に風量、縦軸に静圧をとった右下がりの曲線で表します。三菱電機はQ-H特性、文部科学省の報告書はP-Q特性と呼んでいます。読み取る点は3つです。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>曲線の右端：静圧が0のときの風量。抵抗がまったくない状態の値です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>曲線の左端：風量が0のときの静圧。空気が流れず、ファンが空回りしている状態です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>実際の運転点：ダクトの抵抗を表す曲線と、送風機の曲線が交わる点です。</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダクトの抵抗は、おおむね風速の2乗に比例して増えます。同じダクトで風量を1.2倍にするには、約1.44倍の静圧が要る計算です（当サイトの計算）。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">ダクト側の抵抗を増やす要因</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダクトが長い、又は断面が小さい</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>曲がりや分岐が多い</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>フレキシブルダクトがつぶれている、たるんでいる</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>フィルターが目詰まりしている</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>風量調節ダンパーや吹出口の羽根が閉まり気味になっている</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の建築設備設計基準は、ダクトの抵抗を、直管の圧力損失に分岐や曲がり部などの損失を加えて算定するとしています。増設や間仕切りの変更でダクトを延ばす場合は、静圧の再計算を施工業者にご依頼ください。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダクトの種類と圧力の区分は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、静圧を取りやすい送風機は<Link href="/guide/sirocco-fan/" className="text-[#1E40AF] underline">シロッコファンとは</Link>、ダクト形の室内機は<Link href="/guide/type/duct/" className="text-[#1E40AF] underline">天井埋込ダクト形・ビルトイン形</Link>、必要な風量の求め方は<Link href="/guide/air-change-rate/" className="text-[#1E40AF] underline">換気回数とは</Link>で扱っています。ダクト側の抵抗の計算式は<Link href="/guide/duct-pressure-loss/" className="text-[#1E40AF] underline">ダクトの圧力損失とは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={`${SRC_LABEL}。国土交通省の資料は2026年12月28日に再確認`} />
      </main>
      <SiteFooter />
    </>
  );
}
