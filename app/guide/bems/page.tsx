import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "環境省・神奈川県の公式資料";

const ENV = "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_236.pdf";
const KANAGAWA = "https://www.pref.kanagawa.jp/docs/ap4/cnt/f537555.html";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/bems/" },
  title: "BEMSとは｜ビルのエネルギー管理システムの仕組み（3つのサブシステム）と空調の制御・導入事例",
  description: "BEMS（Building Energy Management System）は、ビルの電力使用量などを計測して見える化し、空調や照明を制御するエネルギー管理システムです。3つのサブシステム、環境省の9%削減の試算例、神奈川県の導入事例を公式資料（2026年12月15日確認）で整理しました。",
};

const faqs = [
  {
    q: "BEMSとHEMS・FEMSの違いは何ですか？",
    a: "いずれもエネルギー管理システムです。神奈川県の説明では、ビル向けがBEMS（Building Energy Management System）、家庭向けがHEMS（Home Energy Management System）、工場向けがFEMS（Factory Energy Management System）と呼ばれています。",
  },
  {
    q: "BEMSを入れると、どのくらい省エネになりますか？",
    a: "環境省の資料では、年間電力消費量6,750千kWhのビルで電力消費量を9%削減できた場合の試算例として、エネルギーコストが年154百万円から140百万円になるとしています。神奈川県が紹介する事例では、シネマコンプレックスで年間の電力使用量が27.74%減りました。効果は建物と運用で変わります。環境省の資料は、BEMSを導入するだけでなく、得られる情報を分析して削減対策につなげることが必要としています。",
  },
  {
    q: "BEMSで契約電力を下げられるのはなぜですか？",
    a: "神奈川県の説明では、契約電力が50kW以上500kW未満の場合、契約電力は過去1年間で最も使用量の多かった時の電力で決まります（実量制契約）。BEMSでピーク電力を抑えることで、契約電力を下げることができます。",
  },
  {
    q: "業務用エアコンの集中管理システムとBEMSは同じものですか？",
    a: "BEMSは、環境省の資料によると空気調和設備、電気使用設備、ボイラー設備、給湯設備などを統合的に管理するシステムで、空調以外の設備も管理の対象です。業務用エアコンの集中管理盤・クラウド管理・遠隔監視の違いは、当サイトの「空調管理システムとは」でご説明しています。",
  },
];

const sources = [
  { label: "環境省「ビルエネルギー管理システム（BEMS）の導入」（PDF）", url: ENV },
  { label: "神奈川県「BEMS導入のススメ－事業所の省エネ・省コスト化へのみち－」", url: KANAGAWA },
];

export default function BemsPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "BEMSとは" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">BEMSとは｜ビルのエネルギー管理システムの仕組みと空調の制御</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">BEMS（ベムス・Building Energy Management System）は、ビル内で使用する電力の使用量などを計測して「見える化」し、空調や照明設備などを制御するエネルギー管理システムです（神奈川県）。使用状況に応じて自動で制御できるものも多くあります。</p>
          <p className="text-gray-800 leading-relaxed mt-3">環境省の資料では、BEMSを導入して空気調和設備、電気使用設備、ボイラー設備、給湯設備などを統合的に管理する対策を、全業種で導入可能性のある対策としています。</p>
        </div>

        <DataTable
          caption="BEMSを構成する3つのサブシステム（環境省の資料より）"
          head={["サブシステム", "役割"]}
          rows={[
            ["エネルギー管理共通基盤", "人感知センサーや温度・湿度センサー、エネルギー機器などからデータを収集・蓄積する"],
            ["エネルギー情報システム", "集めたデータの「見える化」や分析を行う"],
            ["エネルギー制御システム", "空調や照明などの機器を最適に制御する"],
          ]}
          note="環境省「ビルエネルギー管理システム（BEMS）の導入」の「原理・仕組み」による。資料では、この3種類のサブシステムで構成されることが多いとしています。2026年12月15日確認。"
        />

        <DataTable
          caption="環境省の試算例（年間電力消費量6,750千kWhのビルで電力消費量を9%削減した場合）"
          head={["項目", "導入前", "導入後"]}
          rows={[
            ["電力消費量", "6,750千kWh/年", "6,143千kWh/年"],
            ["エネルギー消費量（原油換算）", "1,505kL/年", "1,369kL/年"],
            ["CO₂排出量", "2,930t-CO₂/年", "2,666t-CO₂/年"],
            ["エネルギーコスト", "154百万円/年", "140百万円/年"],
          ]}
          note="環境省の資料の計算条件（一日当たり電力消費量27千kWh・年間稼働250日・電気の単価22.76円/kWhほか）による試算値です。実際の削減量は建物・設備・運用で異なります。2026年12月15日確認。"
        />

        <DataTable
          caption="神奈川県が紹介するBEMSの導入事例"
          head={["施設", "取り組み", "結果（導入前→導入後）"]}
          rows={[
            ["特別養護老人ホーム（延べ床面積約3,800㎡）", "見える化で一斉に電源を入れていたことがピーク電力を上げていると気づき、時間差で電源を入れる運用に変更。空調を更新しBEMSと組み合わせて制御", "契約電力167kW→131kW（−21.56%）、年間電力使用量は+0.94%"],
            ["シネマコンプレックス（延べ床面積約3,700㎡）", "上映スケジュールに合わせて劇場内の空調運用を自動化し、室温やCO₂濃度をもとに空調運転を最適化", "年間電力使用量699,990kWh→505,790kWh（−27.74%）"],
          ]}
          note="神奈川県「BEMS導入のススメ」による。県が平成25年度・26年度に、中小規模事業者のBEMS設置費の一部を補助した事業の導入事例です。電力料金の比較は単価が変わらなかったと仮定した県の試算です。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">BEMSで空調を管理するときのポイント</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>見える化で、いつ、どの設備がどのくらいの電気を使っているかを把握し、設備の無駄な運転をやめたり運転時間を調整したりします（神奈川県）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ピーク電力を抑えると、実量制契約の契約電力を下げられます（神奈川県）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>導入だけでなく、得られた情報を分析して削減対策につなげることが必要です（環境省）。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">業務用エアコンの集中管理・遠隔監視は<Link href="/guide/central-control/" className="text-[#1E40AF] underline">空調管理システムとは</Link>、空調の電気代の目安は<Link href="/guide/electricity-cost/" className="text-[#1E40AF] underline">業務用エアコンの電気代</Link>、ビル全体の空調方式は<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>でご説明しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
