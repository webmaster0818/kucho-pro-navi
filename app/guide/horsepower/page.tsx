import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { HP_CLASSES } from "@/data/horsepower-classes";
import { KW_CLASSES } from "@/data/kw-classes";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/horsepower/" },
  title: "業務用エアコンの馬力早見表｜1.5〜10馬力のkW換算と広さの目安（㎡・坪）1馬力≒2.8kW",
  description:
    "業務用エアコンの馬力早見表です。1.5馬力＝4.0kW、3馬力＝8.0kW、4馬力＝11.2kW、10馬力＝28.0kWなど、馬力とkW・P形の対応を、用途別の広さの目安（㎡・坪）とあわせて示します。10kWは約3.6馬力など、kWから馬力への換算表もあります（1馬力≒2.8kW）。",
};

// kW→馬力 換算早見表（1馬力≒2.8kW・ダイキン公式の換算値。機種クラスはP形=冷房能力kW×10の公式規則）
const kwToHp: { kw: string; hp: string; model: string; kwSlug?: string; hpSlug?: string }[] = [
  { kw: "4.0kW", hp: "約1.4馬力", model: "1.5馬力（P40形）＝4.0kWそのもの" },
  { kw: "4.5kW", hp: "約1.6馬力", model: "1.8馬力（P45形）＝4.5kWそのもの", kwSlug: "4-5-kw" },
  { kw: "5.6kW", hp: "約2.0馬力", model: "2.3馬力（P56形）", kwSlug: "5-6-kw" },
  { kw: "6.3kW", hp: "約2.3馬力", model: "2.5馬力（P63形）＝6.3kWそのもの", hpSlug: "2-5-bariki" },
  { kw: "8.0kW", hp: "約2.9馬力", model: "3馬力（P80形）＝8.0kWそのもの", hpSlug: "3-bariki" },
  { kw: "9kW", hp: "約3.2馬力", model: "4馬力（P112形・11.2kW）が目安", hpSlug: "4-bariki" },
  { kw: "10kW", hp: "約3.6馬力", model: "4馬力（P112形・11.2kW）が目安", kwSlug: "10-kw", hpSlug: "4-bariki" },
  { kw: "11.2kW", hp: "4馬力", model: "4馬力（P112形）＝11.2kWそのもの", hpSlug: "4-bariki" },
  { kw: "12kW", hp: "約4.3馬力", model: "P140形（14.0kW・ダイキン表記は4馬力相当）が目安", hpSlug: "5-bariki" },
  { kw: "12.5kW", hp: "約4.5馬力", model: "P140形（14.0kW・ダイキン表記は4馬力相当）が目安", kwSlug: "12-5-kw", hpSlug: "5-bariki" },
  { kw: "14kW", hp: "5馬力", model: "P140形（ダイキン表記は4馬力相当）＝14.0kWそのもの", hpSlug: "5-bariki" },
  { kw: "16kW", hp: "約5.7馬力", model: "6馬力（P160形）＝16.0kWそのもの", hpSlug: "6-bariki" },
  { kw: "18kW", hp: "約6.4馬力", model: "8馬力（P224形・22.4kW）が目安", hpSlug: "8-bariki" },
  { kw: "20kW", hp: "約7.1馬力", model: "8馬力（P224形・22.4kW）が目安", kwSlug: "20-kw", hpSlug: "8-bariki" },
  { kw: "22.4kW", hp: "8馬力", model: "8馬力（P224形）＝22.4kWそのもの", hpSlug: "8-bariki" },
  { kw: "25kW", hp: "約8.9馬力", model: "10馬力（P280形・28.0kW）が目安", kwSlug: "25-kw", hpSlug: "10-bariki" },
  { kw: "28kW", hp: "10馬力", model: "10馬力（P280形）＝28.0kWそのもの", hpSlug: "10-bariki" },
];

