import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "国土交通省・e-Gov法令検索の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/estimate/" },
  title: "業務用エアコンの見積書の見方｜内訳の項目と「一式」の確認・見積期間のルール",
  description: "業務用エアコンの見積書は、機器・配管・電気・撤去・総合調整・共通費に分けて見ると抜けに気づけます。国土交通省の標準書式にある内訳の項目、機器の見積もりに含まれない工事、建設業法の見積書と見積期間の定めを整理しました。",
};

const faqs = [
  {
    "q": "見積書に消費税は含まれていますか？",
    "a": "業者によって異なります。国の見積標準書式は、見積金額に消費税を含まないと明記する形です。税抜と税込の見積もりが混ざると比べられないため、表紙の注記をご確認ください。"
  },
  {
    "q": "法定福利費とは何ですか？",
    "a": "雇用保険、健康保険、介護保険、厚生年金保険の事業主負担分です。国の見積標準書式では、現場で働く人の分を見積書に区分して記載します。値引きの対象として削る性質の費用ではありません。"
  },
  {
    "q": "見積もり後に金額が変わることはありますか？",
    "a": "あります。建設業法は、資材価格の高騰などのおそれがあるときは、契約までに業者から注文者へ通知するよう定めています。通知された事象が契約後に起きた場合、業者は工期や代金の変更の協議を申し出ることができます。見積書の有効期限と、金額が変わる条件を契約の前にご確認ください。"
  },
  {
    "q": "見積書と契約書は別に必要ですか？",
    "a": "建設工事の請負契約では、工事の内容、代金の額、工期、支払いの時期などを書面に記載し、署名又は記名押印をして相互に交付することが建設業法第19条で定められています。相手方の承諾を得て、電子的な方法によることもできます。見積書は、契約の前に内容を確かめるための書類です。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築工事見積標準書式（設備工事編）令和8年3月改定」（PDF）",
    "url": "https://www.mlit.go.jp/common/001226711.pdf"
  },
  {
    "label": "国土交通省「公共建築工事内訳書標準書式（設備工事編）令和8年版」（PDF）",
    "url": "https://www.mlit.go.jp/common/001226713.pdf"
  },
  {
    "label": "e-Gov法令検索「建設業法」",
    "url": "https://laws.e-gov.go.jp/law/324AC0000000100"
  },
  {
    "label": "e-Gov法令検索「建設業法施行令」",
    "url": "https://laws.e-gov.go.jp/law/331CO0000000273"
  },
  {
    "label": "e-Gov法令検索「建設業法施行規則」",
    "url": "https://laws.e-gov.go.jp/law/324M50004000014"
  }
];

