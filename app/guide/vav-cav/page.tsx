import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "国土交通省・環境省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/vav-cav/" },
  title: "CAV・VAVとは｜空調の定風量方式と変風量方式の違いと風量を保つ仕組み",
  description: "CAVは送風量を一定に保つ定風量、VAVは部屋の負荷に合わせて風量を変える変風量の空調方式です。国土交通省の標準仕様書による定風量・変風量ユニットの仕組みと騒音値、風量を75%にしたときの省エネルギーの試算を整理しました。",
};

const faqs = [
  {
    "q": "業務用エアコンにもCAVやVAVはありますか？",
    "a": "CAV・VAVは、空調機からダクトで複数の部屋へ空気を送る方式で使う言葉です。室内機ごとに冷媒で冷暖房する一般的な業務用エアコンは、室内機の単位で運転と停止ができるため、VAVユニットを使わずに部屋ごとの調整ができます。"
  },
  {
    "q": "VAVで風量を絞ると、換気が足りなくなりませんか？",
    "a": "送風量と一緒に外気の量も減るおそれがあります。標準仕様書は、風量が変わる運転でも必要な外気取入れ量を確保するため、外気取入れと還気のダンパーを制御する機能を挙げています。設定した外気の下限値を管理者にご確認ください。"
  },
  {
    "q": "VAVと変流量（VWV）は何が違いますか？",
    "a": "VAVは空気の量を変える方式で、変流量は冷温水の量を変える方式です。環境省の資料では、どちらも負荷の変動に応じてファンやポンプの回転数を制御し、エネルギー消費量を減らす対策として一緒に扱われています。"
  },
  {
    "q": "CAVからVAVに変更できますか？",
    "a": "ユニットの追加だけでなく、送風機のインバーター、温度センサー、制御装置の改修が関係します。風速センサー形はダクト径の4倍程度の直管部も必要です。天井裏の空間とダクトの経路を調べたうえで、設備の設計者にご相談ください。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF・2026年12月31日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF・2026年12月31日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「変風量・変流量システムの導入」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_110.pdf"
  }
];

