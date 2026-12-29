import type { ReactNode } from "react";
import Link from "next/link";
import { DataTable } from "@/components/MakerParts";

/**
 * 馬力・kW の個別ページのうち、検索で実際に聞かれている内容だけを足す部分（2026-12-28 追加）。
 * 事実の出典は環境省・国土交通省の資料（2026年12月28日確認）。広さの㎡はページ本体と同じ値で、坪・畳・W/㎡は計算値。
 */
const KIHON = "https://www.env.go.jp/content/000387322.pdf";
const FRON_FAQ = "https://www.env.go.jp/earth/furon/faq/index.html";
const FRON_PAMPH = "https://www.env.go.jp/earth/furon/files/int_01-16_202503.pdf";
const KANI = "https://www.env.go.jp/earth/airconditioner.pdf";
const SPEC = "https://www.mlit.go.jp/gobuild/content/001967513.pdf";

const h2 = "text-xl font-bold text-gray-800 mb-4";
const p = "text-sm text-gray-700 leading-relaxed mb-3";
const a = "text-[#1E40AF] underline";
const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="nofollow noopener" className={a}>{children}</a>
);

export const HP_EXTRA_FAQS: Record<string, { q: string; a: string }[]> = {
  "3-bariki": [
    { q: "8.0kWのエアコンは何馬力ですか？", a: "3馬力です。8.0kWを1馬力≒2.8kWで割ると約2.9馬力ですが、業務用エアコンでは冷房能力8.0kWのP80形を3馬力のクラスとして扱います。" },
    { q: "3馬力のエアコンは何畳まで使えますか？", a: "一般事務所の目安35〜76㎡を、1畳＝1.62㎡で換算すると約22〜47畳です。幅があるのは、1㎡あたりに必要な冷房能力が部屋の条件によって変わるためです。" },
  ],
  "5-bariki": [
    { q: "型番に「140」とある業務用エアコンは何馬力ですか？", a: "冷房能力14.0kWのP140形で、1馬力≒2.8kWで割ると5馬力です。型番の140は、冷房能力のkWを10倍した数字です。" },
    { q: "5馬力の業務用エアコンに定期点検は必要ですか？", a: "冷房能力の14.0kWではなく、圧縮機の電動機の定格出力で決まります。7.5kW以上50kW未満であれば3年に1回以上の定期点検が必要です。7.5kW未満でも、3か月に1回以上の簡易点検は必要です。" },
  ],
};

function Three() {
  return (
    <>
      <DataTable
        caption="3馬力（8.0kW）で足りる広さの目安（㎡・坪・畳）"
        head={["部屋の広さ", "坪・畳の換算", "1㎡あたりに使える冷房能力"]}
        rows={[
          ["35㎡", "約10.6坪・約22畳", "約229W/㎡"],
          ["40㎡", "約12.1坪・約25畳", "200W/㎡"],
          ["50㎡", "約15.1坪・約31畳", "160W/㎡"],
          ["60㎡", "約18.2坪・約37畳", "約133W/㎡"],
          ["76㎡", "約23.0坪・約47畳", "約105W/㎡"],
        ]}
        note="冷房能力8.0kWを床面積で割った計算値です。坪は1㎡＝0.3025坪、畳は1畳＝1.62㎡で換算しました。"
      />
      <section className="mb-10">
        <p className={p}>
          一般事務所の算出基準は1㎡あたり105〜230Wです。人やパソコンが少なく日射の弱い部屋は低い側、窓が大きい部屋や人の多い部屋は高い側に近づきます。
          たとえば50㎡の事務所で1㎡あたり200Wが必要な場合は10.0kWとなり、3馬力では足りません。この場合は4馬力（11.2kW・P112形）が候補になります。
        </p>
      </section>
      <section className="mb-10">
        <h2 className={h2}>3馬力の8.0kWは消費電力ではない</h2>
        <p className={p}>
          8.0kWは、部屋から熱を取り除く冷房能力です。電気を使う量を表す消費電力とは別の数値で、カタログや銘板にはそれぞれ分けて記載されます。電気容量や契約電力を確認するときは、消費電力と最大電流の欄をご覧ください。
        </p>
        <p className={p}>
          同じ8.0kWでも、効率によって消費電力は変わります。国がエアコンを調達するときの基準（グリーン購入法の基本方針）を冷房能力8.0kWに当てはめると、基準となる通年エネルギー消費効率（APF）は、四方向カセット形で5.63、それ以外の室内機で4.73です。
          入れ替え時は、同じP80形の中でAPFを比べると、電気代の差を見積もりやすくなります。
        </p>
        <p className="text-xs text-gray-500 leading-relaxed">
          出典：環境省「<Ext href={KIHON}>環境物品等の調達の推進に関する基本方針</Ext>」10-1 エアコンディショナー 表2（2026年12月28日確認）。四方向カセット形は6.0−0.083×（8.0−3.6）、それ以外は5.1−0.083×（8.0−3.6）で計算しました。ビル用マルチなど別の区分の機種には、別の式が使われます。
        </p>
        <p className="text-sm text-gray-600 mt-4 leading-relaxed">
          電源の種類と電流の計算は<Link href="/guide/power-supply/" className={a}>業務用エアコンの電源</Link>、年間の電気代は<Link href="/guide/electricity-cost/" className={a}>業務用エアコンの電気代</Link>で説明しています。
        </p>
      </section>
    </>
  );
}

