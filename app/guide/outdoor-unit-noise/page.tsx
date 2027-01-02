import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "メーカー公式資料（日立・三菱重工・三菱電機）、環境省の手引き・環境基準、岡山市・名古屋市・札幌市の公式ページ";

const TITLE = "業務用エアコンの室外機の騒音｜運転音の表示の見方・静音運転・自治体の規制の対象";
const DESC =
  "業務用エアコンの室外機の騒音について、カタログの運転音（音響パワーレベルと音圧レベル）の違い、三菱重工の公式値、三菱電機の室外サイレントモード、いつもと違う音が出たときの対応、騒音規制法と自治体の条例で規制の対象となる出力の基準（岡山市・名古屋市）を、公式・公的資料（2026年12月16日確認）をもとに整理しました。";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/outdoor-unit-noise/" },
  title: TITLE,
  description: DESC,
};

const HITACHI_APF = "https://www.hitachi-gls.co.jp/products/office/knowledge/apf.html";
const MHI_ONEFAN =
  "https://www.mhi-mth.co.jp/business/air-conditioner-for-business/air-conditioner-for-office/hyper-inverter-one-fan/";
const MEL_MANUAL =
  "https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/PAC_IB/rg79f008h02.pdf";
const ENV_GUIDE = "https://www.env.go.jp/earth/airconditioner.pdf";
const MEL_INSTALL =
  "https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/PAC_IM/bh79d597h03.pdf";
const ENV_STANDARD = "https://www.env.go.jp/kijun/oto1-1.html";
const OKAYAMA = "https://www.city.okayama.jp/kurashi/cmsfiles/contents/0000016/16224/000355764.pdf";
const NAGOYA = "https://www.city.nagoya.jp/jigyou/gomi/1026075/1026219/1026220.html";
const SAPPORO = "https://www.city.sapporo.jp/kankyo/souon/sonota/souon_konpuressa.html";

const levelRows = [
  ["音響パワーレベル（dB）", "音源が発する音響エネルギーの大きさをもとにした量", "音源との距離や方向によらず、運転音の大きさで一義的に決まる"],
  ["音圧レベル（運転音レベル・dB）", "音源から離れたある1点での音の大きさ（音圧）をもとにした量", "同じ運転音でも、音源との距離や方向で値が変わる"],
];

const mhiRows = [
  ["4馬力", "70"],
  ["5馬力", "70"],
  ["6馬力", "72"],
];

const envRows = [
  ["AA（療養施設・社会福祉施設等が集合して設置される地域など）", "50デシベル以下", "40デシベル以下"],
  ["A（専ら住居の用に供される地域）・B（主として住居の用に供される地域）", "55デシベル以下", "45デシベル以下"],
  ["C（相当数の住居と併せて商業、工業等の用に供される地域）", "60デシベル以下", "50デシベル以下"],
];

const ruleRows = [
  ["騒音規制法（国）", "空気圧縮機・送風機", "原動機の定格出力 7.5kW以上", "札幌市の案内。空気圧縮機は、環境大臣が指定する低騒音の機器を除く（指定すべき機器は現状では存在しないとされている）"],
  ["岡山市環境保全条例", "冷凍機", "原動機の定格出力 7.5kW以上", "原動機ごとに判断。室外機に5.5kWの原動機が2つあるパッケージ型エアコンは該当しないとの回答"],
  ["名古屋市 環境保全条例（市民の健康と安全を確保する環境の保全に関する条例）", "圧縮機・冷凍機", "原動機の定格出力 3.75kW以上", "法律の対象を除く。圧縮機は環境大臣が指定するものを除く"],
];

const faqs = [
  {
    q: "カタログの運転音と、設置したあとに聞こえる音が違うのはなぜですか？",
    a: "三菱電機の取扱説明書は、室内の運転音は反響などにより、無響室で測った仕様値より一般に高くなるとしています。目安として、吸音効果の高い部屋（放送スタジオなど）で3〜7dB、普通の部屋（応接室・ホテルロビーなど）で6〜10dB、吸音効果の低い部屋（オフィス・ビジネスホテルなど）で9〜13dB高くなる例が示されています（室内ユニットについての記載）。室外機も周囲の壁や距離で聞こえ方が変わるため、設置前に業者と置き場所を確認してください。",
  },
  {
    q: "夜間だけ室外機の音を小さくできますか？",
    a: "三菱電機の取扱説明書では、室外サイレントモード運転として、室外ユニットの静音性を優先した運転を行い、1週間の開始時刻・停止時刻を設定でき、静音レベルを「標準」「中」「静」から選べると案内しています。ただし低騒音を優先するため能力がセーブされ、室外ユニットのタイプにより設定できない場合があります。逆に、ハイパワー運転では室外・室内ユニットの騒音が大きくなることがあるとしています。",
  },
  {
    q: "室外機からいつもと違う音がします。",
    a: "環境省の簡易点検の手引きでは、室外機の振動や運転音がいつもと違う場合は専門業者に連絡するよう案内しています。異常に早く気づくには日常の正常な振動や音を把握しておく必要があり、日頃からの点検を勧めています。防護柵のない屋上の室外機は点検せず、外板は外さないよう注意しています。",
  },
  {
    q: "店舗の室外機は、騒音の届出が必要ですか？",
    a: "自治体の条例と、室外機の原動機（圧縮機などのモーター）の定格出力によります。岡山市は、条例の特定施設（原動機の定格出力7.5kW以上の冷凍機）を原動機ごとに判断し、5.5kWの原動機が2つのパッケージ型エアコンは該当しないと回答したうえで、苦情の未然防止のため敷地境界付近に設置しないなど設置場所に配慮するよう求めています。名古屋市の条例は原動機の定格出力3.75kW以上の冷凍機を対象にしています。設置する市区町村の環境担当課に確認してください。",
  },
];

