import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "e-Gov法令検索・厚生労働省・環境省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/mechanical-ventilation/" },
  title: "機械換気とは｜自然換気との違いと第1種・第2種・第3種の方式、必要な換気量の計算",
  description: "機械換気は、送風機や換気扇などの機械で給気・排気を行う換気です。建築基準法施行令による自然換気との構造の違い、第1種・第2種・第3種の組み合わせ、必要有効換気量V＝20Af/Nの計算例、換気設備の省エネルギーの試算を整理しました。",
};

const faqs = [
  {
    "q": "エアコンは機械換気に当たりますか？",
    "a": "外気を取り入れないエアコンは、室内の空気を循環させる機器のため、換気設備の代わりにはなりません。外気導入の機能がある機種や、外調機・換気扇と組み合わせている場合は、その風量を換気量として確認します。"
  },
  {
    "q": "トイレの換気扇はどの方式ですか？",
    "a": "機械で排気し、ドアのすき間や給気口から空気が入る形のため、一般に第3種換気に当たります。室内の圧力が周囲より低くなりやすく、臭いが廊下側へ広がりにくい方式です。"
  },
  {
    "q": "換気扇を回しても空気が入れ替わらないのはなぜですか？",
    "a": "給気口が閉じている、家具でふさがれている、フィルターが目詰まりしているといった原因が考えられます。排気した分の空気が入ってこないと、換気扇の風量は十分に出ません。"
  },
  {
    "q": "換気設備の監視を中央管理室で行う必要がある建物は？",
    "a": "施行令第20条の2第2号は、建築基準法第34条第2項に規定する建築物や、各構えの床面積の合計が1,000㎡を超える地下街に設ける機械換気設備（一つの居室だけのものを除く）について、制御と作動状態の監視を中央管理室でできるものとするよう定めています。"
  }
];

const sources = [
  {
    "label": "e-Gov法令検索「建築基準法施行令」（第20条の2・第20条の3・第20条の8・第129条の2の5）",
    "url": "https://laws.e-gov.go.jp/law/325CO0000000338"
  },
  {
    "label": "e-Gov法令検索「建築基準法」（第28条）",
    "url": "https://laws.e-gov.go.jp/law/325AC0000000201"
  },
  {
    "label": "厚生労働省「『換気の悪い密閉空間』を改善するための換気の方法」（PDF）",
    "url": "https://www.mhlw.go.jp/content/10900000/000618969.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「可変風量換気装置・局所排出システム等の高効率換気設備の導入」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_128.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「換気設備の定期的な保守及び点検」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_154.pdf"
  }
];

