import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const TITLE = "業務用エアコンの更新専用機種と既設配管の再利用｜リプレースFitマルチほか各社の対応";
const DESC =
  "業務用エアコンの入れ替え（更新）で既設の冷媒配管・配線を使えるかについて、三菱電機「リプレースFitマルチ」（更新専用）、三菱重工の更新専用機、ダイキン・日立の既設配管の再利用、パナソニックの更新機選びの案内を、各社公式ページ（2026年11月1日確認）をもとにまとめました。";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/renewal-model/" },
  title: TITLE,
  description: DESC,
};

const MHI_BIZ = "https://www.mhi-mth.co.jp/business/air-conditioner-for-business/";

const makers = [
  {
    maker: "三菱電機",
    makerHref: "/maker/mitsubishi-electric/",
    name: "リプレースFitマルチ（店舗・事務所用マルチエアコン）",
    label: "更新専用",
    items: [
      "室外ユニット一覧で「更新専用」と表示されている店舗・事務所用マルチエアコン（同じ一覧のFitマルチは「新設専用」）",
      "入替工事の際、既設の配管を洗浄レスで利用できる。パイプシャフト内や天井裏の配管撤去・敷設などが不要になるため、短工期・コスト削減に貢献すると案内",
      "分岐管を含む既設配管の種類や耐圧によっては、配管を再利用できない場合がある",
      "総配管長300m（P224・P280形は150m）、最遠配管長150m（同80m）",
      "横吹き形のコンパクトな室外ユニットで、屋上設置でも手搬入できる（クレーンの手配や道路使用許可が不要）",
    ],
  },
  {
    maker: "三菱重工",
    makerHref: "/maker/mitsubishi-heavy/",
    name: "更新専用冷暖フリーマルチR-LXR4／更新専用標準床置ダクトASVRPシリーズ",
    label: "更新専用",
    items: [
      "店舗オフィス用エアコンのシリーズページから、更新専用機として「更新専用冷暖フリーマルチR-LXR4」（ビル用マルチ）と「更新専用標準床置ダクトASVRPシリーズ」（設備用）へリンクされている",
      "R-LXR4：既設機が標準マルチ（冷・暖切替）でも冷暖フリーマルチ（冷・暖同時）でも、既設冷媒配管を流用して更新できる。室外ユニットは8馬力シングルから組合せ30馬力まで全12機種",
      "ASVRPシリーズ：既設の流用が可能であれば、冷媒配管・配線の新設が難しい現場で工期を短くし、配管材料費や廃材処分費などの工事コストを削減できると案内。8・10・16・20馬力",
      "店舗オフィス用のハイパーインバータ・エクシードハイパーのページでも、リニューアルや増設時に既存配管を活かしやすいと案内されている",
    ],
  },
  {
    maker: "ダイキン",
    makerHref: "/maker/daikin/",
    name: "スカイエア（配線・配管の再利用）",
    label: "既設配管の再利用",
    items: [
      "すべての配管が再利用可能（ダイキン純正品の場合。腐食などで老朽化した配管は新設が必要）",
      "既設エアコンがGHPの場合も既設配管を再利用できる（必ず配管洗浄を行う）",
      "圧縮機の故障時も、冷媒回路の耐久性を強化して既設配管を洗浄レスで再利用できる。ポンプダウンできない場合は、既設配管の長さにより更新拡張ユニット（別売品）が必要",
      "配線は2線式・3線式の連絡配線方式に対応。既存の3線式はそのまま使え、2線式は内外配線2線化キット（別売品）で対応",
      "特に便利な場合として、配管が埋め込まれているなど新規配管が難しい、室外機が屋上や壁面にある、複数台を同時に更新する、を挙げている",
    ],
  },
  {
    maker: "日立",
    makerHref: "/maker/hitachi/",
    name: "店舗・オフィス用エアコン（リニューアルへの対応）",
    label: "既設配管・配線の利用",
    items: [
      "既設配管・配線を利用した「簡単リニューアル」を案内。洗浄レスで既設配管を使う場合の施工手順や注意事項を公式に掲載",
      "配管洗浄した場合は、新設と同じ配管長まで対応できる",
      "2027年3月以前の製造品は、リニューアルキットが必要な場合がある",
      "既設配線は3方式（B方式・e方式〈e-LINE〉・C方式）で利用できる",
      "寒さ知らず、寒さ知らずマルチ-mini、フレックスマルチ-miniリニューアル型は、室外ユニットのスイッチ設定が必要",
    ],
  },
  {
    maker: "パナソニック",
    makerHref: "/maker/panasonic/",
    name: "空調機器買い替え提案システム（P-SPEC）",
    label: "更新機の選定ツール",
    items: [
      "オフィス・店舗用エアコンの各ページにある「更新機を選ぶ」から、空調機器買い替え提案システム（P-SPEC）に進める",
    ],
  },
];

