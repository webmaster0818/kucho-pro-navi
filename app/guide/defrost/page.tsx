import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-14";
const SRC_LABEL = "三菱電機の取扱説明書・ダイキン工業・日立・パナソニックの公式ページ";

const MANUAL = "https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/PAC_IB/rg79f008h02.pdf";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/defrost/" },
  title: "業務用エアコンの霜取り運転とは｜暖房が止まる時間（約10分・最大15分）と故障ではない現象",
  description: "霜取り運転は、暖房中に室外機に付いた霜を溶かす運転で、その間は室内機の風が止まります。三菱電機の取扱説明書では約10分（最大15分）で終わります。霜が付きやすい条件、霜取り中の表示・白い霧・水蒸気など故障ではない現象、霜取りで暖房が途切れにくい機能を、各社の公式資料（2026年12月14日確認）で整理しました。",
};

const faqs = [
  {
    q: "霜取り運転は何分くらいで終わりますか？",
    a: "三菱電機の業務用エアコンの取扱説明書では、霜取運転は約10分程度（最大15分）で終わるとされています。霜取りが終わると「暖房準備中」に移り、温かい風が出るまで少しかかります。機種や霜の付き方で時間は変わります。",
  },
  {
    q: "霜取り運転が多いのは故障ですか？",
    a: "外気温度が低く湿度が高いときは、室外機に霜が付きやすくなります（三菱電機）。ダイキン工業は、外気湿度が高い場合などは霜の付着量が多くなり、連続運転時間が短く、霜取り運転時間が長くなると案内しています。天候の条件で回数が増えることはあります。霜取りが終わっても暖房に戻らない、エラー表示が出る場合は、メーカーや施工業者に点検を依頼してください。",
  },
  {
    q: "霜取り中に室外機から湯気が出ています。大丈夫ですか？",
    a: "三菱電機の取扱説明書は、霜取時に熱交換器についた水が蒸発して水蒸気が出ることがあるとしています。室内機から白い霧のように見えるのも、霜取運転時に冷気が下りてくるためで、故障ではない現象として案内されています。",
  },
  {
    q: "霜取り中も暖房を止めない業務用エアコンはありますか？",
    a: "あります。三菱電機のズバ暖スリム DHシリーズは、室外機の熱交換器を上下に分け、半分で霜取りをしながら残り半分で暖房を続ける「デュアルオンデフロスト回路」を搭載しています（－10℃まで）。各社の寒冷地向けの機種は、霜取りの回数を減らして連続で暖房できる時間を延ばしています。",
  },
];

const sources = [
  { label: "三菱電機「パッケージエアコン 室内ユニット 取扱説明書」（冷媒R410A/R32対応・PDF）", url: MANUAL },
  { label: "三菱電機「ズバ暖スリム（寒冷地用）DHシリーズ・Hシリーズ」", url: "https://www.mitsubishielectric.co.jp/ldm/slim/outdoorunit/zuba/" },
  { label: "ダイキン工業「寒冷地向けエアコン スゴ暖ZEAS」", url: "https://www.ac.daikin.co.jp/shopoffice/products/sugodanzeas" },
  { label: "日立グローバルライフソリューションズ「寒さ知らず 主な特長」", url: "https://www.hitachi-gls.co.jp/products/office/samusa/features.html" },
  { label: "パナソニック「フル暖 XEPHY（寒冷地向け）」", url: "https://panasonic.co.jp/hvac-cc/biz/products/pac/outdoor-xephy-cold-region/" },
  { label: "環境省「業務用エアコンの簡易点検の手引き」（PDF）※2026年12月29日確認", url: "https://www.env.go.jp/earth/airconditioner.pdf" },
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）※2026年12月29日確認", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
];