export default function EstimatePage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "業務用エアコンの見積書" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">業務用エアコンの見積書の見方｜内訳の項目と確認すること</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">業務用エアコンの見積書は、機器代、搬入・据付、冷媒管とドレン管、電気の配管配線、既設機の撤去と処分、試運転などの調整、共通費に分けて確認します。どれかが見当たらない場合は、別の項目に含まれているのか、見積もりの対象外なのかを業者にお尋ねください。</p>
          <p className="text-gray-800 leading-relaxed mt-3">建設業法第20条は、建設業者に、材料費や労務費などの内訳と、工程ごとの作業日数を記載した見積書の作成に努めるよう求めています。注文者が請求したときは、契約が成立するまでにその見積書を交付しなければなりません。</p>
        </div>

        <DataTable
          caption="見積書の内訳で確認する項目"
          head={["区分", "国の内訳書式にある項目", "確認すること"]}
          rows={[
            ["機器", "パッケージ形空気調和機（記号・仕様等、台数）、附属品", "型番、台数、リモコンやパネルを含むか"],
            ["搬入・据付", "搬入・据付費、機器用基礎、架台類、固定用アンカー", "クレーンなどの使用、屋上や高所の作業を含むか"],
            ["配管", "冷媒管、ドレン管、保温、防火区画貫通処理", "新しく引くか、既設の配管を使うか"],
            ["電気", "電気配管配線", "専用回路、ブレーカー、動力の契約変更を含むか"],
            ["仮設", "直接仮設（養生、足場等）", "足場や床の養生、夜間・休日の作業の扱い"],
            ["撤去・処分", "撤去工事、発生材処理", "既設機の冷媒の回収と、その証明書を含むか"],
            ["調整", "総合調整費", "試運転の内容と、測定の記録を受け取れるか"],
            ["共通費", "共通仮設費、現場管理費、一般管理費等", "まとめて1式の場合は、含まれる範囲"],
          ]}
          note="中央の列は国土交通省「公共建築工事内訳書標準書式（設備工事編）令和8年版」の空気調和設備の項目から当サイトが抜粋しました。公共工事の書式で、民間の見積書の様式を定めたものではありません。右の列は当サイトの整理です。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">機器だけの見積もりに含まれない工事</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">金額の安い見積もりは、機器だけの価格になっている場合があります。国土交通省の見積標準書式にあるパッケージ形空気調和機の様式では、次の3つを機器の見積もりの対象外としています。機器の見積もりを受け取ったら、これらが別の見積もりにあるかをご確認ください。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷媒配管（様式には製造者標準の口径だけを記載）</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>屋内機と屋外機の間の電気配線</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>リモコンの配線</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同じ様式には、冷房・暖房の能力、機外静圧、電源、消費電力、成績係数、製品の質量と寸法、高調波対策の要否を書く欄もあります。複数の業者を比べるときは、能力と台数がそろっているかを先に見ると、価格差の理由がつかみやすくなります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">「一式」と書かれているとき</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">「一式」という書き方自体が誤りというわけではありません。国の内訳書式でも、保温、冷媒管、搬入・据付費、総合調整費などは1式とし、別紙に明細を付ける形を示しています。確認したいのは、別紙の明細があるかどうかです。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">明細がない場合は、冷媒管なら口径と長さ、撤去なら台数と処分の範囲、据付なら作業の時間帯と使う機械を、文書で示してもらう方法があります。範囲が書面に残っていると、工事中に追加費用が生じたときの話し合いもしやすくなります。</p>
        </section>
        <DataTable
          caption="見積書と契約に関する建設業法の定め"
          head={["項目", "内容", "根拠"]}
          rows={[
            ["見積書に書く内訳", "材料費、労務費、適正な施工に不可欠な経費（法定福利費、安全衛生経費、建設業退職金共済の掛金）、その他の必要な経費", "法第20条第1項、施行規則第13条の12"],
            ["見積書の交付", "注文者から請求があったときは、契約が成立するまでに交付する", "法第20条第4項"],
            ["見積期間（予定価格500万円未満）", "1日以上", "施行令第5条の9"],
            ["見積期間（500万円以上5,000万円未満）", "10日以上（やむを得ない事情があるときは5日以内の短縮が可能）", "施行令第5条の9"],
            ["見積期間（5,000万円以上）", "15日以上（やむを得ない事情があるときは5日以内の短縮が可能）", "施行令第5条の9"],
            ["値引きの依頼の制限", "通常必要と認められる材料費等の額を著しく下回ることとなる変更を求めてはならない", "法第20条第6項"],
          ]}
          note="e-Gov法令検索の条文をもとに当サイトが要約しました。見積期間は、注文者が工事の内容を示してから契約までに設ける期間です。個別の契約への当てはめは、専門家や行政の窓口にご確認ください。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">見積もりを依頼するときに伝えること</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国の見積標準書式は、依頼する側が見積条件書で工事の範囲に含めるものと含めないものを明確にする流れを示しています。民間の依頼でも、次の情報を同じ内容で各社に渡すと、条件のそろった見積書を受け取れます。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>工事場所、階数、搬入の経路、作業できる曜日と時間帯</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>既設機の型番・台数・設置年と、撤去や処分を依頼するかどうか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>部屋の広さ、天井の高さ、人数、発熱する機器</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>受け取りたい日、工事の希望時期、見積もりの有効期限</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>法定福利費を分けて記載してほしいこと</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">能力を決める考え方は<Link href="/guide/heat-load/" className="text-[#1E40AF] underline">熱負荷計算とは</Link>、工事に必要な許可は<Link href="/guide/hvac-construction/" className="text-[#1E40AF] underline">空調設備工事とは</Link>、冷媒の回収の義務は<Link href="/guide/fron-law/" className="text-[#1E40AF] underline">フロン排出抑制法の点検・記録の解説</Link>、費用の目安は<Link href="/guide/cost/" className="text-[#1E40AF] underline">業務用エアコンの費用</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