const compareRows = [
  ["三菱電機", "リプレースFitマルチ", "更新専用（マルチ）", "洗浄レスで利用可（配管の種類・耐圧によっては不可）"],
  ["三菱重工", "R-LXR4・ASVRPシリーズ", "更新専用（ビル用マルチ・設備用）", "既設冷媒配管を流用して更新"],
  ["ダイキン", "スカイエア", "通常機種で対応", "純正品の配管はすべて再利用可（老朽化した配管は新設）"],
  ["日立", "店舗・オフィス用", "通常機種で対応", "洗浄レスで利用可（施工手順・注意事項あり）"],
  ["パナソニック", "—", "更新機の選定ツールあり", "—（確認できた範囲では記載なし）"],
];

const faqs = [
  {
    q: "「更新専用」の機種とは何ですか？",
    a: "既設のエアコンからの入れ替えを前提にした機種です。三菱電機は店舗・事務所用マルチエアコンの「リプレースFitマルチ」を「更新専用」、「Fitマルチ」を「新設専用」と表示しています。三菱重工も、ビル用マルチの「更新専用冷暖フリーマルチR-LXR4」や設備用の「更新専用標準床置ダクトASVRPシリーズ」を掲載しています。",
  },
  {
    q: "更新専用でない機種では、既設配管は使えないのですか？",
    a: "使える場合があります。ダイキンはスカイエアについて「すべての配管が再利用可能」（ダイキン純正品の場合）、日立は洗浄レスで既設配管を利用できると案内しています。ただし、腐食などで老朽化した配管は新設が必要です。",
  },
  {
    q: "既設配管を使えるかどうかは、どうやって判断しますか？",
    a: "メーカーの案内では、三菱電機が既設配管の種類や耐圧によって再利用できない場合があるとし、ダイキンは腐食などで老朽化した配管は新設が必要としています。現地調査で業者に確認を依頼し、見積書に「既設配管利用」か「配管新設」かを明記してもらってください。",
  },
  {
    q: "既設配管を使うとき、配管洗浄は必ず必要ですか？",
    a: "新しい機種の機能によります。国土交通省の公共建築改修工事標準仕様書は、既設配管内の油等の回収機能がないマルチパッケージ形空気調和機を新設する場合と、工事ごとの特記がある場合に、接続する既設配管の洗浄を行うとしています。公共建築の工事の基準のため、民間の建物では、選ぶ機種のメーカーの施工条件を業者にご確認ください。",
  },
];

const sources = [
  { label: "三菱電機 Mr.SLIM 室外ユニット（新設専用・更新専用の表示）", url: "https://www.mitsubishielectric.co.jp/ldm/slim/outdoorunit/" },
  { label: "三菱電機 リプレースFitマルチ（店舗・事務所用マルチエアコン）", url: "https://www.mitsubishielectric.co.jp/ldm/slim/outdoorunit/rpfit/" },
  { label: "三菱重工 ハイパーインバータ（高効率省エネタイプ）", url: `${MHI_BIZ}air-conditioner-for-office/hyper-inverter/` },
  { label: "三菱重工 更新専用冷暖フリーマルチR-LXR4", url: `${MHI_BIZ}multi-air-conditioner-for-building/cwfree-multi-r-lx4/` },
  { label: "三菱重工 更新専用標準床置ダクトASVRPシリーズ", url: `${MHI_BIZ}air-conditioner-for-factory/asvrp-series/` },
  { label: "ダイキン工業 ダイキンの施工（配線・配管の再利用）", url: "https://www.ac.daikin.co.jp/shopoffice/products/construction" },
  { label: "パナソニック XEPHY Premium（「更新機を選ぶ」の掲載ページ）", url: "https://panasonic.co.jp/hvac-cc/biz/products/pac/outdoor-xephy-premium/" },
  { label: "パナソニック 空調機器買い替え提案システム（P-SPEC）", url: "https://hvac.panasonic.com/replace/DispCate.do?volumeName=00001" },
];

const sources1217 = [
  { label: "国土交通省 公共建築改修工事標準仕様書（機械設備工事編）令和7年版（修補版） 第2編 2.4.6・2.9.7、第3編 1.2.1・2.1.13（PDF・2027年1月2日確認）", url: "https://www.mlit.go.jp/gobuild/content/001967517.pdf" },
  { label: "環境省「フロン排出抑制法」ポータルサイト 廃棄時回収", url: "https://www.env.go.jp/earth/furon/operator/haiki.html" },
  { label: "日立グローバルライフソリューションズ リニューアルへの対応", url: "https://www.hitachi-gls.co.jp/products/office/outunit/renewal.html" },
];

