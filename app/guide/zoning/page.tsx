import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "国土交通省・環境省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/zoning/" },
  title: "空調のゾーニングとは｜分け方の基準と省エネルギー効果の試算",
  description: "空調のゾーニングは、使う時間や熱の条件が似た場所をまとめ、区画ごとに運転・温度を変えられるようにする計画です。方位・用途・時間帯などの分け方、窓際と室内側で起きる混合損失、環境省の資料にある7〜11%削減の試算を整理しました。",
};

const faqs = [
  {
    "q": "ゾーンは細かく分けるほど良いのですか？",
    "a": "一律に細かくするのではなく、負荷や運転時間が大きく違う区画があるかを先に調べます。環境省の資料は、季節や時間帯ごとの冷暖房の負荷、室温、運転時間を確認し、大きく異なる区画があれば細分化を検討する手順を示しています。"
  },
  {
    "q": "ペリメーターゾーンとは何ですか？",
    "a": "窓や外壁に近く、外気温や日射の影響を受けやすい範囲です。反対に、外の影響が小さい室内側はインテリアゾーンと呼びます。"
  },
  {
    "q": "1台の室外機に複数の室内機をつないでいても、別々に止められますか？",
    "a": "機種の方式によります。店舗用の同時運転の機種では、室内機がまとめて動くのが基本です。個別に運転したい場合は、個別運転に対応した機種やビル用マルチを検討します。型番を業者に伝えてご確認ください。"
  },
  {
    "q": "間仕切りを増やしたら、空調も変える必要がありますか？",
    "a": "吹出口や温度を検知する位置が別の部屋になると、冷えすぎや冷え不足の原因になります。工事の前に、室内機・吹出口・吸込口・換気の位置を図面で確認してください。"
  }
];

const sources = [
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF・2027年1月2日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「空調ゾーニングの細分化及び建物・空調エリアの気密化」（PDF・2027年1月2日確認）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_234.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「空調ゾーニングの細分化等による使用されていない区画・部屋の空調停止」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_146.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「冷暖房の混合使用によるエネルギー損失の防止」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_147.pdf"
  }
];

