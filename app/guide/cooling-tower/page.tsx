import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "国土交通省・厚生労働省・環境省・ダイキン工業の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/cooling-tower/" },
  title: "冷却塔（クーリングタワー）とは｜仕組み・構成と点検（1か月以内ごと）・清掃（1年以内ごと）の基準",
  description: "冷却塔は、空気と水を直接触れさせて冷却水を冷やす装置で、クーリングタワーとも呼びます。水が冷える仕組み、塔本体・水槽・送風機などの構成、建築物衛生法の点検・清掃の頻度を公式資料で整理しました。",
};

const faqs = [
  {
    q: "冷却塔とクーリングタワーの違いは何ですか？",
    a: "同じ装置です。ダイキン工業の用語集では、冷却塔はクーリングタワー（Cooling tower）とも呼ばれ、空気と水を直接触れさせて水を冷却する装置と説明しています。",
  },
  {
    q: "店舗やオフィスの業務用エアコンにも冷却塔は必要ですか？",
    a: "空冷式の業務用エアコンでは使いません。冷却塔は、水冷式の冷凍機など、冷却水を循環させる設備で使います。ダイキン工業は、ターボ冷凍機を水冷式、チリングユニットを水冷式と空冷式に分類しています。",
  },
  {
    q: "冷却塔の清掃は年に何回必要ですか？",
    a: "特定建築物では、冷却塔と冷却水の水管の清掃を1年以内ごとに1回行います。これとは別に、使用開始時と使用期間中1か月以内ごとに1回、汚れの状況を点検し、必要に応じて清掃や換水を行います（厚生労働省）。",
  },
  {
    q: "冷却塔の能力はどのように決めますか？",
    a: "国土交通省の建築設備設計基準では、冷熱源機器の冷凍能力に基づいて算定するとしています。性能の試験は、標準仕様書でJIS B 8609によるとされています。",
  },
];

const sources = [
  { label: "ダイキン工業 セントラル空調・産業用プロセス冷却「用語集」", url: "https://www.ac.daikin.co.jp/central/feature/dictionary" },
  { label: "厚生労働省「建築物環境衛生管理基準について」", url: "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/" },
  { label: "厚生労働省「建築物における維持管理マニュアル」冷却塔及び冷却水の維持管理方法（PDF）", url: "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei09/pdf/03b_0007.pdf" },
  { label: "厚生労働省「レジオネラ症を予防するために必要な措置に関する技術上の指針」（PDF・2027年1月2日確認）", url: "https://www.mhlw.go.jp/content/11130500/001401928.pdf" },
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
  { label: "国土交通省「建築設備設計基準」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/002049379.pdf" },
  { label: "ダイキン工業「セントラル空調とは？」", url: "https://www.ac.daikin.co.jp/central/feature/about" },
  { label: "環境省「環境物品等の調達の推進に関する基本方針」令和8年2月（PDF）", url: "https://www.env.go.jp/content/000387322.pdf" },
];

