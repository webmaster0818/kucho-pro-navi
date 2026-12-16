import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "環境省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/factory-heat-shield/" },
  title: "工場の遮熱対策｜屋根の遮熱塗料で室温は何度下がる？環境省の資料4件を比較",
  description: "工場の屋根に遮熱塗料（高反射率塗料）を塗った場合、環境省の実証事業4件の計算では、夏の屋根表面が4.1〜7.6℃、冷房なしの室温が1.0〜1.8℃下がる結果でした。冷房・暖房への影響、汚れによる低下、窓の対策を比較しました。",
};

const faqs = [
  {
    "q": "遮熱と断熱は何が違いますか？",
    "a": "遮熱は日射を反射して屋根などが熱くなるのを抑える方法、断熱は熱を伝わりにくくする方法です。断熱は冬の暖房にも効果がありますが、遮熱は冬の日射の熱も減らします。"
  },
  {
    "q": "遮熱塗料を塗ると電気代はいくら下がりますか？",
    "a": "今回の4件の計算では、6〜9月の冷房の負荷が1.9〜5.0%減る結果でした。当時の電気料金の単価による差額は4か月で約6,400〜11,800円ですが、単価が今と異なるため、自社の冷房の電力量に削減率を当てはめて計算してください。"
  },
  {
    "q": "色は白が一番よいですか？",
    "a": "反射率だけを見ると白が高くなります。ただし、白は汚れによる反射率の低下が大きい例があり、周囲へのまぶしさの問題も起こり得ます。近くの建物から屋根が見える場合は、色を選ぶ前に確認してください。"
  },
  {
    "q": "折板屋根の工場にも効果はありますか？",
    "a": "今回の計算は鉄骨造の工場を想定したものです。屋根の断熱の有無や形で結果が変わるため、同じ条件の施工例で、塗る前と塗った後の温度を測った記録があるかを施工会社に確認してください。"
  }
];

const sources = [
  {
    "label": "環境省 環境技術実証事業（平成20年度）「ジアスPRO」実証試験結果の概要（PDF）",
    "url": "https://www.env.go.jp/policy/etv/pdf/list/h20/gaiyou/051-0818.pdf"
  },
  {
    "label": "環境省 環境技術実証事業（平成21年度）「遮熱シートトップ」全体概要（PDF）",
    "url": "https://www.env.go.jp/policy/etv/pdf/list/h21/051-0961a.pdf"
  },
  {
    "label": "環境省 環境技術実証事業（平成21年度）「エコクールアクアSi」全体概要（PDF）",
    "url": "https://www.env.go.jp/policy/etv/pdf/list/h21/051-0946a.pdf"
  },
  {
    "label": "環境省 環境技術実証事業（平成24年度）「ハイクール」全体概要（PDF）",
    "url": "https://www.env.go.jp/policy/etv/pdf/list/h24/051-1240a.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「選択透過フィルム・ブラインド・熱線反射ガラス等による日射遮蔽」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_232.pdf"
  }
];