const sources = [
  { label: "日立 店舗・オフィス用エアコン（音響パワーレベル運転音とは）", url: HITACHI_APF },
  { label: "三菱重工サーマルシステムズ ハイパーインバータ 1ファン室外ユニット", url: MHI_ONEFAN },
  { label: "三菱電機 パッケージエアコン 室内ユニット取扱説明書（室外サイレントモード運転・故障かな？と思ったら）", url: MEL_MANUAL },
  { label: "三菱電機 パッケージエアコン 寒冷地向けインバーターシリーズ 室外ユニット据付工事説明書（低騒音優先モード・据付場所）", url: MEL_INSTALL },
  { label: "環境省 騒音に係る環境基準について", url: ENV_STANDARD },
  { label: "環境省 業務用冷凍空調機器ユーザーによる簡易点検の手引き（業務用エアコン編）", url: ENV_GUIDE },
  { label: "環境省「騒音ラベリング制度導入マニュアル」平成25年3月（PDF・2027年1月2日確認）", url: "https://www.env.go.jp/air/noise/labeling/manual_1.pdf" },
  { label: "環境省「生活騒音」パンフレット（PDF・2027年1月2日確認）", url: "https://www.env.go.jp/air/seikatsu.pdf" },
  { label: "岡山市 騒音・振動関係の届出についてのよくある質問", url: OKAYAMA },
  { label: "名古屋市 騒音規制法、振動規制法及び条例における特定施設等の見直し", url: NAGOYA },
  { label: "札幌市 コンプレッサーの規制対象要件の改正（騒音規制法・振動規制法）", url: SAPPORO },
];

