import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/timing/" },
  title: "業務用エアコンの入れ替え・設置はいつ発注すべき？工事が混む時期と2026年の補助金カレンダー【2026年10月】",
  description:
    "業務用エアコンの入れ替えを計画する時期を、JISの算出条件にある冷房・暖房の期間と、2026年（令和8年度）に業務用空調で利用できる補助金の公募状況からご説明します。補助金の受付期間と終了日は、実施機関の公式情報にもとづき掲載しています。",
};

// 冷房・暖房の期間は日立「APF2015とは」（JIS B 8616 の算出条件・東京）による。2026年12月22日確認。
const seasonRows = [
  { period: "4月上旬〜5月上旬", use: "店舗は冷房・暖房とも期間外（4月4日〜5月6日）。事務所は4月19日から冷房期間", plan: "冷房を使い始める前に試運転と更新の要否を確かめる時期です。令和8年度の自治体の補助は4月〜6月に受付を始めた例があります（岩手県4月16日、福井県5月29日、奈良県6月25日）。" },
  { period: "5月上旬〜10月中旬", use: "冷房期間（店舗5月7日〜10月17日・事務所4月19日〜11月11日）", plan: "工事中は冷房が止まるため、営業日や使用時間を避けた日程の調整が必要です。" },
  { period: "10月中旬〜11月中旬", use: "店舗は冷房・暖房とも期間外（10月18日〜11月16日）。事務所は11月12日〜12月2日が期間外", plan: "冷暖房を止めて工事をしやすい時期です。補助を使う場合は、年度内の受付が続いているかを先に確認します。" },
  { period: "11月中旬〜4月上旬", use: "暖房期間（店舗11月17日〜4月3日・事務所12月3日〜3月15日）", plan: "冷房専用で使っている機器の更新や、次の年度の補助に向けた現地調査・見積もりに充てられる時期です。" },
];

