import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "加湿器メーカー・建築研究所の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/psychrometric-chart/" },
  title: "湿り空気線図の見方｜7つの項目と冷房・暖房・混合の動き、計算値の早見表",
  description: "湿り空気線図（空気線図）は、温度・湿度・熱量の関係を1枚にまとめた図です。読み取れる7項目、冷房や加湿での動き方、外気と還気の混合点の求め方、絶対湿度と露点温度の早見表をまとめました。",
};

const faqs = [
  {
    "q": "空気線図は、値がいくつ分かれば使えますか？",
    "a": "2つです。乾球温度と相対湿度、乾球温度と湿球温度などの組み合わせで点の位置が決まり、露点温度や絶対湿度、比エンタルピを読み取れます。乾球温度と湿球温度は乾湿計で測れます。"
  },
  {
    "q": "相対湿度と絶対湿度は何が違いますか？",
    "a": "相対湿度は、その温度の空気が含むことのできる最大の水蒸気量に対する割合です。絶対湿度は、乾き空気1kgに対する水蒸気の質量です。加湿も除湿もせずに暖めると、絶対湿度は変わらず、相対湿度だけが下がります。"
  },
  {
    "q": "暖房すると空気が乾燥するのはなぜですか？",
    "a": "温度が上がると、空気が含むことのできる水蒸気の量が増えるためです。5℃・50%の外気を加湿せずに22℃まで暖めると、相対湿度は約16%になります（当サイトの計算）。"
  },
  {
    "q": "標高の高い場所でも同じ線図を使えますか？",
    "a": "一般の線図は1気圧で作成されています。気圧が低い場所では同じ温度・相対湿度でも絶対湿度が変わるため、誤差が生じます。設計では、その場所の気圧に合わせた計算が必要です。"
  }
];

const sources = [
  {
    "label": "ウエットマスター「空気線図とは」",
    "url": "https://www.wetmaster.co.jp/about/air_diagram/"
  },
  {
    "label": "国立研究開発法人建築研究所 技術情報「第十一章 その他 第五節 湿り空気」Ver.03（PDF）",
    "url": "https://www.kenken.go.jp/becc/documents/house/11-5_210401_v03.pdf"
  },
  {
    "label": "気象庁「過去の気象データ検索」平年値（年・月ごとの値）東京（2027年1月1日確認）",
    "url": "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662"
  }
];

