import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "ダイキン工業・建築研究所の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/dehumidification/" },
  title: "エアコンの除湿の仕組み｜弱冷房除湿と再熱除湿の違い・取れる水の量の計算例",
  description: "エアコンの除湿は、空気を熱交換器で冷やして水分を結露させ、ドレンから排出する仕組みです。弱冷房除湿と再熱除湿の違い、冷房との使い分け、取れる水の量の計算例、湿度が下がらない原因を整理しました。",
};

const faqs = [
  {
    "q": "除湿と冷房では、どちらが湿度を下げられますか？",
    "a": "取れる水の量は、熱交換器の温度と通る空気の量で決まります。気温の高い日は冷房運転が長く続くため、冷房のほうが多く水分を取れる場合があります。気温がそれほど高くなく、湿度が気になる日は除湿が向いています。"
  },
  {
    "q": "除湿運転の電気代は冷房より安いですか？",
    "a": "方式によって異なります。ダイキン工業は、再熱除湿について、冷やした空気を室温に近い温度へ戻すため、弱冷房除湿より消費電力量が増えると説明しています。お使いの機種の方式を取扱説明書でご確認ください。"
  },
  {
    "q": "業務用エアコンのドライ運転でも室温は下がりますか？",
    "a": "再熱を行わない方式では、冷えた空気を室内へ戻すため室温が下がります。業務用エアコンの除湿の方式は機種で異なるので、室温を下げずに除湿したい場合は、再熱除湿の有無をカタログでお確かめください。"
  },
  {
    "q": "除湿中に室内機から水が垂れるのは正常ですか？",
    "a": "正常ではありません。結露水はドレンパンで受けて屋外へ流れる構造です。室内に垂れる場合は、ドレン配管の詰まりや熱交換器の汚れなどが考えられるため、運転を止めて点検をご依頼ください。"
  }
];

const sources = [
  {
    "label": "ダイキン工業「梅雨の困りごとと解決法」（エアコンを使った除湿）",
    "url": "https://www.daikin.co.jp/air/life/laboratory/rainy-season"
  },
  {
    "label": "国立研究開発法人建築研究所 技術情報「第十一章 その他 第五節 湿り空気」Ver.03（PDF）",
    "url": "https://www.kenken.go.jp/becc/documents/house/11-5_210401_v03.pdf"
  },
  {
    "label": "e-Gov法令検索「建築基準法施行令」（第129条の2の5）",
    "url": "https://laws.e-gov.go.jp/law/325CO0000000338"
  }
];

export default function DehumidificationPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "エアコンの除湿の仕組み" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">エアコンの除湿の仕組み｜弱冷房除湿と再熱除湿の違い</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">エアコンの除湿は、室内の空気を冷たい熱交換器に通し、水分を結露させて取り除く仕組みです。空気は冷えるほど含むことのできる水分が減るため、余った水分が熱交換器の表面で水滴になり、ドレンホースを通って屋外へ出ます（ダイキン工業）。</p>
          <p className="text-gray-800 leading-relaxed mt-3">水分を取る原理は冷房と同じです。違いは、冷やした空気をどう室内へ戻すかにあります。弱冷房除湿は弱い冷房運転で少し冷えた空気を戻し、再熱除湿は室温に近い温度まで暖め直して戻します。</p>
        </div>

        <DataTable
          caption="除湿の方式と冷房の違い"
          head={["運転", "空気の流れ", "室温", "消費電力量", "向いている場面"]}
          rows={[
            ["冷房", "冷やして戻す", "下がる", "気温と設定温度で変わる", "真夏など気温が高い日"],
            ["弱冷房除湿（ドライ）", "弱めに冷やして戻す", "少し下がる", "再熱除湿より少ない", "気温がそれほど高くなく、湿度が気になる日"],
            ["再熱除湿", "冷やしたあと、室温に近い温度まで暖めて戻す", "できるだけ下げない", "弱冷房除湿より多い", "涼しい日、高気密高断熱の部屋"],
          ]}
          note="ダイキン工業「梅雨の困りごとと解決法」をもとに当サイトが整理しました。弱冷房除湿と再熱除湿を組み合わせた、メーカー独自の方式もあります。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">水分が取れるまでの流れ</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>室内機が、室内の暖かく湿った空気を吸い込みます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>空気が冷たい熱交換器のフィンの間を通り、露点温度より低くなります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>含みきれなくなった水分が、フィンの表面で水滴になります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>水滴がドレンパンに落ち、ドレンホースや配管で屋外へ流れます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>水分の減った空気が、そのまま、又は暖め直されて室内へ戻ります。</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">熱交換器の表面が露点温度より高いと、空気は冷えても水分は取れません。26℃・50%の空気の露点温度は約14.8℃、27℃・60%なら約18.6℃です（当サイトの計算）。</p>
        </section>
        <DataTable
          caption="27℃・60%の空気を除湿したときの計算例"
          head={["段階", "温度", "相対湿度", "絶対湿度"]}
          rows={[
            ["吸込み空気", "27℃", "60%", "13.4g/kg"],
            ["熱交換器を出た空気", "14℃", "95%", "9.5g/kg"],
            ["再熱した空気", "24℃", "約51%", "9.5g/kg"],
          ]}
          note="熱交換器を出た空気を14℃・95%と仮定し、建築研究所の技術情報にある湿り空気の式で当サイトが計算しました。特定の機種の性能を示すものではありません。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">取れる水の量を計算する</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">上の例では、空気1kg当たり約4.0gの水が取れます。空気の密度を1.2kg/㎥とすると、風量1,000㎥/hで1時間に約4.8kg、水にして約4.8Lです。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">再熱した空気は、絶対湿度が同じまま相対湿度だけが95%から約51%へ下がっています。水分を取るのは冷却の段階で、再熱は寒さを抑える役割だと分かります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">除湿しても湿度が下がらないときに確認すること</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>設定温度に達して運転が止まっていないか。弱冷房除湿は、室温がある程度下がると除湿も止まります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>換気で湿った外気が入り続けていないか。換気は必要なため、止めずに、外気の湿気を減らせる全熱交換器などの設備を検討します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>フィルターが目詰まりしていないか。風量が減ると、処理できる空気の量も減ります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>人の多さ、厨房の湯気、洗い物など、室内で出る水分が多くないか。</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">建築基準法施行令は、中央管理方式の空気調和設備について、居室の相対湿度をおおむね40%以上70%以下としています。店舗や事務所で湿度の目標を決めるときの参考になります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">運転後は内部を乾かす</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷房や除湿のあとの室内機は、内部が結露でぬれています。ダイキン工業は、内部を乾かす機能のない機種について、タイマーで1〜2時間の送風運転を行う方法を案内しています。この機能を備えた機種では、停止操作のあとも動き続けることがあるため、途中で止めないようにします。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">結露した水を流す部品は<Link href="/guide/drain/" className="text-[#1E40AF] underline">ドレンとは</Link>、熱交換器が冷える理由は<Link href="/guide/refrigeration-cycle/" className="text-[#1E40AF] underline">冷凍サイクルとは</Link>、温度と湿度の関係を図で読む方法は<Link href="/guide/psychrometric-chart/" className="text-[#1E40AF] underline">湿り空気線図の見方</Link>、室温と湿度の基準は<Link href="/guide/set-temperature/" className="text-[#1E40AF] underline">業務用エアコンの設定温度</Link>でご確認いただけます。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
