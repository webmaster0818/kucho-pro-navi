import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "三菱電機の取扱説明書・ダイキン工業の公式ページ";

const MANUAL = "https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/PAC_IB/rg79f008h02.pdf";
const DAIKIN = "https://www.ac.daikin.co.jp/customercenter/useful/article/42";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/outdoor-unit-not-running/" },
  title: "エアコンの室外機が動かない（業務用）｜故障ではない6つのケースと点検を依頼する目安",
  description: "業務用エアコンの室外機が動かないときは、停止直後の約3分間の保護停止、暖房中の霜取り（約10分・最大15分）、停電後の待ち時間（条件により12時間以上）など故障ではない場合があります。確認の順番と点検を依頼する目安を、三菱電機・ダイキン工業の公式資料（2026年12月15日確認）で整理しました。",
};

const faqs = [
  {
    q: "運転ボタンを押しても室外機が動きません。故障ですか？",
    a: "停止した直後に運転ボタンを押した場合は、エアコンを保護するために約3分間止まっていることがあります（三菱電機の取扱説明書）。約3分待っても動かない場合は、ブレーカーが落ちていないか、リモコンにエラーコードが出ていないかを確認してください。",
  },
  {
    q: "停電のあと、室外機がしばらく動きません。",
    a: "三菱電機の取扱説明書は、停電や電気工事のあと、または外気温度が10℃以下で1日以上電源を切って放置した場合は、電源を入れてから12時間以上運転を待つよう案内しています。使用期間中は電源を切らないことも求めています。停電の後はブレーカーが落ちていることもあるため、あわせて確認してください（ダイキン工業）。",
  },
  {
    q: "冬の暖房中に室外機が止まり、風も出なくなりました。",
    a: "外気温度が低く湿度が高いときは室外機に霜が付き、霜を溶かす霜取運転を行います。三菱電機の取扱説明書では、霜取運転は約10分程度（最大15分）で終わり、その間は室内ユニットの送風を止めます。そのまま約10分ほど待つよう案内されています。",
  },
  {
    q: "どのような場合に業者へ点検を依頼すればよいですか？",
    a: "リモコンにエラーコードが表示されている場合は、空調機に障害が発生して運転を継続できずに停止している状態です。三菱電機は、自分で修理せず、エアコンの電源を切り、製品名とリモコンの表示内容を販売店に連絡するよう案内しています。ダイキン工業は、漏電ブレーカーが落ちる場合はショートや漏電の可能性があるため、速やかに使用を中止するよう案内しています。",
  },
];

const sources = [
  { label: "三菱電機「パッケージエアコン 室内ユニット 取扱説明書」（冷媒R410A/R32対応・PDF）", url: MANUAL },
  { label: "ダイキン工業「業務用エアコンが故障した？修理と買替えどっちがいいの？チェックポイントと対処法」", url: DAIKIN },
];

export default function OutdoorUnitNotRunningPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "エアコンの室外機が動かない" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">エアコンの室外機が動かないとき（業務用）｜故障ではないケースと点検を依頼する目安</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">業務用エアコンの室外機が動かなくても、故障とは限りません。三菱電機の取扱説明書では、停止した直後に運転した場合は保護のため約3分間止まること、暖房中に霜取運転を行っている間（約10分・最大15分）は暖房が止まること、停電などのあとは電源を入れてから12時間以上待つ場合があることが、故障ではない現象として案内されています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">まずは、ブレーカー・リモコンの表示・室外機の周囲を確認してください。リモコンにエラーコードが出ている場合や、漏電ブレーカーが落ちる場合は、使用を止めて販売店や施工業者に点検を依頼してください。</p>
        </div>

        <DataTable
          caption="室外機が動かないときに考えられる、故障ではない6つのケース"
          head={["ケース", "内容", "対応"]}
          rows={[
            ["停止直後に運転した", "再運転のために停止後すぐに運転ボタンを押すと、エアコンを保護するため止まっている（三菱電機）", "約3分間待つ"],
            ["暖房中の霜取運転", "外気温度が低く湿度が高いときに室外ユニットに付いた霜を溶かしている。霜取運転は約10分程度（最大15分）で終わる（三菱電機）", "そのまま約10分ほど待つ"],
            ["停電・電気工事のあと", "停電や電気工事のあと、または外気温度10℃以下で1日以上電源を切って放置した場合（三菱電機）", "電源を入れてから12時間以上運転を待つ"],
            ["外気温度が−20℃より低いときに電源を入れた", "圧縮機の予熱中で、最大で4時間運転できない場合がある（三菱電機・PUZ-HRP80〜160形の場合）", "予熱が終わるまで待つ"],
            ["ブレーカーが落ちている", "停電の後などはブレーカーが落ちている場合がある（ダイキン工業）", "ブレーカーを確認する"],
            ["タイマー・遠方からの停止", "切タイマー運転や、遠方コントロールが接続されている場合はその停止指示で止まることがある（三菱電機）", "タイマー設定や、停止を指示した管理側に確認する"],
          ]}
          note="三菱電機「パッケージエアコン 室内ユニット 取扱説明書」（冷媒R410A/R32対応）の「『故障かな？』と思ったら」「運転開始の前に」と、ダイキン工業「業務用エアコンが故障した？」の「故障と判断する前に」の記載を、当サイトが室外機が動かない場合に関わる項目に絞って整理しました。動きは機種・室外ユニットによって異なります。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">確認する順番</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
            <li>リモコンの表示を確認します。エラーコードや「暖房霜取中」などの表示が出ていないかを見ます。</li>
            <li>停止直後の再運転であれば、約3分間待ちます。</li>
            <li>ブレーカーが落ちていないかを確認します。停電の後は電源を入れてから運転できるまで時間がかかる場合があります。</li>
            <li>室外機の吹出口・吸込口がすだれやカバー、荷物などでふさがれていないかを確認します。ダイキン工業は、室外機の周辺をできるだけ広く開け、風通しのよい状態にするよう案内しています。</li>
            <li>タイマーや遠方コントロールからの運転・停止の指示がないかを確認します。</li>
          </ol>
        </section>

        <DataTable
          caption="運転できる外気温度の範囲（三菱電機 ミスタースリムの例）"
          head={["運転", "室外の温度範囲"]}
          rows={[
            ["冷房・ドライ", "乾球温度 −5℃〜43℃"],
            ["暖房", "乾球温度 −11℃〜21℃／湿球温度 −12℃〜15℃"],
          ]}
          note="三菱電機の取扱説明書「ミスタースリムの使用温度範囲」による。室外ユニットにより表と異なることがあり、各室外ユニットの使用温度範囲はカタログ・仕様書等で確認するよう記載されています。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">点検を依頼したほうがよい場合</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>リモコンにエラーコードが表示される：空調機に障害が発生し、運転を継続できずに停止しています。三菱電機は、自分では修理せず、電源を切り、製品名とリモコンの表示内容を販売店に連絡するよう案内しています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>漏電ブレーカーが落ちる：ショートや漏電を起こしている可能性があり、速やかに使用を中止するよう案内されています（ダイキン工業）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>異音がする：室外機のコンプレッサーや室内機の送風ファンが破損している可能性があります（ダイキン工業）。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">室内機も含めて運転しない場合は<Link href="/guide/not-starting/" className="text-[#1E40AF] underline">業務用エアコンがつかない・動かないとき</Link>、霜取りの詳細は<Link href="/guide/defrost/" className="text-[#1E40AF] underline">業務用エアコンの霜取り運転</Link>、エラーの調べ方は<Link href="/guide/error-code/" className="text-[#1E40AF] underline">業務用エアコンのエラーコード</Link>、依頼先の選び方は<Link href="/guide/repair/" className="text-[#1E40AF] underline">業務用エアコンの修理業者はどこに頼む？</Link>でご説明しています。落雷の後に動かない場合の確認は<Link href="/guide/lightning/" className="text-[#1E40AF] underline">エアコンの落雷対策</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
