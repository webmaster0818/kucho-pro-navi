import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "三菱電機・ダイキン工業の公式資料";

const MEL_E = "https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/C_TEC/eynt-14122-e.pdf";
const MEL_H = "https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/C_TEC/eynt-14123-d.pdf";
const DK_SALT = "https://www.ac.daikin.co.jp/catalog/chutei/products/option/salt_harm";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/salt-damage/" },
  title: "エアコンの塩害対策｜耐塩害仕様・耐重塩害仕様の違いと海からの距離の目安・設置と手入れ",
  description: "海に近い場所では、潮風に含まれる塩分で室外機が腐食します。三菱電機の塗装仕様書による耐塩害仕様（海まで約300m超〜1km以内）と耐重塩害仕様（約300m以内）の適用環境、ダイキンの据付・保守の注意点を公式資料（2026年12月15日確認）で整理しました。",
};

const faqs = [
  {
    q: "耐塩害仕様と耐重塩害仕様はどう使い分けますか？",
    a: "三菱電機の塗装仕様書では、耐塩害仕様は潮風が当たらず室外機が雨で洗われる場所で、海までの距離が約300mを越え1km以内の場所、耐重塩害仕様は潮風が直接当たる場所で、海までの距離が約300m以内の場所を適用環境としています。いずれも設置環境で条件が変わるとしています。",
  },
  {
    q: "沖縄や離島ではどちらの仕様を選びますか？",
    a: "ダイキンは、沖縄や離島地域に設置する場合はJRA耐重塩害仕様（H）を使用するよう案内しています（中温用エアコン・冷凍冷蔵ユニットの室外ユニットの記載）。季節風・台風の影響の強い地域など、設置環境で条件が変わる場合があります。",
  },
  {
    q: "耐塩害仕様の室外機なら手入れは不要ですか？",
    a: "不要ではありません。三菱電機・ダイキンとも、耐塩害仕様品でも腐食・発錆に対して万全ではないとしています。海岸地帯に据え付けた機器は付着した塩分を除くために定期的に水洗いし、据付・メンテナンスで付いた傷は補修し、機器の状態を定期的に点検します。",
  },
  {
    q: "耐塩害仕様の業務用エアコンはすぐ手に入りますか？",
    a: "ダイキンの耐（重）塩害仕様室外ユニットは受注生産とされています。機種ごとの対応と納期は、販売店やメーカーにご確認ください。",
  },
];

const sources = [
  { label: "三菱電機「塗装仕様書（耐塩害仕様）」EYNT-14122E（PDF）", url: MEL_E },
  { label: "三菱電機「塗装仕様書（耐重塩害仕様）」EYNT-14123D（PDF）", url: MEL_H },
  { label: "ダイキン工業「耐(重)塩害仕様室外ユニット」（中温用エアコン・冷凍冷蔵ユニット）", url: DK_SALT },
];

export default function SaltDamagePage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "エアコンの塩害対策" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">エアコンの塩害対策｜耐塩害仕様・耐重塩害仕様の違いと設置・手入れ</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">海に近い場所に設置する室外機は、潮風の塩分による腐食を防ぐため、素材や塗装を強化した耐塩害仕様・耐重塩害仕様を選びます。ダイキンは、「耐塩害仕様」「耐重塩害仕様」は日本冷凍空調工業会標準規格JRA9002に基づくとしています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">三菱電機の塗装仕様書では、海までの距離が約300mを越え1km以内で潮風が当たらない場所は耐塩害仕様、約300m以内で潮風が直接当たる場所は耐重塩害仕様を適用環境としています。どちらも腐食に対して万全ではないため、設置場所の工夫と定期的な水洗い・点検が必要です。</p>
        </div>

        <DataTable
          caption="耐塩害仕様と耐重塩害仕様の適用環境（三菱電機の塗装仕様書）"
          head={["項目", "耐塩害仕様", "耐重塩害仕様"]}
          rows={[
            ["海までの距離", "約300mを越え1km以内", "約300m以内"],
            ["潮風", "潮風にはかからないが、その雰囲気にある場所。潮風の当たらないところ", "潮風の影響を受ける場所。潮風が直接当たるところ（塩分を含んだ水が直接機器にかからないもの）"],
            ["雨", "室外機が雨で洗われる場所", "室外機に雨があまりかからない場所"],
            ["建物との位置", "室外機が建物の影になる場所", "室外機が建物の表（海岸面）になる場所"],
            ["その他", "—", "室外機設置場所のトタン屋根、ベランダの鉄製部の塗り替えが多い場所"],
          ]}
          note="三菱電機「塗装仕様書（耐塩害仕様）EYNT-14122E」「塗装仕様書（耐重塩害仕様）EYNT-14123D」の「適用環境」による（チリングユニット CA/CAH形の仕様書）。設置環境により条件が変わります。業務用エアコンの各機種の対応は、メーカーのカタログで確認してください。2026年12月15日確認。"
        />

        <DataTable
          caption="塩害地域での据付と保守の注意点"
          head={["項目", "内容", "出典"]}
          rows={[
            ["設置場所", "海水飛沫及び潮風に直接さらされることを避ける。機械は建物の風下に設置し、やむを得ず海岸面に設置する場合は防風板を設ける", "ダイキン"],
            ["据付方向", "海岸線に平行と直角では腐食度合いが異なる。空気コイル面に直接潮風が当たらない向きにする", "ダイキン・三菱電機"],
            ["雨による洗浄", "外装パネルに付着した塩分が雨水で洗浄されるように配慮する（三菱電機は日除け等を取り付けないよう案内）", "ダイキン・三菱電機"],
            ["水平・水はけ", "底板（ベース）内に水がたまると腐食が進むため、水平に据え付け、水はけの良い場所に設置する", "ダイキン・三菱電機"],
            ["水洗い", "海岸地域に据え付けた機器は、付着した塩分等を除くために定期的に水洗いする", "ダイキン・三菱電機"],
            ["傷の補修・点検", "据付・メンテナンスで付いた傷は補修し、機器の状態を定期的に点検する（必要に応じて再防錆処理や部品交換）", "ダイキン・三菱電機"],
            ["防錆塗装", "水をはじくグリスやワックス等の防錆塗装を、据付時及び3ヵ月ごとに塗布する。シーズンオフなど長期間停止する時はカバーをかける", "ダイキン"],
          ]}
          note="ダイキン工業「耐(重)塩害仕様室外ユニット」（中温用エアコン・冷凍冷蔵ユニットのオプション品ページ）の「据付上の注意」「メンテナンス時の留意事項」、三菱電機の塗装仕様書の「留意事項」による。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">業務用エアコンを海の近くに設置するときの確認事項</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>設置場所から海までの距離と、潮風が直接当たるかどうかを施工業者と現地で確認します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>選ぶ機種に耐塩害仕様・耐重塩害仕様があるか、受注生産の場合の納期をメーカー・販売店に確認します。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>据付後の水洗い・点検の頻度を、保守契約の内容と合わせて決めます。</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">台風・海浜地区・積雪地区での室外機の設置は<Link href="/guide/outdoor-unit-typhoon/" className="text-[#1E40AF] underline">室外機の台風対策</Link>、室外機の置き場所と運転音は<Link href="/guide/outdoor-unit-noise/" className="text-[#1E40AF] underline">室外機の騒音</Link>、交換の時期は<Link href="/guide/useful-life/" className="text-[#1E40AF] underline">業務用エアコンの耐用年数</Link>でご説明しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
