import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "e-Gov法令検索・国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/power-supply/" },
  title: "業務用エアコンの電源｜三相200Vと単相200Vの違い・電流の計算と確認手順",
  description: "業務用エアコンの電源は三相200Vが中心で、小容量では単相200Vの機種もあります。消費電力ごとの電流の計算例、標準電圧の範囲、開閉器・漏電対策などの法令の規定、工事に必要な資格、契約前に確かめる項目を整理しました。",
};

const faqs = [
  {
    "q": "三相の電源がない店舗でも業務用エアコンは使えますか？",
    "a": "単相200Vの機種が選べる能力であれば使えます。必要な能力が単相の機種の範囲を超える場合は、三相の引込み、または複数台に分ける方法を検討します。"
  },
  {
    "q": "三相の機種を単相の電源につなげますか？",
    "a": "そのままではつなげません。相が異なると運転できず、故障の原因になります。機種の銘板と分電盤の表示を照らし合わせてください。"
  },
  {
    "q": "エアコンの電源は自分で接続できますか？",
    "a": "電線と配線器具の接続などの作業は、電気工事士の資格が必要です。業務用エアコンは電源線を端子に直接つなぐ機種が多いため、業者に依頼してください。"
  },
  {
    "q": "ブレーカーが落ちるときは、容量を大きくすればよいですか？",
    "a": "電線の太さに合わない容量へ変えると、電線が過熱するおそれがあります。漏電や機器の故障が原因の場合もあるため、原因を調べてから対応します。"
  }
];

const sources = [
  {
    "label": "e-Gov法令検索「電気設備に関する技術基準を定める省令」",
    "url": "https://laws.e-gov.go.jp/law/409M50000400052"
  },
  {
    "label": "e-Gov法令検索「電気事業法施行規則」",
    "url": "https://laws.e-gov.go.jp/law/407M50000400077"
  },
  {
    "label": "e-Gov法令検索「電気工事士法」",
    "url": "https://laws.e-gov.go.jp/law/335AC0000000139"
  },
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF・2026年12月31日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土交通省「公共建築工事見積標準書式（設備工事編）令和8年3月改定」（PDF）",
    "url": "https://www.mlit.go.jp/common/001226711.pdf"
  },
  {
    "label": "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF・2026年12月31日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/001707660.pdf"
  }
];

