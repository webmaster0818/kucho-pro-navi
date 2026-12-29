import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-29";
const SRC_LABEL = "国税庁ほか";

const TITLE = "業務用エアコンの耐用年数と減価償却｜6年・13年・15年の区分（22kW）と40万円未満の特例";
const DESC =
  "業務用エアコンの法定耐用年数（器具及び備品の冷房用・暖房用機器は6年、建物附属設備の冷暖房設備は冷凍機の出力22kW以下で13年・それ以外で15年）の判断基準と、減価償却費の計算例、取得価額40万円未満の特例、中古の耐用年数を、国税庁の資料をもとに整理しました。";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/useful-life/" },
  title: TITLE,
  description: DESC,
};

const NTA_TSU = "https://www.nta.go.jp/law/tsutatsu/kobetsu/sonota/700525/02/";

const lifeRows = [
  ["器具及び備品", "家具、電気機器、ガス機器、家庭用品（他に掲げてあるものを除く。） ― 冷房用・暖房用機器", "6年"],
  ["建物附属設備", "冷房、暖房、通風又はボイラー設備 ― 冷暖房設備（冷凍機の出力が22kW以下のもの）", "13年"],
  ["建物附属設備", "冷房、暖房、通風又はボイラー設備 ― その他のもの", "15年"],
];

const COST_ROWS = [
  ["6年（器具及び備品）", "0.167", "20万400円"],
  ["13年（冷暖房設備・22kW以下）", "0.077", "9万2,400円"],
  ["15年（冷暖房設備・22kW超）", "0.067", "8万400円"],
];

const smallRows = [
  ["10万円未満", "全額をその年の必要経費にする", "使用可能期間が1年未満のものも同じ"],
  ["10万円以上20万円未満", "3年間で3分の1ずつ必要経費にできる", "一括償却資産"],
  ["10万円以上40万円未満", "全額をその年の必要経費にできる", "一定の要件を満たす青色申告者。年間の合計300万円まで。令和8年3月31日までに取得したものは30万円未満。期限は令和11年3月31日までの取得"],
  ["上のどれも使わない", "耐用年数に応じて減価償却する", "6年・13年・15年"],
];

const usedRows = [
  ["6年", "6−3×0.8＝3.6 → 3年", "6×0.2＝1.2 → 2年"],
  ["13年", "13−3×0.8＝10.6 → 10年", "13×0.2＝2.6 → 2年"],
  ["15年", "15−3×0.8＝12.6 → 12年", "15×0.2＝3.0 → 3年"],
];

const kwRows = [
  ["冷房能力（例：P140形＝14.0kW）", "カタログ・見積書の型番", "機種の能力（馬力）の選定"],
  ["圧縮機の電動機の定格出力 7.5kW・50kW", "室外機の銘板（定格出力・呼称出力・電動機出力・圧縮機）", "フロン排出抑制法の定期点検の要否と頻度"],
  ["冷凍機の出力 22kW（冷凍機に直結する電動機の出力）", "室外機の銘板・メーカーの仕様書", "建物附属設備の冷暖房設備の耐用年数（13年か15年か）"],
];

const faqs = [
  {
    q: "業務用エアコンの耐用年数は何年ですか？",
    a: "税法上の区分によって6年・13年・15年のいずれかです。器具及び備品の「冷房用・暖房用機器」に当たれば6年、建物附属設備の「冷暖房設備」に当たれば、冷凍機の出力が22kW以下で13年、それを超えると15年です（国税庁の耐用年数表、減価償却資産の耐用年数等に関する省令 別表第一）。",
  },
  {
    q: "器具備品（6年）と建物附属設備（13年・15年）は、どう分かれますか？",
    a: "国税庁の通達2-7-4では、器具備品の「冷房用又は暖房用機器」に当たるのは、いわゆるウインドータイプのルームクーラー又はエアーコンディショナー、電気ストーブ等としています。そのうえで、パッケージドタイプのエアーコンディショナーでも、ダクトを通じて相当広範囲にわたって冷房するものは、器具備品ではなく建物附属設備の冷房設備に当たるとしています（通達2-2-4にも同じ趣旨の記載があります）。個別の設備がどちらに当たるかは、税理士または所轄の税務署に確認してください。",
  },
  {
    q: "22kWは、エアコンの冷房能力のことですか？",
    a: "違います。通達2-2-4では、冷暖房設備の「冷凍機の出力」とは、冷凍機に直結する電動機の出力をいうとしています。カタログの冷房能力（例：P140形の14.0kW）とは別の数値のため、室外機の銘板やメーカーの仕様書で確認します。また、22kW以下の区分には冷暖房共用のもののほか、冷房専用のものも含まれます。",
  },
  {
    q: "40万円未満のエアコンは、一度に経費にできますか？",
    a: "一定の要件を満たす青色申告者は、令和8年4月1日から令和11年3月31日までに取得した10万円以上40万円未満の減価償却資産を、年間の合計300万円まで、使い始めた年の必要経費にできます。令和8年3月31日までに取得したものは30万円未満が対象です（国税庁タックスアンサー No.2100・所得税）。",
  },
  {
    q: "耐用年数を過ぎたら、エアコンは交換しなければなりませんか？",
    a: "法定耐用年数は減価償却の計算に使う年数で、使用できる期間や交換の時期を定めたものではありません。交換の判断では、冷媒の種類（R22かどうか）、修理部品の有無、故障の頻度、電気代、補助金の時期をあわせて検討するのが現実的です。",
  },
];

