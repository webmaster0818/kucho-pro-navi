import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { KW_CLASSES, kwNeighbors, type KwClass } from "@/data/kw-classes";
import { getHpClass } from "@/data/horsepower-classes";
import { KwClassExtra, KW_EXTRA_FAQS } from "@/components/HpClassExtra";
import { DataTable } from "@/components/MakerParts";

const MLIT_DESIGN = "https://www.mlit.go.jp/gobuild/content/002049379.pdf";

export default function KwClassArticle({ c }: { c: KwClass }) {
  const { prev, next } = kwNeighbors(c.slug);
  const hp = c.hpSlug ? getHpClass(c.hpSlug) : undefined;
  const exact = c.kw === c.classKw;

  const faqs = [
    {
      q: `${c.kw}は何馬力ですか？`,
      a: exact
        ? `${c.kw}は1馬力≒2.8kWで換算すると${c.calcHp}です。業務用エアコンの機種クラスでは${c.classHp}（${c.classModel}）が${c.kw}そのものにあたります。`
        : `${c.kw}は1馬力≒2.8kWで換算すると${c.calcHp}です。ただし業務用エアコンは連続した能力ではなくクラスで展開されるため、実際に選ぶ機種は${c.classHp}（${c.classModel}・${c.classKw}）が目安になります。`,
    },
    {
      q: `${c.kw}ちょうどの業務用エアコンはありますか？`,
      a: exact
        ? `あります。${c.classModel}が冷房能力${c.classKw}のクラスです。P形の型番は「冷房能力kW×10」の規則なので、${c.classModel}＝${c.classKw}と読み替えられます。`
        : c.exactNote ?? `${c.kw}ちょうどのクラスはありません。業務用エアコンはP形（冷房能力kW×10）のクラス単位で展開されるため、${c.kw}が必要な場合は能力が下回らない${c.classKw}の${c.classModel}を選ぶのが基本です。`,
    },
    {
      q: `なぜ「${c.calcHp}」と「${c.classHp}」の2つの数字が出てくるのですか？`,
      a: `${c.calcHp}は1馬力≒2.8kWで割った計算上の値、${c.classHp}は実際に販売されている機種クラス（${c.classModel}）の呼び方です。見積書や仕様書では機種クラス側の表記が使われるため、業者とのやり取りでは型番（${c.classModel}）で確認することをおすすめします。行き違いを防ぐためです。`,
    },
    ...(c.area
      ? [
          {
            q: `${c.kw}クラスの適用面積の目安は？`,
            a: `${c.kw}に対応する機種クラス${c.classHp}（${c.classModel}）の目安は${c.area}です。${c.loadItems ? "ただし、必要な能力は窓・照明・人・室内の機器・すきま風・外気などの負荷で変わるため、目安として扱ってください。" : "ただし厨房の有無・窓の向き・天井高・人の多さ・機器の発熱・建物の断熱性で必要能力は変わるため、目安として扱ってください。"}`,
          },
        ]
      : []),
    ...(KW_EXTRA_FAQS[c.slug] ?? []),
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "ガイド" },
            { label: "馬力選びガイド", href: "/guide/horsepower/" },
            { label: `${c.kw}は何馬力` },
          ]}
        />

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {c.kw}は何馬力？｜業務用エアコンの換算{c.calcHp}・機種クラスは{c.classHp}（{c.classModel}）
        </h1>

        <div className="bg-[#1E40AF] text-white rounded-xl p-6 mb-8">
          <p className="text-sm opacity-90 mb-2">換算と機種クラスの要点</p>
          <p className="text-xl font-bold mb-3">
            {c.kw} ＝ 換算{c.calcHp} ／ 選ぶ機種クラスは{c.classHp}（{c.classModel}・{c.classKw}）
          </p>
          <p className="text-sm leading-relaxed">
            馬力の換算式は <strong>馬力 = 冷房能力kW ÷ 2.8</strong> です（1馬力≒2.8kW／メーカー公式の換算値）。
            {exact
              ? `${c.kw}はそのまま${c.classModel}のクラスにあたります。`
              : `ただし業務用エアコンは連続した能力ではなくクラスで展開されるため、${c.kw}が必要なときは能力が下回らない${c.classKw}の${c.classModel}を選ぶのが基本です。`}
          </p>
          {c.answer && <p className="text-sm leading-relaxed mt-3">{c.answer}</p>}
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">{c.kw}に出てくる2つの数字</h2>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            「{c.kw}は何馬力か」を調べると、2種類の数値が示されます。それぞれ用途が異なるため、以下のとおり分けてご説明します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#1E40AF] text-white">
                  <th className="p-3 text-left">考え方</th>
                  <th className="p-3 text-left">{c.kw}の場合</th>
                  <th className="p-3 text-left">使う場面</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="p-3 font-semibold text-[#1E40AF]">換算値（÷2.8）</td>
                  <td className="p-3 font-medium text-gray-800">{c.calcHp}</td>
                  <td className="p-3 text-gray-600">おおよその能力を把握するとき</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 font-semibold text-[#1E40AF]">機種クラス（P形）</td>
                  <td className="p-3 font-medium text-gray-800">
                    {c.classHp}（{c.classModel}・{c.classKw}）
                  </td>
                  <td className="p-3 text-gray-600">実際に機種を選ぶとき・見積もりを取るとき</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">
            P形の型番は「冷房能力kW×10」の規則です（{c.classModel} ＝ {c.classKw}）。見積書や仕様書ではこの型番で記載されることが多いため、業者とのやり取りでは型番で確認することをおすすめします。
          </p>
          {c.classModel === "P140形" && (
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              ダイキン公式の表（業務用エアコンの選び方）では、P140形は「4馬力相当」と表記されています（2026年11月1日確認）。
            </p>
          )}
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">{c.kw}クラスの適用面積{c.usage || !c.area ? "と主な用途" : "の目安"}</h2>
          {c.area ? (
            <>
              <div className="bg-gray-50 rounded-xl p-6">
                <p className={c.usage ? "mb-3" : undefined}>
                  <span className="font-semibold text-[#1E40AF]">適用面積の目安：</span>
                  {c.area}
                  <span className="text-gray-500 text-sm">（機種クラス{c.classHp}・{c.classModel}の目安）</span>
                </p>
                {c.usage && (
                  <p>
                    <span className="font-semibold text-[#1E40AF]">主な用途：</span>
                    {c.usage}
                  </p>
                )}
              </div>
              <p className="text-gray-600 text-sm mt-4 leading-relaxed">
                これはダイキン公式の表の一般事務所（算出基準冷房負荷105〜230W/㎡）の目安です。{c.loadItems ? "同じ面積でも、窓・照明・人数などの条件によって必要な能力は変わります。" : "同じ面積でも、以下の条件に当てはまる場合は必要な能力が上がります。"}
              </p>
            </>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <p className="text-sm text-amber-900 leading-relaxed">{c.areaNote}</p>
            </div>
          )}
        </section>

        {c.loadItems ? (
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-800 mb-4">必要な能力を決める冷房負荷の8項目</h2>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              国土交通省の建築設備設計基準では、空気調和機の能力を決めるために空調の熱負荷を計算します。冷房の計算に入る負荷は次の8項目です。床面積が同じ部屋でも、これらの負荷が違えば必要な能力は変わります。
            </p>
            <DataTable
              head={["負荷の項目", "熱の種類"]}
              rows={[
                ["構造体", "顕熱"],
                ["ガラス面", "顕熱"],
                ["照明", "顕熱"],
                ["人体", "潜熱と顕熱"],
                ["その他の室内負荷", "潜熱と顕熱"],
                ["すきま風", "潜熱と顕熱"],
                ["外気", "潜熱と顕熱"],
                ["ダクト・配管など", "ダクトと配管の表面、空気の漏れ、送風機とポンプの運転、間欠空調による蓄熱"],
              ]}
              note="官庁施設の建築設備の設計に使われる基準です。"
            />
            <p className="text-gray-600 text-sm leading-relaxed">
              見積もりを受け取ったら、{c.kw}という能力が床面積からの目安なのか、これらの負荷を計算した結果なのかを施工業者に確認してください。暖房負荷の項目は
              <Link href="/guide/heat-load/" className="text-[#1E40AF] underline">
                熱負荷計算とは
              </Link>
              、用途別の床面積の目安は
              <Link href="/guide/horsepower/" className="text-[#1E40AF] underline">
                馬力選びガイド
              </Link>
              にまとめています。
            </p>
            <p className="text-xs text-gray-500 mt-3 leading-relaxed">
              出典：国土交通省「
              <a href={MLIT_DESIGN} target="_blank" rel="nofollow noopener" className="text-[#1E40AF] underline">
                建築設備設計基準 令和9年版
              </a>
              」第4編第1章第1節・第2節（2027年1月1日確認）
            </p>
          </section>
        ) : (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">必要な能力が上振れする条件</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>・厨房がある飲食店（熱・油煙・水蒸気の負荷が大きい）</li>
            <li>・南向き・西向きの大きな窓がある（直射日光の熱負荷）</li>
            <li>・天井が高い（4m以上。温度のむらが出やすい）</li>
            <li>・人が多く集まる場所（人体の発熱が加わる）</li>
            <li>・OA機器やサーバーが多い（機器の発熱）</li>
            <li>・断熱性の低い古い建物（熱の出入りが大きい）</li>
          </ul>
          <p className="text-gray-600 text-sm mt-4 leading-relaxed">
            これらに当てはまる場合、計算上は{c.kw}で足りていても、実際にはひとつ上のクラスが必要になることがあります。補正の考え方と計算例は
            <Link href="/guide/horsepower/" className="text-[#1E40AF] underline">
              馬力選びガイド
            </Link>
            にまとめています。
          </p>
        </section>
        )}

        <KwClassExtra slug={c.slug} />

        {hp && (
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-800 mb-4">対応する馬力クラスの詳細</h2>
            <Link
              href={`/guide/horsepower/${hp.slug}/`}
              className="block border border-gray-200 rounded-xl p-5 hover:border-[#1E40AF] transition"
            >
              <p className="text-xs text-gray-500 mb-1">{hp.hp === c.classHp ? `${c.kw}に対応する機種クラス` : `${c.kw}に近い機種クラス`}</p>
              <p className="font-bold text-[#1E40AF] mb-1">
                {hp.hp}（{hp.classKw}・{hp.model}）
              </p>
              <p className="text-sm text-gray-600">適用面積 {hp.area}{c.loadItems ? "" : `／${hp.usage}`}</p>
            </Link>
          </section>
        )}

        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">前後のkWとの比較</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {prev && (
              <Link
                href={`/guide/horsepower/${prev.slug}/`}
                className="block border border-gray-200 rounded-xl p-5 hover:border-[#1E40AF] transition"
              >
                <p className="text-xs text-gray-500 mb-1">ひとつ小さい能力</p>
                <p className="font-bold text-[#1E40AF] mb-1">{prev.kw}は何馬力？</p>
                <p className="text-sm text-gray-600">
                  換算{prev.calcHp}／機種クラス{prev.classHp}（{prev.classModel}）
                </p>
              </Link>
            )}
            {next && (
              <Link
                href={`/guide/horsepower/${next.slug}/`}
                className="block border border-gray-200 rounded-xl p-5 hover:border-[#1E40AF] transition"
              >
                <p className="text-xs text-gray-500 mb-1">ひとつ大きい能力</p>
                <p className="font-bold text-[#1E40AF] mb-1">{next.kw}は何馬力？</p>
                <p className="text-sm text-gray-600">
                  換算{next.calcHp}／機種クラス{next.classHp}（{next.classModel}）
                </p>
              </Link>
            )}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border border-gray-200 rounded-xl p-5">
                <p className="font-bold text-gray-900 mb-2">{f.q}</p>
                <p className="text-sm text-gray-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">kWから馬力を調べる（一覧）</h2>
          <div className="flex flex-wrap gap-2">
            {KW_CLASSES.map((k) => (
              <Link
                key={k.slug}
                href={`/guide/horsepower/${k.slug}/`}
                className={`px-4 py-2 rounded-lg text-sm border transition ${
                  k.slug === c.slug
                    ? "bg-[#1E40AF] text-white border-[#1E40AF]"
                    : "border-gray-200 text-gray-700 hover:border-[#1E40AF]"
                }`}
              >
                {k.kw}は何馬力？
              </Link>
            ))}
          </div>
          <p className="text-gray-600 text-sm mt-5 leading-relaxed">
            逆に「◯馬力は何kWか」を調べたい場合や、床面積・用途から必要な能力を計算したい場合は
            <Link href="/guide/horsepower/" className="text-[#1E40AF] underline">
              kW・馬力換算早見表と選び方ガイド
            </Link>
            をご覧ください。
          </p>
        </section>

        <div className="text-center mb-10">
          <Link
            href="/ranking/"
            className="inline-block bg-[#1E40AF] hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            能力選定を相談できる業者を探す →
          </Link>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed">
          出典: ダイキン公式「1馬力≒2.8kW」（ac.daikin.co.jp 業務用エアコンコラム）／P形と馬力の対応は三菱電機Mr.SLIM形名検索・パナソニック公式コラム・ダイキン公式で確認（いずれも2026年7月4日確認）。換算値・機種クラス・適用面積は当サイトの
          <Link href="/guide/horsepower/" className="underline">
            kW・馬力換算早見表
          </Link>
          と同一の掲載値です。適用面積はダイキン公式「業務用エアコンの選び方」の表の一般事務所の床面積です（2026年11月1日確認）。
          <br />
          ※チラー（冷却水熱源機）など一部の機種カテゴリでは「1馬力=2.5kW」の換算が使われる場合があります（東芝キヤリア空調機器ハンドブックで確認）。本ページは店舗・オフィス用パッケージエアコンの換算です。
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
