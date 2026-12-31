import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-15";
const SRC_LABEL = "国土交通省・日本ガス協会・環境省・ダイキン工業の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/absorption-chiller/" },
  title: "吸収式冷凍機とは｜臭化リチウムで冷水をつくる仕組み・吸収冷温水機との違いと成績係数の基準",
  description: "吸収式冷凍機は、水を冷媒、臭化リチウム水溶液を吸収剤に使い、ガスや排熱の熱で冷水をつくる熱源機です。仕組みと構成、一重効用・二重効用、吸収冷温水機との違い、成績係数の基準を公式資料で整理しました。",
};

const faqs = [
  {
    q: "吸収式冷凍機とターボ冷凍機の違いは何ですか？",
    a: "冷媒を循環させる方法が違います。ターボ冷凍機は電動機で圧縮機を動かします。吸収式冷凍機は圧縮機の代わりに、臭化リチウム水溶液による吸収と、熱による再生を利用します。",
  },
  {
    q: "一重効用と二重効用の違いは何ですか？",
    a: "国土交通省の標準仕様書では、二重効用の場合は高温再生器と高温溶液熱交換器を備えるとしています。再生器が高温と低温の2段階に分かれている点が、一重効用との構成の違いです。",
  },
  {
    q: "吸収式冷凍機にフロンの点検は必要ですか？",
    a: "日本ガス協会は、水を冷媒とする方式でフロンを使用しないと説明しています。フロン排出抑制法の点検は、フロン類を冷媒に使う業務用の機器が対象です。",
  },
  {
    q: "小さな店舗でも使いますか？",
    a: "建物を一括で冷暖房する方式のため、小さな店舗では一般に個別空調を使います。ガスを使う個別空調を検討する場合は、GHP（ガスヒートポンプエアコン）が候補です。",
  },
];

const sources = [
  { label: "日本ガス協会「ガス空調」", url: "https://www.gas.or.jp/gas-life/n-kucho/" },
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF・2026年12月31日確認）", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
  { label: "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF・2026年12月31日確認）", url: "https://www.mlit.go.jp/gobuild/content/001707660.pdf" },
  { label: "国土交通省「建築設備設計基準 令和9年版」（PDF・2026年12月31日確認）", url: "https://www.mlit.go.jp/gobuild/content/002049379.pdf" },
  { label: "環境省「環境物品等の調達の推進に関する基本方針」令和8年2月（PDF）", url: "https://www.env.go.jp/content/000387322.pdf" },
  { label: "ダイキン工業 セントラル空調・産業用プロセス冷却「用語集」", url: "https://www.ac.daikin.co.jp/central/feature/dictionary" },
];