export default function ZoningPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "空調のゾーニング" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">空調のゾーニングとは｜分け方と省エネルギーの試算</h1>
        <UpdatedNote checked="2027-01-02" label="環境省の対策資料・国土交通省の設計基準（混合損失と空室の資料は2026年12月17日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">空調のゾーニングは、建物の中を、使う時間帯、日射の受け方、人や機器の発熱などが似た範囲（ゾーン）に分け、範囲ごとに空調の運転と温度を変えられるようにすることです。</p>
          <p className="text-gray-800 leading-relaxed mt-3">分け方が粗いと、人がいない部屋まで空調したり、窓際は暑く奥は寒いといった差が出たりします。環境省の資料には、運転時間の違う区画で空調機を分けて止めた場合に約11%、使っていない部屋の空調を止めた場合に約7%削減できる試算があります。</p>
        </div>

        <DataTable
          caption="ゾーンを分けるときの観点"
          head={["観点", "分ける理由", "例"]}
          rows={[
            ["方位・窓からの距離", "窓際は外気温と日射の影響を受け、奥は人や機器の発熱の影響が大きい", "窓際（ペリメーター）と室内側（インテリア）"],
            ["使う時間帯", "運転時間が違う場所を同じ系統にすると、短い方に合わせて止められない", "事務室と会議室、残業する部署"],
            ["用途と発熱", "同じ温度設定では冷えすぎ・冷え不足が出る", "サーバー室、厨房、客席"],
            ["管理や費用の区分", "入居者ごとに運転と費用を分ける", "テナントごとの区画"],
            ["空気の清浄度やにおい", "空気が混ざると支障がある", "厨房と客席、作業場と事務室"],
          ]}
          note="窓際と室内側の違い、運転時間による分け方は環境省「温室効果ガス排出削減等指針」の対策資料をもとに、ほかの観点と例は当サイトが整理しました。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">窓際と室内側で冷暖房がぶつかる場合</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冬のオフィスでは、窓際が寒く暖房を使う一方、パソコンや人の熱がこもる室内側は冷房が必要になることがあります。同じ空間で冷風と温風が混ざり、両方の負荷が増えるのが混合損失です。環境省の資料は、延床面積18,000㎡の事務所ビルで混合損失を防いだ場合、年間約105万円に相当するとの試算を載せています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">資料が挙げる見直しの例は、窓際の機器の設定温度を室内側より低くすること、窓際の暖房を朝の立ち上がりなどに限ることです。窓際の席から寒いという声が出る可能性もあるため、設定を変えた後の様子を確かめながら進めます。ゾーンを分けるだけでなく、設定温度の組み合わせまで決めておく必要があります。</p>
        </section>
        <DataTable
          caption="ゾーンを細かく分けたときの試算（環境省の資料）"
          head={["条件", "空調の消費電力量（年間）", "削減率"]}
          rows={[
            ["6区画・空調機12台のうち、2区画の4台を1日12時間から8時間に短縮", "76千kWh→68千kWh", "約11%"],
            ["延床面積18,000㎡程度の事務所ビルで、面積の10%に当たる非使用室の空調を停止", "460千kWh→429千kWh", "約7%"],
          ]}
          note="環境省「温室効果ガス排出削減等指針」の対策資料の試算。1台2.2kW・年間240日運転などの想定値による計算で、削減率は資料の表示です。実際の効果は使い方によって異なります。2026年12月17日確認。"
        />
        <DataTable
          caption="空調ゾーニングの細分化で期待される効果と、試算の費用"
          head={["項目", "内容"]}
          rows={[
            ["過冷・過熱の防止", "区画ごとの条件に合わせて運転し、冷やしすぎ・暖めすぎを防ぐ"],
            ["搬送エネルギーの軽減", "冷風・温風などを送るためのエネルギーを減らす"],
            ["運転時間の差への対応", "使う時間の違う区画を、それぞれの時間に合わせて運転する"],
            ["電気代の試算", "12台のうち4台の運転を1日12時間から8時間に短縮した例で、年間173.0万円→153.8万円（電気の単価22.76円/kWhで計算）"],
          ]}
          note="環境省の対策資料「空調ゾーニングの細分化及び建物・空調エリアの気密化」から当サイトが要約しました。同資料は導入コストの水準を示していません。電気代は試算時の単価によるもので、現在の契約の単価とは異なる場合があります。2027年1月2日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">出入口や窓のすき間もあわせて見直す</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">環境省の同資料は、ゾーニングの細分化とあわせて、気密サッシ、風除室、二重ドア、回転ドア、エアカーテンなどで建物や空調エリアの気密化を図る対策を挙げています。すき間を減らすと空調の負荷が下がるためです。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">窓際にファンコイルユニットを追加する場合は、冬に窓際が暖房、室内側が冷房となり、冷気と暖気が混ざってエネルギーを損失しないように注意が必要とされています。</p>
        </section>

        <DataTable
          caption="空調の方式ごとのゾーンの分け方"
          head={["今の方式", "ゾーンを分ける方法"]}
          rows={[
            ["1台の空調機で同じ風量を送る方式（CAV）", "風量を変えるユニット（VAV）とインバーターを導入する、条件の違う部屋にファンコイルユニットを設ける"],
            ["すでにVAVを使っている方式", "制御するゾーンを増やす"],
            ["運転する時間帯が大きく違う場合", "空調機そのものを分ける"],
            ["使用頻度の低い部屋がある場合", "その部屋にパッケージ形の空調機を設け、個別に運転・停止する"],
          ]}
          note="環境省の同資料の対策手順をもとに当サイトが要約しました。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">店舗や事務所で見直す手順</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">環境省の資料は、はじめに冷暖房の負荷、室温、運転時間を季節と時間帯ごとに把握し、差が大きい区画があれば細分化を検討する流れを示しています。国土交通省の建築設備設計基準でも、空調のゾーニングは、空調方式や空気調和機を選ぶときに考慮する事項の1つです。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">パッケージエアコンを使う店舗や事務所では、次の点を図面に書き込むと業者と話がしやすくなります（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>室内機の位置と、どのリモコンで何台が動くか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>暑い・寒いという声が出る席と時間帯</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>営業時間の前後や休日に使う部屋</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>間仕切りを変える予定、人数や機器が増える予定</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">部屋ごとに風量を変える仕組みは<Link href="/guide/vav-cav/" className="text-[#1E40AF] underline">CAV・VAVとは</Link>、区画ごとの能力の考え方は<Link href="/guide/heat-load/" className="text-[#1E40AF] underline">熱負荷計算とは</Link>、複数の室内機を個別に動かす方式は<Link href="/guide/building-multi/" className="text-[#1E40AF] underline">ビル用マルチエアコンの解説</Link>、まとめて管理する機器は<Link href="/guide/central-control/" className="text-[#1E40AF] underline">集中管理の解説</Link>、運転時間と起動・停止の時刻の決め方は<Link href="/guide/continuous-operation/" className="text-[#1E40AF] underline">業務用エアコンはつけっぱなしにするべきか</Link>で取り上げています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
