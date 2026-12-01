import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/timing/" },
  title: "業務用エアコンの入れ替え・設置はいつ発注すべき？工事が混む時期と2026年の補助金カレンダー【2026年10月】",
  description:
    "業務用エアコンの発注に適した時期をご説明します。夏前・故障の多い時期に工事枠が逼迫する理由、発注から設置までのリードタイム、2026年（令和8年度）に業務用空調で利用できる補助金の公募状況を、実施機関の公式情報にもとづきカレンダー形式で掲載しています。",
};

const monthCalendar = [
  { month: "1〜2月", demand: "やや落ち着き", note: "暖房故障への対応はあるものの、更新工事の日程は比較的組みやすい時期です。次の夏に向けた計画的な発注に適しています。", ease: "◎" },
  { month: "3〜4月", demand: "上昇", note: "新年度・改装に合わせた発注が増え始めます。夏前の繁忙期より前のため、工事枠は比較的確保しやすい時期です。", ease: "○" },
  { month: "5〜6月", demand: "混み始め", note: "梅雨明け・猛暑前の発注集中により、工事枠が急速に埋まります。夏に使用する予定の場合は、遅くともこの時期までの発注をおすすめします。", ease: "△" },
  { month: "7〜8月", demand: "最繁忙", note: "猛暑により故障が集中し、工事が最も混み合います。緊急対応は割高・順番待ちになりやすく、計画的な更新には適していません。", ease: "×" },
  { month: "9〜10月", demand: "落ち着き（発注に適した時期）", note: "夏の繁忙期が終わる端境期です。相見積もりや工事日程の調整に時間をかけやすく、冬前の暖房更新にも間に合います。", ease: "◎" },
  { month: "11〜12月", demand: "冬前で上昇", note: "暖房シーズン前の2度目の繁忙期です。年末は工事が止まりやすいため、余裕を持った発注をおすすめします。", ease: "○" },
];

// 2026年（令和8年度）業務用空調に使える補助金。すべて実施機関の公式情報で確認（基準日2026年10月17日。各自治体の行は2026年11月3日に再確認）。
// 補助率・締切・予算残は各公募要領で最終確認が必要な箇所を「要公式確認」として残す。
const subsidies: { name: string; org: string; target: string; rate: string; status: string; source: string; links?: { label: string; url: string }[] }[] = [
  {
    name: "省エネ・非化石転換補助金（設備単位型／工場・事業場型）",
    org: "経済産業省／SII（環境共創イニシアチブ）",
    target: "業務用の高効率空調（電気式パッケージ・GHP・チリングユニット等）が主な対象です",
    rate: "1/3〜（トップ性能枠は更新1/2）・上限1億円〜数億円 ※枠により異なります（公式サイトでの確認が必要）",
    status: "2026年の4次公募（2026年10月5日〜10月30日17時）は締め切られました。5次公募の概要・日程は詳細が決まり次第SIIが公表するとしています。空調更新で中心となる制度のため、次の公募を公式サイトでご確認ください（2026年10月31日に公式サイトで確認）",
    source: "sii.or.jp/setsubi07r/overview4.html",
  },
  {
    name: "脱炭素ビルリノベ2026事業",
    org: "環境省／SII",
    target: "既存建築物の外皮高断熱化とあわせた高効率空調等の導入が対象です",
    rate: "補助率は公募要領にてご確認ください",
    status: "公募中です（2026年6月4日〜12月24日23:59締切。公募期間は2026年11月10日のお知らせで延長されました。交付決定額の合計が予算額に達した場合は、期間内でも受付終了）。空調更新に利用できる国の制度として有力な選択肢です（2026年12月1日に公式サイトで確認）",
    source: "bl-renos.jp/r8/about/",
  },
  {
    name: "ゼロエミッション化に向けた省エネ設備導入・運用改善支援事業",
    org: "東京都／クール・ネット東京",
    target: "高効率空調が対象として明記されています",
    rate: "最大3/4・上限4,500万円（他 2/3・上限2,500万／1,000万円）",
    status: "令和8年度は年6回の受付です。第4回（9月16日〜10月2日）は受付を終了し、第5回は2026年11月9日〜11月20日、第6回は2027年1月18日〜1月29日です（各回で予算を超過した場合は抽選）（2026年10月17日に公式サイトで確認）",
    source: "tokyo-co2down.jp/subsidy/zeroemi-shoene/",
  },
  {
    name: "各自治体の省エネ設備導入補助（神奈川県・埼玉県・大阪府・札幌市 ほか）",
    org: "各都道府県・市",
    target: "中小事業者による高効率空調等の導入が対象です",
    rate: "1/3〜3/4・上限500万円（神奈川県・埼玉県・大阪府・札幌市の公式サイトで確認できた範囲。埼玉県のスマートCO2排出削減設備導入事業の高効率省エネルギー設備への更新は1/3以内・上限300万円、神奈川県は県の認定・認証を受けた事業者は上限600万円）",
    status: "補助率は神奈川県が3分の1、埼玉県が1/3以内または1/2、大阪府が2分の1以内、札幌市が4分の3です。公募の状況は自治体・年度によって異なります。各自治体の公式サイトでご確認ください（2026年11月3日に各公式サイトで確認）",
    source: "各自治体公式サイト（2026年11月3日確認）",
    links: [
      { label: "神奈川県「中小企業省エネルギー設備導入費等補助金」", url: "https://www.pref.kanagawa.jp/docs/ap4/cnt/f7226/shouenesetubihojokin.html" },
      { label: "埼玉県「令和8年度 スマートCO2排出削減設備導入事業」", url: "https://www.pref.saitama.lg.jp/a0502/hojokin/r8co2hojo.html" },
      { label: "埼玉県「CO₂排出削減設備導入補助金【緊急対策枠】」", url: "https://www.pref.saitama.lg.jp/a0502/hojokin/r7co2hojo-kinkyutaisaku.html" },
      { label: "大阪府「令和8年度中小事業者高効率空調機導入支援事業補助金」", url: "https://www.pref.osaka.lg.jp/o120020/eneseisaku/sec/r08hojokin-pac.html" },
      { label: "札幌市「製造業省エネルギー設備導入補助金」", url: "https://www.city.sapporo.jp/keizai/seizo/shien/seizougyousyouene.html" },
    ],
  },
  {
    name: "中小企業経営強化税制（設備投資減税）",
    org: "中小企業庁 ほか",
    target: "中小企業等経営強化法にもとづく対象設備",
    rate: "即時償却 または 取得価格の税額控除",
    status: "補助金とは別枠の税制優遇です。適用要件・期限は公式サイトにてご確認ください",
    source: "中小企業庁",
  },
];