const sources = [
  { label: "国税庁 確定申告書等作成コーナー よくある質問「耐用年数（器具・備品）（その1）」※2026年11月18日確認", url: "https://www.keisan.nta.go.jp/r5yokuaru/aoiroshinkoku/hitsuyokeihi/genkashokyakuhi/taiyonensukigu1.html" },
  { label: "国税庁 確定申告書等作成コーナー よくある質問「耐用年数表」※2026年11月18日確認", url: "https://www.keisan.nta.go.jp/r5yokuaru/aoiroshinkoku/hitsuyokeihi/genkashokyakuhi/taiyonensuhyo.html" },
  { label: "国税庁 減価償却資産の償却率等表（PDF）", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/pdf/2100_02.pdf" },
  { label: "国税庁 タックスアンサー No.2100 減価償却のあらまし", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2100.htm" },
  { label: "国税庁 令和8年分 収支内訳書の書き方「中古資産を取得した場合の耐用年数について」（PDF）", url: "https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2026/pdf/034.pdf" },
  { label: "e-Gov法令検索 減価償却資産の耐用年数等に関する省令（別表第一 建物附属設備）※2026年11月18日確認", url: "https://laws.e-gov.go.jp/law/340M50000040015" },
  { label: "国税庁 耐用年数の適用等に関する取扱通達 第2章第2節（2-2-4 冷房、暖房、通風又はボイラー設備）", url: `${NTA_TSU}02_02.htm` },
  { label: "国税庁 耐用年数の適用等に関する取扱通達 第2章第7節（2-7-4 冷房用又は暖房用機器）", url: `${NTA_TSU}02_07.htm` },
  { label: "環境省・経済産業省 フロン排出抑制法ポータルサイト「FAQ」（Q51 定期点検の7.5kWの確認方法）", url: "https://www.env.go.jp/earth/furon/faq/index.html" },
];

export default function UsefulLifePage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "業務用エアコンの耐用年数" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          業務用エアコンの耐用年数｜6年・13年・15年の区分と判断基準
        </h1>
        <UpdatedNote checked={CHECKED} label="国税庁のページ" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">
            業務用エアコンの法定耐用年数は、税法上の区分によって6年・13年・15年に分かれます。器具及び備品の「冷房用・暖房用機器」に当たる場合は6年、建物附属設備の「冷暖房設備」に当たる場合は、冷凍機の出力が22kW以下なら13年、それを超えると15年です。
            国税庁の通達では、パッケージドタイプのエアーコンディショナーでも、ダクトを通じて相当広範囲にわたって冷房するものは建物附属設備に当たるとしています。22kWは冷房能力ではなく、冷凍機に直結する電動機の出力です。
          </p>
          <p className="text-gray-800 leading-relaxed mt-3">
            減価償却の定額法の償却率（平成19年4月1日以後に取得したもの）は、耐用年数6年で0.167、13年で0.077、15年で0.067です（国税庁「減価償却資産の償却率等表」）。
            国税庁のタックスアンサー No.2100（所得税）では、平成28年4月1日以後に取得した建物附属設備の償却方法は定額法としています（いずれも2026年12月29日確認）。
          </p>
        </div>

        <DataTable
          caption="業務用エアコンに関係する法定耐用年数"
          head={["資産の種類", "構造・用途と細目", "耐用年数"]}
          rows={lifeRows}
          note="器具及び備品は国税庁「耐用年数（器具・備品）（その1）」、建物附属設備は減価償却資産の耐用年数等に関する省令 別表第一（e-Gov法令検索）より。2026年11月18日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">器具備品か建物附属設備かの判断基準</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>器具備品の「冷房用又は暖房用機器」には、いわゆるウインドータイプのルームクーラー又はエアーコンディショナー、電気ストーブ等が該当する（通達2-7-4）</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>冷却装置、冷風装置等が一つのキャビネットに組み合わされたパッケージドタイプのエアーコンディショナーでも、ダクトを通じて相当広範囲にわたって冷房するものは、建物附属設備の冷房設備に該当する（通達2-2-4（1）、2-7-4（注））</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>「冷暖房設備（冷凍機の出力が22kW以下のもの）」には、冷暖房共用のもののほか、冷房専用のものも含まれる（通達2-2-4（2））</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>「冷凍機の出力」とは、冷凍機に直結する電動機の出力をいう（通達2-2-4（3））</li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">
            実際の資産区分は、設置の方法や契約内容によって判断が分かれることがあります。決算・申告に使う場合は、税理士または所轄の税務署に確認してください。
          </p>
        </section>

        <DataTable
          caption="エアコンの減価償却費の計算例（取得価額120万円・定額法）"
          head={["耐用年数", "定額法の償却率", "1年分の減価償却費"]}
          rows={COST_ROWS}
          note="取得価額120万円×償却率で計算した、1年を通して事業に使った場合の額です。年の途中で使い始めた年は、使った月数に応じて少なくなります。最後の年は1円を残して償却します。償却率は国税庁「減価償却資産の償却率等表」（平成19年4月1日以後に取得したもの）による。2026年12月29日確認。"
        />

        <DataTable
          caption="エアコンの取得価額が40万円未満のときの扱い（個人事業主の所得税）"
          head={["取得価額", "必要経費にする方法", "条件・補足"]}
          rows={smallRows}
          note="国税庁タックスアンサー No.2100（令和8年4月1日現在法令等）による。貸付けに使う資産には適用されない場合があります。取得価額に消費税を含めるかは、税込経理か税抜経理かによって決まります。2026年12月29日確認。"
        />

        <DataTable
          caption="中古の業務用エアコンの耐用年数（使用可能年数の見積りが難しいとき）"
          head={["法定耐用年数", "3年使われた中古", "法定耐用年数をすべて過ぎた中古"]}
          rows={usedRows}
          note="国税庁「令和8年分 収支内訳書の書き方」の算式で当サイトが計算しました。1年未満の端数は切り捨て、2年未満になる場合は2年とします。大規模な改良をした場合は、この算式を使えないことがあります。2026年12月29日確認。"
        />

        <DataTable
          caption="業務用エアコンで混同しやすい3つの「kW」"
          head={["数値", "確認する場所", "使われる場面"]}
          rows={kwRows}
          note="当サイトが、国税庁の通達2-2-4、フロン排出抑制法ポータルサイトのFAQ（Q51）、当サイトの馬力・kW換算早見表の内容を突き合わせて整理したものです。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">耐用年数と入れ替えの判断</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            法定耐用年数は減価償却のための年数で、機器を使える期間を示すものではありません。入れ替えを検討するときは、冷媒がR22かどうか、修理部品が手に入るか、補助金の公募時期に間に合うかをあわせて確認してください。
            冷媒R22の機器は
            <Link href="/guide/r22/" className="text-[#1E40AF] underline">R22冷媒の業務用エアコン</Link>
            、点検の義務は
            <Link href="/guide/fron-law/" className="text-[#1E40AF] underline">フロン排出抑制法のガイド</Link>
            、リースで導入する場合のリース期間の考え方は
            <Link href="/ranking/lease/" className="text-[#1E40AF] underline">リース対応業者のページ</Link>
            、能力のkWと馬力の関係は
            <Link href="/guide/horsepower/" className="text-[#1E40AF] underline">馬力・kW換算早見表</Link>
            、入れ替えによる電気代の差の目安は
            <Link href="/guide/electricity-cost/" className="text-[#1E40AF] underline">業務用エアコンの電気代</Link>
            にまとめています。
          </p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