export default function VavCavPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "CAV・VAV" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">CAV・VAVとは｜定風量と変風量の空調の違い</h1>
        <UpdatedNote checked="2026-12-31" label="国土交通省の公式資料（環境省の資料は2026年12月16日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">CAVは、送る風の量を一定に保つ定風量方式（Constant Air Volume）、VAVは、部屋の冷暖房の負荷に合わせて風の量を変える変風量方式（Variable Air Volume）です。どちらも、空調機からダクトで各室へ空気を送る設備で使う言葉です。</p>
          <p className="text-gray-800 leading-relaxed mt-3">温度の調整の仕方が違います。CAVは風量を変えず、送る空気の温度で調整します。VAVは主に風量で調整し、使っていない部屋や負荷の小さい時間帯の送風を減らせるため、送風機の電力を抑えやすい方式です。</p>
        </div>

        <DataTable
          caption="CAVとVAVの違い"
          head={["項目", "CAV（定風量）", "VAV（変風量）"]}
          rows={[
            ["風量", "一定", "室内の温度と設定値に応じて変わる"],
            ["温度の調整", "主に送る空気の温度", "主に送る空気の量"],
            ["部屋ごとの調整", "同じ系統の部屋は調整しにくい", "ユニットごとに調整できる"],
            ["送風機の電力", "常に最大の風量で運転する", "インバーターで回転数を下げて削減できる"],
            ["注意する点", "負荷が小さい時間も送風量が減らない", "風量を絞ったときも必要な外気量を確保する制御が要る"],
          ]}
          note="風量と送風機の運転は環境省「変風量・変流量システムの導入」、外気量の制御は国土交通省の標準仕様書による。その他の項目は一般的な性質を当サイトが整理しました。2026年12月16日確認。"
        />
        <DataTable
          caption="定風量ユニット・変風量ユニットの規定"
          head={["項目", "内容"]}
          rows={[
            ["定風量ユニットの働き", "風量の変動を機械的又は電気的に感知し、設定した風量を保つように自動でダンパーを調節する"],
            ["メカニカル形", "流入する空気の圧力で機械的にダンパーを調節する"],
            ["風速センサー形", "プロペラ形又は熱線センサーで風速を検知し、電動ダンパーを調節する"],
            ["変風量ユニット", "風速センサー形の規定に加え、外部からの制御信号で風量を調節できる"],
            ["騒音の許容値", "吐出側で65dB以下（1,000Hz）。ユニット前後の静圧差は、メカニカル形300Pa、風速センサー形100Paの条件"],
            ["取り付け", "ダクトに気密に取り付ける。風速センサー形は、上流側にダクト径の4倍程度の直管部を設ける"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.15.13・1.15.14・2.3.4による。騒音値は音響パワーの基準（10のマイナス12乗ワット）での値です。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">VAVが風量を決める流れ</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">標準仕様書にあるVAV用の制御装置（DDC）の機能では、室内の温度が設定値になるように必要な風量を計算し、ユニットの吹出し風量をその値に合わせます。計算した風量とダンパーの開度は空調機側の制御装置にも送られ、空調機は各ユニットの要求風量の合計と開度の状態から、送風機の回転数を決めます。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">部屋の側で風量を絞るだけでは、ダクトの圧力が上がり、送風機の電力は大きく減りません。ユニットの動きと送風機の回転数の制御がつながっているかどうかが、省エネルギーの分かれ目です。</p>
        </section>
        <DataTable
          caption="VAVと組み合わせる空調機側の制御"
          head={["制御の名称", "動き"]}
          rows={[
            ["給気風量制御（吐出圧制御）", "給気ダクトの静圧が設定値になるように、送風機の回転数をインバータで変える"],
            ["給気風量制御（VAV制御）", "各VAVの要求風量の合計と開度の状態から、送風機の回転数をインバータで変える"],
            ["給気温度ロードリセット制御", "各VAVの風量などから系統の負荷を判断し、送る空気の設定温度を自動で変える"],
            ["外気取入・還気ダンパー制御", "風量が変わる運転でも必要な外気を取り入れられるように、2つのダンパーを動かす"],
            ["CO2制御", "室内の二酸化炭素の濃度が設定値を超えない範囲で、外気の取入れを抑える"],
            ["ウォーミングアップ制御", "起動から一定の時間、外気を遮断して運転する。外気が室内の冷却に有効な場合は取り入れる"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」表4.1.7「空調機用DDC機能」をもとに要約。2026年12月31日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">据付け後の風量の調整と測定</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の標準仕様書は、総合試運転調整の項目に風量調整、室内の気流の測定、騒音の測定などを挙げ、どれを行うかは工事ごとの指定（特記）によるとしています。CAV・VAVを設ける工事では、見積もりの段階で風量調整が含まれるかを確かめてください。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダクトに風量測定口を設ける場合の個数は、取り付ける辺の寸法が300mm以下で1個、300mmを超え700mm以下で2個、700mmを超えるもので3個とされています。取付け位置は特記によります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">風量を75%にした場合の試算</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">環境省の資料は、インバーターで風量を定格の75%に抑えた場合、送風機の消費電力が57%減るとしています。15kWの送風機を年間5,000時間使う想定では、電力消費量は75.0千kWhから32.3千kWhになり、電気代は年間約171万円から約73万円に下がる計算です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">この電気代は、電気の単価を1kWh当たり22.76円とした想定です。実際の削減額は、送風機の容量、運転時間、契約の単価、風量を下げられる時間の長さで変わります。会議室のように使う時間が限られる部屋が多い建物ほど、風量を下げる余地が大きくなります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">CAVを使う場所</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">風量を変えないことが利点になる場所もあります。換気量を一定に保ちたい部屋や、部屋と部屋の間の圧力の関係を保ちたい場所では、ダクトの抵抗が変わっても設定風量を保つ定風量ユニットが選択肢になります。国土交通省の建築設備設計基準は、ユニットを各室の用途、熱負荷の変動、気流の分布、騒音などを考慮して選ぶこととしています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">VAVとCAVは、建物全体でどちらか一方に決めるものではありません。執務室は変風量、外気の系統は定風量というように、系統ごとに使い分ける設計もあります（当サイトの整理）。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">不具合を感じたときの確認項目</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>特定の部屋だけ効かない場合：その部屋のVAVユニットの開度、温度センサーの位置、家具による吹出口のふさぎ</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>風の音が大きい場合：ユニット前後の圧力差、ダンパーを絞りすぎた運転</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冬や中間期に空気がこもる場合：風量を絞った状態での外気量の設定</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>全体に風が弱い場合：空調機のフィルターの目詰まり、送風機の回転数の上限</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">上の項目は当サイトの整理です。設定の変更は、建物の管理者を通じて、制御を担当する業者にご依頼ください。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">空気をつくる機器は<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>、ユニットに使う電動のダンパーは<Link href="/guide/motor-damper/" className="text-[#1E40AF] underline">モーターダンパーとは</Link>、ダクトの抵抗と圧力は<Link href="/guide/static-pressure/" className="text-[#1E40AF] underline">静圧とは</Link>、熱源を含む全体の仕組みは<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>で取り上げています。区画の分け方は<Link href="/guide/zoning/" className="text-[#1E40AF] underline">空調のゾーニングとは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
