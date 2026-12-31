import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "国土交通省・厚生労働省・e-Gov法令検索の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/humidifier/" },
  title: "空調用の加湿器の種類｜気化式と蒸気式の違い・必要な加湿量の計算と点検",
  description: "空調に組み込む加湿器には、水を蒸発させる気化式と、蒸気を吹き込む蒸気式があります。仕組みの違い、人数ごとの必要な加湿量の計算例、業務用エアコンに加湿を加える方法、法令で定められた点検と清掃の頻度を整理しました。",
};

const faqs = [
  {
    "q": "業務用エアコンに加湿の機能は付いていますか？",
    "a": "一般的な機種には付いていません。標準仕様書でも、加湿器を組み込む場合は個別に指定することになっています。暖房だけでは空気の水分は増えないため、相対湿度は下がります。"
  },
  {
    "q": "気化式の加湿器を使うと部屋が寒くなりますか？",
    "a": "水が蒸発するときに空気から熱を奪うため、加湿した空気の温度は下がります。その分の暖房の能力を見込んで機種を選びます。"
  },
  {
    "q": "加湿量は部屋の広さで決めてよいですか？",
    "a": "家庭用では広さの目安が使われますが、人の多い事務所や店舗では、外気の量が大きく影響します。人数または換気の風量から計算するほうが実態に合います。"
  },
  {
    "q": "湿度は何%を目標にすればよいですか？",
    "a": "建築物衛生法の空気調和設備の基準は、相対湿度40%以上70%以下です。窓や壁が冷えている建物では、湿度を上げると結露が起きることがあるため、窓の状態を見ながら調整します。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF・2026年12月31日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "e-Gov法令検索「建築物における衛生的環境の確保に関する法律施行規則」",
    "url": "https://laws.e-gov.go.jp/law/346M50000100002"
  },
  {
    "label": "厚生労働省 平成25年度生活衛生関係技術担当者研修会 資料「建築物衛生の動向と課題」（PDF）",
    "url": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/kenkou/seikatsu-eisei/gijutukensyuukai/dl/h25_01.pdf"
  },
  {
    "label": "厚生労働省「建築物環境衛生管理基準について」",
    "url": "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/"
  },
  {
    "label": "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF・2026年12月31日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/001707660.pdf"
  },
  {
    "label": "気象庁「過去の気象データ検索」平年値（年・月ごとの値）旭川（2026年12月31日確認）",
    "url": "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=12&block_no=47407"
  },
  {
    "label": "気象庁「過去の気象データ検索」平年値（年・月ごとの値）札幌（2026年12月31日確認）",
    "url": "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412"
  },
  {
    "label": "気象庁「過去の気象データ検索」平年値（年・月ごとの値）青森（2026年12月31日確認）",
    "url": "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=31&block_no=47575"
  },
  {
    "label": "気象庁「過去の気象データ検索」平年値（年・月ごとの値）東京（2026年12月31日確認）",
    "url": "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662"
  }
];