// 馬力→kW・P形・用途別の床面積（ダイキン公式 article/28 の表。2026-12-25 確認。[下限, 上限]㎡）
const hpQuick = [
  { hp: "1.5馬力", kw: "4.0kW", model: "P40形", office: [17, 38], shop: [22, 25], salon: [14, 17], food: [11, 21], slug: "1-5-bariki" },
  { hp: "1.8馬力", kw: "4.5kW", model: "P45形", office: [20, 43], shop: [25, 28], salon: [16, 20], food: [12, 24] },
  { hp: "2馬力", kw: "5.0kW", model: "P50形", office: [22, 48], shop: [28, 31], salon: [17, 22], food: [14, 26], slug: "2-bariki" },
  { hp: "2.3馬力", kw: "5.6kW", model: "P56形", office: [24, 53], shop: [31, 35], salon: [19, 24], food: [15, 29] },
  { hp: "2.5馬力", kw: "6.3kW", model: "P63形", office: [27, 60], shop: [35, 39], salon: [22, 27], food: [17, 33], slug: "2-5-bariki" },
  { hp: "3馬力", kw: "8.0kW", model: "P80形", office: [35, 76], shop: [44, 50], salon: [28, 35], food: [22, 42], slug: "3-bariki" },
  { hp: "4馬力", kw: "11.2kW", model: "P112形", office: [49, 107], shop: [62, 70], salon: [39, 49], food: [30, 59], slug: "4-bariki" },
  { hp: "4馬力相当", kw: "14.0kW", model: "P140形", office: [61, 133], shop: [78, 88], salon: [48, 61], food: [38, 74], slug: "5-bariki" },
  { hp: "6馬力", kw: "16.0kW", model: "P160形", office: [70, 152], shop: [89, 100], salon: [55, 70], food: [43, 84], slug: "6-bariki" },
  { hp: "8馬力", kw: "22.4kW", model: "P224形", office: [97, 213], shop: [124, 140], salon: [77, 97], food: [61, 118], slug: "8-bariki" },
  { hp: "10馬力", kw: "28.0kW", model: "P280形", office: [122, 267], shop: [156, 175], salon: [97, 122], food: [76, 147], slug: "10-bariki" },
];

const sqm = (r: number[]) => `${r[0]}〜${r[1]}㎡`;
// 坪は ㎡×0.3025 で換算し、小数点以下を四捨五入
const tsubo = (r: number[]) => {
  const [a, b] = r.map((n) => Math.round(n * 0.3025));
  return a === b ? `約${a}坪` : `約${a}〜${b}坪`;
};

// 用途別の算出基準冷房負荷（ダイキン公式 article/28）
const coolingLoads = [
  { use: "一般事務所", load: "105〜230W/㎡" },
  { use: "一般商店", load: "160〜180W/㎡" },
  { use: "飲食店", load: "190〜370W/㎡" },
  { use: "理美容院", load: "230〜290W/㎡" },
];

// kW→馬力の個別即答FAQ（「◯kWは何馬力？」の検索に1問1答で対応）
const kwFaqs = [
  { q: "3馬力のエアコンは何坪まで使えますか？", a: "ダイキン公式の表では、3馬力（P80形・8.0kW）の床面積の目安は、一般事務所で35〜76㎡（約11〜23坪）、一般商店で44〜50㎡（約13〜15坪）、飲食店で22〜42㎡（約7〜13坪）、理美容院で28〜35㎡（約8〜11坪）です。建物や発熱量で変わるため、機種の選定には熱負荷計算が必要です。" },
  { q: "10馬力は何kWですか？", a: "10馬力は28.0kWです（1馬力≒2.8kW）。機種クラスではP280形にあたります。" },
  { q: "4.5kWは何馬力ですか？", a: "4.5kWは約1.6馬力です（4.5÷2.8）。機種クラスでは1.8馬力（P45形）＝4.5kWそのものにあたります。" },
  { q: "10kWは何馬力ですか？", a: "10kWは約3.6馬力です（1馬力≒2.8kWで換算）。業務用エアコンの機種クラスでは、4馬力（P112形・11.2kW）が目安になります。" },
  { q: "6.3kWは何馬力ですか？", a: "6.3kWは約2.3馬力です。機種クラスでは2.5馬力（P63形）＝6.3kWそのものにあたります。" },
  { q: "12.5kWは何馬力ですか？", a: "12.5kWは約4.5馬力です。機種クラスではP140形（14.0kW）が目安になります。P140形はダイキン公式の表では「4馬力相当」と表記されています。" },
  { q: "14kWは何馬力ですか？", a: "14kWは1馬力≒2.8kWで換算すると5馬力です。機種クラスではP140形（14.0kW）そのものにあたり、ダイキン公式の表ではP140形を「4馬力相当」と表記しています。" },
  { q: "18kWは何馬力ですか？", a: "18kWは約6.4馬力です。6馬力（P160形）は16.0kWで不足するため、機種クラスでは8馬力（P224形・22.4kW）が目安になります。" },
  { q: "20kWは何馬力ですか？", a: "20kWは約7.1馬力です。機種クラスでは8馬力（P224形・22.4kW）が目安になります。" },
  { q: "22.4kWは何馬力ですか？", a: "22.4kWは8馬力です。機種クラスの8馬力（P224形）＝22.4kWそのものにあたります。" },
  { q: "25kWは何馬力ですか？", a: "25kWは約8.9馬力です。機種クラスでは10馬力（P280形・28.0kW）が目安になります。" },
  { q: "28kWは何馬力ですか？", a: "28kWは10馬力です。機種クラスの10馬力（P280形）＝28.0kWそのものにあたります。" },
  { q: "1馬力は何kWですか？", a: "業務用エアコンでは1馬力≒2.8kW（メーカー公式の換算値）です。ただし機種の「馬力クラス」は冷房能力kW×10のP形規則で表され（例：4馬力＝P112形＝11.2kW）、単純な2.8kW換算とはややずれます。" },
];

const kwFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: kwFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function HorsepowerGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(kwFaqSchema) }} />
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "ガイド" },
            { label: "馬力選びガイド" },
          ]}
        />

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          業務用エアコンの馬力・kW換算早見表（1馬力≒2.8kW）と選び方
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          <strong>業務用エアコンの馬力とkWの対応は、1.5馬力＝4.0kW（P40形）、2馬力＝5.0kW（P50形）、2.5馬力＝6.3kW（P63形）、3馬力＝8.0kW（P80形）、4馬力＝11.2kW（P112形）、6馬力＝16.0kW（P160形）、8馬力＝22.4kW（P224形）、10馬力＝28.0kW（P280形）</strong>です（ダイキン公式の表。2026年12月25日確認）。表にないkWは2.8で割ると馬力のおおよその値になり、10kWは約3.6馬力、20kWは約7.1馬力です。床面積の目安は用途で変わり、同じ3馬力でも、一般事務所は35〜76㎡（約11〜23坪）、飲食店は22〜42㎡（約7〜13坪）です。
        </p>
        {/* 馬力→kW 早見表（冒頭の即答） */}
        <section id="quick" className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">馬力→kW 換算早見表（P形・用途別の床面積）</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#1E40AF] text-white">
                  <th className="p-3 text-left">馬力</th>
                  <th className="p-3 text-left">冷房能力</th>
                  <th className="p-3 text-left">機種クラス</th>
                  <th className="p-3 text-left">一般事務所</th>
                  <th className="p-3 text-left">一般商店</th>
                  <th className="p-3 text-left">飲食店</th>
                  <th className="p-3 text-left">理美容院</th>
                </tr>
              </thead>
              <tbody>
                {hpQuick.map((r, i) => (
                  <tr key={r.model} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="p-3 font-semibold text-[#1E40AF]">
                      {r.slug ? <Link href={`/guide/horsepower/${r.slug}/`} className="underline hover:no-underline">{r.hp}</Link> : r.hp}
                    </td>
                    <td className="p-3 text-gray-800 font-medium">{r.kw}</td>
                    <td className="p-3 text-gray-600">{r.model}</td>
                    {[r.office, r.shop, r.food, r.salon].map((a, k) => (
                      <td key={k} className="p-3 text-gray-600 whitespace-nowrap">
                        {sqm(a)}
                        <span className="block text-xs text-gray-500">{tsubo(a)}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">
            出典：ダイキン公式「<a href="https://www.ac.daikin.co.jp/customercenter/useful/article/28" target="_blank" rel="nofollow noopener" className="underline">業務用エアコンの選び方</a>」の形式（P形）と馬力の対応・用途別の床面積の目安、1馬力≒2.8kWは「<a href="https://www.ac.daikin.co.jp/customercenter/useful/article/49" target="_blank" rel="nofollow noopener" className="underline">業務用エアコンの設置費用</a>」（いずれも2026年12月25日確認）。冷房能力はP形の数字÷10（例：P40形＝4.0kW）です。P140形の馬力は同ページの表の表記（4馬力相当）のとおりです。1馬力≒2.8kWで換算すると、14.0kWは5.0馬力です。坪数は床面積の㎡に0.3025を掛け、小数点以下を四捨五入した値です。床面積は目安で、建物・用途・発熱量により負荷が変わります。
          </p>
        </section>

        <div id="mikata" className="mb-8 rounded-lg border border-[#1E40AF]/30 bg-blue-50 p-4 text-sm text-gray-700 leading-relaxed">
          <p className="font-bold text-gray-900 mb-1">カタログ・見積書での馬力の見方</p>
          <p>
            業務用エアコンの容量は「P80形」のような<strong>形式（P形）</strong>で表され、Pの後の数字は冷房能力（kW）の10倍です。ダイキン公式「<a href="https://www.ac.daikin.co.jp/customercenter/useful/article/28" target="_blank" rel="nofollow noopener" className="underline">業務用エアコンの選び方</a>」は「エアコン容量を示す数値は冷房最大能力です。（例：P40形は4.0kW）」としています。
            たとえばP80形は8.0kWで3馬力相当、P160形は16.0kWで6馬力相当、P280形は28.0kWで10馬力相当です。馬力が書かれていない見積書では、P形の数字を10で割ってkWを出し、2.8で割ると馬力のおおよその値になります（1馬力≒2.8kWは同社「<a href="https://www.ac.daikin.co.jp/customercenter/useful/article/49" target="_blank" rel="nofollow noopener" className="underline">業務用エアコンの設置費用</a>」。いずれも2026年12月25日確認）。
          </p>
        </div>

        {/* 馬力クラス別ページへの導線 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">馬力クラスから調べる</h2>
          <p className="text-gray-600 text-sm mb-4">
            「◯馬力は何kWか」を調べる場合は、クラス別のページをご覧ください。冷房能力・機種クラス（P形）・適用面積を掲載しています。
          </p>
          <div className="flex flex-wrap gap-2">
            {HP_CLASSES.map((h) => (
              <Link key={h.slug} href={`/guide/horsepower/${h.slug}/`} className="px-4 py-2 rounded-lg text-sm border border-gray-200 text-gray-700 hover:border-[#1E40AF] transition">
                {h.hp}は何kW？
              </Link>
            ))}
          </div>
        </section>

        {/* kW→馬力 逆引きページへの導線 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">kW（冷房能力）から調べる</h2>
          <p className="text-gray-600 text-sm mb-4">
            「◯kWは何馬力か」を調べる場合は、kW別のページをご覧ください。換算馬力・対応する機種クラス（P形）・適用面積を掲載しています。
          </p>
          <div className="flex flex-wrap gap-2">
            {KW_CLASSES.map((k) => (
              <Link key={k.slug} href={`/guide/horsepower/${k.slug}/`} className="px-4 py-2 rounded-lg text-sm border border-gray-200 text-gray-700 hover:border-[#1E40AF] transition">
                {k.kw}は何馬力？
              </Link>
            ))}
          </div>
        </section>

        {/* kW→馬力 換算早見表 */}
        <section id="conversion" className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">kW→馬力 換算早見表</h2>
          <p className="text-gray-600 text-sm mb-4">
            換算式は <strong>馬力 = 冷房能力kW ÷ 2.8</strong> です。機種は連続的なkW値ではなくクラス（P形＝冷房能力kW×10の型番）で展開されるため、「換算した馬力」と「実際に選ぶ機種クラス」をあわせて掲載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#1E40AF] text-white">
                  <th className="p-3 text-left">冷房能力</th>
                  <th className="p-3 text-left">換算馬力（÷2.8）</th>
                  <th className="p-3 text-left">選ぶ機種クラスの目安</th>
                </tr>
              </thead>
              <tbody>
                {kwToHp.map((row, i) => (
                  <tr key={row.kw} id={`kw-${row.kw.replace("kW", "").replace(".", "-")}`} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="p-3 font-semibold text-[#1E40AF]">
                      {row.kwSlug ? <Link href={`/guide/horsepower/${row.kwSlug}/`} className="underline hover:no-underline">{row.kw}</Link> : row.kw}
                    </td>
                    <td className="p-3 text-gray-800 font-medium">{row.hp}</td>
                    <td className="p-3 text-gray-600">
                      {row.hpSlug ? <Link href={`/guide/horsepower/${row.hpSlug}/`} className="text-[#1E40AF] underline hover:no-underline">{row.model}</Link> : row.model}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-xs text-gray-500 mt-3 leading-relaxed space-y-1">
            <p>
              出典: ダイキン公式「1馬力≒2.8kW」（<a href="https://www.ac.daikin.co.jp/customercenter/useful/article/49" target="_blank" rel="nofollow noopener" className="underline">業務用エアコンの設置費用</a>）、P形と馬力の対応（P40形＝1.5馬力相当〜P280形、「P40形は4.0kW」）は<a href="https://www.ac.daikin.co.jp/customercenter/useful/article/28" target="_blank" rel="nofollow noopener" className="underline">ダイキン公式 業務用エアコンの選び方</a>（いずれも2026年10月23日確認）。三菱電機Mr.SLIM形名検索・パナソニック公式コラムでも同じ対応を確認しています（2026年7月4日確認）。
            </p>
            <p>
              ※チラー（冷却水熱源機）など一部の機種カテゴリでは「1馬力=2.5kW」の換算が使われる場合があります（東芝キヤリア空調機器ハンドブックで確認）。本表は店舗・オフィス用パッケージエアコンの換算です。
            </p>
          </div>
        </section>

        {/* Basic Formula */}
        <section className="bg-[#1E40AF] text-white rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">床面積から必要な馬力を計算する方法</h2>
          <div className="bg-white bg-opacity-10 rounded-lg p-4 mb-4 text-center">
            <p className="text-lg font-mono font-bold">
              必要な冷房能力（kW）＝ 床面積（㎡）× 用途別の冷房負荷（W/㎡）÷ 1,000
            </p>
            <p className="text-sm mt-2">必要な馬力 ＝ 必要な冷房能力（kW）÷ 2.8</p>
          </div>
          <div className="text-sm text-blue-100 space-y-1">
            {coolingLoads.map((c) => (
              <p key={c.use}>• {c.use}：{c.load}</p>
            ))}
            <p className="pt-2 text-xs">用途別の冷房負荷はダイキン公式 article/28 の「算出基準冷房負荷」です（2026年12月25日確認）。</p>
          </div>
        </section>

        {/* Calculation Example */}
        <section className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold text-green-800 mb-4">計算例：床面積100㎡の飲食店の場合</h2>
          <div className="space-y-2 text-sm text-green-700">
            <p>必要な冷房能力：100㎡ × 190〜370W/㎡ ÷ 1,000 ＝ 19.0〜37.0kW</p>
            <p>馬力に換算：19.0〜37.0kW ÷ 2.8 ＝ 約6.8〜13.2馬力</p>
            <p className="font-bold text-green-800 text-base border-t border-green-200 pt-2">
              → ダイキン公式の目安では、飲食店100㎡は8馬力（P224形・61〜118㎡）と10馬力（P280形・76〜147㎡）の範囲に入ります。厨房の熱が大きい場合は負荷が上限側になるため、10馬力以上や複数台の組み合わせを、専門業者の熱負荷計算で確認します。
            </p>
          </div>
        </section>

        {/* Warning */}
        <section className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
          <h2 className="font-bold text-red-700 mb-3">馬力選びの注意点</h2>
          <ul className="text-sm text-red-600 space-y-2">
            <li> <strong>馬力が足りない場合：</strong>ダイキン公式は、快適な室温にならないことや、常にフル運転になって電気代が増えることがあるとしています（<a href="https://www.ac.daikin.co.jp/customercenter/useful/article/28" target="_blank" rel="nofollow noopener" className="underline">業務用エアコンの選び方</a>・2026年12月25日確認）。</li>
            <li> <strong>面積だけで決めない：</strong>同じ広さでも、業種や、パソコン・厨房機器などの発熱で必要な馬力が変わります。</li>
            <li> <strong>専門業者による確認：</strong>上の表は目安です。機種を決める前に、専門業者に熱負荷計算を依頼することをおすすめします。計算の対象になる負荷の項目は<Link href="/guide/heat-load/" className="text-[#1E40AF] underline">熱負荷計算とは</Link>でご説明しています。</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-4 border-l-4 border-[#1E40AF] pl-3">kW・馬力の換算 よくある質問</h2>
          <div className="space-y-2">
            {kwFaqs.map((f, i) => (
              <details key={i} className="bg-white border border-slate-200 rounded-lg p-4">
                <summary className="font-bold cursor-pointer text-sm text-slate-800">{f.q}</summary>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="text-center">
          <Link
            href="/ranking/"
            className="inline-block bg-[#1E40AF] hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            馬力を相談できる業者を探す →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