const faqs = [
  {
    q: "業務用エアコンの発注から設置まで、どれくらいかかりますか？",
    a: "現地調査→見積もり→発注→工事の流れで、一般的には2〜4週間程度が目安です。大型機・特注機は納期によりさらに延び、7〜8月の繁忙期は工事枠の順番待ちによりリードタイムが延びやすくなります。使用したい時期から逆算し、余裕を持って発注することをおすすめします。",
  },
  {
    q: "いつ発注するのが一番お得ですか？",
    a: "故障後に夏場に発注する場合が最も不利になります（割高・順番待ち）。工事枠に余裕のある端境期（春の3〜4月、秋の9〜10月）に計画的に更新し、利用できる補助金の公募時期に合わせることをおすすめします。",
  },
  {
    q: "補助金はいつ申請できますか？",
    a: "国のSII系補助金は補正予算のサイクルで春に開始し、複数回公募されます。公募開始の時期を確認しておくことが重要です。自治体・東京都の制度は年度内に随時公募され、予算に達すると早期終了します。いずれも申請には工事前の交付決定が必要な場合が多いため、発注前に最新の公募要領を確認してください。",
  },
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

export default function TimingGuidePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <Breadcrumb items={[{ label: "ガイド" }, { label: "発注タイミングと補助金カレンダー" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 leading-snug">
          業務用エアコンの入れ替え・設置はいつ発注すべき？工事が混む時期と2026年の補助金カレンダー
        </h1>
        <p className="text-xs text-slate-500 mb-6">補助金の公募状況の確認日：2026年10月17日（省エネ・非化石転換補助金は2026年10月31日、各自治体の省エネ設備導入補助は2026年11月3日、脱炭素ビルリノベ2026事業は2026年12月1日） ／ 最終更新日：2026年12月1日 ／ 空調プロナビ編集部</p>

        {/* 結論即答 */}
        <div className="bg-sky-50 border border-sky-100 rounded-xl p-5 mb-8">
          <p className="font-bold text-sky-800 mb-1">発注時期の要点</p>
          <p className="text-sm text-slate-700 leading-relaxed">
            業務用エアコンは<strong>故障後に夏場に発注する場合が最も不利</strong>になります（割高・工事の順番待ち）。工事枠が空きやすい<strong>端境期（春の3〜4月・秋の9〜10月）に計画的に更新</strong>し、
            <strong>利用できる補助金の公募時期に合わせる</strong>ことをおすすめします。使用したい時期から、発注・工事のリードタイム（目安2〜4週間。繁忙期は延長）を逆算してください。
          </p>
        </div>

        {/* 月別カレンダー */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-3 border-l-4 border-sky-500 pl-3">工事枠が逼迫する時期（月別カレンダー）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            業務用空調の工事は、猛暑で故障が集中する<strong>7〜8月</strong>に最も混み合います。夏に使用する予定の場合は、遅くとも<strong>5〜6月まで</strong>に発注することをおすすめします。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 rounded-lg min-w-[560px]">
              <thead>
                <tr className="bg-slate-50 text-left">
                  <th className="px-3 py-2.5 border-b border-slate-200 font-bold whitespace-nowrap">時期</th>
                  <th className="px-3 py-2.5 border-b border-slate-200 font-bold whitespace-nowrap">混み具合</th>
                  <th className="px-3 py-2.5 border-b border-slate-200 font-bold whitespace-nowrap text-center">発注しやすさ</th>
                  <th className="px-3 py-2.5 border-b border-slate-200 font-bold">状況</th>
                </tr>
              </thead>
              <tbody>
                {monthCalendar.map((m) => (
                  <tr key={m.month} className="border-b border-slate-100 last:border-0">
                    <td className="px-3 py-2.5 font-bold text-slate-800 whitespace-nowrap">{m.month}</td>
                    <td className="px-3 py-2.5 text-slate-700 whitespace-nowrap">{m.demand}</td>
                    <td className="px-3 py-2.5 text-center text-lg">{m.ease}</td>
                    <td className="px-3 py-2.5 text-slate-600 leading-relaxed">{m.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* リードタイム */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-3 border-l-4 border-sky-500 pl-3">発注から設置までのリードタイム</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            一般的な流れは <strong>①現地調査 → ②見積もり → ③発注 → ④工事</strong> で、目安は<strong>2〜4週間</strong>です。大型機・特注機は納期によりさらに延び、7〜8月の繁忙期は工事枠の順番待ちによりリードタイムが延びやすくなります。補助金を利用する場合は、<strong>工事前に交付決定が必要な制度が多い</strong>ため、その期間も見込んでください。費用の目安は
            <Link href="/cost-index/" className="text-sky-700 font-bold hover:underline">坪数×馬力×費用 早見インデックス</Link>
            で確認できます。工事の最後に行う試運転の確認事項は
            <Link href="/guide/test-run/" className="text-sky-700 underline">業務用エアコンの試運転</Link>
            をご覧ください。
          </p>
        </section>

        {/* 補助金カレンダー */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-3 border-l-4 border-sky-500 pl-3">2026年（令和8年度）業務用空調に使える補助金</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            業務用空調の更新に利用できる主な補助金を、<strong>実施機関の公式情報で確認</strong>のうえ掲載しています（基準日2026年10月17日）。補助率・締切・予算残は各公募要領で変わるため、<strong>申請前に必ず公式の最新情報をご確認ください</strong>。補助金は予算に達すると早期終了します。
          </p>
          <div className="space-y-4">
            {subsidies.map((s) => (
              <div key={s.name} className="bg-white border border-slate-200 rounded-xl p-4">
                <p className="font-bold text-slate-900 mb-1 text-sm">{s.name}</p>
                <div className="grid sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-700">
                  <p><span className="text-slate-500">実施機関：</span>{s.org}</p>
                  <p><span className="text-slate-500">対象：</span>{s.target}</p>
                  <p><span className="text-slate-500">補助率・上限：</span>{s.rate}</p>
                  <p><span className="text-slate-500">出典：</span>{s.source}</p>
                </div>
                <p className="text-xs text-sky-800 bg-sky-50 rounded px-2 py-1.5 mt-2 leading-relaxed"><span className="font-bold">状況：</span>{s.status}</p>
                {s.links && (
                  <ul className="text-xs text-slate-600 mt-2 space-y-0.5">
                    {s.links.map((l) => (
                      <li key={l.url}>
                        出典：<a href={l.url} target="_blank" rel="noopener noreferrer" className="text-sky-700 underline">{l.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mt-4">
            都道府県・市の制度の要件と受付状況（東京都〜北海道は2026年11月3日、茨城県〜福岡県は11月4日、岩手県〜鹿児島県は11月5日、島根県〜佐賀県は11月6日、長野県〜石川県は11月7日、栃木県以降は11月8日確認）：
            <Link href="/area/tokyo/" className="text-sky-700 underline">東京都</Link>・
            <Link href="/area/kanagawa/" className="text-sky-700 underline">神奈川県</Link>・
            <Link href="/area/saitama/" className="text-sky-700 underline">埼玉県</Link>・
            <Link href="/area/osaka/" className="text-sky-700 underline">大阪府</Link>・
            <Link href="/area/hokkaido/" className="text-sky-700 underline">北海道（札幌市）</Link>・
            <Link href="/area/ibaraki/" className="text-sky-700 underline">茨城県</Link>・
            <Link href="/area/fukushima/" className="text-sky-700 underline">福島県</Link>・
            <Link href="/area/niigata/" className="text-sky-700 underline">新潟県</Link>・
            <Link href="/area/fukui/" className="text-sky-700 underline">福井県</Link>・
            <Link href="/area/aichi/" className="text-sky-700 underline">愛知県（名古屋市）</Link>・
            <Link href="/area/kyoto/" className="text-sky-700 underline">京都府（京都市）</Link>・
            <Link href="/area/yamaguchi/" className="text-sky-700 underline">山口県</Link>・
            <Link href="/area/hiroshima/" className="text-sky-700 underline">広島県</Link>・
            <Link href="/area/fukuoka/" className="text-sky-700 underline">福岡県（福岡市）</Link>・
            <Link href="/area/iwate/" className="text-sky-700 underline">岩手県</Link>・
            <Link href="/area/miyagi/" className="text-sky-700 underline">宮城県（仙台市）</Link>・
            <Link href="/area/chiba/" className="text-sky-700 underline">千葉県</Link>・
            <Link href="/area/shizuoka/" className="text-sky-700 underline">静岡県</Link>・
            <Link href="/area/hyogo/" className="text-sky-700 underline">兵庫県（神戸市）</Link>・
            <Link href="/area/kagoshima/" className="text-sky-700 underline">鹿児島県</Link>・
            <Link href="/area/shimane/" className="text-sky-700 underline">島根県</Link>・
            <Link href="/area/tottori/" className="text-sky-700 underline">鳥取県</Link>・
            <Link href="/area/wakayama/" className="text-sky-700 underline">和歌山県</Link>・
            <Link href="/area/saga/" className="text-sky-700 underline">佐賀県</Link>・
            <Link href="/area/nagano/" className="text-sky-700 underline">長野県</Link>・
            <Link href="/area/yamanashi/" className="text-sky-700 underline">山梨県</Link>・
            <Link href="/area/ishikawa/" className="text-sky-700 underline">石川県</Link>・
            <Link href="/area/tochigi/" className="text-sky-700 underline">栃木県</Link>・
            <Link href="/area/toyama/" className="text-sky-700 underline">富山県</Link>・
            <Link href="/area/shiga/" className="text-sky-700 underline">滋賀県</Link>・
            <Link href="/area/nara/" className="text-sky-700 underline">奈良県</Link>・
            <Link href="/area/yamagata/" className="text-sky-700 underline">山形県（山形市）</Link>・
            <Link href="/area/akita/" className="text-sky-700 underline">秋田県</Link>・
            <Link href="/area/okayama/" className="text-sky-700 underline">岡山県</Link>・
            <Link href="/area/kagawa/" className="text-sky-700 underline">香川県</Link>・
            <Link href="/area/kochi/" className="text-sky-700 underline">高知県（高知市）</Link>・
            <Link href="/area/kumamoto/" className="text-sky-700 underline">熊本県（熊本市）</Link>・
            <Link href="/area/oita/" className="text-sky-700 underline">大分県</Link>
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-4">
            <p className="text-xs text-amber-900 leading-relaxed">
              <strong>注意（誤解の多い制度）：</strong>環境省の<strong>SHIFT事業</strong>は「空調システムの単純な高効率化改修は補助対象外」と公式に明記されており、電化・燃料転換等を伴わない空調更新単体では利用できません。<strong>ものづくり補助金</strong>系（令和8年度は新事業進出・ものづくり商業サービス補助金へ統合）や<strong>省力化投資補助金</strong>も、単純な設備更新は対象外です。<strong>ZEB実証事業</strong>は建物単位のZEB化が前提で、空調単体更新の制度ではありません。「補助金が使える」とする情報であっても、対象要件は必ず公募要領にてご確認ください。
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-4 border-l-4 border-sky-500 pl-3">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white border border-slate-200 rounded-xl p-4">
                <summary className="font-bold cursor-pointer text-sm text-slate-800">{f.q}</summary>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 関連リンク */}
        <section className="bg-slate-50 rounded-xl border border-slate-200 p-5">
          <h2 className="text-base font-bold text-slate-900 mb-3">関連ガイド</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cost-index/" className="text-sky-700 hover:underline">→ 坪数×馬力×費用 早見インデックス</Link></li>
            <li><Link href="/guide/cost/" className="text-sky-700 hover:underline">→ 業務用エアコンの費用相場と内訳</Link></li>
            <li><Link href="/ranking/" className="text-sky-700 hover:underline">→ 業務用エアコン業者ランキング・比較</Link></li>
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