export default function RenewalModelPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "更新専用機種と既設配管の再利用" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          業務用エアコンの更新専用機種と既設配管の再利用｜各社の対応
        </h1>
        <UpdatedNote checked="2027-01-02" label="国土交通省の公式資料" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">
            <strong>既設の冷媒配管は、種類・耐圧・老朽化の状態が新しい機種の条件に合えば、業務用エアコンの入れ替え後も使えます。</strong>天井裏やパイプシャフト内の配管撤去・敷設が不要になり、工期と工事の手間を抑えられます。メーカーの対応は、三菱電機の「リプレースFitマルチ」や三菱重工の「更新専用冷暖フリーマルチR-LXR4」のように入れ替え専用の機種を用意している場合と、ダイキン・日立のように通常の機種で既設配管の再利用に対応している場合の2通りです。
          </p>
          <p className="font-bold text-gray-900 mt-4 mb-2">既設配管を使う入れ替えで、見積もり前に確かめること</p>
          <ul className="space-y-2 text-gray-800 leading-relaxed list-disc pl-5">
            <li>
              <strong>既設機の冷媒と新しい機種の機能</strong>：国土交通省の公共建築改修工事標準仕様書（令和7年版）は、既設配管を再利用するマルチパッケージ形空調機の機能として、運転時の冷媒圧力の調節と、必要に応じた既設配管内の油等の回収を挙げ、適用は工事ごとの特記によるとしています。
            </li>
            <li>
              <strong>配管洗浄と追加部品の有無</strong>：日立の店舗・オフィス用エアコンは、配管洗浄をした場合は新設と同じ配管長まで対応し、2027年3月以前の製造品はリニューアルキットが必要な場合があります。
            </li>
            <li>
              <strong>既設機のフロン類の回収</strong>：撤去する業務用エアコンのフロン類は、第一種フロン類充塡回収業者に回収を依頼し、回収依頼書の交付等を行います（環境省）。
            </li>
          </ul>
          <p className="text-sm text-gray-600 mt-3">メーカーの並びは掲載の都合によるもので、順位ではありません。</p>
        </div>

        <DataTable
          caption="各社の更新（入れ替え）への対応（公式ページの記載）"
          head={["メーカー", "機種・シリーズ", "対応の形", "既設配管"]}
          rows={compareRows}
          note="各社公式ページ（2026年11月1日確認）より。「—」は確認したページに記載がないもの。実際に使えるかは現場の配管の状態によります。"
        />

        <h2 className="text-xl font-bold text-gray-800 mb-4">メーカー別の内容</h2>
        <div className="space-y-4 mb-8">
          {makers.map((m) => (
            <section key={m.maker} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 text-lg">
                {m.maker} {m.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1">対応の形：{m.label}</p>
              <ul className="space-y-2 mt-3">
                {m.items.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed">
                    <span className="text-[#1E40AF] mt-0.5">•</span>
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm">
                <Link href={m.makerHref} className="text-[#1E40AF] underline">
                  {m.maker}のシリーズ一覧を見る
                </Link>
              </p>
            </section>
          ))}
        </div>

        <DataTable
          caption="既設配管を使うときの配管洗浄と試験（公共建築の改修工事の基準）"
          head={["項目", "国の標準仕様書の内容"]}
          rows={[
            ["配管洗浄を行う場合", "工事ごとの特記がある場合と、既設配管内の油等の回収機能がない機種を新設する場合"],
            ["既存の冷媒", "既設配管を再利用する場合、既存冷媒の種別は工事ごとの特記による"],
            ["冷媒配管の接合", "原則としてろう付け。配管内に不活性ガスを通しながら行うなど、酸化を防ぐ措置をとる"],
            ["新設した配管の試験", "既設配管と接続する前に行う"],
            ["既設配管を含む部分の試験", "試験の方法と圧力は工事ごとの特記による"],
            ["配管完了後の手順", "気密試験と真空脱気のあとに、冷媒を充塡する"],
          ]}
          note="国土交通省「公共建築改修工事標準仕様書（機械設備工事編）令和7年版（修補版）」第2編2.4.6・2.9.7、第3編1.2.1・2.1.13を要約。マルチパッケージ形空気調和機などを対象にした公共建築の工事の基準で、民間の工事に義務づけるものではありません。2027年1月2日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">見積もりの前に確認したいこと</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>既設機のメーカー・型番と冷媒の種類（室外機の銘板で確認できます）</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>配管が壁や天井に埋め込まれているか、室外機が屋上や壁面にあるか（ダイキンは、こうした現場で配管の再利用が特に便利としています）</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>見積書が「既設配管利用」か「配管新設」か、配管洗浄を行うかどうか</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>マルチエアコン（1台の室外機に複数の室内機）の場合は、更新専用機の対象かどうか</li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">
            入れ替えの時期の考え方は
            <Link href="/guide/timing/" className="text-[#1E40AF] underline">交換時期のガイド</Link>
            、費用の目安は
            <Link href="/guide/cost/" className="text-[#1E40AF] underline">費用相場ガイド</Link>
            、既設機の冷媒がR22の場合は
            <Link href="/guide/r22/" className="text-[#1E40AF] underline">R22冷媒の業務用エアコン</Link>
            、撤去時のフロン類の引渡しと点検の義務は
            <Link href="/guide/fron-law/" className="text-[#1E40AF] underline">フロン排出抑制法のガイド</Link>
            、高圧受電の建物で入れ替えるときの高調波の手続きは
            <Link href="/guide/harmonics/" className="text-[#1E40AF] underline">高調波対策とは</Link>
            にまとめています。
          </p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources1217} checked="2026-12-17" label="公的機関・メーカー公式ページ" />
        <Sources sources={sources} checked="2026-11-01" label="各メーカーの公式ページ" />
      </main>
      <SiteFooter />
    </>
  );
}
