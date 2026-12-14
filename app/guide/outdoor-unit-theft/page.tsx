import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-14";
const SRC_LABEL = "警察庁・埼玉県警察・愛知県警察・京都府警察・神奈川県の公式ページ・資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/outdoor-unit-theft/" },
  title: "エアコン室外機の盗難対策｜警察が勧める対策と金属盗対策法（2026年6月全面施行）",
  description: "エアコンの室外機は、銅などの金属を目的とした盗難の対象になっています。警察が勧める対策（特殊な工具が必要なボルトでの固定・防犯カメラ・ステッカーなど）、2026年6月に全面施行された金属盗対策法で室外機のくずがどう扱われるか、盗まれたときの対応を、警察庁と県警の資料（2026年12月14日確認）で整理しました。",
};

const faqs = [
  {
    q: "なぜエアコンの室外機が盗まれるのですか？",
    a: "室外機には銅が使われており、金属として売ることができるためです。警察庁の通達は、室外ユニットのくずは銅の重量が半分に満たなくても、価格では半分以上を銅が占めるのが通常だとしています。埼玉県警察の大宮西警察署は、金属の価格が高騰しているなかで県内で金属製品の盗難が多発しているとして、狙われるものの例に室外機を挙げています。",
  },
  {
    q: "室外機の盗難を防ぐには、何をすればよいですか？",
    a: "埼玉県警察の大宮西警察署は、周囲から見えない場所にしまう、特殊な工具が必要なネジやボルトで固定する、外す必要がないねじはねじ山を潰す、防犯カメラやセンサーライトを設置する、「防犯カメラ作動中」などのステッカーを掲示する、の5つを挙げています。自治会館の室外機には、自治会名を記載して転売を防ぐよう呼びかけています。",
  },
  {
    q: "金属盗対策法で、室外機の盗難は減りますか？",
    a: "同法は、銅などの金属くずを買い取る業者に届出・本人確認・取引記録の保存・疑わしいときの警察官への申告を義務づけ、盗んだ金属を売りにくくするものです。警察庁の通達では、室外ユニットのくずは通常この対象（特定金属くず）に当たるとされています。効果の数値は、確認した資料には示されていません。",
  },
  {
    q: "室外機が盗まれたら、どうすればよいですか？",
    a: "警察に被害を届け出ます。神奈川県が発表した県立恩賜箱根公園の事例では、施設を管理する土木センターが警察署に被害届を出し、類似施設の点検とパトロールの強化を再発防止策としています。エアコンを使えるようにするには、室外機の設置と配管の工事が必要です。",
  },
];

const sources = [
  {
    label: "警察庁「盗難特定金属製物品の処分の防止等に関する法律等の解釈運用基準について（通達）」令和8年5月14日（PDF）",
    url: "https://www.npa.go.jp/laws/notification/seian/seiki/20260514kinzokutoutaisakukaishaku.pdf",
  },
  {
    label: "埼玉県大宮西警察署「防犯速報 第6号」令和7年9月1日（PDF）",
    url: "https://www.police.pref.saitama.lg.jp/documents/34204/bouhansokuhou_6gou.pdf",
  },
  {
    label: "愛知県警察「金属盗への対策」",
    url: "https://www.pref.aichi.jp/police/anzen/higaiboushi/kinzokutou.html",
  },
  {
    label: "京都府警察「盗難特定金属製物品の処分の防止等に関する法律」の公布について",
    url: "https://www.pref.kyoto.jp/fukei/anzen/sonota/kinzoku.html",
  },
  {
    label: "神奈川県「県立恩賜箱根公園におけるエアコン室外機の盗難について」（記者発表資料）",
    url: "https://www.pref.kanagawa.jp/docs/b4w/prs/r6970922.html",
  },
];

