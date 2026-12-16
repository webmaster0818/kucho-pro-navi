import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-14";
const SRC_LABEL = "三菱電機の取扱説明書・ダイキン工業の公式ページ";

const MANUAL = "https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/PAC_IB/rg79f008h02.pdf";
const DK = "https://www.ac.daikin.co.jp/customercenter/useful/article/58";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/filter-cleaning/" },
  title: "業務用エアコンのフィルター掃除｜頻度の目安（2ヵ月に1回・2500時間）と手順・厨房のオイルフィルター",
  description: "業務用エアコンのフィルター掃除は、ダイキンが2ヵ月に1回程度を目安としています。三菱電機の室内機は運転2500時間で清掃サインを表示し、厨房用のオイルフィルターは100時間が点検の目安です。手順と注意点、営業時間別の目安をメーカー公式資料（2026年12月14日確認）で整理しました。",
};

const faqs = [
  {
    q: "業務用エアコンのフィルターは、どのくらいの頻度で掃除しますか？",
    a: "ダイキン工業は、業務用エアコンは使用頻度が高いため、2ヵ月に1回程度のフィルター清掃と、1〜2年に1回の専門業者によるクリーニングを目安としています。三菱電機の室内機は、運転時間が2500時間になるとリモコンにフィルター清掃の時期を表示します。ほこりの多い場所では、早めに掃除してください。",
  },
  {
    q: "フィルターは水洗いしてもよいですか？",
    a: "三菱電機の取扱説明書では、掃除機でほこりを吸い取るか水洗いし、汚れがひどいときは中性洗剤を溶かしたぬるま湯ですすぐよう案内しています。約50℃以上の熱い湯は変形の原因になるため使いません。水洗いのあとは日陰でよく乾かし、直射日光や火にあてないようにします。",
  },
  {
    q: "フィルターを外したまま運転してもよいですか？",
    a: "運転しないでください。三菱電機は、フィルターを外した状態で運転すると内部にゴミなどが詰まり、故障の原因になるとしています。",
  },
  {
    q: "フィルターが汚れていると、どうなりますか？",
    a: "三菱電機は、フィルターの目詰まりは風の流れを悪くし、冷房・暖房能力を低下させるため電力のムダ使いになり、露付・露たれの原因にもなるとしています。ダイキン工業も、フィルターの目詰まりは消費電力の増加につながると案内しています。",
  },
];

const sources = [
  { label: "三菱電機「パッケージエアコン 室内ユニット 取扱説明書」（冷媒R410A/R32対応・PDF）", url: MANUAL },
  { label: "ダイキン工業「業務用エアコンの電気代を節約するには？」（お役立ち情報）", url: DK },
];

