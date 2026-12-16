import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "厚生労働省・国土交通省の公式ページ・資料";

const MHLW_STD = "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/";
const MHLW_H25 = "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/kenkou/seikatsu-eisei/gijutukensyuukai/dl/h25_01.pdf";
const MLIT_GYOSHU = "https://www.mlit.go.jp/common/001209751.pdf";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/hvac-equipment/" },
  title: "空調設備とは｜浄化・温度・湿度・流量の4つの機能（建築物衛生法の定義）と換気設備との違い",
  description: "空調設備（空気調和設備）は、建築物衛生法では外から取り入れた空気を浄化し、温度・湿度・流量を調節して供給する設備と定義されています。4つの機能、機械換気設備との違い、個別方式と中央方式、維持管理の頻度、工事の区分を厚生労働省・国土交通省の資料（2026年12月15日確認）で整理しました。",
};

const faqs = [
  {
    q: "空調設備と換気設備の違いは何ですか？",
    a: "建築物衛生法では、空気調和設備は浄化・温度・湿度・流量の4つを調節できる設備です。機械換気設備は「外から取り入れた空気等を浄化し、その流量を調節して供給することができる設備」で、温度と湿度を調節する機能を持たない点が異なります（厚生労働省）。",
  },
  {
    q: "家庭用のルームエアコンは空調設備にあたりますか？",
    a: "厚生労働省の説明では、空気調和設備と機械換気設備が備える「浄化」は外気導入ができるものを前提としているため、外気導入機能のない家庭用ルームエアコンは、空気調和設備にも機械換気設備にも該当しないとされています。",
  },
  {
    q: "4つの機能を1台で満たしていないと空調設備にならないのですか？",
    a: "4つの機能のうち1つでも欠けば空気調和設備に該当しませんが、4つの機能を複数の設備で満たしている場合は、これらを一体的にとらえて空気調和設備とみなすことが適当と考えられる、と厚生労働省は説明しています。",
  },
  {
    q: "空調設備の工事は、建設業法では何工事ですか？",
    a: "管工事です。国土交通省の業種区分では、冷暖房設備工事・空気調和設備工事・ダクト工事などが管工事の例示で、建築物の中に設置される通常の空調機器の設置工事も管工事に該当します。",
  },
];

const sources = [
  { label: "厚生労働省「建築物環境衛生管理基準について」", url: MHLW_STD },
  { label: "厚生労働省 平成25年度生活衛生関係技術担当者研修会 資料「建築物衛生の動向と課題」（鍵直樹・PDF）", url: MHLW_H25 },
  { label: "国土交通省「業種区分、建設工事の内容、例示、区分の考え方」（PDF）", url: MLIT_GYOSHU },
];

export default function HvacEquipmentPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "空調設備とは" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">空調設備とは｜4つの機能と換気設備との違い</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">空調設備（空気調和設備）は、建築物衛生法では「エア・フィルター、電気集じん機等を用いて外から取り入れた空気等を浄化し、その温度、湿度及び流量を調節して供給（排出を含む。）することができる機器及び附属設備の総体」と定義されています（厚生労働省）。</p>
          <p className="text-gray-800 leading-relaxed mt-3">つまり、空気の浄化・温度・湿度・流量の4つを調節する設備です。温度と湿度の調節機能がなく、浄化と流量の調節だけを行う設備は「機械換気設備」として区別されます。</p>
        </div>

        <DataTable
          caption="空気調和設備と機械換気設備の違い（建築物衛生法）"
          head={["機能", "空気調和設備", "機械換気設備"]}
          rows={[
            ["浄化（外気導入が前提）", "○", "○"],
            ["温度の調節", "○", "—"],
            ["湿度の調節", "○", "—"],
            ["流量の調節", "○", "○"],
            ["適用される空気環境の基準", "浮遊粉じん・一酸化炭素・二酸化炭素・温度・相対湿度・気流・ホルムアルデヒドの7項目", "温度・相対湿度を除く5項目"],
          ]}
          note="厚生労働省「建築物環境衛生管理基準について」の定義と基準による。4つの機能を複数の設備で満たしている場合は、一体的にとらえて空気調和設備とみなすことが適当とされています。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">個別方式と中央方式</h2>
          <p className="text-sm text-gray-700 leading-relaxed">ビルの空調方式には、中央方式（セントラル空調）と、業務用エアコンのように部屋やフロアごとに機器を置く個別方式があります。厚生労働省に掲載されている研修資料では、建築物衛生法の平成15年の改正で、空調・換気設備が中央管理方式以外の建築物（個別空調）にも衛生管理基準が適用されるようになったことが紹介されています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">同じ資料は、個別空調が好まれる理由として、テナントビルで個別に光熱費を計量できること、執務者が時間外運転や設定温度の変更を自由に行えること、大型のダクトを用いないため梁貫通など躯体との関係が良好であることなどを挙げています。</p>
        </section>

        <DataTable
          caption="空気調和設備で求められる主な衛生上の措置（建築物衛生法）"
          head={["項目", "措置", "回数"]}
          rows={[
            ["加湿装置", "汚れの状況の点検（必要に応じて清掃・換水）", "使用開始時と使用期間中1ヶ月以内ごとに1回"],
            ["加湿装置", "清掃", "1年以内ごとに1回"],
            ["空気調和設備内の排水受け", "汚れ・閉塞の状況の点検（必要に応じて清掃・換水）", "使用開始時と使用期間中1ヶ月以内ごとに1回"],
            ["冷却塔・冷却水", "汚れの状況の点検", "使用開始時と使用期間中1ヶ月以内ごとに1回"],
            ["冷却塔・冷却水の水管", "清掃", "1年以内ごとに1回"],
          ]}
          note="厚生労働省「建築物環境衛生管理基準について」の「空気調和設備に関する衛生上必要な措置」による。1ヶ月を超える期間使用しない場合を除きます。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">空調設備の工事と関連ページ</h2>
          <p className="text-sm text-gray-700 leading-relaxed">空調設備の工事は、建設業法の工事の種類では管工事に入ります（国土交通省）。工事の範囲と許可は<Link href="/guide/hvac-construction/" className="text-[#1E40AF] underline">空調設備工事とは</Link>でご説明しています。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">中央方式の仕組みは<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、個別方式の機器は<Link href="/guide/package-aircon/" className="text-[#1E40AF] underline">パッケージエアコンとは</Link>と<Link href="/guide/building-multi/" className="text-[#1E40AF] underline">ビル用マルチエアコンとは</Link>、冷温水を使う室内側の空調機は<Link href="/guide/fan-coil-unit/" className="text-[#1E40AF] underline">ファンコイルユニットとは</Link>、冷却水を冷やす設備は<Link href="/guide/cooling-tower/" className="text-[#1E40AF] underline">冷却塔とは</Link>、換気の装置は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>、冬の湿度は<Link href="/guide/dry-air/" className="text-[#1E40AF] underline">エアコン暖房の乾燥対策</Link>でご説明しています。空気環境の7項目の基準値は<Link href="/guide/iaq/" className="text-[#1E40AF] underline">IAQ（室内空気質）とは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
