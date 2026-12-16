import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "厚生労働省・国土交通省・e-Gov法令検索の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/kitchen-heat/" },
  title: "厨房の暑さ対策｜調理場で暑くなる場所と換気・スポットクーラー・空調の見直し方",
  description: "厨房の暑さ対策を、排気フードとグリスフィルターの清掃、スポットクーラーの風向き、熱源からの離隔、休憩の順に整理しました。厚生労働省のガイドラインの暑さ指数（WBGT）の基準値と、病院の調理場での測定結果も掲載しています。",
};

const faqs = [
  {
    "q": "厨房にスポットクーラーを置くだけで涼しくなりますか？",
    "a": "吹き出す風が人に当たる範囲では有効ですが、本体から出る排熱を室内に戻すと、部屋全体の熱は減りません。排熱を屋外へ出せるか、風が作業する人に届くか、こんろの炎や排気フードの気流を乱さないかを確認します。"
  },
  {
    "q": "ファン付きの作業服は厨房でも使えますか？",
    "a": "厚生労働省の研究報告は、調理場では衛生面から作業服に制限がある場合が多いとしたうえで、洗濯ができて袖口に絞りの付いた製品の導入が期待されるとしています。衛生管理の責任者に確認してから導入をご検討ください。"
  },
  {
    "q": "休憩はどのくらい取ればよいですか？",
    "a": "ガイドラインの目安では、暑さに慣れた人の場合、WBGTが基準値を1℃程度超えたら1時間当たり15分以上、2℃程度で30分以上、3℃程度で45分以上です。それ以上の超過では作業の中止が望ましいとされています。"
  },
  {
    "q": "冬でも厨房の暑さ対策は必要ですか？",
    "a": "加熱機器が動いている場所は、季節にかかわらず温度が上がります。同じ研究報告では、冬場でも加熱調理を行う厨房内で30℃近くまで気温が上昇することを確認したとしています。排気とフィルターの清掃は年間を通じて行います。"
  }
];

const sources = [
  {
    "label": "厚生労働省「職場における熱中症防止のためのガイドライン」（PDF）",
    "url": "https://www.mhlw.go.jp/content/001676299.pdf"
  },
  {
    "label": "厚生労働省 労災疾病臨床研究事業費補助金「屋内作業に適した職場における熱中症予防方法等に関する研究」（PDF）",
    "url": "https://www.mhlw.go.jp/content/001105088.pdf"
  },
  {
    "label": "厚生労働省「大量調理施設衛生管理マニュアル」（PDF）",
    "url": "https://www.mhlw.go.jp/file/06-Seisakujouhou-11130500-Shokuhinanzenbu/0000168026.pdf"
  },
  {
    "label": "e-Gov法令検索「建築基準法施行令」（第20条の3）",
    "url": "https://laws.e-gov.go.jp/law/325CO0000000338"
  },
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  }
];

