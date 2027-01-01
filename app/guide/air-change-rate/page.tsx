import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "e-Gov法令検索・厚生労働省・三菱電機の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/air-change-rate/" },
  title: "換気回数とは｜計算方法（換気量÷室容積）と住宅0.5回・事務所0.3回の基準",
  description: "換気回数は、1時間に部屋の空気が何回入れ替わるかを示す値で、換気量÷室容積で計算します。建築基準法施行令の0.5回・0.3回、天井が高い場合の緩和、事務所や飲食店の換気量からの換算を整理しました。",
};

const faqs = [
  {
    "q": "換気回数0.5回/hは、2時間で空気がすべて入れ替わるという意味ですか？",
    "a": "2時間で部屋の容積と同じ量の外気が入るという意味です。実際には新しい空気と室内の空気が混ざりながら排出されるため、2時間後に元の空気が完全になくなるわけではありません。"
  },
  {
    "q": "窓開けの場合、換気回数はどのくらいが目安ですか？",
    "a": "厚生労働省の資料は、窓の開放による方法として、換気回数を毎時2回以上（30分に1回以上、数分間程度、窓を全開にする）としています。窓が複数ある場合は、二方向の壁の窓を開けます。"
  },
  {
    "q": "業務用エアコンを運転していれば、換気回数に数えられますか？",
    "a": "外気を取り入れないエアコンの運転は、室内の空気を循環させるだけなので換気量に含まれません。換気扇、全熱交換器、外調機など、外気と入れ替える設備の風量で計算します。"
  },
  {
    "q": "換気扇のカタログの風量をそのまま使えますか？",
    "a": "ダクトや給気口の抵抗があると、実際の風量は最大風量より少なくなります。静圧・風量特性の曲線で、設置した状態の静圧に対応する風量をご確認ください。"
  }
];

const sources = [
  {
    "label": "厚生労働省 法令等データベース 事務所衛生基準規則（第2条・第3条・第5条。2027年1月1日確認）",
    "url": "https://www.mhlw.go.jp/web/t_doc?dataId=74089000&dataType=0&pageNo=1"
  },
  {
    "label": "e-Gov法令検索「建築基準法施行令」（第20条の2・第20条の7・第20条の8。2027年1月1日確認）",
    "url": "https://laws.e-gov.go.jp/law/325CO0000000338"
  },
  {
    "label": "三菱電機「換気扇・送風機の基礎知識」（改正建築基準法）",
    "url": "https://www.mitsubishielectric.co.jp/ldm/ventilationfan/knowledge/detail_03.html"
  },
  {
    "label": "三菱電機「換気扇・送風機の基礎知識」（必要換気量の求め方）",
    "url": "https://www.mitsubishielectric.co.jp/ldm/ventilationfan/knowledge/detail_01.html"
  },
  {
    "label": "厚生労働省「『換気の悪い密閉空間』を改善するための換気の方法」（PDF・2027年1月1日確認）",
    "url": "https://www.mhlw.go.jp/content/10900000/000618969.pdf"
  }
];