function Five() {
  return (
    <>
      <section className="mb-10">
        <h2 className={h2}>14.0kWと「7.5kW以上の定期点検」の関係</h2>
        <p className={p}>
          業務用エアコンの点検義務には「7.5kW以上」という区切りがあります。この7.5kWは圧縮機の電動機の定格出力で、5馬力の冷房能力14.0kWとは別の数値です。冷房能力が14.0kWであることだけでは、定期点検の対象とは決まりません。
        </p>
      </section>
      <DataTable
        caption="5馬力の業務用エアコンに必要な点検"
        head={["点検", "対象", "頻度"]}
        rows={[
          ["簡易点検", "圧縮機の出力にかかわらず対象", "3か月に1回以上"],
          ["定期点検", "圧縮機の定格出力が7.5kW以上50kW未満の機器", "3年に1回以上"],
        ]}
        note="フロン類を冷媒に使う業務用エアコンの場合。環境省のフロン排出抑制法パンフレットと「簡易点検の手引き」による。2026年12月28日確認。"
      />
      <section className="mb-10">
        <p className={p}>
          定格出力は、室外機の銘板の「定格出力」「呼称出力」「電動機出力・圧縮機」のいずれかの欄で確認できます。定格出力が定められていない機器は、圧縮機の電動機の最大出力で判断します。
        </p>
        <p className="text-xs text-gray-500 leading-relaxed">
          出典：環境省・経済産業省「<Ext href={FRON_FAQ}>フロン排出抑制法 FAQ</Ext>」、環境省「<Ext href={FRON_PAMPH}>フロン排出抑制法パンフレット</Ext>」「<Ext href={KANI}>簡易点検の手引き</Ext>」（いずれも2026年12月28日確認）
        </p>
        <p className="text-sm text-gray-600 mt-4 leading-relaxed">
          点検の記録や罰則は<Link href="/guide/fron-law/" className={a}>フロン排出抑制法のガイド</Link>をご覧ください。
        </p>
      </section>
      <section className="mb-10">
        <h2 className={h2}>冷房能力14kWは公共建築の仕様でも区切りになる</h2>
        <p className={p}>
          国土交通省の公共建築工事標準仕様書は、冷房能力14kW以上28kW以下の空冷式パッケージ形空気調和機に、制御盤の規定を適用しています。運転・停止と保護継電器の動作を表示することも求めており、表示はリモコンで行うこともできます。
          官公庁の工事で5馬力を採用するときは、この規定の対象になるかを設計図書で確認してください。
        </p>
        <p className="text-xs text-gray-500 leading-relaxed">
          出典：国土交通省「<Ext href={SPEC}>公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）</Ext>」第3編1.7.5.1、第2編 表2.1.4（2026年12月28日確認）
        </p>
      </section>
    </>
  );
}

export function HpClassExtra({ slug }: { slug: string }) {
  if (slug === "3-bariki") return <Three />;
  if (slug === "5-bariki") return <Five />;
  return null;
}

export const KW_EXTRA_FAQS: Record<string, { q: string; a: string }[]> = {
  "10-kw": [
    { q: "エアコンの「112」は何馬力ですか？", a: "4馬力です。112は冷房能力11.2kWを表し、11.2÷2.8＝4.0となります。10kWの能力が必要なときに候補になるのも、このP112形です。" },
  ],
  "5-6-kw": [
    { q: "型番に「56」とあるエアコンは何畳用ですか？", a: "業務用のP56形なら、一般事務所の目安24〜53㎡を1畳＝1.62㎡で換算して約15〜33畳です。家庭用のルームエアコンは畳数の目安の示し方が異なるため、その機種のカタログにある畳数をご確認ください。" },
  ],
};