export default function KitchenHeatPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "厨房の暑さ対策" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">厨房の暑さ対策｜換気・冷房・作業の見直し方</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">厨房の暑さ対策は、熱と蒸気を排気フードで外へ出すこと、冷気を作業する人に届けること、熱源から離れる時間をつくることの3つが中心です。厚生労働省のガイドラインは、調理場の例として、グリスフィルターの清掃で排気の機能を確保し、温度の上昇を抑えることを挙げています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">まず、コンロの前や洗浄室など、暑い場所の暑さ指数（WBGT）を測ります。厨房の暑さは外の天気よりも、熱源の稼働や作業の集中に左右されるためです。WBGT28度以上又は気温31度以上の場所で長く作業する場合は、事業者に報告体制の整備などが義務付けられています。</p>
        </div>

        <DataTable
          caption="厨房の暑さの原因と対策の順番"
          head={["順番", "確認すること", "対策の例"]}
          rows={[
            ["1. 排気", "グリスフィルターの目詰まり、排気フードの位置、給気の不足", "フィルターの清掃、フードの点検、給気口の確保"],
            ["2. 冷気の向き", "スポットクーラーの風が人に届いているか、換気扇が近すぎないか", "吹出口の向きと位置の変更、温風側の排熱の処理"],
            ["3. 熱源", "使っていない加熱機器の運転、配膳車や保管庫の置き場所", "待機中の停止、作業場所からの移動、遮へい"],
            ["4. 空調機", "室内機のフィルター、能力、設置の形", "清掃と点検、厨房用の機種への更新の検討"],
            ["5. 作業", "連続して作業する時間、休憩場所、服装", "交代と休憩、冷房のある休憩場所、水分と塩分"],
          ]}
          note="厚生労働省「職場における熱中症防止のためのガイドライン」と、同省の研究費補助金による調理場の調査結果をもとに当サイトが整理しました。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">病院の調理場の測定で分かった暑い場所</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">厚生労働省の労災疾病臨床研究事業で、産業医科大学の研究者らが、1食約450人分を作る医療機関の調理場を2021年の夏に測定しています。全体空調を22℃に設定して24時間動かしていた施設でも、消毒保管庫の付近ではWBGTが30℃を超える時間帯がありました。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>コンロ付近は、調理が集中する午前3時頃と11時から13時頃に上昇</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>配膳車と盛り付けコンベアの付近は、食事を配る6時、11時、17時頃に上昇。配膳車の表面は42℃程度</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>回転釜の表面は50℃程度、配管の表面は60℃程度</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>スポットクーラーの風が、作業する人の頭の高さまで届いていない場所がある</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>スポットクーラーと換気扇が近い場所で、気流の滞留が見られる</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">報告書は対策として、気流の確保、熱源からの隔離、作業服の見直しの3つを挙げています。床の溝へ排水するウェット方式は蒸気が上がりやすいため、ドライ方式への転換も改善策の一つとしています。空調の設定温度を下げる前に、風の当たり方と熱源の位置を確かめる意味があります。</p>
        </section>
        <DataTable
          caption="暑さ指数（WBGT）の基準値"
          head={["作業の強さ", "作業の例", "暑さに慣れた人", "慣れていない人"]}
          rows={[
            ["低い（区分1）", "軽い手作業、立位での軽い作業、時速2.5km以下の歩行", "30℃", "29℃"],
            ["中程度（区分2）", "継続的な手と腕の作業、中くらいの重さの物を断続的に持つ作業、時速2.5〜5.5kmの歩行", "28℃", "26℃"],
            ["高い（区分3）", "重量物の運搬、強度の腕と胴体の作業", "26℃", "23℃"],
          ]}
          note="厚生労働省「職場における熱中症防止のためのガイドライン」表1-1から抜粋した値です。区分4と安静時は省略しました。不透湿性の長いエプロンをつなぎ服の上に着る場合などは、測定値に着衣補正値を加えて比べます。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">報告体制の整備が義務になる条件</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ガイドラインによると、労働安全衛生規則第612条の2により、WBGTが28度以上又は気温が31度以上の場所で、継続して1時間以上又は1日4時間を超えて行うことが見込まれる作業では、自覚症状がある人や疑いのある人を見つけた場合の報告体制を整え、関係者に知らせる必要があります。作業からの離脱、身体の冷却、受診などの手順と緊急連絡先も、あらかじめ作業場ごとに定めます。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">調理場の湿度と温度については、大量調理施設衛生管理マニュアルに、湿度80%以下、温度25℃以下に保つことが望ましいという記載があります。同じ献立を1回300食以上、又は1日750食以上提供する施設に適用されるマニュアルで、食品衛生の面からの目安です。小規模な飲食店に一律に義務付ける値ではありませんが、空調の能力を相談するときの参考になります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">換気と排気フードの確認</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">こんろなどの火を使用する室には、建築基準法施行令第20条の3に換気設備の基準があります。排気口は、原則として天井又は天井から80cm以内の高さに設け、排気フードを設ける場合は不燃材料で造ります。冷房の効きを優先して換気扇を止めると、燃焼に必要な空気が不足するおそれがあるため、加熱調理中は換気を続けてください。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の標準仕様書は、公共建築の厨房で使うグリスフィルターについて、排気フード内での油脂分等の除去率を75%以上とし、容易に取り外して清掃できる構造を求めています。フィルターが油で詰まると、排気の量が減り、熱と蒸気が室内に残ります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">業者に相談するときに伝えること</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>暑い場所と時間帯（温度・湿度・WBGTの記録があれば添える）</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>加熱機器の種類と台数、ガスか電気か、同時に使う台数</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>排気フードの寸法と、換気扇の型式</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>粉や油煙、水蒸気が多い作業の有無</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>室内機の形と設置した年、フィルターの清掃の頻度</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">客席と厨房で空調の系統が同じ場合は、別にできるかも相談の対象です。上の項目は当サイトが整理しました。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">油煙に対応した室内機は<Link href="/guide/type/kitchen/" className="text-[#1E40AF] underline">厨房用の業務用エアコン</Link>、客席を含む機種の選び方は<Link href="/industry/restaurant/" className="text-[#1E40AF] underline">飲食店向け業務用エアコンの選び方</Link>、フィルターの手入れは<Link href="/guide/filter-cleaning/" className="text-[#1E40AF] underline">業務用エアコンのフィルター掃除</Link>、換気の方式は<Link href="/guide/mechanical-ventilation/" className="text-[#1E40AF] underline">機械換気とは</Link>をご覧ください。屋根から入る熱への対策は<Link href="/guide/factory-heat-shield/" className="text-[#1E40AF] underline">工場の遮熱対策</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
