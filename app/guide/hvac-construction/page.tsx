import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-29";
const SRC_LABEL = "国土交通省の公式ページ・資料";

const MLIT_PERMIT = "https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html";
const MLIT_GYOSHU = "https://www.mlit.go.jp/common/001209751.pdf";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/hvac-construction/" },
  title: "空調設備工事とは｜業種は建設業法の「管工事」・電気工事などとの区分と許可が要る金額",
  description: "空調設備工事は、建設業法の工事の種類では「管工事」です。冷暖房設備工事・空気調和設備工事・ダクト工事が例示され、建物内の通常の空調機器の設置工事も管工事に入ります。工事の範囲、機械器具設置工事との区分、許可が要る金額（500万円）を国土交通省の資料（2026年12月29日確認）で整理しました。",
};

const faqs = [
  {
    q: "空調設備の業種は、建設業許可では何になりますか？",
    a: "「管工事業」です。建築物の中に設置する通常の空調機器の工事、冷媒の配管工事、ダクト工事は、いずれも管工事に入ります。保温・断熱だけの工事は熱絶縁工事、電源の工事は電気工事に区分されます（国土交通省の業種区分）。",
  },
  {
    q: "業務用エアコンの取り付けは、何工事にあたりますか？",
    a: "国土交通省の「業種区分、建設工事の内容、例示、区分の考え方」では、建築物の中に設置される通常の空調機器の設置工事は『管工事』に該当するとされています。トンネルや地下道などの給排気用に設置される機械器具に関する工事は『機械器具設置工事』です。",
  },
  {
    q: "空調設備工事を頼む業者には、建設業許可が必要ですか？",
    a: "建設工事の完成を請け負うことを営業するには、建設業法第3条にもとづき建設業の許可が必要です。ただし、建築一式工事以外の工事で、工事1件の請負代金が500万円未満（消費税を含む）の「軽微な建設工事」のみを請け負う場合は、必ずしも許可を受けなくてもよいとされています（国土交通省）。",
  },
  {
    q: "冷媒配管の工事も空調設備工事に含まれますか？",
    a: "含まれます。国土交通省の資料では、「冷暖房設備工事」「冷凍冷蔵設備工事」「空気調和設備工事」には、冷媒の配管工事などフロン類の漏洩を防止する工事が含まれるとされています。",
  },
  {
    q: "建設業許可の有効期間はどれくらいですか？",
    a: "5年間です。5年ごとに更新を受けなければ許可は失効し、更新の申請は、従前の許可の有効期間が満了する30日前までに行う必要があります（国土交通省「建設業の許可とは」）。",
  },
];

const sources = [
  { label: "国土交通省「業種区分、建設工事の内容、例示、区分の考え方」（PDF）", url: MLIT_GYOSHU },
  { label: "国土交通省「建設業の許可とは」", url: MLIT_PERMIT },
];