export default function CoolingTowerPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "冷却塔" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">冷却塔（クーリングタワー）とは｜仕組みと点検・清掃の基準</h1>
        <UpdatedNote checked="2027-01-02" label="厚生労働省の基準・指針・マニュアル（ほかの資料は2026年12月15日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">冷却塔は、空気と水を直接触れさせて水を冷やす装置で、クーリングタワーとも呼びます。冷凍機の凝縮器から熱を受け取った冷却水を冷やし、熱を大気中に放出して、水を循環して使えるようにします（ダイキン工業の用語集）。</p>
          <p className="text-gray-800 leading-relaxed mt-3">特定建築物では、冷却塔と冷却水の汚れの点検を使用開始時と使用期間中の1か月以内ごとに1回、冷却塔と冷却水の水管の清掃を1年以内ごとに1回行うことが求められます（厚生労働省）。</p>
        </div>

        <DataTable
          caption="冷却塔の点検・清掃の頻度"
          head={["項目", "内容", "頻度", "出典"]}
          rows={[
            ["汚れの点検", "冷却塔と冷却水の汚れの状況を点検し、必要に応じて清掃・換水等を行う", "使用開始時と、使用期間中1か月以内ごとに1回（1か月を超えて使用しない期間を除く）", "厚生労働省（管理基準）"],
            ["清掃", "冷却塔と冷却水の水管を清掃する", "1年以内ごとに1回", "厚生労働省（管理基準）"],
            ["供給する水", "水道法第4条の水質基準に適合させるための措置をとる", "—", "厚生労働省（管理基準）"],
            ["要注意対象の冷却塔", "月1回の洗浄とレジオネラ属菌の定期的な検査を行うか、化学的洗浄の後に抗レジオネラ用空調水処理剤を投入する", "月1回の洗浄など", "厚生労働省（維持管理マニュアル）"],
            ["水質の管理", "冷温水・冷却水の水質を定期的に管理する（熱伝導率低下の防止）", "月1回以上", "環境省（庁舎管理の省エネ対策例）"],
          ]}
          note="厚生労働省「建築物環境衛生管理基準について」「建築物における維持管理マニュアル」、環境省「環境物品等の調達の推進に関する基本方針」令和8年2月の別表2（庁舎管理・利用に係る省エネルギー対策例）をもとに当サイトが整理しました。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">冷却塔で水が冷える仕組み</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダイキン工業の用語集では、冷却塔の冷却は2つの作用で行われると説明しています。1つは水と空気の温度差を利用する熱伝達（顕熱）、もう1つは水自体の蒸発を利用する物質伝達（蒸発潜熱）です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">水が蒸発すると、残った水の中でカルシウムやケイ酸塩などの塩類が徐々に濃縮します。厚生労働省のマニュアルは、これがスケールの生成や腐食の原因になるとして、生物膜やスケールの抑制と除去を求めています。</p>
        </section>

        <DataTable
          caption="冷却塔の構成と材質（公共建築工事の仕様）"
          head={["部分", "仕様の内容"]}
          rows={[
            ["塔本体", "内部の点検と掃除ができる構造。材質はガラス繊維強化ポリエステル樹脂、硬質塩化ビニル、ステンレス鋼材又は鋼材"],
            ["水分配装置", "水の落下分布が均一なもの"],
            ["充塡材", "落下する水滴を均一に細分させる構造"],
            ["空気取入口", "空気の流通を均分し、外部への水の飛散を防ぐもの"],
            ["水槽", "冷却水の接続口のほか、排水管・オーバーフロー管・補給水管等の接続口を備える"],
            ["送風機", "軸流送風機又は斜流送風機。排気口には保護網等を備える"],
            ["はしご", "塔本体の高さが1.5m以上の場合に備える"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第6節「冷却塔」による。官庁施設の工事の仕様で、民間の製品では異なる場合があります。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">設置場所とレジオネラ対策の確認事項</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷却水は夏期に水温25〜35℃程度になり、日射や酸素の供給などによって、レジオネラ属菌を含む微生物や藻類が増えやすい環境になります。厚生労働省のマニュアルは、冷却塔を、レジオネラ症防止のために最も注意を払うべき建築設備の一つとしています。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>患者や高齢者が集まる場所との距離が10m以内の冷却塔や、飛散水が届くと考えられる冷却塔は、要注意対象とされています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>丸形（カウンターフロー）の冷却塔は、角形（クロスフロー）に比べて飛散する水の量が多いとされています。更新の際は、要注意対象から優先して角形への取替えや設置位置の変更を検討します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>物理的な清掃だけでは効果が続かないため、化学的洗浄と殺菌剤の添加を併用することが望ましいとされています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>外気との熱交換に支障のない周囲の空間を確保し、必要に応じて騒音・振動、凍結を防ぐ措置をとります（国土交通省 建築設備設計基準）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>据付けの際は、ショートサーキット（吹き出した空気の吸い込み）、障害物、水滴の飛散、騒音等の影響がないことを確認します（国土交通省 標準仕様書）。</span></li>
          </ul>
        </section>

        <DataTable
          caption="クーリングタワーの年間の管理の流れ（厚生労働省のマニュアル）"
          head={["時期", "行うこと"]}
          rows={[
            ["使用開始時", "化学的洗浄を行う。休止後に再開するときは、再開の前に殺菌などの処理をする"],
            ["使用期間中", "冷却水の殺菌剤処理と、洗浄殺菌の効果を持続させる水処理を行う。毎月1回程度の物理的な洗浄と定期点検、レジオネラ属菌の検査を行う"],
            ["使用終了時", "化学的洗浄を行う"],
            ["菌の検出時", "レジオネラ属菌が100CFU/100mL以上検出された場合は、直ちに洗浄し、検出限界以下（10CFU/100mL未満）になったことを確認する"],
            ["緊急時", "レジオネラ症患者の集団発生が確認・推定された場合は、検水を保存したうえで、直ちに化学的洗浄を行う"],
          ]}
          note="厚生労働省「建築物における維持管理マニュアル」の「冷却水系の維持管理」から当サイトが要約しました。薬剤の種類や濃度は冷却水系の材質と汚れの状況で異なります。2027年1月2日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">清掃の手順と管理シートに残す項目</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">物理的な清掃では、冷却水の循環を止めて下部水槽の水を抜き、内部の汚れをデッキブラシなどで洗い流します。充塡材の汚れは高圧ジェット洗浄で落とし、水槽にたまった汚れは冷却水系に混入しないよう排水口から出します。すすいだ後に清水を張って運転を再開します。作業では保護マスク、保護メガネ、ゴム手袋などを着用します（厚生労働省のマニュアル）。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同マニュアルの管理シートの例では、設置位置、型式（丸形・角形）、冷却能力、保有水量、設置年に加え、最も近い外気取入口・居室の窓・人が歩く場所までの距離、薬注の有無と方法、管理責任者を記録します。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">レジオネラ症の予防に関する厚生労働省の技術上の指針（平成15年告示第264号）は、冷却塔を設置する際、エアロゾル（細かい水滴）の放散量が少ない構造のものを採用し、風向きなどを考慮して外気取入口・居室の窓・人が活動する場所から十分な距離を置くことなどを求めています。維持管理では、1年に1回以上の清掃と完全換水を挙げています。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連する設備のガイド</h2>
          <p className="text-sm text-gray-600 leading-relaxed">冷却塔を使う水冷式の熱源は<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、冷却水を使う熱源機の一つは<Link href="/guide/absorption-chiller/" className="text-[#1E40AF] underline">吸収式冷凍機とは</Link>、冷水を受け取る空調機は<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>・<Link href="/guide/fan-coil-unit/" className="text-[#1E40AF] underline">ファンコイルユニットとは</Link>でご説明しています。冷却塔の水を冷暖房の熱源に使う方式は<Link href="/guide/water-source-heat-pump/" className="text-[#1E40AF] underline">水熱源ヒートポンプとは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