export default function MechanicalVentilationPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "機械換気" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">機械換気とは｜自然換気との違いと3つの方式</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">機械換気は、送風機や換気扇などの機械の力で、外の空気を入れ、室内の空気を出す換気です。風や温度差を利用する自然換気と違い、天候に左右されにくく、必要な量を計算して設計できます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">建築基準法施行令第129条の2の5は、機械換気設備の組み合わせを、給気機と排気機、給気機と排気口、給気口と排気機の3通りとしています。一般に、順に第1種換気、第2種換気、第3種換気と呼ばれる方式です。</p>
        </div>

        <DataTable
          caption="機械換気の3つの方式"
          head={["方式", "給気（外の空気を入れる側）", "排気（室内の空気を出す側）", "特徴"]}
          rows={[
            ["第1種換気", "機械（給気機）", "機械（排気機）", "給気と排気の両方の量を機械で管理できる。熱交換型の換気設備もこの形に当たる"],
            ["第2種換気", "機械（給気機）", "排気口", "室内が外より高い圧力になりやすく、周囲の空気が入りにくい"],
            ["第3種換気", "給気口", "機械（排気機）", "室内が外より低い圧力になりやすく、臭いや湿気を周囲へ広げにくい"],
          ]}
          note="給気・排気の組み合わせは建築基準法施行令第129条の2の5第2項第1号による。特徴は一般的な性質を当サイトが整理しました。2026年12月16日確認。"
        />
        <DataTable
          caption="自然換気設備と機械換気設備の構造の違い（建築基準法施行令）"
          head={["項目", "自然換気設備", "機械換気設備"]}
          rows={[
            ["構成", "換気上有効な給気口と排気筒", "給気機・排気機・給気口・排気口の3通りの組み合わせ"],
            ["給気口の位置", "天井の高さの2分の1以下で、常時外気に開放", "人が活動する空間の空気の分布を均等にし、局部的に強い気流を生じない位置と構造"],
            ["虫・ほこりの対策", "給気口・排気口・排気筒の頂部に、雨水・ねずみ・虫・ほこりの侵入を防ぐ設備", "給気機の外気取入口と、外気に直接開放された給気口・排気口に同様の設備"],
            ["風の影響", "排気筒の頂部は、外気の流れで排気が妨げられない構造", "外気に開放された口に換気扇を付ける場合、外気の流れで能力が著しく低下しない構造"],
          ]}
          note="建築基準法施行令第129条の2の5第1項・第2項の要約です。調理室など火を使用する室には、同令第20条の3に別の規定があります。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">換気設備が必要になる場合</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">建築基準法第28条は、居室に換気のための窓などを設け、換気に有効な面積を床面積の20分の1以上とするよう定めています。政令の基準に従った換気設備を設けた場合は、この限りではありません。窓のない会議室や地下の店舗で機械換気が使われる理由の一つがこの規定です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">劇場や集会場などの特殊建築物の居室と、こんろなどの火を使用する室では、窓の有無にかかわらず、原則として政令の基準に従った換気設備が要ります。加えて、居室のある建築物にはホルムアルデヒド対策の規定（施行令第20条の8）があり、機械換気設備では換気回数の係数を住宅等の居室で0.5、その他の居室で0.3として計算します。</p>
        </section>
        <DataTable
          caption="必要有効換気量の計算例（V＝20Af/N）"
          head={["室の条件", "計算", "必要有効換気量"]}
          rows={[
            ["窓のない事務室 60㎡・1人当たり6㎡", "20×60÷6", "200㎥/h"],
            ["窓のない事務室 60㎡・1人当たり15㎡", "占有面積は10㎡が上限 20×60÷10", "120㎥/h"],
            ["換気に有効な窓1㎡がある事務室 60㎡・1人当たり6㎡", "床面積から窓の有効面積の20倍を引く 20×（60－20）÷6", "約133㎥/h"],
            ["集会場の居室 60㎡・1人当たり2㎡", "20×60÷2", "600㎥/h"],
          ]}
          note="式は建築基準法施行令第20条の2第1号ロによる。Afは居室の床面積、Nは1人当たりの占有面積で、特殊建築物の居室は3㎡、その他の居室は10㎡が上限です。計算例は当サイトによります。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">1人当たり毎時30㎥という目安との関係</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">施行令の式は、1人当たり毎時20㎥に相当します。一方、厚生労働省が商業施設等の管理者に向けて示した資料は、建築物衛生法の考え方に基づく必要換気量を1人当たり毎時30㎥としています。定員10人の部屋なら、施行令の考え方で200㎥/h、厚生労働省の資料の考え方で300㎥/hです（当サイトの計算）。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同じ資料は、換気量が足りない場合に、一部屋の在室人数を減らして1人当たりの量を確保する方法も挙げています。設備の増設だけでなく、定員の見直しも選択肢になります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">機械換気の電気代を抑える方法</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">環境省の資料は、インバーターで送風機の回転数を下げるほうが、ダンパーで風量を絞るよりもエネルギーの削減量が大きいとしています。7.5kWの給排気ファン2台の風量を定格の70%まで抑えた試算では、電力消費量が年間56.8千kWhから23.3千kWhへ約59%減りました。第1種換気では、給気と排気の両方のファンにインバーターを入れ、量の釣り合いを取ることが望ましいとしています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">フィルターの清掃も対象です。3.7kWの換気ファン3台で、目詰まりによる消費電力の増加を5%と想定した試算では、定期的な清掃と点検により、その5%分を防げる計算でした。いずれも想定条件による値です。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">1時間に空気が入れ替わる回数の計算は<Link href="/guide/air-change-rate/" className="text-[#1E40AF] underline">換気回数とは</Link>、熱を回収する換気設備は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>、外気を自動で絞る装置は<Link href="/guide/motor-damper/" className="text-[#1E40AF] underline">モーターダンパーとは</Link>、建築物衛生法での空調設備との区分は<Link href="/guide/hvac-equipment/" className="text-[#1E40AF] underline">空調設備とは</Link>でご説明しています。火を使用する室の換気は<Link href="/guide/kitchen-heat/" className="text-[#1E40AF] underline">厨房の暑さ対策</Link>でも取り上げています。室内の空気の基準値は<Link href="/guide/iaq/" className="text-[#1E40AF] underline">IAQ（室内空気質）とは</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