export default function FactoryHeatShieldPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "工場の遮熱対策" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">工場の遮熱対策｜屋根の遮熱塗料で室温は何度下がるか</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">環境省の環境技術実証事業で公表された4件の計算では、床面積1,000㎡の工場の屋根に遮熱塗料（高反射率塗料）を塗ると、東京の夏の14時に、屋根の表面温度が4.1〜7.6℃、冷房をしないときの室温が1.0〜1.8℃下がる結果でした。</p>
          <p className="text-gray-800 leading-relaxed mt-3">6〜9月の冷房の負荷は1.9〜5.0%減る一方、冬は日射の熱も入りにくくなるため、暖房の負荷は2.1〜7.3%増えます。冷房と暖房を合わせた年間の差はほぼ0でした。塗料だけで作業場の暑さを解消するのは難しく、換気や空調との組み合わせが前提になります。</p>
        </div>

        <DataTable
          caption="遮熱塗料を工場の屋根に塗った場合の計算結果（東京・環境省の実証事業）"
          head={["実証の年度・製品", "屋根の表面温度", "室温（冷房なし）", "冷房の負荷（6〜9月）", "暖房の負荷（11〜4月）", "冷暖房の合計"]}
          rows={[
            ["平成20年度 ジアスPRO", "50.1→46.0℃（−4.1℃）", "44.1→43.1℃（−1.0℃）", "1.9%減", "4.3%増", "0.1%増"],
            ["平成21年度 遮熱シートトップ", "55.1→48.6℃（−6.5℃）", "45.3→43.8℃（−1.5℃）", "2.9%減", "6.5%増", "0.0%"],
            ["平成21年度 エコクールアクアSi", "55.9→48.3℃（−7.6℃）", "45.5→43.7℃（−1.8℃）", "3.5%減", "7.3%増", "0.2%減"],
            ["平成24年度 ハイクール", "48.9→42.3℃（−6.6℃）", "36.1→35.0℃（−1.1℃）", "5.0%減", "2.1%増", "0.0%"],
          ]}
          note="環境省「環境技術実証事業」の報告書の概要をもとに当サイトが一覧にしました。灰色の一般塗料、または同じ明るさの一般塗料と比べた計算上の値で、実際の工場の実測ではありません。温度は8月1〜10日のうち日射が最も多い日の14時、冷房28℃・暖房18℃、平日8〜17時の運転を想定しています。平成24年度は建物の高さと気象データの条件がほかの3件と異なります。環境省が製品の性能を保証・認証するものではありません。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">室温の差が1〜2℃にとどまる理由</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">4件の計算は、いずれも屋根だけに塗料を塗った条件です。工場の室温には、壁や窓から入る熱、機械や照明の熱、人の熱、取り入れる外気の温度も影響します。屋根の表面が6℃以上下がっても、室温の差はその一部になります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">屋根の下で作業する人の体感には、天井から届く熱（放射）も関わります。報告書では、室温と周りの面の温度を合わせた「体感温度」も計算しており、東京では1.0〜1.9℃の低下でした。</p>
        </section>
        <DataTable
          caption="塗装後の汚れや劣化による日射反射率の変化"
          head={["製品", "灰色・グレー系", "白色"]}
          rows={[
            ["ジアスPRO（平成20年度）", "57.6%→49.6%", "84.1%→67.0%"],
            ["遮熱シートトップ（平成21年度）", "48.0%→40.2%", "84.3%→69.0%"],
            ["エコクールアクアSi（平成21年度）", "49.2%→45.1%", "84.9%→77.2%"],
            ["ハイクール（平成24年度）", "55.9%→47.1%", "89.6%→68.9%"],
          ]}
          note="環境省「環境技術実証事業」の報告書の概要より、全波長域の日射反射率。埼玉県草加市の屋外でさらした試験の前後の値です（平成21・24年度の試験期間は4か月間）。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">塗料を選ぶときに確認したいこと</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>色：報告書では、白色の場合、一般の塗料と遮熱塗料の反射率の差はほとんどないと説明しています。遮熱塗料の差が出るのは、灰色や黒色などの場合です</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>汚れ：数か月の屋外試験でも反射率が下がっています。新しいときの数値だけで効果を見積もらないようにします</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>屋根の断熱：すでに断熱材が入っている屋根では、塗料による室温の差が小さくなることがあります</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冬の暖房：暖房を長く使う地域や工場では、暖房の増加分も含めて年間で比べます</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>稼働時間：夜間や休日に動かす工場では、計算の条件（平日8〜17時）と異なります</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">4件の報告書に記載された施工価格の目安は、1㎡あたり2,000〜5,400円でした。申請した会社の当時の申告による値で、工事の範囲も異なるため、現在の費用は見積もりで確認してください。</p>
        </section>
        <DataTable
          caption="屋根以外の遮熱の方法"
          head={["場所", "方法", "資料にある効果・注意"]}
          rows={[
            ["窓", "遮熱フィルムとブラインドの併用", "東京・南向き200㎡の窓で、窓からの日射による冷房の負荷が約69%減る試算。冬は暖房の負荷が増える"],
            ["窓", "熱線反射ガラス・選択透過フィルム", "日射を遮って冷房の負荷を減らす。冬に入る日射の熱も減る"],
            ["出入口", "開けておく時間を減らす、ビニールカーテンなどで区切る", "今回確認した資料に数値なし"],
            ["屋根の内側", "遮熱シートや断熱材の施工", "今回確認した資料に数値なし。施工会社に、条件を明記した測定結果の提示を求める"],
          ]}
          note="窓の効果は環境省「温室効果ガス排出削減等指針」の対策資料による。窓から入る熱だけの試算で、空調全体の削減率ではありません。出入口と屋根の内側は当サイトの整理です。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">遮熱と空調をどう組み合わせるか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">室温が1〜2℃下がっても、冷房のない工場では14時の計算上の室温が35〜44℃になっています。働く人の暑さ対策としては、遮熱に加えて、熱い空気を外へ出す換気、作業場所への冷風、休憩場所の冷房を組み合わせる必要があります。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>屋根の塗り替えの時期が近い：塗り替えとあわせて遮熱塗料を検討する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>エアコンの入れ替えの時期が近い：遮熱の後の熱負荷で能力を計算し、機種を選ぶ</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>機械の発熱が大きい：屋根より先に、発熱する場所の排気や区画を検討する</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">必要な能力の計算は<Link href="/guide/heat-load/" className="text-[#1E40AF] underline">熱負荷計算とは</Link>、工場向けの機種は<Link href="/industry/factory/" className="text-[#1E40AF] underline">工場・倉庫向け業務用エアコンの選び方</Link>、調理場の暑さは<Link href="/guide/kitchen-heat/" className="text-[#1E40AF] underline">厨房の暑さ対策</Link>、換気の方式は<Link href="/guide/mechanical-ventilation/" className="text-[#1E40AF] underline">機械換気とは</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