function Ten() {
  return (
    <>
      <DataTable
        caption="10kWと10馬力の違い"
        head={["項目", "10kWが必要なとき（4馬力）", "10馬力"]}
        rows={[
          ["冷房能力", "11.2kW", "28.0kW"],
          ["型番", "P112形", "P280形"],
          ["一般事務所の広さの目安", "49〜107㎡（約15〜32坪）", "122〜267㎡（約37〜81坪）"],
          ["APFの基準（四方向カセット形）", "約5.86", "4.62"],
          ["APFの基準（それ以外の室内機）", "4.98", "3.90"],
        ]}
        note="APF（通年エネルギー消費効率）の基準は、国がエアコンを調達するときのもので、グリーン購入法の基本方針の表2の式に冷房能力を当てはめた計算値です。複数組合せ形、ビル用マルチ、床置きのダクト接続形などには別の区分があります。坪は1㎡＝0.3025坪で換算しました。2026年12月29日確認。"
      />
      <section className="mb-10">
        <p className={p}>
          見積もりを頼むときに「10」とだけ伝えると、kWと馬力のどちらの意味か伝わりません。10kWなら「P112形」、10馬力なら「P280形」と型番を添えると、能力の取り違えを防げます。28.0kWの機種の広さや用途は<Link href="/guide/horsepower/10-bariki/" className={a}>10馬力の業務用エアコン</Link>で説明しています。
        </p>
        <p className="text-xs text-gray-500 leading-relaxed">
          出典：環境省「<Ext href={KIHON}>環境物品等の調達の推進に関する基本方針</Ext>」10-1 エアコンディショナー 表2（2026年12月29日確認）
        </p>
      </section>
    </>
  );
}

export function KwClassExtra({ slug }: { slug: string }) {
  if (slug === "10-kw") return <Ten />;
  if (slug !== "5-6-kw") return null;
  return (
    <>
      <DataTable
        caption="「2馬力」の機種と5.6kWの機種の違い"
        head={["機種クラス", "冷房能力", "一般事務所の広さの目安"]}
        rows={[
          ["2馬力（P50形）", "5.0kW", "22〜48㎡（約14〜30畳）"],
          ["2.3馬力（P56形）", "5.6kW", "24〜53㎡（約15〜33畳）"],
          ["2.5馬力（P63形）", "6.3kW", "27〜60㎡（約17〜37畳）"],
        ]}
        note="畳は1畳＝1.62㎡で換算した値です。"
      />
      <section className="mb-10">
        <p className={p}>
          5.6kWは計算上は2馬力ですが、機種クラスの2馬力はP50形で、冷房能力は5.0kWです。「2馬力で」とだけ伝えると、5.6kWより0.6kW小さい機種で見積もりが出ることがあります。5.6kWが必要な場合は「P56形」と型番で伝えてください。
        </p>
      </section>
      <section className="mb-10">
        <h2 className={h2}>家庭用の5.6kWと業務用の5.6kWの違い</h2>
        <p className={p}>
          冷房能力5.6kWのエアコンは、家庭用のルームエアコンにも業務用にもあります。冷房能力の数字が同じでも、省エネの基準と、使う人が負う義務は異なります。
        </p>
      </section>
      <DataTable
        caption="冷房能力5.6kWの家庭用と業務用の比較"
        head={["項目", "家庭用（壁掛け形）", "業務用（店舗・オフィス用）"]}
        rows={[
          ["国の調達基準でのAPF", "6.25（寒冷地仕様は5.85）", "四方向カセット形5.83、それ以外4.93"],
          ["日常の点検義務", "フロン排出抑制法の義務の対象外", "3か月に1回以上の簡易点検"],
          ["廃棄時", "家電リサイクル法で回収", "フロン類の回収が必要（フロン排出抑制法）"],
          ["見分け方", "室外機の銘板に「第一種特定製品」の表示がない（不明な場合はメーカーに確認）", "室外機の銘板に「第一種特定製品」の表示がある"],
        ]}
        note="APFはグリーン購入法の基本方針の表1・表2の式に5.6kWを当てはめた計算値です。家庭用と業務用では測定の条件が異なるため、数値の大小で省エネ性を比べることはできません。2026年12月28日確認。"
      />
      <section className="mb-10">
        <p className={p}>
          業務用かどうかは、設置場所ではなく、業務用として製造・販売された機器かどうかで決まります。店舗に家庭用の5.6kWを取り付けても、フロン排出抑制法の業務用機器にはあたりません。
        </p>
        <p className="text-xs text-gray-500 leading-relaxed">
          出典：環境省「<Ext href={KIHON}>環境物品等の調達の推進に関する基本方針</Ext>」10-1、環境省・経済産業省「<Ext href={FRON_FAQ}>フロン排出抑制法 FAQ</Ext>」A6・A7、環境省「<Ext href={KANI}>簡易点検の手引き</Ext>」（いずれも2026年12月28日確認）
        </p>
      </section>
    </>
  );
}