// 2026年（令和8年度）業務用空調に使える補助金。すべて実施機関の公式情報で確認（基準日2026年10月17日。各自治体の行は2026年11月3日、東京都・札幌市は2026年12月22日に再確認）。
// 補助率・締切・予算残は各公募要領で最終確認が必要な箇所を「要公式確認」として残す。
const subsidies: { name: string; org: string; target: string; rate: string; status: string; source: string; links?: { label: string; url: string }[] }[] = [
  {
    name: "省エネ・非化石転換補助金（設備単位型／工場・事業場型）",
    org: "経済産業省／SII（環境共創イニシアチブ）",
    target: "業務用の高効率空調（電気式パッケージ・GHP・チリングユニット等）が主な対象です",
    rate: "設備単位型は1/3以内・上限1億円、GX設備単位型はメーカー強化枠が1/3以内・トップ性能枠の更新が1/2以内で、いずれも上限3億円（設備単位型の4次公募の公募要領による）",
    status: "設備単位型と工場・事業場型のどちらも、2026年の5次公募（2026年11月6日〜12月25日17時）は終了しました。5次公募の交付決定は2027年2月下旬の予定です。空調更新で中心となる制度のため、次の公募の有無と日程は公式サイトでご確認ください（2026年12月29日に公式サイトで確認）",
    source: "SIIウェブサイト",
    links: [
      { label: "SII「省エネ・非化石転換補助金（設備単位型）公募情報（5次公募）」", url: "https://sii.or.jp/setsubi07r/overview5.html" },
      { label: "SII「省エネ・非化石転換補助金（工場・事業場型）公募情報（5次公募）」", url: "https://sii.or.jp/koujou07r/overview5.html" },
      { label: "SII「省エネ・非化石転換補助金（設備単位型）4次公募 公募要領」", url: "https://sii.or.jp/setsubi07r/uploads/r7h_st_01_kouboyouryou_4.pdf" },
    ],
  },
  {
    name: "脱炭素ビルリノベ2026事業",
    org: "環境省／SII",
    target: "既存建築物の外皮高断熱化とあわせた高効率空調等の導入が対象です",
    rate: "補助率は公募要領にてご確認ください",
    status: "2026年の公募は12月24日で期限を迎え、終了しました。公募期間は6月4日〜12月24日で、当初の期限の11月30日から延長されたものです（2026年12月25日に環境省の報道発表で確認）",
    source: "環境省 報道発表資料",
    links: [
      { label: "環境省「【公募期間延長】令和８年度予算「業務用建築物の脱炭素改修加速化事業」の公募開始について」", url: "https://www.env.go.jp/press/press_05813.html" },
    ],
  },
  {
    name: "ゼロエミッション化に向けた省エネ設備導入・運用改善支援事業",
    org: "東京都／クール・ネット東京",
    target: "高効率空調が対象として明記されています",
    rate: "最大3/4・上限4,500万円（他 2/3・上限2,500万／1,000万円）",
    status: "令和8年度は年6回の受付です。第5回（11月9日〜11月20日）は受付を終了し、次の第6回は2027年1月18日〜1月29日です（各回で予算を超過した場合は抽選）（2026年12月22日に公式サイトで確認）",
    source: "tokyo-co2down.jp/subsidy/zeroemi-shoene/",
  },
  {
    name: "各自治体の省エネ設備導入補助（神奈川県・埼玉県・大阪府・札幌市 ほか）",
    org: "各都道府県・市",
    target: "中小事業者による高効率空調等の導入が対象です",
    rate: "1/3〜3/4・上限500万円（神奈川県・埼玉県・大阪府・札幌市の公式サイトで確認できた範囲。埼玉県のスマートCO2排出削減設備導入事業の高効率省エネルギー設備への更新は1/3以内・上限300万円、神奈川県は県の認定・認証を受けた事業者は上限600万円）",
    status: "補助率は神奈川県が3分の1、埼玉県が1/3以内または1/2、大阪府が2分の1以内、札幌市が4分の3です。令和8年度の受付は、大阪府が6月30日、神奈川県が8月6日、埼玉県が11月18日（スマートCO2排出削減設備導入事業）と11月30日（緊急対策枠）に終了し、札幌市も募集を終了しています（埼玉県は2026年12月1日、札幌市は2026年12月22日、ほかは2026年11月3日に各公式サイトで確認）",
    source: "各自治体公式サイト",
    links: [
      { label: "神奈川県「中小企業省エネルギー設備導入費等補助金」", url: "https://www.pref.kanagawa.jp/docs/ap4/cnt/f7226/shouenesetubihojokin.html" },
      { label: "埼玉県「令和8年度 スマートCO2排出削減設備導入事業」", url: "https://www.pref.saitama.lg.jp/a0502/hojokin/r8co2hojo.html" },
      { label: "埼玉県「CO₂排出削減設備導入補助金【緊急対策枠】」", url: "https://www.pref.saitama.lg.jp/a0502/hojokin/r7co2hojo-kinkyutaisaku.html" },
      { label: "大阪府「令和8年度中小事業者高効率空調機導入支援事業補助金」", url: "https://www.pref.osaka.lg.jp/o120020/eneseisaku/sec/r08hojokin-pac.html" },
      { label: "札幌市「製造業省エネルギー設備導入補助金」", url: "https://www.city.sapporo.jp/s389/187427.html" },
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
    a: "現地調査→見積もり→発注→工事の順に進みます。日数は機種の納期・工事の内容・業者の日程で変わるため、見積もりの際に機器の納期と工事日の候補を確認してください。補助金を使う場合は、交付決定を受けてから契約・発注する制度が多いため、その審査期間も加えて計画します。",
  },
  {
    q: "補助金を使う場合、いつ準備を始めればよいですか？",
    a: "年度の受付が始まる前に、現地調査と見積もりを済ませておくと申請に間に合いやすくなります。令和8年度は、岩手県が4月16日、福井県が5月29日、奈良県が6月25日に受付を始め、栃木県や大分県は予定の期限より前に募集を終了しました。",
  },
  {
    q: "補助金はいつ申請できますか？",
    a: "国の省エネ・非化石転換補助金（SII）の設備単位型は、2026年は3月30日に1次公募が始まり、5次公募が12月25日に終了しました。公募開始の時期を確認しておくことが重要です。自治体・東京都の制度は年度内に随時公募され、予算に達すると早期終了します。いずれも申請には工事前の交付決定が必要な場合が多いため、発注前に最新の公募要領を確認してください。",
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
        <p className="text-xs text-slate-500 mb-6">補助金の公募状況の確認日：東京都・札幌市は2026年12月22日、脱炭素ビルリノベ2026事業の公募期間は2026年12月25日、省エネ・非化石転換補助金は2026年12月29日 ／ 最終更新日：2026年12月29日 ／ 空調プロナビ編集部</p>

        {/* 結論即答 */}
        <div className="bg-sky-50 border border-sky-100 rounded-xl p-5 mb-8">
          <p className="font-bold text-sky-800 mb-1">発注時期の要点</p>
          <p className="text-sm text-slate-700 leading-relaxed">
            業務用エアコンの入れ替えは、<strong>冷房と暖房のどちらも使わない時期（店舗では4月上旬〜5月上旬と10月中旬〜11月中旬）</strong>に工事日を置くと、冷暖房を止める影響を抑えられます。
            補助金を使う場合は、<strong>受付開始の前に現地調査と見積もりを済ませる</strong>ことをおすすめします。令和8年度は、栃木県が12月25日の期限を待たずに12月9日のお知らせで、大分県も12月28日の期限より前に、募集の終了を公表しました。
          </p>
        </div>

        {/* 月別カレンダー */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-3 border-l-4 border-sky-500 pl-3">冷房・暖房の期間と、入れ替えを計画する時期</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            業務用エアコンの省エネ性能（APF2015）の算出では、東京の店舗と事務所をモデルに冷房・暖房の期間が決められています。この期間を目安にすると、工事で冷暖房を止めやすい時期が分かります。実際の使用期間は、地域や業種で異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 rounded-lg min-w-[560px]">
              <thead>
                <tr className="bg-slate-50 text-left">
                  <th className="px-3 py-2.5 border-b border-slate-200 font-bold whitespace-nowrap">時期</th>
                  <th className="px-3 py-2.5 border-b border-slate-200 font-bold">冷房・暖房の期間（東京）</th>
                  <th className="px-3 py-2.5 border-b border-slate-200 font-bold">入れ替えの計画</th>
                </tr>
              </thead>
              <tbody>
                {seasonRows.map((m) => (
                  <tr key={m.period} className="border-b border-slate-100 last:border-0">
                    <td className="px-3 py-2.5 font-bold text-slate-800 whitespace-nowrap">{m.period}</td>
                    <td className="px-3 py-2.5 text-slate-700 leading-relaxed">{m.use}</td>
                    <td className="px-3 py-2.5 text-slate-600 leading-relaxed">{m.plan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-3 leading-relaxed">
            出典：
            <a href="https://www.hitachi-gls.co.jp/products/office/knowledge/apf.html" target="_blank" rel="nofollow noopener" className="underline">日立グローバルライフソリューションズ「APF2015とは」</a>
            （冷房・暖房の期間）、各県の公式ページ（補助の受付期間）。2026年12月22日確認。工事の混み具合は業者・地域・年によって異なるため、見積もりの際に工事日の候補をご確認ください。
          </p>
        </section>

        {/* リードタイム */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-3 border-l-4 border-sky-500 pl-3">発注から設置までのリードタイム</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            一般的な流れは <strong>①現地調査 → ②見積もり → ③発注 → ④工事</strong> です。日数は機種の納期・工事の内容・業者の日程で変わるため、見積もりの際に機器の納期と工事日の候補を確認してください。補助金を利用する場合は、<strong>工事前に交付決定が必要な制度が多い</strong>ため、その期間も見込んでください。費用の目安は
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
            業務用空調の更新に利用できる主な補助金を、<strong>実施機関の公式情報で確認</strong>のうえ掲載しています。確認日は各制度の「状況」に記載しています。補助率・締切・予算残は各公募要領で変わるため、<strong>申請前に必ず公式の最新情報をご確認ください</strong>。補助金は予算に達すると早期終了します。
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
            都道府県・市の制度の要件と受付状況（東京都〜北海道は2026年11月3日、茨城県〜福岡県は11月4日、岩手県〜鹿児島県は11月5日、島根県〜佐賀県は11月6日、長野県〜石川県は11月7日、栃木県以降は11月8日確認。東京都・北海道・福井県・岩手県・兵庫県・栃木県・奈良県・大分県の受付状況は12月22日に再確認）：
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