export default function OutdoorUnitNoisePage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "室外機の騒音" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          業務用エアコンの室外機の騒音｜運転音の見方と静音運転・規制の対象
        </h1>
        <UpdatedNote checked="2027-01-02" label="環境省の騒音ラベリング制度導入マニュアル・生活騒音の資料（ほかの資料は2026年12月16日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">
            業務用エアコンの室外機の騒音は、三菱重工の1ファン室外ユニットの例で<strong>4・5馬力が70dB、6馬力が72dB（音響パワーレベル）</strong>です。これは機器が出す音の大きさを示す値で、離れた場所で聞こえる音の大きさ（音圧レベル）とは基準が異なります。日立は、業務用エアコンのJIS規格の改正に基づき、従来の音圧レベルから音響パワーレベルに測定方法を変更したと説明しています。
          </p>
          <p className="text-gray-800 leading-relaxed mt-3">
            近隣への音を抑えるには、隣家に迷惑のかからない場所に置くことと、静音運転の機能を使うことを検討します。三菱電機の寒冷地向け室外ユニットの据付工事説明書では、<strong>低騒音優先モードで運転音が通常時より約3〜4dB低くなる</strong>とされています。設定には現地工事が必要で、外気温度などの条件によっては能力が不足することがあります。室外機が騒音の規制の対象になるかは、自治体の条例と原動機の出力で決まります。
          </p>
        </div>

        <DataTable
          caption="運転音の2つの表示の違い"
          head={["表示", "何をもとにした量か", "特徴"]}
          rows={levelRows}
          note="日立 店舗・オフィス用エアコン「音響パワーレベル運転音とは」の説明より当サイトが整理しました。値の基準が異なるため、パワーレベルと音圧レベルの数値はそのまま比べられません。2026年12月16日確認。"
        />

        <DataTable
          caption="室外ユニットの運転音の例（三菱重工 ハイパーインバータ 1ファン室外ユニット）"
          head={["馬力", "騒音（パワーレベル・dB）"]}
          rows={mhiRows}
          note="三菱重工サーマルシステムズの公式ページの表より。2026年12月16日確認。"
        />

        <DataTable
          caption="カタログの運転音を比べるときに確認する項目"
          head={["確認する項目", "内容"]}
          rows={[
            ["表示の種類", "音圧レベルか、音響パワーレベルか。種類の違う値どうしは比べられない"],
            ["測る位置", "音圧レベルの場合、室外機は本体前方1m・高さ1.5mで測った値とするカタログの例がある"],
            ["測る場所", "無響室で測定した値。据え付けた状態では、周囲の騒音や反響を受けて表示値より大きくなるのが普通とされている"],
            ["冷房と暖房", "表示の例では、室外ユニットの音圧レベルが冷房55dB・暖房60dBと分けて書かれている"],
            ["運転モード", "室外ユニットは、定格時と静音モード時の運転音が併記されている場合が多い"],
            ["台数", "複数台のシステムは、1台当たりの値で示すカタログの例がある"],
          ]}
          note="環境省「騒音ラベリング制度導入マニュアル」（平成25年3月）に載っているカタログ・機器銘板の表示例をもとに当サイトが整理しました。現在の機種の測定条件は、各メーカーのカタログで確認してください。2027年1月2日確認。"
        />

        <DataTable
          caption="住宅のある地域の環境基準（道路に面する地域を除く）"
          head={["地域の類型", "昼間（6時〜22時）", "夜間（22時〜翌6時）"]}
          rows={envRows}
          note="環境省「騒音に係る環境基準について」より。環境基準は、生活環境を保全し、人の健康の保護に資する上で維持されることが望ましい基準として地域ごとに定めた値で、住居等が影響を受ける騒音レベルで評価します。室外機1台ごとの規制値ではなく、カタログの音響パワーレベルとそのまま比べることもできません。2026年12月16日確認。"
        />

        <DataTable
          caption="騒音の規制の対象となる機器と出力の基準（例）"
          head={["法令・条例", "対象の機器", "出力の基準", "補足"]}
          rows={ruleRows}
          note="札幌市・岡山市・名古屋市の公式ページの記載を当サイトが整理しました。業務用エアコンの室外機がどの区分に当たるか、また他の自治体の基準は、設置する市区町村で異なります。2026年12月16日確認。"
        />

        <DataTable
          caption="身の回りの騒音の目安（等価騒音レベル）"
          head={["大きさ", "場所の例"]}
          rows={[
            ["70dB台", "地下鉄の車内、主要幹線道路周辺（昼間）、従来鉄道の車内"],
            ["60dB台", "バスの車内、ファミリーレストランの店内"],
            ["50dB台", "役所の窓口周辺、書店の店内"],
            ["40dB台", "戸建住宅地（昼間）、図書館の館内"],
            ["30dB台", "戸建住宅地（夜間）、ホテルの室内"],
          ]}
          note="環境省「生活騒音」パンフレットの「騒音の目安」の図（参考：全国環境研協議会 騒音調査小委員会）から当サイトが読み取って整理しました。その場所で聞こえる音の大きさの目安で、カタログの音響パワーレベルとは基準が異なるため、そのまま比べられません。2027年1月2日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">店舗の室外機で騒音の苦情につながる置き方</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">環境省の騒音ラベリング制度導入マニュアルは、設置が騒音の主な要因になる例として、近隣の家屋からごく近い場所、近隣の家屋との間に壁などがない場所、近くに共鳴・共振しやすい構築物がある場所への設置を挙げています。一般的な防止方法の例は、台座にしっかり固定すること、床に直接置かず緩衝材の上に置くことです。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">同マニュアルには、スーパーマーケットの冷凍・空調用室外機が設計図面より住居寄りに設置され、開店後に苦情が寄せられた事例があります。室外機と住居の間に防音壁を設け、苦情が出た時期より約10dB下がって解決しました。位置は施工業者の判断で決まっていたため、再発防止として、設計者が騒音の観点から施工現場を確認することが挙げられています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">家庭の生活騒音について環境省のパンフレットは、エアコンの室外機の位置や向きに注意するよう案内しています。相談の窓口は、各地方公共団体に設けられている場合があります。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">騒音を抑えるために確認すること</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>見積もりの機種の運転音が、パワーレベルと音圧レベルのどちらで書かれているか</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>室外機を敷地境界や隣家の窓の近くに置かない（岡山市は苦情の未然防止のため敷地境界付近を避けるよう求めています）</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>夜間に静音運転を設定できる機種か（室外ユニットのタイプにより設定できない場合がある）</li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span>設置後は、日頃の運転音を把握しておき、いつもと違う振動や音に気づけるようにする</li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">
            室外機の強風・台風への備えは
            <Link href="/guide/outdoor-unit-typhoon/" className="text-[#1E40AF] underline">室外機の台風対策</Link>
            、盗難への備えは
            <Link href="/guide/outdoor-unit-theft/" className="text-[#1E40AF] underline">エアコン室外機の盗難対策</Link>
            、異常音を含む簡易点検の義務は
            <Link href="/guide/fron-law/" className="text-[#1E40AF] underline">フロン排出抑制法と業務用エアコン</Link>
            、海に近い場所での室外機の選び方は
            <Link href="/guide/salt-damage/" className="text-[#1E40AF] underline">エアコンの塩害対策</Link>
            でご説明しています。
          </p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