export default function HvacConstructionPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "空調設備工事とは" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">空調設備工事とは｜建設業法の「管工事」に入る工事の範囲と許可</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">空調設備工事は、建設業法で定める29の建設工事の種類のうち「管工事」に入ります。国土交通省の業種区分では、管工事は「冷暖房、冷凍冷蔵、空気調和、給排水、衛生等のための設備を設置し、又は金属製等の管を使用して水、油、ガス、水蒸気等を送配するための設備を設置する工事」とされ、冷暖房設備工事・空気調和設備工事・ダクト工事などが例示されています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">業務用エアコンのように、建築物の中に設置する通常の空調機器の設置工事も管工事です。工事1件の請負代金が500万円以上（消費税を含む）の工事を請け負う業者には、建設業の許可が必要です。</p>
        </div>

        <DataTable
          caption="管工事の内容と例示（国土交通省の業種区分より）"
          head={["項目", "内容"]}
          rows={[
            ["建設工事の内容（告示）", "冷暖房、冷凍冷蔵、空気調和、給排水、衛生等のための設備を設置し、又は金属製等の管を使用して水、油、ガス、水蒸気等を送配するための設備を設置する工事"],
            ["建設工事の例示", "冷暖房設備工事、冷凍冷蔵設備工事、空気調和設備工事、給排水・給湯設備工事、厨房設備工事、衛生設備工事、浄化槽工事、水洗便所設備工事、ガス管配管工事、ダクト工事、管内更生工事"],
            ["冷媒配管の扱い", "「冷暖房設備工事」「冷凍冷蔵設備工事」「空気調和設備工事」には、冷媒の配管工事などフロン類の漏洩を防止する工事が含まれる"],
            ["空調機器の設置", "建築物の中に設置される通常の空調機器の設置工事は『管工事』。トンネル、地下道等の給排気用に設置される機械器具に関する工事は『機械器具設置工事』"],
          ]}
          note="国土交通省「業種区分、建設工事の内容、例示、区分の考え方（H29.11.10改正）」の管工事・機械器具設置工事の欄による。2026年12月29日確認。"
        />

        <DataTable
          caption="空調設備の作業ごとの業種（管工事・電気工事・熱絶縁工事）"
          head={["作業", "業種", "国土交通省の資料での例示"]}
          rows={[
            ["空調機器の据付け", "管工事", "冷暖房設備工事、空気調和設備工事"],
            ["冷媒配管", "管工事", "冷暖房設備工事・空気調和設備工事に含まれる"],
            ["ダクトの設置", "管工事", "ダクト工事"],
            ["冷暖房設備の保温・断熱", "熱絶縁工事", "冷暖房設備、冷凍冷蔵設備などの熱絶縁工事"],
            ["電源の引込み・建物内の電気設備", "電気工事", "引込線工事、構内電気設備工事"],
            ["トンネル・地下道の給排気機器", "機械器具設置工事", "給排気機器設置工事"],
          ]}
          note="国土交通省「業種区分、建設工事の内容、例示、区分の考え方（H29.11.10改正）」をもとに、空調に関わる作業を当サイトが整理しました。実際の区分は契約の内容によって変わるため、判断に迷う場合は許可行政庁にご確認ください。2026年12月29日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">機械器具設置工事・電気工事との区分</h2>
          <p className="text-sm text-gray-700 leading-relaxed">国土交通省の資料では、機械器具設置工事には広くすべての機械器具類の設置に関する工事が含まれるため、機械器具の種類によっては電気工事・管工事・電気通信工事・消防施設工事などと重なるものもあるとしています。これらは原則として電気工事などそれぞれの専門の工事に区分し、いずれにも該当しない機械器具や複合的な機械器具の設置が機械器具設置工事になります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">電気工事は「発電設備、変電設備、送配電設備、構内電気設備等を設置する工事」で、構内電気設備工事などが例示されています（同資料）。業務用エアコンの入れ替えで電源の工事を伴う場合は、見積もりでどの工事が含まれるかを確認してください。</p>
        </section>

        <DataTable
          caption="建設業の許可の区分（国土交通省「建設業の許可とは」より）"
          head={["区分", "内容"]}
          rows={[
            ["許可が不要な「軽微な建設工事」", "建築一式工事以外の工事は、工事1件の請負代金の額が500万円未満の工事（消費税及び地方消費税を含む）"],
            ["大臣許可と知事許可", "二以上の都道府県に営業所を設ける場合は国土交通大臣、一の都道府県のみに営業所を設ける場合は都道府県知事が許可。どちらでも工事を施工できる区域に制限はない"],
            ["一般建設業と特定建設業", "発注者から直接請け負う工事1件につき、5,000万円（建築工事業は8,000万円）以上の下請契約を結ぶ場合は特定建設業の許可が必要"],
            ["業種別許可制", "土木一式・建築一式の2つの一式工事と27の専門工事の計29の種類ごとに許可を取る"],
            ["有効期間", "5年間。満了の30日前までに更新の申請が必要"],
          ]}
          note="国土交通省「建設業の許可とは」による。下請契約の金額は令和7年2月1日に引き上げられた後の額です。2026年12月29日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">業者に依頼するときの確認事項</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>請負代金が500万円以上になる工事は、管工事の建設業許可を持つ業者かを確認します。確認方法は<Link href="/ranking/" className="text-[#1E40AF] underline">業務用エアコン業者のおすすめランキング</Link>でご説明しています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>既設の業務用エアコンを入れ替える工事では、廃棄時のフロン類の引渡しなど管理者の義務があります。詳しくは<Link href="/guide/fron-law/" className="text-[#1E40AF] underline">フロン排出抑制法と業務用エアコン</Link>をご覧ください。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>工事後の確認は<Link href="/guide/test-run/" className="text-[#1E40AF] underline">業務用エアコンの試運転</Link>、費用の目安は<Link href="/guide/cost/" className="text-[#1E40AF] underline">業務用エアコンの費用相場</Link>でご説明しています。見積書の項目は<Link href="/guide/estimate/" className="text-[#1E40AF] underline">業務用エアコンの見積書の見方</Link>をご覧ください。</span></li>
          </ul>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