export default function HumidifierPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "空調の加湿器" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">空調用の加湿器の種類｜気化式と蒸気式の違い</h1>
        <UpdatedNote checked="2026-12-31" label="国土交通省・気象庁の公式資料（法令と厚生労働省の資料は2026年12月17日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">空調用の加湿器は、空調機や換気装置の中に組み込み、部屋へ送る空気に水分を加える装置です。国土交通省の標準仕様書は、建物の空調に使う大型の空気調和機（ユニット形）の加湿の方式を、水を染み込ませた部材に風を通す「水気化式」と、蒸気を吹き込む「蒸気噴霧式」のどちらかと定めています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">必要な加湿量は、取り入れる外気の量で決まります。外が5℃・湿度50%のとき、室内を22℃・40%に保つには、外気を1人あたり毎時30㎥取り入れる30人の部屋で、1時間に約4.2kgの水分が必要です（当サイトの計算）。</p>
        </div>

        <DataTable
          caption="空調用の加湿方式の違い"
          head={["項目", "水気化式", "蒸気噴霧式"]}
          rows={[
            ["仕組み", "水を滴下した部材（エレメント）に空気を通し、蒸発させる", "蒸気を小さな穴から空気の中へ吹き込む"],
            ["加湿による空気の温度", "蒸発に熱を使うため下がる", "ほぼ変わらない"],
            ["必要な設備", "給水管・排水管", "給水管・排水管と、蒸気の発生装置または蒸気の配管"],
            ["標準仕様書の主な規定", "部材は難燃性または不燃性で、余分な水で汚れを洗い流す機能があり、取り外して洗浄できること", "配管を二重にするなど、凝縮した水の飛び散りを防ぐ機能があること"],
            ["向いている用途", "事務所や店舗など、基準の範囲を保つ用途", "湿度を細かく制御したい用途"],
          ]}
          note="仕組みと規定は国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版」をもとに当サイトが要約しました。空気の温度、必要な設備、向いている用途は当サイトの補足です。2026年12月17日確認。"
        />
        <DataTable
          caption="人数ごとの必要な加湿量の計算例"
          head={["在室者", "取り入れる外気", "必要な加湿量（1時間）", "8時間の合計"]}
          rows={[
            ["10人", "毎時300㎥", "約1.4kg", "約11kg"],
            ["20人", "毎時600㎥", "約2.8kg", "約22kg"],
            ["30人", "毎時900㎥", "約4.2kg", "約33kg"],
            ["50人", "毎時1,500㎥", "約7.0kg", "約56kg"],
          ]}
          note="当サイトの計算。外気5℃・相対湿度50%（水分量 約2.7g/kg）、室内22℃・40%（約6.5g/kg）、空気の密度1.2kg/㎥、外気は1人あたり毎時30㎥と仮定しました。人の呼吸などによる水分、隙間風、加湿した水が空気に混ざる割合は含めていません。"
        />
        <DataTable
          caption="地域ごとの1月の外気と必要な加湿量の計算例（30人・外気 毎時900㎥）"
          head={["地点", "1月の平均気温", "1月の平均湿度", "外気の水分量", "必要な加湿量（1時間）"]}
          rows={[
            ["旭川", "−7.0℃", "82%", "約1.9g/kg", "約5.0kg"],
            ["札幌", "−3.2℃", "69%", "約2.1g/kg", "約4.8kg"],
            ["青森", "−0.9℃", "78%", "約2.8g/kg", "約4.1kg"],
            ["東京", "5.4℃", "51%", "約2.8g/kg", "約4.1kg"],
          ]}
          note="気温と湿度は気象庁の平年値（1991〜2020年）。加湿量は当サイトの計算で、水分量は1月の平均蒸気圧（旭川3.1hPa、札幌3.4hPa、青森・東京4.5hPa）と標準の気圧から求め、室内22℃・40%（約6.6g/kg）、空気の密度1.2kg/㎥と仮定しました。2026年12月31日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">相対湿度が高い地域でも加湿は必要か</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">旭川の1月の平均湿度は82%で、東京の51%より高い値です。それでも、外気に含まれる水分は東京より少なく、同じ室内の温度と湿度を保つための加湿量は旭川のほうが多くなります。加湿量は相対湿度の数字ではなく、外気の水分量で比べます（上の表の計算による）。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">卓上の加湿器では足りないのか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">上の計算では、10人の部屋でも1時間に約1.4kgの水分が必要です。水1kgはおよそ1Lのため、8時間で約11Lの給水になります。卓上の加湿器で補う場合は、1時間あたりの加湿量の合計と、給水の手間を先に確かめてください。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">厚生労働省の研修資料に掲載された保健所へのアンケート（平成25年度の資料）では、卓上の加湿器を建築物衛生法の加湿装置として扱うかという問いに、回答した293件のうち「加湿装置とする」が83件、「加湿装置としない」が210件でした。扱わない理由には、十分な能力がない、個人での管理になる、部屋全体の加湿が期待できないことなどが挙げられています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同じ調査では、図面の審査で加湿装置の設置を指導していると答えた保健所は、126件のうち71件でした。延べ面積などの条件で法の対象になる建物では、設計の段階で管轄の保健所に確認すると手戻りを防げます。</p>
        </section>
        <DataTable
          caption="業務用エアコンに加湿を加える方法"
          head={["方法", "内容", "確認したいこと"]}
          rows={[
            ["パッケージエアコンに組み込む", "標準仕様書では、加湿器の組み込みは個別に指定する項目とされ、標準では付いていない", "対応する機種か、給水と排水の配管を引けるか"],
            ["外気処理ユニット・全熱交換器の加湿付きの機種を使う", "取り入れる外気に加湿してから部屋へ送る。標準仕様書は水気化式などを挙げている", "換気の風量に対する加湿量、点検のための開口"],
            ["エアハンドリングユニットに組み込む", "外気を処理するコイルの側に加湿器を置く構成がある", "大型の建物向け。蒸気を使えるか"],
            ["独立した業務用加湿器を置く", "エアコンとは別に運転する", "給水の方法、湿度計の位置、清掃の担当"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版」の記載をもとに、確認したいことと独立した加湿器の行は当サイトが補いました。2026年12月17日確認。"
        />
        <DataTable
          caption="空調機に組み込んだ加湿器の点検項目"
          head={["点検する箇所", "内容", "時期"]}
          rows={[
            ["加湿器の詰まり", "詰まりの有無を点検し、清掃する", "シーズンイン・シーズンオン（オンは必要に応じて）"],
            ["加湿器の作動", "作動の良否を点検する", "シーズンイン・シーズンオン"],
            ["加湿器の汚れ", "汚れ、損傷などの有無を点検する", "シーズンオン"],
            ["加湿用の給水", "給水止弁の開閉、漏れと汚れの有無を確かめる", "シーズンオン"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」表4.4.4（ユニット形空気調和機・コンパクト形空気調和機）をもとに要約。シーズンインは冷房・暖房の運転期間が始まる前に年各1回、シーズンオンは運転期間中に毎月1回の点検です。同じ仕様書では、パッケージエアコンに組み込んだ加湿器の点検は個別の指定（特記）によるとされているため、保守契約に含まれるかを確認してください。2026年12月31日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">加湿器の点検と清掃の頻度</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">建築物衛生法の施行規則は、法の対象となる建物の空気調和設備について、次の措置を定めています。対象外の建物でも、衛生の管理の目安になります。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>加湿装置に使う水を、水道法の水質基準に適合させる</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>使用を始めるときと、使用を始めた後は1か月以内ごとに1回、汚れを点検し、必要に応じて清掃する（1か月を超えて使わない期間を除く）</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>加湿装置の清掃を、1年以内ごとに1回行う</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冬だけ使う加湿器は、暖房を始める前の点検と、使い終わった後の水抜きを年間の予定に入れておくと、点検の漏れを防げます。国土交通省の標準仕様書では、冷房のときに加湿を止める制御や、空調機の停止と同時に加湿を止める制御も示されています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">湿度の基準と乾燥の原因は<Link href="/guide/dry-air/" className="text-[#1E40AF] underline">エアコン暖房の乾燥対策</Link>、温度と湿度から水分量を読む方法は<Link href="/guide/psychrometric-chart/" className="text-[#1E40AF] underline">湿り空気線図の見方</Link>、外気を処理する機器は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>、換気しながら熱を回収する装置は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>に掲載しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