export default function AirChangeRatePage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "換気回数" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">換気回数とは｜計算方法と建築基準法の基準</h1>
        <UpdatedNote checked="2027-01-01" label="建築基準法施行令・厚生労働省の公式資料（三菱電機の資料は2026年12月16日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">換気回数は、部屋の空気が1時間に何回分入れ替わるかを示す値です。換気量（㎥/h）を部屋の容積（㎥）で割って求め、単位は回/hで表します。0.5回/hなら、1時間に部屋の半分の空気が入れ替わる計算です。</p>
          <p className="text-gray-800 leading-relaxed mt-3">建築基準法施行令第20条の8は、ホルムアルデヒド対策の機械換気設備について、住宅等の居室で0.5、その他の居室で0.3という係数を定めています。事務所や店舗は、原則として0.3回/hの側です。ただし、家具などを販売する店舗の売場は、住宅等の居室に含まれ0.5になります。また、在室者の人数から求める換気量のほうが多くなる場合があり、両方の確認が要ります。</p>
        </div>

        <DataTable
          caption="換気回数・換気量・室容積の計算式"
          head={["求める値", "計算式", "床面積100㎡・天井高2.7mの例"]}
          rows={[
            ["室容積", "床面積×天井の高さ", "100×2.7＝270㎥"],
            ["換気回数", "換気量÷室容積", "換気量600㎥/hなら 600÷270＝約2.2回/h"],
            ["必要な換気量", "換気回数×室容積", "0.3回/hなら 0.3×270＝81㎥/h"],
          ]}
          note="計算例は当サイトによります。2026年12月16日確認。"
        />
        <DataTable
          caption="人数から求める換気量（1時間・1分）と換気回数"
          head={["在室人数", "換気量（1時間）", "換気量（1分）", "100㎡・天井高2.7mでの換気回数"]}
          rows={[
            ["1人", "30㎥/h", "0.5㎥/分", "約0.1回/h"],
            ["5人", "150㎥/h", "2.5㎥/分", "約0.6回/h"],
            ["10人", "300㎥/h", "5㎥/分", "約1.1回/h"],
            ["20人", "600㎥/h", "10㎥/分", "約2.2回/h"],
            ["30人", "900㎥/h", "15㎥/分", "約3.3回/h"],
          ]}
          note="1人当たり毎時30㎥は、厚生労働省がビル管理法の考え方に基づく必要換気量として示す値です。1分当たりの値は60で割り、換気回数は室容積270㎥で割って当サイトが計算しました。2027年1月1日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">室容積の求め方と、事務所の気積の基準</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">室容積は、床面積に天井の高さを掛けて求めます。天井の高さが場所によって違う部屋は、高さごとに分けて計算し、合計します。建築基準法施行令の換気回数の式も、有効換気量を「床面積×天井の高さ」で割る形です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">室容積と似た言葉に「気積」があります。事務所衛生基準規則は、労働者を常時就業させる室の気積を1人につき10㎥以上と定め、設備が占める容積と、床から4mを超える高さの空間は除くとしています。100㎡・天井高2.7mの270㎥なら、設備の容積を除く前の計算で27人分です（当サイトの計算）。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">気積を満たしていても、換気量が足りるとは限りません。同規則は、空気調和設備や機械換気設備がある事務所では、供給する空気の二酸化炭素を100万分の1,000以下に調整するよう定めています。換気回数の計算とあわせて、二酸化炭素の濃度を測ると過不足を確かめられます（2027年1月1日確認）。</p>
        </section>
        <DataTable
          caption="天井が高い居室の換気回数（ホルムアルデヒド対策）"
          head={["基準となる換気回数", "天井の高さ", "緩和後の換気回数"]}
          rows={[
            ["0.5回/h相当", "2.9m以上3.9m未満", "0.4回/h"],
            ["0.5回/h相当", "3.9m以上5.8m未満", "0.3回/h"],
            ["0.5回/h相当", "5.8m以上11.5m未満", "0.2回/h"],
            ["0.5回/h相当", "11.5m以上", "0.1回/h"],
            ["0.3回/h相当", "3.5m以上6.9m未満", "0.2回/h"],
            ["0.3回/h相当", "6.9m以上13.8m未満", "0.1回/h"],
            ["0.3回/h相当", "13.8m以上", "0.05回/h"],
          ]}
          note="三菱電機「改正建築基準法」の解説による。適用の可否は建築士又は確認検査機関にご確認ください。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">0.3回/hだけで決められない理由</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同じ施行令の第20条の2には、人数から換気量を求める別の式があります。機械換気設備の必要有効換気量を「20×居室の床面積÷1人当たりの占有面積」とする式です。占有面積は、劇場や集会場などの特殊建築物の居室では3㎡、その他の居室では10㎡が上限です。その他の居室に換気に有効な窓がある場合は、窓の有効面積の20倍を床面積から差し引いて計算します。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">換気に有効な窓がない事務所で占有面積を5㎡とすると、床面積100㎡の必要量は400㎥/hです。天井高2.7mなら約1.5回/hに当たり、0.3回/hの81㎥/hを大きく上回ります。人の多い部屋ほど、換気回数ではなく人数で決まります（当サイトの計算）。</p>
        </section>
        <DataTable
          caption="室の用途別の換気量を換気回数に換算した値"
          head={["室名", "標準在室密度", "床面積1㎡当たりの換気量", "天井高2.7mでの換気回数"]}
          rows={[
            ["事務所（一般）", "4.2㎡/人", "7.2㎥/h", "約2.7回/h"],
            ["商店売場", "3.3㎡/人", "9.1㎥/h", "約3.4回/h"],
            ["美容室・理髪室", "5.0㎡/人", "6.0㎥/h", "約2.2回/h"],
            ["レストラン・喫茶（普通）", "1.0㎡/人", "30.0㎥/h", "約11.1回/h"],
            ["宴会場", "0.8㎡/人", "37.5㎥/h", "約13.9回/h"],
            ["小会議室", "1.0㎡/人", "30.0㎥/h", "約11.1回/h"],
            ["ホテル客室", "10.0㎡/人", "3.0㎥/h", "約1.1回/h"],
          ]}
          note="換気量は、三菱電機が空気調和・衛生工学会規格「HASS 102 1972」から抜粋した参考値（1人当たり30㎥/h）です。換気回数は、天井高を2.7mと仮定して当サイトが換算しました。法令の基準値ではありません。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">換気回数だけを見るときの注意</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>天井が高い部屋は容積が大きいため、同じ換気量でも換気回数は小さくなります。人数に対する量が足りているかは、1人当たりの換気量で確認します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>厨房など火を使用する部屋には、施行令第20条の3に別の規定があります。燃焼器具の種類や発熱量も関係するため、換気回数だけでは決まりません。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>給気が足りないと、排気側の風量も確保できません。第3種換気では、各居室の給気口が塞がれていないかも確認の対象です。</span></li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">換気しながら熱を回収する機器は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>、ダクトの抵抗と風量の関係は<Link href="/guide/static-pressure/" className="text-[#1E40AF] underline">静圧とは</Link>、法令での空調設備と換気設備の違いは<Link href="/guide/hvac-equipment/" className="text-[#1E40AF] underline">空調設備とは</Link>、教室の基準は<Link href="/industry/school/" className="text-[#1E40AF] underline">学校用の業務用エアコン</Link>で取り上げています。第1種から第3種までの方式の違いは<Link href="/guide/mechanical-ventilation/" className="text-[#1E40AF] underline">機械換気とは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