export default function PowerSupplyPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "業務用エアコンの電源" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">業務用エアコンの電源｜三相200Vと単相200Vの違い</h1>
        <UpdatedNote checked="2026-12-31" label="国土交通省の公式資料（法令は2026年12月17日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">業務用エアコンの電源は三相200V（動力）が中心で、小さい容量では単相200Vを選べる機種もあります。100Vのコンセントに差して使う家庭用の小型機とは異なり、分電盤から専用の回路を引くのが基本です。</p>
          <p className="text-gray-800 leading-relaxed mt-3">同じ消費電力でも、三相は単相より1本の電線に流れる電流が小さくなります。消費電力5kW・力率0.9で計算すると、三相200Vは約16.0A、単相200Vは約27.8Aです（当サイトの計算）。建物に三相の電源がない場合は、電源工事の要否が費用を左右します。</p>
        </div>

        <DataTable
          caption="消費電力ごとの電流の計算例（200V・力率0.9）"
          head={["消費電力", "三相200V", "単相200V"]}
          rows={[
            ["1kW", "約3.2A", "約5.6A"],
            ["2kW", "約6.4A", "約11.1A"],
            ["3kW", "約9.6A", "約16.7A"],
            ["5kW", "約16.0A", "約27.8A"],
            ["8kW", "約25.7A", "約44.4A"],
            ["10kW", "約32.1A", "約55.6A"],
          ]}
          note="当サイトの計算。三相は「消費電力÷（√3×電圧×力率）」、単相は「消費電力÷（電圧×力率）」で求めました。力率0.9は仮定です。ブレーカーや電線は、機種の据付説明書にある最大電流などの値で電気工事業者が選定します。"
        />
        <DataTable
          caption="三相200Vと単相200Vの比較"
          head={["項目", "三相200V", "単相200V"]}
          rows={[
            ["電線の本数（接地線を除く）", "3本", "2本"],
            ["選べる機種", "小容量から大容量まで広い", "小容量の一部の機種"],
            ["向いている建物", "動力の引込みがある店舗・事務所・工場", "動力の引込みがない小規模な店舗・事務所"],
            ["確認したいこと", "動力用の分電盤の空きと契約", "電灯用の分電盤の空きと、ほかの機器との合計の電流"],
          ]}
          note="当サイトの整理。単相の機種の有無と対応する能力は、メーカーとシリーズごとに異なります。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">電圧は何Vまで変動するのか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">電気事業法施行規則第38条は、電気を供給する事業者が供給する場所で維持する電圧の値を、標準電圧100Vでは101Vの上下6V以内、200Vでは202Vの上下20V以内と定めています。200Vの供給では、182〜222Vの範囲に収まることになります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ただし、これは供給する場所での値です。分電盤から室外機までの配線が長い場合は、途中の電圧降下でさらに下がります。始動時に照明がちらつく、エアコンが止まるといった症状があれば、室外機の端子での電圧を電気工事業者に測ってもらいます。</p>
        </section>
        <DataTable
          caption="電源まわりで定められていること"
          head={["内容", "規定", "根拠"]}
          rows={[
            ["低圧の範囲", "交流は600V以下。200Vは低圧に当たる", "電気設備に関する技術基準を定める省令 第2条"],
            ["過電流への保護", "低圧の幹線や分岐した電路には、適切な箇所に開閉器を設け、過電流遮断器を設置する（短絡による過電流のおそれがない場合を除く）", "同省令 第63条"],
            ["漏電への対策", "地絡による損傷・感電・火災のおそれがないよう、地絡遮断器の設置などの措置をとる（危険のおそれがない場合を除く）", "同省令 第15条"],
            ["絶縁抵抗", "使用電圧300V以下で対地電圧150V以下は0.1MΩ以上、300V以下のその他の場合は0.2MΩ以上", "同省令 第58条"],
            ["工事の資格", "一般用電気工作物等の電気工事の作業は、第一種または第二種電気工事士が行う（省令で定める軽微な作業を除く）。自家用電気工作物の作業は、第一種電気工事士など必要な資格が異なる", "電気工事士法 第3条"],
          ]}
          note="e-Gov法令検索の条文をもとに当サイトが要約しました。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">機器の仕様書で見る数字</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の標準仕様書では、電源に関する値を次のように区別しています。見積もりを比べるときも、どの値が書かれているかをそろえて確認します。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>最大使用電流：始動時の電流を除き、運転中に最も大きくなる電流</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>電源容量：最大使用電流のときの電力</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>消費電力：定められた風量などを出しているときの電力</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同省が機器の見積もりに使う書式にも、相・電圧・冷房と暖房の消費電力・最大使用電流の記入欄があります。この書式では、屋内機と屋外機の間の電気配線は見積もりの対象外です。機器代の見積もりだけで判断せず、<Link href="/guide/estimate/" className="text-[#1E40AF] underline">業務用エアコンの見積書の見方</Link>で工事の範囲を確かめてください。</p>
        </section>
        <DataTable
          caption="三相200V・400Vの電動機の始動方式（国の標準仕様書）"
          head={["電動機の出力", "始動方式", "例外"]}
          rows={[
            ["11kW未満", "直入始動（電源に直接つないで始動する）", "―"],
            ["11kW以上", "始動装置による始動（スターデルタ、順次直入、パートワインディングなど）", "出力1kW当たりの始動時の入力が4.8kVA未満のものは、始動装置が不要"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」表2.1.9をもとに要約。特記がない場合の方式です。複数の電動機を使う機器は、同時に運転する電動機の合計出力で判断します。2026年12月31日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">三相の電線が1本切れたとき（欠相）の保護</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の標準仕様書は、機器附属の盤について、過負荷や欠相で過電流が生じたときに自動で止め、電動機の焼損を防ぐ保護装置を電動機ごとに設けることとしています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">インバータ制御装置の場合は、過負荷・欠相・過電圧などの異常で電動機を停止する機能と、瞬時の電圧低下から自動で運転に戻る機能を備えることとしています。</p>
        </section>
        <DataTable
          caption="業務用エアコンの電源に関する点検項目"
          head={["点検する箇所", "内容", "時期"]}
          rows={[
            ["動力回路", "絶縁抵抗を測定し、良否を確かめる", "冷房の運転を始める前に年1回"],
            ["端子", "緩みと変色の有無", "冷房の運転を始める前に年1回"],
            ["操作盤", "盤内の汚れ、異物の付着、緩み、変形の有無", "冷房の運転を始める前に年1回"],
            ["電源電圧", "供給される電圧の異常の有無と、運転中の電圧の変動が規定値内か", "冷房の運転を始める前に年1回"],
            ["電流", "定格値以内か", "運転を始める前と、冷房・暖房の期間中は3か月に1回"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」4.3.6・表4.3.6(A)（屋外機）をもとに要約。定格冷房標準能力56kW以下の空冷式が対象です。200V級の回路では、定格測定電圧250Vの絶縁抵抗計を使うとされています（表3.1.1）。2026年12月31日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">契約前に確かめる手順</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>分電盤の表示を見て、動力（三相）の盤があるか、空きの回路があるかを確認する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>今のエアコンの室外機の銘板で、相（三相・単相）と電圧、最大電流を控える</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>テナントの場合は、使える電気の上限と、増やす工事の可否を貸主・管理会社に確認する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>入れ替えでは、能力が同じでも必要な電流やブレーカーの容量が変わることがあるため、新しい機種の値で確認する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>電力会社との契約の変更が必要かを、電気工事業者に確認する</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">三相の電線のつなぎ順が違う、または1本が切れている状態では、エアコンが保護のために止まります。表示される番号は<Link href="/guide/error-code/" className="text-[#1E40AF] underline">業務用エアコンのエラーコード</Link>、電源が入らないときの確認は<Link href="/guide/not-starting/" className="text-[#1E40AF] underline">業務用エアコンがつかないとき</Link>、電源設備に関わる高調波は<Link href="/guide/harmonics/" className="text-[#1E40AF] underline">高調波対策とは</Link>、電源工事を含む費用は<Link href="/guide/cost/" className="text-[#1E40AF] underline">費用相場ガイド</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