export default function OutdoorUnitTheftPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "エアコン室外機の盗難対策" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">エアコン室外機の盗難対策｜警察が勧める対策と金属盗対策法</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">エアコンの室外機は、銅などの金属を目的とした盗難の対象になっています。埼玉県警察の大宮西警察署は、狙われるものの例に室外機を挙げ、特殊な工具が必要なネジやボルトでの固定、防犯カメラやセンサーライトの設置などを勧めています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">全国の金属盗の認知件数は令和6年に令和2年の約4倍、被害額は約140億円で窃盗全体の約2割です（京都府警察）。これを受けて制定された金属盗対策法は2026年（令和8年）6月1日に全面施行され、警察庁は室外ユニットのくずが通常、同法の対象の「特定金属くず」に当たるとしています。</p>
        </div>

        <DataTable
          caption="警察が勧める室外機などの盗難対策"
          head={["対策", "内容", "出典"]}
          rows={[
            ["見えない場所にしまう", "周囲から見えない場所にしまう（脚立など屋外に置いた金属製品も対象）", "埼玉県大宮西警察署"],
            ["外しにくくする", "特殊な工具を必要とするネジやボルトで固定する。外す必要がないねじは、ねじ山を潰す", "埼玉県大宮西警察署"],
            ["見張る", "防犯カメラやセンサーライトを設置する", "埼玉県大宮西警察署"],
            ["知らせる", "「防犯カメラ作動中」などのステッカーを掲示する", "埼玉県大宮西警察署"],
            ["転売を防ぐ", "自治会館の室外機に自治会名を記載する", "埼玉県大宮西警察署"],
            ["地域で防ぐ", "お互いに声をかけあい、泥棒が嫌がるまちをつくる", "埼玉県大宮西警察署"],
            ["資材を管理する（建設現場）", "倉庫や資材置き場の施錠、資材を放置しない、機械警備や定期的な見回り、資材の固定・連結", "愛知県警察"],
          ]}
          note="埼玉県大宮西警察署「防犯速報 第6号」（令和7年9月1日）と愛知県警察「金属盗への対策」の記載を、当サイトが対策の種類ごとに整理しました。同署の資料は、室外機のほか蛇口・水道メーター・アルミ製門扉・給湯器・グレーチング・車止めのポールなどが被害に遭っているとしています。2026年12月14日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">店舗・事業所で確認しておくこと</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">業務用エアコンの室外機は、屋上・建物の裏・駐車場の脇など、人目の少ない場所に置かれることがあります。警察の勧める対策を、次の順に確かめると漏れが少なくなります。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>室外機の設置場所が、道路や隣地から見える位置か、夜間に照明が届くか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>室外機を架台やベースに固定しているボルトが、一般的な工具で外せるものか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>防犯カメラの撮影範囲に、室外機と配管が入っているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>休業日や夜間など、無人になる時間帯の見回りをどうするか</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">神奈川県が発表した事例では、県立恩賜箱根公園の駐車場管理詰所のエアコン室外機が令和8年7月22日の未明に盗まれ、被害額は推定約10万円でした。常に人がいるとは限らない施設でも被害が起きています。</p>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">強風の場所に室外機を置くときの部品や置き台は<Link href="/guide/outdoor-unit-typhoon/" className="text-[#1E40AF] underline">室外機の台風対策</Link>でご説明しています。</p>
        </section>

        <DataTable
          caption="金属盗対策法（盗難特定金属製物品の処分の防止等に関する法律）の主な内容"
          head={["項目", "内容"]}
          rows={[
            ["公布・施行", "令和7年6月20日公布。犯行用具の規制は令和7年9月1日施行、全面施行は令和8年6月1日"],
            ["対象の金属", "現在は銅のみ（鉄・アルミなどは今後、政令で追加される可能性がある）"],
            ["室外機のくずの扱い", "銅の重量が半分に満たなくても、価格の半分以上を銅が占めるのが通常で、その場合は特定金属くずに当たる"],
            ["買受業者の義務", "届出、買受けの相手方の本人確認、取引記録の作成・保存、盗品の疑いがあるときの警察官への申告"],
            ["犯行用具の規制", "一定のケーブルカッター・ボルトクリッパー（指定金属切断工具）を、業務その他正当な理由なく隠して携帯することの禁止。罰則は1年以下の拘禁刑または50万円以下の罰金"],
          ]}
          note="公布日・施行日と買受業者の義務は京都府警察、全面施行日と犯行用具の規制は愛知県警察、対象の金属と室外機のくずの扱いは警察庁「盗難特定金属製物品の処分の防止等に関する法律等の解釈運用基準について（通達）」による。2026年12月14日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">盗まれたあとの対応</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>警察に被害を届け出ます。神奈川県の事例でも、施設の管理者が警察署に被害届を提出しています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>同じ敷地や近くの施設に、ほかの室外機や給湯器がないか点検します。神奈川県は再発防止策として、類似施設の点検と巡回の強化を挙げています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>エアコンを使えるようにするには、室外機の手配と設置・配管の工事が必要です。工事費の目安は<Link href="/guide/cost/" className="text-[#1E40AF] underline">業務用エアコンの費用相場</Link>、依頼先は<Link href="/ranking/" className="text-[#1E40AF] underline">業務用エアコン業者のランキング</Link>をご覧ください。</span></li>
          </ul>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