export default function FilterCleaningPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "業務用エアコンのフィルター掃除" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">業務用エアコンのフィルター掃除｜頻度の目安と手順</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">業務用エアコンのフィルター掃除は、ダイキン工業が2ヵ月に1回程度を目安としています。あわせて、1〜2年に1回は専門業者によるクリーニングを勧めています。三菱電機の室内機は、運転時間が2500時間になるとリモコンにフィルター清掃の時期を表示します。</p>
          <p className="text-gray-800 leading-relaxed mt-3">掃除は運転を止めて電源を切ってから行い、フィルターのほこりを掃除機で吸い取るか水洗いします。厨房用の室内機（三菱電機 PC-RP 形）に付くオイルフィルターは、100時間（約1週間）が点検の目安です（三菱電機の取扱説明書）。</p>
        </div>

        <DataTable
          caption="フィルター掃除の頻度の目安"
          head={["対象", "目安", "出典"]}
          rows={[
            ["業務用エアコンのフィルター（一般）", "2ヵ月に1回程度", "ダイキン工業"],
            ["専門業者によるクリーニング", "1〜2年に1回", "ダイキン工業"],
            ["三菱電機の室内機（天井カセット形・天吊形など）", "運転2500時間でフィルター清掃サインを表示", "三菱電機の取扱説明書"],
            ["三菱電機の厨房用（オイルフィルター）", "100時間（約1週間）ごとが点検の目安。フィルターエレメントは使い捨てで、油が垂れる前・目詰まりする前に交換", "三菱電機の取扱説明書"],
          ]}
          note="ダイキン工業「業務用エアコンの電気代を節約するには？」と、三菱電機「パッケージエアコン 室内ユニット 取扱説明書」（PL-ZRP・PL-ERP・PL-RP・PM-(H)RP・PC-RP 形）による。三菱電機の清掃サインはワイヤードリモコンに表示され、ワイヤレスリモコンでは表示されません。2026年12月14日確認。"
        />

        <DataTable
          caption="2500時間に達するまでの期間（営業時間別の計算例）"
          head={["1日の運転時間", "月の運転日数", "月の運転時間", "2500時間に達するまで"]}
          rows={[
            ["8時間", "22日", "176時間", "約14ヵ月"],
            ["10時間", "26日", "260時間", "約9.6ヵ月"],
            ["12時間", "30日", "360時間", "約6.9ヵ月"],
            ["24時間", "30日", "720時間", "約3.5ヵ月"],
          ]}
          note="三菱電機の室内機のフィルター清掃サイン（運転2500時間）に、当サイトが1日の運転時間と月の運転日数を当てはめて計算した値です。清掃サインは運転時間をもとに表示されます。ダイキン工業の目安（2ヵ月に1回程度）のほうが短いため、サインを待たずに定期的に掃除すると、目詰まりによる能力の低下を防げます。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">フィルター掃除の手順（三菱電機の取扱説明書より）</h2>
          <ol className="space-y-2 text-sm text-gray-700 leading-relaxed list-decimal pl-5">
            <li>運転を止め、電源スイッチを切ります。運転中はファンが高速で回転しており、けがの原因になります。</li>
            <li>吸込グリルを開け、フィルターを外します。不安定な台に乗らず、目にほこりが入らないようメガネなどの保護具を着用します。</li>
            <li>フィルターのほこりを掃除機で吸い取るか、水洗いします。汚れがひどいときは、中性洗剤を溶かしたぬるま湯ですすぎます。約50℃以上の熱い湯は使いません。</li>
            <li>水洗いしたあとは、日陰でよく乾かします。直射日光や火にあてて乾かさないようにします。</li>
            <li>フィルターを元の状態に取り付けます。フィルターを外したままの運転は、内部にゴミが詰まり故障の原因になります。</li>
          </ol>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">室内機の外側は、やわらかい布でから拭きします。手あかや油は家庭用の中性洗剤でふき取り、ガソリン・ベンジン・シンナー・みがき粉・酸性やアルカリ性の洗剤は使いません（三菱電機）。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">厨房用のオイルフィルターの手入れ</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>三菱電機の厨房用（PC-RP 形）は、使い捨てのフィルターエレメントを交換し、オイルフィルターの枠を洗います。長く運転すると、フィルターから油が垂れるおそれがあります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>枠は、汚れが少なければ家庭用の中性または弱アルカリ性の洗剤とたわし・ブラシで水洗いします。汚れがひどい場合は、50℃以下のお湯に洗剤を10倍程度に薄めて入れ、1時間以上浸け置きしてから洗います。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>金属系のたわし・ブラシはアルミ部材を傷付けるおそれがあり、アルカリ性の洗剤はアルミ部分が変色するおそれがあります。ゴム手袋などの保護具を着用します。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">厨房に向く室内機の形は<Link href="/guide/type/kitchen/" className="text-[#1E40AF] underline">厨房用の業務用エアコン（天吊耐油形）</Link>でご説明しています。室温が下がらないときの見直し方は<Link href="/guide/kitchen-heat/" className="text-[#1E40AF] underline">厨房の暑さ対策</Link>をご確認ください。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">掃除の手間を減らす機能と、業者に任せる範囲</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダイキン工業は、フィルター自動清掃機能付きのモデルは、フィルターの目詰まりによる電力消費の増加を防ぐとしています。三菱電機の一部の室内機にも、フィルター自動清掃ユニットを取り付けられます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>熱交換器の汚れも効率の低下の原因になります（ダイキン工業）。フィルターより奥の熱交換器や送風ファンの洗浄は、専門業者に依頼します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>天井が高く脚立での作業が危ない場所は、無理をせず業者に依頼します。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">掃除をしても冷えない・暖まらない場合の確認項目は<Link href="/guide/not-cooling/" className="text-[#1E40AF] underline">業務用エアコンが冷えないとき</Link>、においが残る場合は<Link href="/guide/odor/" className="text-[#1E40AF] underline">業務用エアコンの臭いの原因</Link>、電気代の目安は<Link href="/guide/electricity-cost/" className="text-[#1E40AF] underline">業務用エアコンの電気代</Link>でご説明しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