export default function PsychrometricChartPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "湿り空気線図" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">湿り空気線図（空気線図）の見方｜読み取れる項目と状態の動き</h1>
        <UpdatedNote checked="2027-01-01" label="気象庁の平年値（加湿器メーカー等の資料は2026年12月16日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">湿り空気線図は、1気圧のもとでの湿り空気の性質を1枚に表した図で、空気線図、h-x線図とも呼びます。横軸の乾球温度と縦軸の絶対湿度を基本に、相対湿度の曲線などが重なっています。値が2つ分かれば点の位置が決まり、残りの値を図から読み取れます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">たとえば温度26℃・相対湿度50%の空気は、絶対湿度が約10.5g/kg、露点温度が約14.8℃です（当サイトの計算）。表面が14.8℃より冷たい配管や吹出口では、結露が起こる条件になります。</p>
        </div>

        <DataTable
          caption="湿り空気線図から読み取れる7つの項目"
          head={["項目", "意味", "線図での見方"]}
          rows={[
            ["乾球温度（DB）", "乾球温度計で測った空気の温度。一般にいう気温", "横軸の目盛り"],
            ["湿球温度（WB）", "湿球温度計で測った温度", "右下がりの斜めの線"],
            ["露点温度", "冷やしていくと水蒸気が凝縮しはじめる温度", "状態点から左へ水平に進み、飽和曲線と交わる点"],
            ["相対湿度", "最大の水蒸気量に対する実際の水蒸気量の割合（%）", "右上がりの曲線。100%の曲線が飽和曲線"],
            ["絶対湿度", "乾き空気1kgに対する水蒸気の質量（kg/kg）", "縦軸の目盛り"],
            ["比エンタルピ", "湿り空気が持つ全熱量", "斜めの目盛り。湿球温度の線とほぼ平行"],
            ["顕熱比（SHF）", "全熱量の変化のうち、温度変化に使われる熱（顕熱）の割合", "状態が動く線の傾き"],
          ]}
          note="項目と意味はウエットマスター「空気線図とは」により、線図での見方は当サイトが補足しました。2026年12月16日確認。"
        />
        <DataTable
          caption="温度・湿度ごとの絶対湿度と露点温度（1気圧・計算値）"
          head={["空気の例", "乾球温度", "相対湿度", "絶対湿度", "露点温度", "比エンタルピ"]}
          rows={[
            ["夏の外気の例", "35℃", "60%", "21.5g/kg", "26.1℃", "90.3kJ/kg"],
            ["冷房中の室内の例", "26℃", "50%", "10.5g/kg", "14.8℃", "52.9kJ/kg"],
            ["やや湿った室内の例", "27℃", "60%", "13.4g/kg", "18.6℃", "61.4kJ/kg"],
            ["暖房中の室内の例", "22℃", "50%", "8.2g/kg", "11.1℃", "43.1kJ/kg"],
            ["乾燥した室内の例", "20℃", "40%", "5.8g/kg", "6.0℃", "34.8kJ/kg"],
            ["冬の外気の例", "5℃", "50%", "2.7g/kg", "−4.0℃", "11.8kJ/kg"],
          ]}
          note="建築研究所の技術情報にある飽和水蒸気圧と絶対湿度の式（大気圧101,325Pa）で当サイトが計算しました。比エンタルピは、乾き空気の比熱1.006kJ/(kg・K)、水の蒸発潜熱2,501kJ/kg、水蒸気の比熱1.86kJ/(kg・K)を使った一般的な式によります。温湿度の組み合わせは例です。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">空調の運転と線図上の動き</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>加熱だけの場合：右へ水平に動きます。絶対湿度は変わらず、相対湿度が下がります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>露点温度に届かない冷却：左へ水平に動きます。水は取れません。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>露点温度を下回る冷却：左下へ動きます。水分が結露して取れ、絶対湿度も下がります。冷房や除湿の運転がこの形です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>蒸気式の加湿：ほぼ真上へ動きます。乾球温度一定の線に沿うと扱います。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>気化式・水噴霧式の加湿：左上へ動きます。水の蒸発で熱が奪われるため、湿度が上がると同時に温度が下がります。</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">夏の冷房では、温度を下げる熱（顕熱）に加え、水分を結露させる熱（潜熱）も必要です。上の表で夏の外気と冷房中の室内を比べると、比エンタルピの差は37.4kJ/kgになります。外気の導入が冷房の負荷になるのはこのためです。</p>
        </section>
        <DataTable
          caption="暖房の空気線図の例（東京の1月の外気を22℃・40%にする）"
          head={["状態", "乾球温度", "相対湿度", "絶対湿度", "比エンタルピ", "線図上の動き"]}
          rows={[
            ["1. 外気", "5.4℃", "約50%", "2.8g/kg", "12.4kJ/kg", "出発点"],
            ["2. 加熱だけで22℃", "22℃", "約17%", "2.8g/kg", "29.2kJ/kg", "右へ水平"],
            ["3. 2に蒸気で加湿", "22℃", "40%", "6.6g/kg", "38.8kJ/kg", "ほぼ真上"],
            ["2′. 加熱だけで31.5℃", "31.5℃", "約10%", "2.8g/kg", "38.8kJ/kg", "右へ水平"],
            ["3′. 2′に水を気化させて加湿", "22℃", "40%", "6.6g/kg", "38.8kJ/kg", "左上（比エンタルピ一定）"],
          ]}
          note="外気は気象庁の平年値（1991〜2020年）の東京の1月で、平均気温5.4℃・平均蒸気圧4.5hPaから求めました（平均相対湿度の平年値は51%）。水を気化させる加湿は比エンタルピが変わらないと仮定しています。計算と標準の気圧の仮定は当サイトによります。2027年1月1日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">暖房の線図から分かること</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">暖房では、温度を上げる加熱と、水分を足す加湿の2段階に分けて線を引きます。加熱だけでは絶対湿度が2.8g/kgのまま変わらないため、22℃まで暖めると相対湿度は約17%まで下がります。40%にするには、空気1kg当たり約3.8gの水分が必要です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">水を気化させる加湿では、蒸発で空気の温度が下がります。この例で22℃に仕上げるには、加湿の前に31.5℃まで暖めておく計算です。どちらの加湿でも外気から仕上がりまでの比エンタルピの差は26.4kJ/kgで、全体として必要な熱量は変わりません。蒸気の加湿では、その一部を加湿器が受け持ちます（当サイトの計算）。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">風量が1,000㎥/hなら、必要な加湿量は安全率を含めずに約4.5kg/hです。機器の方式ごとの違いは<Link href="/guide/humidifier/" className="text-[#1E40AF] underline">空調用の加湿器の種類</Link>をご覧ください。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">外気と還気の混合点を求める</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">室内から戻る空気（還気）と外気を混ぜた状態は、2つの点を結ぶ直線の上にあります。位置は風量の比で決まり、風量の多い側へ寄ります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ウエットマスターの例では、22℃・50%の還気7,000㎥/hと、0℃・50%の外気3,000㎥/hを混ぜます。温度は22×0.7＋0×0.3で15.4℃、絶対湿度は当サイトの計算で約6.3g/kgです。同社が線図から読み取った値は0.0061kg/kgで、読み取りと計算では、この程度の差が生じることがあります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">加湿量の計算に使う</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">必要な加湿量は、空気の密度1.2kg/㎥×風量（㎥/h）×加湿前後の絶対湿度の差（kg/kg）×安全率で求められます。ウエットマスターは安全率を1.2とし、風量10,000㎥/hで絶対湿度を0.0061から0.0082kg/kgへ上げる例を、約30.2kg/hとしています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">加湿器は風量だけでは選べません。外気の取入れ量が増えるほど混合後の絶対湿度が下がり、必要な加湿量は増えます。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷房・暖房に必要な熱量の項目は<Link href="/guide/heat-load/" className="text-[#1E40AF] underline">熱負荷計算とは</Link>、冬の湿度不足への対応は<Link href="/guide/dry-air/" className="text-[#1E40AF] underline">エアコン暖房の乾燥対策</Link>、エアコンが水分を取る過程は<Link href="/guide/dehumidification/" className="text-[#1E40AF] underline">エアコンの除湿の仕組み</Link>、外気を処理する空調機は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