export default function AbsorptionChillerPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "吸収式冷凍機" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">吸収式冷凍機とは｜仕組みと吸収冷温水機との違い</h1>
        <UpdatedNote checked="2026-12-31" label="国土交通省の公式資料" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">吸収式冷凍機は、水が蒸発するときの気化熱を利用して冷水をつくる熱源機です。蒸発した水を臭化リチウムに吸収させ、ガスや蒸気、排熱などの熱で再び水に戻して循環させます。冷媒が水のため、フロンを使いません（日本ガス協会）。</p>
          <p className="text-gray-800 leading-relaxed mt-3">冷水に加えて温水もつくれる機種は、吸収冷温水機と呼ばれます。ホールなど大空間全体の冷暖房を一括で行うセントラル空調で使われます。</p>
        </div>

        <DataTable
          caption="吸収式冷凍機の中で起こる4つの工程"
          head={["工程", "機器", "起こること"]}
          rows={[
            ["1. 蒸発", "蒸発器", "冷媒の水が蒸発し、気化熱で冷水をつくる"],
            ["2. 吸収", "吸収器", "蒸発した水（水蒸気）を臭化リチウム水溶液に吸収させる"],
            ["3. 再生", "再生器", "ガスや排熱の熱で溶液を加熱し、水を水蒸気として分離する"],
            ["4. 凝縮", "凝縮器", "水蒸気を冷却水で冷やして液体の水に戻す"],
          ]}
          note="日本ガス協会「ガス空調」の説明と、国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」の吸収冷凍機の構成をもとに当サイトが整理しました。2026年12月15日確認。"
        />

        <DataTable
          caption="吸収冷凍機・吸収冷温水機・吸収冷温水機ユニットの違い"
          head={["項目", "吸収冷凍機", "吸収冷温水機", "吸収冷温水機ユニット"]}
          rows={[
            ["つくるもの", "冷水", "冷水・温水", "冷水・温水"],
            ["標準仕様書の対象", "一重効用・二重効用", "二重効用", "冷凍能力が単体で186kW未満の二重効用。冷却塔とポンプを備える"],
            ["吸収剤と冷媒", "臭化リチウム水溶液と純水", "臭化リチウム水溶液と純水", "臭化リチウム水溶液と純水"],
            ["冷凍能力の標準条件", "冷水入口12℃・出口7℃、冷却水入口32℃", "冷水入口12℃・出口7℃、冷却水入口32℃", "—"],
          ]}
          note="国土交通省の標準仕様書 1.3.4〜1.3.6による。「—」は、確認した範囲に個別の記載がないことを示します。二重効用は、高温再生器と高温溶液熱交換器を備えた方式です。2026年12月15日確認。"
        />

        <DataTable
          caption="吸収冷温水機の省エネ性能の基準（グリーン購入法）"
          head={["冷凍能力の区分", "指標", "基準値"]}
          rows={[
            ["352kW未満", "冷房の成績係数", "1.20以上"],
            ["352kW以上", "冷房の期間成績係数", "1.45以上"],
          ]}
          note="環境省「環境物品等の調達の推進に関する基本方針」令和8年2月による。対象は冷凍能力105kW以上の吸収冷温水機で、木質ペレットを燃料とする機器は対象外です。算出方法はJIS B 8622によります。国等の機関の調達基準で、民間の設備には義務付けられていません。2026年12月15日確認。"
        />

        <DataTable
          caption="吸収式冷凍機とターボ冷凍機（遠心冷凍機）の違い"
          head={["項目", "吸収冷凍機", "ターボ冷凍機（遠心冷凍機）"]}
          rows={[
            ["主な構成", "蒸発器、吸収器、再生器、凝縮器、溶液熱交換器、溶液ポンプなど", "遠心圧縮機、電動機、動力伝達装置、凝縮器、蒸発器など"],
            ["冷媒の循環", "臭化リチウム水溶液に水蒸気を吸収させ、熱で分離する", "羽根車の回転で生じる遠心力で冷媒ガスを圧縮する"],
            ["冷媒", "純水", "工事ごとに特記で定める"],
            ["特有の保護機能", "溶液の結晶による故障の防止（停止時に希釈運転）", "圧縮機用電動機の過熱に対する保護など"],
            ["フロンの点検", "点検項目に含まれない", "フロン排出抑制法に基づく簡易点検を3か月以内ごとに実施"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」1.3.3・1.3.4と、同省「建築保全業務共通仕様書 令和5年版」4.3.3・4.3.4をもとに当サイトが整理しました。冷凍能力の標準条件は、どちらも冷水入口12℃・出口7℃、冷却水入口32℃です。2026年12月31日確認。"
        />

        <DataTable
          caption="吸収式冷凍機に必要な点検"
          head={["点検の対象", "内容", "時期"]}
          rows={[
            ["機内の気密", "機内圧力が規定値以内であること、抽気ポンプで不凝縮ガスがないことの確認", "圧力は運転期間前、不凝縮ガスは運転期間前・期間中・終了後"],
            ["溶液（冷媒・吸収剤）", "溶液を採取し、腐食防止剤の濃度とアルカリ度が許容範囲内にあること、汚れがないことの確認", "運転期間前・期間中"],
            ["伝熱管", "スケールの付着と腐食の有無の点検", "運転期間終了後"],
            ["停止中の保存", "真空度が下がっていないこと、溶液が十分に希釈されていることの確認", "運転期間終了後"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」表4.3.4から主な項目を抜き出しました。蒸気または高温水を熱源とする吸収冷凍機が対象で、期間前・期間中・終了後に年1回ずつ点検します。ガスや油を燃料とする吸収冷温水機は別の表によります。2026年12月31日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">吸収式冷凍機の特徴と注意点</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">日本ガス協会は、ガス空調を、フロアや会議室ごとに冷暖房するGHPと、建物を一括で冷暖房する吸収冷温水機に分けて説明しています。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>消費電力が少なく、電力需給の安定に貢献するとされています（日本ガス協会）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>コージェネレーションの排熱や太陽熱などを、冷房の熱源として利用できます（日本ガス協会）。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷却水を使うため、冷却塔と冷却水ポンプが必要です。冷却塔の点検と清掃の管理も伴います。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>溶液が結晶すると故障の原因になるため、停止するときに溶液の希釈運転を行う装置を備えます（国土交通省 標準仕様書）。停止は希釈運転の停止信号に合わせ、ポンプや冷却塔のファンは熱源機器の停止後に一定時間をおいて止めます（同 建築設備設計基準）。</span></li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連する設備のガイド</h2>
          <p className="text-sm text-gray-600 leading-relaxed">熱源の種類と全体の仕組みは<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、冷却水を冷やす設備は<Link href="/guide/cooling-tower/" className="text-[#1E40AF] underline">冷却塔とは</Link>、ガスを使う個別空調は<Link href="/guide/ghp/" className="text-[#1E40AF] underline">GHPとは</Link>、国の調達基準は<Link href="/guide/green-purchasing/" className="text-[#1E40AF] underline">グリーン購入法と業務用エアコン</Link>、冷水や温水を使う空調機は<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>・<Link href="/guide/fan-coil-unit/" className="text-[#1E40AF] underline">ファンコイルユニットとは</Link>でご説明しています。冷温水の配管に設ける水槽は<Link href="/guide/expansion-tank/" className="text-[#1E40AF] underline">膨張タンクとは</Link>でご説明しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
