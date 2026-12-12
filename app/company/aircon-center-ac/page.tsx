import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンセンターACの評判・口コミは？保証年数・リース料・運営会社を公式で確認",
  description:
    "業務用エアコン専門店「エアコンセンターAC」（運営：株式会社ミタデン）の評判・口コミを、良い声と低評価の共通点の両方からまとめました。工事3年・本体1年の保証、有償の10年延長保証、リース料の目安（33万円の契約で7年なら月5,280円）を公式サイトで確認しています。",
  alternates: { canonical: "/company/aircon-center-ac" },
};

const UPDATED = "2026年12月12日";

const toc = [
  { id: "summary", label: "エアコンセンターACとは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "良い口コミ・評判" },
  { id: "bad", label: "注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている事業者・向いていない事業者" },
  { id: "price", label: "リース料の目安と保証の範囲" },
  { id: "flow", label: "問い合わせから設置までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "summary-last", label: "まとめ" },
];

const GMEN_SOURCE =
  "コピー機Gメン「エアコンセンターAC 業務用エアコンの評判はどう？安いだけじゃない理由を解説」（2026-10-21確認）";
const GMEN_URL = "https://www.copyki-gmen.com/aircon/airconcenter-ac";

const goodReviews: { body: string; who: string; rating: string; source: string; url?: string }[] = [
  {
    body:
      "こちらの疑問にも丁寧にわかりやすい説明をしてくれたスタッフの対応が特によく好感が持てました。",
    who: "埼玉県 40代 男性",
    rating: "やや満足",
    source: GMEN_SOURCE,
    url: GMEN_URL,
  },
  {
    body:
      "見積に際しての現場確認など対応もよかった。補助金の説明も丁寧。保証内容もしっかりしていた。",
    who: "利用者（地域・年代の記載なし）",
    rating: "普通",
    source: GMEN_SOURCE,
    url: GMEN_URL,
  },
  {
    body:
      "事前に工事の見積もりに来て頂き丁寧な対応をしていただきました。値段も地元工務店の見積もり３割程度で済み満足しております。",
    who: "利用者（地域・年代の記載なし）",
    rating: "とても満足",
    source: GMEN_SOURCE,
    url: GMEN_URL,
  },
];

const faqs = [
  {
    q: "エアコンセンターACは業務用エアコンの設置に対応していますか？",
    a: "はい。エアコンセンターACは業務用エアコンの販売と設置工事を専門に手がけるサービスです。本体と工事をまとめて依頼できるほか、初期費用0円のリース契約にも対応しています。",
  },
  {
    q: "対応エリアはどこまでですか？",
    a: "全国に対応しています。首都圏は直営の工事部門が施工を担当し、地方は近隣の提携工事店が施工を担当する体制です。地域によって施工担当が異なるため、対応スピードに差が出る場合があります。",
  },
  {
    q: "口コミでの評価はどのくらいですか？",
    a: "比較サイト「コピー機Gメン」の記事（2026-10-21確認）では、Googleマップの口コミ評価を★4.7（305件）と紹介しています（当サイトでGoogleマップの数値を直接確認したものではなく、件数・評価は変動します）。同記事に掲載された口コミでは、説明の分かりやすさや、現場確認・補助金の説明・保証内容を評価する声が見られます。",
  },
  {
    q: "料金やリースの目安は？",
    a: "本体価格に工事費を含めて一括で購入する方法のほか、初期費用0円で導入できるリース契約が用意されています。機種・馬力・台数・設置場所で費用が変わるため、正確な金額は無料の現地調査・見積もりでご確認ください。",
  },
  {
    q: "エアコンセンターACの保証は何年ですか？",
    a: "公式サイトによると、工事はエアコンセンターACが施工した箇所について3年間、エアコン本体は1年間のメーカー保証です。有償の延長保証に加入すると、本体の保証はメーカー保証を含めて10年になります（一部対象外の商品あり。2026-12-12確認）。",
  },
  {
    q: "運営会社はどこですか？",
    a: "「エアコンセンターAC」は株式会社ミタデンが運営する業務用エアコンの専門店です。公式サイトでは「全国対応520拠点」「年間施工数15,000件」「お客様満足度98％」と公称しています（https://www.e-aircon.jp/ 2026-10-21確認）。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "エアコンセンターACの評判・口コミは？保証年数・リース料・運営会社を公式で確認",
  datePublished: "2026-06-10",
  dateModified: "2026-12-12",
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

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Breadcrumb
        items={[
          { label: "ランキング", href: "/ranking/" },
          { label: "エアコンセンターACの口コミ・評判" },
        ]}
      />

      <article className="bg-white">
        {/* Eyecatch / Header */}
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-teal-700 mb-3">
            業務用エアコン業者の口コミ・評判
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンセンターACの評判・口コミは？
            <br className="hidden md:block" />
            保証年数・リース料・運営会社を公式で確認
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>空調プロナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-12">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image
              src="/images/hero-a.png"
              alt="店舗やオフィスに設置される業務用エアコンのイメージ"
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
            <strong className="font-semibold text-slate-900">エアコンセンターACの評判</strong>
            は、比較サイト「コピー機Gメン」の記事でGoogleマップ★4.7（305件）と紹介されています。
            同じ記事は、★1〜2の口コミが7件ほどあり、「連絡が遅い／来ない」「追加費用が想定より高かった」などが共通点だったとも書いています。
            保証は、公式サイトによると
            <strong className="font-semibold text-slate-900">工事が3年間、エアコン本体が1年間（メーカー保証）</strong>
            で、本体は有償で最大10年まで延長できます。
            出典：
            <a href={GMEN_URL} target="_blank" rel="nofollow noopener" className="text-teal-700 underline underline-offset-2">コピー機Gメンの記事</a>
            ・
            <a href="https://www.e-aircon.jp/abouts/afterservice/" target="_blank" rel="nofollow noopener" className="text-teal-700 underline underline-offset-2">公式「アフターサービス」</a>
            （2026年12月12日確認）
          </p>
          <p className="mt-4 text-[1.05rem] leading-8 text-slate-700">
            <strong className="font-semibold text-slate-900">エアコンセンターAC</strong>
            は、1967年創業の株式会社ミタデン（東京本店：東京都目黒区）の空調事業部が運営する業務用エアコンの販売・工事サービスです。
            公式サイトの会社概要には、
            <strong className="font-semibold text-slate-900">国土交通大臣許可（特・般）10448号（管・電気・消防施設）</strong>
            と、ISO9001（JQA-QMA12941）・ISO14001（JQA-EM5506）の認証取得、1級管工事施工管理技士5名・1級電気工事施工管理技士6名などの資格者が記載されています。
            利用者の口コミでは、説明の分かりやすさや、現場確認・補助金の説明・保証内容を評価する声が見られます（下記「良い口コミ・評判」）。
            出典：
            <a href="https://www.e-aircon.jp/abouts/about_ac.html" target="_blank" rel="nofollow noopener" className="text-teal-700 underline underline-offset-2">エアコンセンターAC「エアコンセンターACとは（会社概要）」</a>
            （2026年12月12日確認）
          </p>
          <p className="mt-4 text-[1.05rem] leading-8 text-slate-700">
            本記事では、業務用エアコンの専門店として知られる
            <strong className="font-semibold text-slate-900">エアコンセンターAC</strong>
            （運営：株式会社ミタデン）について、比較サイトに掲載されている利用者の口コミ、本体＋工事一括やリースの仕組み、対応エリア、メリット・デメリットを、評価されている点と注意点の両面から中立的にまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※本記事の口コミは、掲載サイトで公開されている内容を、出典ページを明記したうえで原文のまま引用したものです。料金や対応内容は時期・地域・契約条件により変わるため、最新の情報は公式サイトや無料見積もりでご確認ください（出典確認日：2026年10月21日）。
          </p>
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
              エアコンセンターACとは
            </h2>
            <p className="leading-8 text-slate-700">
              エアコンセンターACは、飲食店・オフィス・クリニック・店舗・工場など、事業者向けの
              <strong className="font-semibold">業務用エアコン</strong>
              の販売と設置工事を専門に手がけるサービスです。運営は株式会社ミタデンです。本体と工事をまとめて依頼できる一括対応に加え、初期費用0円で導入できるリース契約にも対応しているのが特徴で、年間施工数15,000件・満足度98%を公称しています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              施工体制は、首都圏は直営の工事部門が担当し、地方は近隣の提携工事店が担当する全国対応型です。公式サイトでは補助金・リースの案内や延長保証などのアフターサービスも紹介されており、比較サイトに掲載された口コミでも現場確認・補助金の説明・保証内容を評価する声が見られます。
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
                    ["サービス名", "エアコンセンターAC（業務用エアコン専門店）"],
                    ["運営会社", "株式会社ミタデン"],
                    ["公式サイト", "https://www.e-aircon.jp/"],
                    ["事業内容", "業務用エアコンの販売・設置工事（本体＋工事一括／リース初期費用0円）"],
                    ["対応エリア", "全国（首都圏は直営工事部門、地方は近隣の提携工事店が施工）"],
                    ["施工実績", "全国対応520拠点／年間施工数15,000件／お客様満足度98％（公称）"],
                    ["特徴", "補助金対応・現地調査・施工後保証に対応"],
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
              <a href="https://www.e-aircon.jp/" target="_blank" rel="nofollow noopener" className="underline">エアコンセンターAC公式サイト</a>
              （2026-10-21確認）。実績・満足度は公式の公称値です。内容は変更される場合があります。
            </p>
          </section>

          {/* Good reviews */}
          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              良い口コミ・評判
            </h2>
            <p className="leading-8 text-slate-700 mb-6">
              比較サイト「コピー機Gメン」の記事では、エアコンセンターACのGoogleマップの評価を
              <strong className="font-semibold">★4.7（305件）</strong>
              と紹介しています（同記事の記載。当サイトでの直接確認ではなく、件数・評価は変動します）。同記事に掲載された口コミでは、価格の安さに加え、説明の分かりやすさや、現場確認・補助金の説明・保証内容を評価する声が見られました。以下は同ページの口コミを原文のまま引用したものです（満足度の表記も同ページのものです）。
            </p>
            <p className="leading-8 text-slate-700 mb-6">
              公式サイトにも「お客様のお声」があり、2026年12月12日時点の掲載数は11,180件です（
              <a href="https://www.e-aircon.jp/review/" target="_blank" rel="nofollow noopener" className="underline">公式「全国のお客様のお声」</a>
              ）。取引後のアンケートを運営会社が掲載しているもので、都道府県別・商品別に読めます。
            </p>
            <div className="grid gap-4">
              {goodReviews.map((r, i) => (
                <figure key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
                  <span className="text-xs font-semibold text-teal-700">評価：{r.rating}</span>
                  <blockquote className="mt-3 text-slate-800 leading-7">「{r.body}」</blockquote>
                  <figcaption className="mt-3 text-sm text-slate-500">
                    {r.who}
                    <span className="block text-xs text-slate-400 mt-0.5">
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="nofollow noopener" className="underline">出典：{r.source}</a>
                      ) : (
                        <>出典：{r.source}</>
                      )}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              ※口コミは出典ページに掲載されている内容の引用です（2026-10-21確認）。Googleマップの★4.7（305件）は出典記事に記載された数値で、件数・評価は変動します。参考としてご覧ください。
            </p>
          </section>

          {/* Mid image */}
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image
              src="/images/hero-b.png"
              alt="天井に設置された業務用エアコンと整ったオフィス空間"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          {/* Bad reviews */}
          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              注意点
            </h2>
            <p className="leading-8 text-slate-700 mb-6">
              全体的な評価は高いものの、施工体制の特徴として、
              <strong className="font-semibold">地方では近隣の提携工事店が施工を担当する</strong>
              点に留意が必要です。首都圏の直営工事と比べて、地域や時期によって対応のスピードや進め方に差が出る可能性があります。見積もりの段階で、施工担当やスケジュール、保証範囲を確認しておくことをおすすめします。
            </p>
            <ul className="space-y-3 text-slate-700 text-[0.95rem] leading-7">
              <li className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                地方の案件は近隣の提携工事店が施工を担当するため、地域によって対応に差が出る場合があります。
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                比較サイト「コピー機Gメン」の記事では、Googleマップの★1〜2の口コミの共通点として「連絡が遅い／来ない」「担当者が変わって話がズレた」「施工後の軽微な不具合対応が遅い」「追加費用が想定より高かった」などを挙げています（
                <a href={GMEN_URL} target="_blank" rel="nofollow noopener" className="underline">出典</a>
                、2026-10-21確認）。
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                繁忙期は現地調査や工事日程の調整に時間がかかることがあります。早めに相談することをおすすめします。
              </li>
            </ul>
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
                  <li>比較サイトの記事でGoogleマップ★4.7（305件）と紹介されている</li>
                  <li>本体＋工事の一括対応に加え、初期費用0円のリースにも対応</li>
                  <li>補助金・現地調査・延長保証などを含めて相談できる</li>
                  <li>年間施工数15,000件（公称）の実績があり、業種を問わず相談できる</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>地方は近隣の提携工事店が施工するため、対応に地域差が出ることがある</li>
                  <li>繁忙期は現地調査や工事日程に時間がかかる場合がある</li>
                  <li>機種・台数・契約条件で料金が変わるため、相見積もりでの比較が前提</li>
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
                  <li>初期費用を抑えてリースで導入したい店舗・オフィス</li>
                  <li>補助金の活用も含めて相談しながら進めたい事業者</li>
                  <li>口コミ評価や実績を重視して業者を選びたい事業者</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない事業者</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>繁忙期に即日・最短での工事完了を求める急ぎの案件</li>
                  <li>地元の決まった工事店に直接依頼したい場合</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Price */}
          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              リース料の目安と保証の範囲
            </h2>
            <p className="leading-8 text-slate-700">
              業務用エアコンは、機種の馬力（能力）・台数・設置場所・既存機の撤去有無などで費用が大きく変わります。エアコンセンターACでは、本体と工事をまとめて購入する方法と、
              <strong className="font-semibold">初期費用0円で導入できるリース契約</strong>
              の両方が選べます。導入時のまとまった出費を抑えたい場合は、リースが選択肢になります。
            </p>
            <h3 className="mt-8 font-bold text-slate-900">リース料の目安（通常リース・税込・1か月あたり）</h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    {["契約価格", "4年", "5年", "6年", "7年"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["33万円", "8,140円", "6,710円", "5,940円", "5,280円"],
                    ["55万円", "13,530円", "11,220円", "9,790円", "8,800円"],
                    ["110万円", "26,950円", "22,330円", "19,470円", "17,600円"],
                    ["220万円", "53,900円", "44,660円", "38,940円", "35,200円"],
                  ].map((r) => (
                    <tr key={r[0]} className="border-t border-slate-100 text-slate-700">
                      {r.map((c, i) => (
                        <td key={i} className="px-4 py-3 whitespace-nowrap">{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              公式の「2026年9月現在」の目安です。リースは契約価格33万円以上が対象で、期間は4〜7年です。修理保証付きのリースもあり、33万円の契約なら月5,610円（7年）〜8,690円（4年）です。公式は、リースは一般に途中解約ができないと案内しています。
            </p>
            <p className="mt-3 text-xs text-slate-400">
              出典：
              <a href="https://www.e-aircon.jp/abouts/ac-pay/" target="_blank" rel="nofollow noopener" className="underline">公式「お支払・配送」</a>
              ・
              <a href="https://www.e-aircon.jp/abouts/ac-pay/lease.html" target="_blank" rel="nofollow noopener" className="underline">公式「業務用エアコンリースのご案内」</a>
              （2026-12-12確認）。機種により金額と期間は異なります。
            </p>
            <h3 className="mt-8 font-bold text-slate-900">保証の範囲</h3>
            <ul className="mt-3 space-y-2 text-slate-700 text-[0.95rem] leading-7 list-disc pl-6">
              <li>工事：エアコンセンターACが施工した箇所は3年間。工事保証書が発行されます。4年目以降は基本的に有料です</li>
              <li>本体：1年間のメーカー保証。有償の延長保証に入ると、メーカー保証を含めて10年になります（一部対象外の商品あり）</li>
              <li>延長保証の対象外：室内機と室外機をつなぐ配管、ドレン排水管、配線など工事に関するもの</li>
              <li>本体だけを購入して取付工事を自分で手配した場合、施工の不具合は保証されません</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">
              出典：
              <a href="https://www.e-aircon.jp/abouts/afterservice/" target="_blank" rel="nofollow noopener" className="underline">公式「アフターサービス」</a>
              ・
              <a href="https://www.e-aircon.jp/abouts/afterservice/extended-warranty.html" target="_blank" rel="nofollow noopener" className="underline">公式「延長保証制度のご案内」</a>
              （2026-12-12確認）
            </p>
            <p className="mt-8 leading-8 text-slate-700">
              正確な金額は、無料の現地調査と見積もりでご確認ください。複数業者から相見積もりを取り、本体価格・工事費・保証年数・アフター対応を同じ条件で比較することをおすすめします。補助金を利用できる場合もあるため、対応の可否を相談時にご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">
              ※料金・リース条件は機種・台数・設置環境により異なります。最新の条件は公式の見積もりでご確認ください。
            </p>
          </section>

          {/* Flow */}
          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-teal-600 pl-4 mb-5">
              問い合わせから設置までの流れ
            </h2>
            <ol className="space-y-4">
              {[
                ["問い合わせ・相談", "電話またはWebフォームから相談し、設置場所や希望機種、台数などを伝えます。"],
                ["現地調査・見積もり", "担当者が設置環境を確認し、機種と費用を提案します。補助金の活用可否もあわせて確認できます。"],
                ["プラン・契約方法の決定", "一括購入かリースか、機種・保証内容を比較して決定します。"],
                ["工事日程の調整・設置工事", "首都圏は直営工事部門、地方は近隣の提携工事店が訪問し、設置工事を行います。"],
                ["引き渡し・アフター対応", "動作確認のうえ引き渡します。引き渡し後は施工後保証にもとづいてアフター対応を行います。"],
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
              エアコンセンターACは、株式会社ミタデンが運営する業務用エアコンの専門店で、年間施工数15,000件（公称）の実績が強みです。比較サイトの記事ではGoogleマップの評価が★4.7（305件）と紹介されており、掲載口コミでは説明の分かりやすさや現場確認・補助金の説明・保証内容が評価されています。本体＋工事の一括対応に加え、初期費用0円のリースにも対応しています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              一方で、地方は近隣の提携工事店が施工を担当するため、地域によって対応に差が出る可能性があります。業務用エアコンの導入は費用が大きいため、1社で決めず、複数業者から相見積もりを取り、料金・保証・対応エリアを比較して選ぶことが、失敗を防ぐうえで有効です。
            </p>

            <div className="mt-8 rounded-2xl bg-gradient-to-br from-teal-700 to-teal-900 p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">業務用エアコンの入れ替えを検討中の方へ</p>
              <p className="text-teal-100 text-sm mb-5">
                無料の現地調査・見積もりで、機種と費用の目安をご確認ください。
              </p>
              <a
                href="https://www.e-aircon.jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-white px-7 py-3 font-bold text-teal-800 hover:bg-teal-50 transition-colors"
              >
                エアコンセンターAC公式サイトを見る
              </a>
            </div>
          </section>

          {/* Related */}
          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/ranking", label: "業務用エアコン業者ランキング" },
                { href: "/ranking/lease", label: "リースで選ぶ業務用エアコン" },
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