export default function DefrostPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "業務用エアコンの霜取り運転" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">業務用エアコンの霜取り運転とは｜暖房が止まる時間と故障ではない現象</h1>
        <UpdatedNote checked="2026-12-29" label="国土交通省・環境省の資料（メーカーの資料は2026年12月14日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">霜取り運転は、暖房中に室外機の熱交換器に付いた霜を溶かす運転です。外気温度が低く、湿度が高いときに霜が付きます。三菱電機の取扱説明書では、霜取運転は約10分程度（最大15分）で終わり、その間は室内機の熱交換器が冷たくなるため送風を止めます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">設定温度になっていないのに暖房が止まり、リモコンに「暖房霜取中」などと表示されている場合は、霜取り運転の可能性があります。三菱電機は、そのまま約10分ほど待つよう案内しています。</p>
        </div>

        <DataTable
          caption="霜取り運転中に起きること（三菱電機の取扱説明書より）"
          head={["起きること", "理由・説明"]}
          rows={[
            ["暖房が止まり、風が出ない", "霜取り中は室内機の熱交換器が冷たくなるため、送風機を止めている。ワイヤードリモコンには「暖房霜取中」と表示される"],
            ["風向が水平になる", "霜取り中は上下風向ベーンを自動で水平吹きにする"],
            ["霜取りのあと、すぐに温風が出ない", "霜取りが終わると「暖房準備中」に移る。十分に暖かい風を送るための準備"],
            ["室内機から白い霧が出る", "霜取運転時に冷気が下りてきて、霧状に見えることがある"],
            ["室外機から水蒸気が出る", "霜取時に熱交換器についた水が蒸発し、水蒸気が出ることがある"],
            ["室外機から水が出る", "暖房時に熱交換器についた水が滴下するため"],
          ]}
          note="三菱電機「パッケージエアコン 室内ユニット 取扱説明書」（冷媒R410A/R32対応）の「もっと知りたいとき」「『故障かな？』と思ったら」の記載を、当サイトが霜取りに関わる項目だけ抜き出して整理しました。表示や動きは機種・リモコンによって異なります。2026年12月14日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">霜が付きやすい条件と霜取りの時間</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>霜は、外気温度が低く湿度が高いときに室外機に付きます（三菱電機）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダイキン工業は、寒冷地向けのスゴ暖ZEASについて、外気温が高い場合や外気湿度が高い場合は霜の付着量が多くなり、連続運転時間が短く、霜取り運転時間も長くなるとしています。</span></li>
          </ul>
        </section>

        <DataTable
          caption="霜取りで暖房が途切れにくくする各社の機能"
          head={["メーカー", "機能・機種", "内容"]}
          rows={[
            ["三菱電機", "暖房プレヒート（取扱説明書の機能）", "霜取りの直前に強めの暖房を行い、霜取り中の室温の低下を抑える。外気温度や霜の付き具合によっては効果を得られない場合がある"],
            ["三菱電機", "スマートデフロスト運転（取扱説明書の機能）", "2〜4の冷媒系統を1グループにしている場合に、各系統が同時に霜取りにならないよう協調する"],
            ["三菱電機", "ズバ暖スリム DHシリーズ", "熱交換器を上下に分け、半分で霜取り、残り半分で暖房を続ける（－10℃まで。24時間連続して暖房できることを同社が確認）"],
            ["日立", "寒さ知らず", "着霜量検出機能で除霜運転に入る頻度を減らし、除霜運転の間隔を最大で約13時間（外気温度－15℃での最大連続運転時間）まで延長"],
            ["パナソニック", "フル暖 XEPHY", "着霜検知制御の改善などで、暖房の連続運転時間を最長約13時間とし、除霜運転の回数を減らす"],
          ]}
          note="三菱電機の取扱説明書・ズバ暖スリムのページ、日立「寒さ知らず 主な特長」、パナソニック「フル暖 XEPHY」の記載による。連続運転時間は外気温度などの条件によって異なります。2026年12月14日確認。"
        />

        <DataTable
          caption="室外機の霜と室内機の霜の違い"
          head={["霜の場所", "考えられること", "対応"]}
          rows={[
            ["室外機（暖房中）", "外気の湿気が熱交換器に付いて凍る。霜取り運転で溶かす", "霜取りが終わるまで待つ"],
            ["室内機", "フィルターの詰まりで霜が付くことがある", "フィルターを清掃して様子を見る。清掃しても霜が付く場合は専門業者に連絡する"],
          ]}
          note="室外機の霜は三菱電機の取扱説明書（2026年12月14日確認）、室内機の霜は環境省「簡易点検の手引き」（2026年12月29日確認）をもとに当サイトが整理しました。高い脚立が必要な場所の確認は、専門業者にご依頼ください。"
        />
        <section className="mb-8">
          <p className="text-sm text-gray-700 leading-relaxed">霜取り運転は、暖房のたびに手動で行うものではありません。国土交通省の公共建築工事標準仕様書も、冬に霜が付く室外機の熱交換器について、自動で除霜する機能を備えることを求めています（第3編1.3.1.6）。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">点検を依頼したほうがよい場合</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>霜取りの表示が長く続き、暖房に戻らない</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>リモコンにエラーコードが表示されている</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>室外機の熱交換器に霜や氷が厚く残ったままになっている</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">フロン排出抑制法の簡易点検でも、熱交換器への霜の付着は確認項目の一つです（三菱電機の取扱説明書）。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">寒冷地向けの機種の暖房できる外気温と連続暖房の時間は<Link href="/guide/cold-region/" className="text-[#1E40AF] underline">寒冷地向け業務用エアコン5社比較</Link>、エラーの調べ方は<Link href="/guide/error-code/" className="text-[#1E40AF] underline">業務用エアコンのエラーコード</Link>、室外機から出る水は<Link href="/guide/water-leak/" className="text-[#1E40AF] underline">業務用エアコンの水漏れ</Link>、霜取り以外で室外機が止まる場合は<Link href="/guide/outdoor-unit-not-running/" className="text-[#1E40AF] underline">エアコンの室外機が動かないとき</Link>でご説明しています。暖房と除霜で冷媒の流れが変わる仕組みは<Link href="/guide/refrigeration-cycle/" className="text-[#1E40AF] underline">冷凍サイクルとは</Link>にまとめています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
