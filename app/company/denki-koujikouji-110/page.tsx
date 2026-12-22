import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "電気工事110番・換気扇110番は悪質？口コミ・評判と料金・契約の仕組みを公式で確認",
  description:
    "「電気工事110番」と同じ運営会社（シェアリングテクノロジー）の「換気扇110番」の口コミ・評判と、悪質かどうかを判断するための事実を公式サイトで確認しました。換気扇110番の料金表（交換11,000円〜・掃除10,000円〜）、見積もり後のキャンセル、契約相手が加盟店になる規約の仕組みを解説します。",
  alternates: { canonical: "/company/denki-koujikouji-110" },
};

const UPDATED = "2026年12月23日";

const toc = [
  { id: "summary", label: "電気工事110番とは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "kankisen", label: "換気扇110番は悪質？運営会社・料金・契約の仕組み" },
  { id: "good", label: "良い口コミ・評判" },
  { id: "bad", label: "気になる口コミ・評判と注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている事業者・向いていない事業者" },
  { id: "price", label: "料金・利用の仕組み" },
  { id: "flow", label: "問い合わせから作業完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "summary-last", label: "まとめ" },
];

const goodReviews = [
  {
    body:
      "丁寧で時間通りだった",
    who: "スイッチ工事［神奈川県厚木市］2026年11月30日",
    source: "電気工事110番 公式サイト「最新の口コミ」（2026年12月12日確認）",
  },
  {
    body:
      "急な，照明機器破損に対し、電話のオペレーターの方も、作業の方も、迅速なご対応で助かりました。",
    who: "照明工事［千葉県松戸市］2026年11月30日",
    source: "電気工事110番 公式サイト「最新の口コミ」（2026年12月12日確認）",
  },
  {
    body:
      "連絡がきてから対応が早く　説明もわかりやすくて満足しています。 また　同じ方にお願いしたいと思っています。",
    who: "アンテナ工事［大阪府堺市中区］2026年11月30日",
    source: "電気工事110番 公式サイト「最新の口コミ」（2026年12月12日確認）",
  },
];

const faqs = [
  {
    q: "電気工事110番に悪い口コミはありますか？",
    a: "EPARKくらしのレスキューに、本文つきの低い評価が2件あります。担当者からの連絡が2週間後と案内されたという総合1の口コミ（2026年11月30日投稿）と、地方では深夜や早朝に対応する業者がいなかったという総合1.4の口コミ（2025年6月4日投稿）です。同じページの評価表示は4.75（お客さまの声8件）です（2026年12月23日確認）。急ぐ場合は、加盟店から連絡が来る日と訪問できる日を電話で確認してください。",
  },
  {
    q: "電気工事110番とはどんなサービスですか？",
    a: "電気工事110番は、漏電修理・コンセント工事・エアコン工事・換気扇工事などの電気まわりのトラブルに、全国・24時間365日の受付で対応するWebサービスです。受付後、加盟している地域の業者が現場に伺う仕組みです。",
  },
  {
    q: "業務用エアコンの工事にも対応していますか？",
    a: "電気工事と空調工事を扱うサービスのため、エアコンの設置・修理に関する相談に対応しています。ただし大型の業務用機種や特殊な設置環境は、現場や加盟店によって対応可否が分かれることがあるため、問い合わせ時に内容を具体的に伝えたうえで、対応可否をご確認ください。",
  },
  {
    q: "料金はどのくらいですか？",
    a: "公式サイトの料金表（税込の最低額）では、エアコン工事7,700円〜、換気扇・レンジフード工事8,800円〜、漏電修理・ブレーカー工事5,500円〜です。対応エリア・加盟店によっては記載の価格で対応できない場合があり、事前の確認のうえ調査費用がかかる場合もあるため、作業前に総額と作業範囲を必ずご確認ください。",
  },
  {
    q: "本当に24時間・全国どこでも対応してもらえますか？",
    a: "受付は24時間365日対応とされていますが、実際の訪問時間や対応可否は地域や時間帯、加盟店の状況によって変わります。地方や深夜帯はすぐに駆けつけられない場合もあるため、対応可能時間を事前にご確認ください。",
  },
  {
    q: "運営会社はどこですか？",
    a: "電気工事110番は、シェアリングテクノロジー株式会社が運営するWebサービスのひとつです。生活トラブル全般のマッチング・受付を手がけており、加盟店ネットワークを通じてサービスを提供しています。",
  },
  {
    q: "換気扇110番は悪質な業者ですか？",
    a: "換気扇110番（kankisen-c.jp）は、電気工事110番と同じシェアリングテクノロジー株式会社が運営する受付サービスで、実際の作業は加盟店が行います。料金は公式の料金表で交換11,000円〜（税込）、掃除はプロペラタイプ10,000円〜・レンジフードタイプ11,000円〜（税込）です。公式は現地調査後の見積もりを無料、見積もり後のキャンセルも可能としていますが、エリア・加盟店・現場状況によっては事前の確認のうえで調査・見積もりに費用がかかる場合があると注記しています。利用規約では契約はお客様と加盟店の間で結ばれるとされているため、作業前に総額・作業範囲・調査費の有無を書面で確認すると安心です（2026年10月19日に公式サイトで確認）。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "電気工事110番・換気扇110番は悪質？口コミ・評判と料金・契約の仕組みを公式で確認",
  datePublished: "2026-06-10",
  dateModified: "2026-12-23",
  author: { "@type": "Organization", name: "空調プロナビ編集部" },
  publisher: { "@type": "Organization", name: "空調プロナビ" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function Stars({ n }: { n: number }) {
  return (
    <span className="text-amber-500 tracking-tight" aria-hidden>
      {"★".repeat(n)}
      <span className="text-slate-300">{"★".repeat(5 - n)}</span>
    </span>
  );
}

// A8 電気工事110番（s00000015223037・2026-12-10 tomomi-2 1580449199093186651）。原稿のまま（href/src・1×1 計測 img を変えない）
const AFF_TEXT = "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+711LZU+39GM+64AT9E\" rel=\"nofollow\">電気工事に困ったら【電気工事110番】</a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIH3G+711LZU+39GM+64AT9E\" alt=\"\">";
const AFF_BANNER = "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+711LZU+39GM+64LQS1\" rel=\"nofollow\"> <img border=\"0\" width=\"350\" height=\"240\" alt=\"\" src=\"https://www22.a8.net/svt/bgt?aid=261202444425&wid=018&eno=01&mid=s00000015223037053000&mc=1\"></a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIH3G+711LZU+39GM+64LQS1\" alt=\"\">";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Breadcrumb
        items={[
          { label: "ランキング", href: "/ranking/" },
          { label: "電気工事110番の口コミ・評判" },
        ]}
      />

      <article className="bg-white">
        {/* Eyecatch / Header */}
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-teal-700 mb-3">
            生活トラブル対応サービスの口コミ・評判
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            電気工事110番・換気扇110番は悪質？
            <br className="hidden md:block" />
            口コミ・評判と料金・契約の仕組みを公式で確認
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>空調プロナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-23">最終更新：{UPDATED}</time>
          </div>
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col items-center sm:items-start gap-3">
            <p className="text-xs font-bold text-slate-500">【PR】本ページは電気工事110番の広告を含みます</p>
            <div dangerouslySetInnerHTML={{ __html: AFF_BANNER }} />
            <p className="text-sm">公式サイト：<span className="font-bold text-teal-700 underline" dangerouslySetInnerHTML={{ __html: AFF_TEXT }} /></p>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image
              src="/images/hero-a.png"
              alt="エアコンや電気のトラブルに駆けつける作業員のイメージ"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        </div>

        {/* Lead */}
        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            <strong className="font-semibold text-slate-900">電気工事110番の評判</strong>
            は、公式サイトの「最新の口コミ」で確認できます。2026年12月12日時点の5件（11月24日〜30日・神奈川県、千葉県、広島県、大阪府、佐賀県）はすべて★5で、対応の早さや説明のわかりやすさを評価しています。
            ただし、運営会社（シェアリングテクノロジー株式会社）が載せている声で、第三者の口コミサイトの評価ではありません。
            第三者の掲載では、EPARKくらしのレスキューの評価表示が4.75（お客さまの声8件）である一方、本文つきの口コミ2件は総合1と1.4で、担当者からの連絡の遅さと深夜・早朝の対応への不満でした（2026年12月23日確認）。
            作業するのは地域の加盟店です。料金は漏電修理5,500円〜、コンセント工事6,600円〜、エアコン工事7,700円〜（税込の最低額）で、加盟店やエリアによっては調査・見積もりに費用がかかる場合があります。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※本記事の口コミは、電気工事110番の公式サイトに掲載されているものを原文のまま引用しています（運営会社が選んで掲載している口コミで、掲載基準は公開されていません）。電気工事110番は受付窓口となるサービスで、実際の作業は加盟店が行います。料金・条件は公式サイトと見積もりでご確認ください（2026年12月12日確認）。
          </p>
        </div>


        {/* 換気扇110番の即答 */}
        <div className="max-w-3xl mx-auto px-5 pt-8">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
            <p className="font-bold text-amber-800 mb-2">換気扇110番は悪質？　口コミと、公式サイト・利用規約で確認できること</p>
            <ul className="text-[0.95rem] leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>運営は電気工事110番と同じシェアリングテクノロジー株式会社。受付は運営会社、作業は地域の加盟店です</li>
              <li>口コミ：換気扇110番の公式サイト「最新の口コミ」に掲載されている5件（2026年9月28日〜10月21日・東京都、神奈川県、岐阜県、兵庫県）は、すべて★5です。作業の手際や対応の早さを評価する内容が中心で、1件（横浜市鶴見区）には「領収書の扱いや支払い方法についての認識があっておらず、現金か振込かを当日にやりとりしてしまった」との記載もあります。運営会社が選んで掲載している口コミで、掲載基準は公開されていません</li>
              <li>料金は交換11,000円〜、掃除はプロペラタイプ10,000円〜・レンジフードタイプ11,000円〜（いずれも税込の最低額）</li>
              <li>公式は「現地調査の後、無料で見積もり」「見積もり後のキャンセル可」「見積もり確定後の追加料金なし」としつつ、エリア・加盟店・現場状況により内容が異なる場合があると注記しています</li>
              <li>利用規約第8条では、契約はお客様と加盟店の間で結ばれ、サービスの内容・質や苦情・解約は加盟店との間で扱うとされています</li>
              <li>公式の「ご利用の流れ」には、対応加盟店によっては作業前に料金の支払いを求める場合があると記載されています。支払いの方法と時期は、見積もりの段階でご確認ください</li>
            </ul>
            <p className="mt-3 text-[0.95rem] leading-7 text-slate-700">
              契約の相手は加盟店のため、悪質かどうかは来訪した加盟店の見積もりと説明で判断することになります。作業前に総額・作業範囲・調査費の有無を書面で受け取り、納得できない場合は依頼しないことが確実です。詳しくは<a href="#kankisen" className="text-teal-700 underline underline-offset-4">換気扇110番の料金と契約の仕組み</a>をご覧ください（2026年11月14日に<a href="https://www.kankisen-c.jp/" target="_blank" rel="nofollow noopener" className="underline underline-offset-2">公式サイト</a>・<a href="https://www.kankisen-c.jp/price/" target="_blank" rel="nofollow noopener" className="underline underline-offset-2">料金のご案内</a>・<a href="https://www.kankisen-c.jp/terms/" target="_blank" rel="nofollow noopener" className="underline underline-offset-2">利用規約</a>で確認）。
            </p>
          </div>
        </div>
        {/* 結論即答 */}
        <div className="max-w-3xl mx-auto px-5 pt-8">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6">
            <p className="font-bold text-teal-800 mb-2">電気工事110番の評判の要点</p>
            <p className="text-[0.95rem] leading-7 text-slate-700">
              電気工事110番は<strong className="font-semibold">24時間受付の電気・空調トラブル対応窓口</strong>（運営：シェアリングテクノロジー株式会社・実作業は加盟店）です。公式サイトには対応の早さや説明のわかりやすさを評価する口コミが掲載されています。一方で、EPARKには連絡の遅さや深夜・早朝の対応に関する低い評価の口コミもあります。公式の注記と利用規約では<strong className="font-semibold">料金・日時は加盟店やエリアで変わること、契約の相手は加盟店であること</strong>が示されています。作業範囲と料金の内訳は、着手前にご確認ください。詳しくは<a href="#good" className="text-teal-700 underline underline-offset-4">良い口コミ</a>、<a href="#price" className="text-teal-700 underline underline-offset-4">料金の仕組み</a>、<a href="#bad" className="text-teal-700 underline underline-offset-4">気になる口コミ</a>をご覧ください。
            </p>
          </div>
        </div>

        {/* TOC */}
        <nav aria-label="目次" className="max-w-3xl mx-auto px-5 mt-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <p className="text-sm font-bold text-slate-700 mb-3 tracking-wide">目次</p>
            <ol className="space-y-2 text-[0.95rem] text-slate-700">
              {toc.map((t, i) => (
                <li key={t.id} className="flex gap-3">
                  <span className="text-teal-600 font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${t.id}`} className="hover:text-teal-700 hover:underline underline-offset-4">
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          {/* Summary */}
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              電気工事110番とは
            </h2>
            <p className="leading-8 text-slate-700">
              電気工事110番は、漏電修理・分電盤工事・コンセント工事・インターホン工事・
              <strong className="font-semibold">エアコン工事</strong>
              ・換気扇工事など、電気まわりのトラブルに全国・24時間365日の受付で対応するWebサービスです。運営は、シェアリングテクノロジー株式会社です。生活トラブル全般のマッチング・受付を手がけており、加盟店ネットワークを通じてサービスを提供しています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              急なトラブルに対応できる受付体制と、電気工事と空調をあわせて相談できる点が特徴です。
            </p>
          </section>

          {/* Company table */}
          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              運営会社・基本情報
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "電気工事110番"],
                    ["サービス種別", "電気・空調トラブルの受付／加盟店マッチング"],
                    ["運営会社", "シェアリングテクノロジー株式会社"],
                    ["受付", "24時間365日（全国）"],
                    ["対応エリア", "全国（加盟店ネットワークによる）"],
                    ["対応内容", "漏電・コンセント・インターホン・エアコン・換気扇 ほか"],
                    ["見積もり", "原則無料（エリア・加盟店・現場状況により、事前確認のうえ調査費用がかかる場合あり）"],
                    ["保険", "請負賠償保険に加入（公式の記載）"],
                    ["特徴", "緊急・夜間対応／加盟店が施工を担当"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">
                        {k}
                      </th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              出典：電気工事110番公式サイト（運営会社情報）。受付体制・対応エリア等は変更される場合があります。
            </p>
          </section>

          {/* 換気扇110番 */}
          <section id="kankisen" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              換気扇110番は悪質？運営会社・料金・契約の仕組み
            </h2>
            <p className="leading-8 text-slate-700">
              「換気扇110番」（kankisen-c.jp）は、換気扇の掃除・交換・修理を扱う受付サービスで、電気工事110番と同じ
              <strong className="font-semibold">シェアリングテクノロジー株式会社</strong>
              が運営しています。生活110番の公式サイトでも、関連サービスの一覧に換気扇110番が掲載されています。電気工事110番と同じく、受付は運営会社、実際の作業は地域の加盟店が担当する仕組みです。
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["換気扇の交換", "11,000円〜（税込）"],
                    ["換気扇の修理", "別途相談"],
                    ["掃除（プロペラタイプ）", "10,000円〜（税込）"],
                    ["掃除（レンジフードタイプ）", "11,000円〜（税込）"],
                    ["見積もり", "現地調査の後、無料で見積もり（エリア・加盟店・現場状況により、事前に確認のうえ調査・見積もりに費用がかかる場合あり）"],
                    ["キャンセル", "見積もり後のキャンセルが可能（公式）"],
                    ["追加料金", "見積もり確定後の追加料金は発生しない（公式）"],
                    ["支払い", "各種クレジットカード可（一部の加盟店・エリアを除く）"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">
                        {k}
                      </th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              出典：
              <a href="https://www.kankisen-c.jp/price/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">換気扇110番 料金のご案内</a>
              ・
              <a href="https://www.kankisen-c.jp/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">換気扇110番 公式サイト</a>
              ・
              <a href="https://www.kankisen-c.jp/terms/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">利用規約</a>
              （2026年10月19日確認）。料金は「〜」表記の最低額で、作業内容・機種・現場状況により変わります。
            </p>
            <h3 className="mt-8 font-bold text-slate-900">「悪質かどうか」を判断するために知っておきたい規約の内容</h3>
            <p className="mt-3 leading-8 text-slate-700">
              換気扇110番の利用規約（第8条）では、運営会社は受付・加盟店の紹介を行う立場で、
              <strong className="font-semibold">工事の契約はお客様と加盟店の間で結ばれる</strong>
              とされています。運営会社は取引の当事者にならないため、加盟店が提供するサービスの内容・質については保証できないこと、質問・要望・苦情や契約の解除は加盟店に直接連絡することも定められています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              このため、「悪質かどうか」は運営会社よりも、実際に来た加盟店の見積もりと説明で判断することになります。依頼する前に、次の3点を確認しておくとトラブルを避けやすくなります。
            </p>
            <ul className="mt-4 space-y-2 text-slate-700 text-[0.95rem] leading-7 list-disc pl-6">
              <li>現地調査・見積もりに費用がかかるかどうか（公式は原則無料としつつ、費用がかかる場合があると注記しています）</li>
              <li>見積もりの総額と作業範囲（本体代・部品代・処分費を含むか）を、作業前に書面で受け取る</li>
              <li>断る場合・契約を解除する場合の連絡先が加盟店であること（規約第8条）</li>
            </ul>
            <p className="mt-4 leading-8 text-slate-700">
              請求額や契約の内容に納得できない場合は、消費者ホットライン「188」（最寄りの消費生活相談窓口につながります）に相談できます。業務用の厨房・店舗の換気設備は、ダクトや排気量の設計が絡むため、空調・設備の専門業者からも相見積もりを取って比べることをおすすめします。
            </p>
          </section>

          {/* Good reviews */}
          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              良い口コミ・評判
            </h2>
            <p className="leading-8 text-slate-700 mb-6">
              電気工事110番の公式サイトには、利用者の口コミが日付・地域とともに掲載されています。2026年12月12日に確認した最新5件はすべて★5で、
              <strong className="font-semibold">連絡や対応の早さ、説明のわかりやすさ、原因を最後まで調べてくれた点</strong>
              を評価する内容でした。そのうち3件を原文のまま引用します。
            </p>
            <div className="grid gap-4">
              {goodReviews.map((r, i) => (
                <figure key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
                  <Stars n={5} />
                  <blockquote className="mt-3 text-slate-800 leading-7">「{r.body}」</blockquote>
                  <figcaption className="mt-3 text-sm text-slate-500">
                    {r.who}
                    <span className="block text-xs text-slate-400 mt-0.5">出典：{r.source}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              ※運営会社が自社サイトに掲載している口コミで、第三者の口コミサイトの評価ではありません。第三者の掲載先で確認できた低い評価は、次の「気になる口コミ・評判と注意点」にまとめています。評価は依頼内容や対応した加盟店によって異なります。
            </p>
          </section>

          {/* Mid image */}
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image
              src="/images/hero-b.png"
              alt="エアコンの設置・修理を行う作業のイメージ"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          {/* Bad reviews */}
          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              気になる口コミ・評判と注意点
            </h2>
            <p className="leading-8 text-slate-700">
              第三者の掲載先で確認できた気になる声は、
              <strong className="font-semibold">担当者からの連絡が遅い、深夜・早朝に来る業者がいない、表示より金額が高くなった</strong>
              の3点です。件数が少ないため全体の傾向とはいえませんが、依頼の電話で確かめておきたい内容です。
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[34rem] text-[0.95rem]">
                <thead>
                  <tr className="bg-slate-50 text-left text-slate-600">
                    <th className="px-4 py-3 font-semibold">掲載先・時期</th>
                    <th className="px-4 py-3 font-semibold">評価</th>
                    <th className="px-4 py-3 font-semibold">内容の要約</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["EPARKくらしのレスキュー（2026年11月30日投稿）", "総合1", "受付はしてもらえたが、担当者からの連絡は2週間後になると案内され、症状の相談や見積もりに進めなかった"],
                    ["EPARKくらしのレスキュー（2025年6月4日投稿）", "総合1.4", "地方では、深夜や早朝に対応する業者がいなかった"],
                    ["個人のブログ（2020年7月の記事）", "点数なし", "スイッチの修理で、6,500円の表示を見て電話すると14,300円（工事代8,000円・出張費5,000円と消費税）と案内され、支払いは現金のみだった。修理の仕上がりと担当者の対応には満足している"],
                  ].map(([src, score, body]) => (
                    <tr key={src} className="border-t border-slate-100 align-top text-slate-700">
                      <td className="px-4 py-3">{src}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{score}</td>
                      <td className="px-4 py-3 leading-7">{body}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-6 text-slate-400">
              出典：
              <a href="https://rescue.epark.jp/detail/1007" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">EPARKくらしのレスキュー 電気工事110番</a>
              ・
              <a href="https://shien-salon.sugawara-kokusai.net/2020/07/18/denkikouji110-review/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">個人ブログの利用記録（2020年7月18日）</a>
              （いずれも2026年12月23日確認・当サイトで要約）。EPARKの評価表示は4.75（お客さまの声8件）で、本文を読める口コミは上の2件です。ブログの金額は2020年当時のものです。
            </p>
            <h3 className="mt-8 font-bold text-slate-900">依頼の電話と見積もりで確かめること</h3>
            <ul className="mt-3 space-y-2 text-slate-700 text-[0.95rem] leading-7 list-disc pl-6">
              <li>担当の加盟店から連絡が来る日と、訪問できる日。急ぐ場合は、当日や夜間に来られる加盟店があるか</li>
              <li>工事代のほかに、出張費・点検代・部品代がかかるか。税込の総額はいくらか</li>
              <li>クレジットカードが使えるか、現金のみか</li>
              <li>金額と作業範囲を、作業の前に書面で受け取れるか</li>
            </ul>
            <h3 className="mt-8 font-bold text-slate-900">公式の注記・利用規約にある注意点</h3>
            <p className="mt-3 leading-8 text-slate-700 mb-6">
              公式サイトの注記と、同じ運営会社のサービス（換気扇110番）の利用規約に書かれている内容です。実際の作業は地域の加盟店が担当するため、
              <strong className="font-semibold">料金・日時・支払い方法は加盟店やエリアによって変わる</strong>
              ことが前提になっています。
            </p>
            <ul className="space-y-3 text-slate-700 text-[0.95rem] leading-7 list-disc pl-6">
              <li>料金表の金額は「〜」の最低額で、対応エリア・加盟店によっては記載の価格や条件で対応できない場合がある</li>
              <li>現地調査・見積もりは原則無料だが、対応エリア・加盟店・現場状況により、事前に確認したうえで調査費用がかかる場合がある</li>
              <li>加盟店のスケジュールにより、希望の日時に対応できない場合がある</li>
              <li>加盟店によっては、作業前に料金の支払いを求められる場合がある。クレジットカードも一部の加盟店・エリアでは使えない</li>
              <li>契約はお客様と加盟店の間で結ばれ、運営会社は取引の当事者にならない（換気扇110番の利用規約 第8条。苦情や契約の解除は加盟店に直接連絡）</li>
            </ul>
            <p className="mt-4 text-xs text-slate-400">
              出典：
              <a href="https://www.sharing-tech.co.jp/denki/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">電気工事110番 公式サイト</a>
              ・
              <a href="https://www.kankisen-c.jp/terms/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">換気扇110番 利用規約</a>
              （2026年10月19日確認）。
            </p>
          </section>

          {/* Merit / Demerit */}
          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              メリット・デメリット
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-teal-100 bg-teal-50/60 p-6">
                <h3 className="font-bold text-teal-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>24時間365日受付で、急なトラブルに相談しやすい</li>
                  <li>電気工事と空調をあわせて相談できる</li>
                  <li>相談・見積もりは原則無料で、クレジットカード払いにも対応している（一部の加盟店・エリアを除く）</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>実際の作業は加盟店が担当し、対応に地域差・店舗差が出ることがある</li>
                  <li>料金表は最低額で、加盟店・エリアによっては記載の価格で対応できない場合がある</li>
                  <li>計画的な工事や大型の業務用工事は、専門業者のほうが適している場合がある</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Fit */}
          <section id="fit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              向いている事業者・向いていない事業者
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いている事業者</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>急なエアコン・電気トラブルを早期に解決したい店舗・事業者</li>
                  <li>営業時間外や夜間の対応を相談したい事業者</li>
                  <li>電気工事もまとめて1か所に相談したい事業者</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない事業者</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>複数台・大型の業務用機を計画的に入れ替えたい事業者</li>
                  <li>長期保証や省エネ提案など専門的な設計を重視する事業者</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Price */}
          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              料金・利用の仕組み
            </h2>
            <p className="leading-8 text-slate-700">
              公式サイトの料金表（いずれも税込の最低額）は、
              <strong className="font-semibold">エアコン工事7,700円〜</strong>
              、換気扇・レンジフード工事8,800円〜、漏電修理・ブレーカー工事5,500円〜、コンセント工事6,600円〜です。相談・見積もりは原則無料ですが、エリア・加盟店・現場状況によっては事前に確認のうえ調査費用がかかる場合があります。実際の作業は受付後に手配される加盟店が担当し、正式な金額は現地で提示される見積もりで決まります。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              利用の際は、作業に着手する前に「総額（出張費・部品代込み）」と「作業範囲」を明確にしておくことが重要です。急ぎでない計画的な工事であれば、複数業者から相見積もりを取り、料金・保証・対応を比較することをおすすめします。
            </p>
            <p className="mt-3 text-xs text-slate-400">
              出典：電気工事110番 公式サイトの料金表（2026年12月12日確認）。料金は作業内容・地域・時間帯・加盟店によって異なります。正式な金額は見積もりでご確認ください。
            </p>
          </section>

          {/* Flow */}
          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              問い合わせから作業完了までの流れ
            </h2>
            <ol className="space-y-4">
              {[
                ["問い合わせ・相談", "電話またはWebフォームから、トラブル内容や設置・修理の希望を伝えます。24時間受付です。"],
                ["加盟店の手配・訪問", "内容に応じて地域の加盟店が手配され、担当者が現場に伺います。"],
                ["現地確認・見積もり", "状況を確認し、正式な見積もりが提示されます。見積もりは原則無料ですが、事前の確認のうえ調査費用がかかる場合があります。"],
                ["作業の実施", "見積もり内容を確認したうえで作業を実施します。エアコン・電気工事をあわせて対応できます。"],
                ["完了確認・支払い", "動作を確認し、正式な見積もりで提示された代金を支払って完了です。加盟店によっては作業前の支払いを求められる場合があります。"],
              ].map(([t, d], i) => (
                <li key={i} className="flex gap-4">
                  <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full bg-teal-600 text-white font-bold text-sm">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{t}</p>
                    <p className="text-slate-600 text-[0.95rem] leading-7">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          <section id="faq" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              よくある質問
            </h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f, i) => (
                <details key={i} className="group py-4">
                  <summary className="flex cursor-pointer items-start gap-3 font-semibold text-slate-800 list-none">
                    <span className="text-teal-600">Q.</span>
                    <span>{f.q}</span>
                  </summary>
                  <p className="mt-3 pl-7 text-slate-600 leading-7 text-[0.95rem]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Conclusion */}
          <section id="summary-last" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              まとめ
            </h2>
            <p className="leading-8 text-slate-700">
              電気工事110番は、シェアリングテクノロジー株式会社が運営する電気・空調トラブルの受付サービスで、24時間365日の受付体制と、全国の加盟店ネットワークが強みです。公式サイトには対応の早さや説明のわかりやすさを評価する口コミが掲載されている一方、EPARKには連絡の遅さや深夜・早朝の対応への低い評価もあります。実際の作業と契約の相手は加盟店のため、料金・日時・支払い方法が加盟店やエリアで変わる点にご留意ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              急なトラブルへの対応に適している一方、計画的な工事や大型の業務用エアコン工事では、専門業者を含めて複数社から相見積もりを取り、料金・保証・対応を比較して選ぶことが、失敗を防ぐうえで有効です。
            </p>

            <div className="mt-8 rounded-2xl bg-gradient-to-br from-teal-700 to-teal-900 p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">急なエアコン・電気トラブルでお困りの方へ</p>
              <p className="text-teal-100 text-sm mb-5">
                無料の見積もりで、作業内容と総額の目安をご確認ください。
              </p>
              <a
                href="https://www.sharing-tech.co.jp/denki/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-white px-7 py-3 font-bold text-teal-800 hover:bg-teal-50 transition-colors"
              >
                電気工事110番 公式サイトを見る
              </a>
            </div>
          </section>

          {/* Related */}
          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/ranking", label: "業務用エアコン業者ランキング" },
                { href: "/ranking/cheap", label: "費用を抑えて選ぶ業務用エアコン" },
                { href: "/guide/cost", label: "業務用エアコンの費用相場" },
                { href: "/cost-index/", label: "坪数×馬力×費用 早見インデックス" },
                { href: "/guide/timing/", label: "発注タイミングと2026年の補助金カレンダー" },
                { href: "/guide/type", label: "業務用エアコンの種類と選び方" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-teal-300 hover:bg-slate-50 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
